import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { AirwallexContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<
		AirwallexContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Airwallex ' + id + ' input');
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty Airwallex ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

// Generated from https://www.airwallex.com/docs/api
const responseDetails1 = z
	.object({
		reason_codes: z.array(z.string()).nullish(),
		mcc: z.string().nullish(),
		mcc_candidates: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrieveAccountCapabilityResult2 = z.object({
	comment: z.string(),
	details: responseDetails1.nullish(),
	entity_type: z.string().nullish(),
	id: z.string().min(1),
	status: z.string(),
	updated_at: z.string(),
});
const args0 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputType3 = z.literal([
	'DIRECT_DEBIT_DEPOSIT',
	'FASTER_DIRECT_DEBIT_DEPOSIT',
]);
const inputFundingLimitsItem4 = z.strictObject({
	currency: z.string(),
	limit: z.number(),
	type: inputType3,
});
const inputApplyBody5 = z.strictObject({
	funding_limits: z.array(inputFundingLimitsItem4),
	request_id: z.string(),
});
const args1 = z.strictObject({ body: inputApplyBody5 });
const result1 = z.object({ result: z.string() });
const inputEnableBody6 = z.strictObject({
	enroll_sme_program: z.boolean().optional(),
	id: z.string(),
});
const inputBankDetails7 = z.strictObject({
	account_number: z.string(),
	bank_name: z.string(),
	cnaps_code: z.string(),
	mobile_number: z.string().optional(),
});
const inputBusinessDeclarantInfo8 = z.strictObject({
	bank_details: inputBankDetails7,
	contact_email: z.string(),
	economic_category_code: z.string().optional(),
	is_special_economic_zone: z.boolean().optional(),
	special_economic_zone_business_type: z.string().optional(),
});
const inputBankDetails9 = z.strictObject({
	account_number: z.string(),
	bank_name: z.string(),
	cnaps_code: z.string().optional(),
	mobile_number: z.string(),
});
const inputIndividualDeclarantInfo10 = z.strictObject({
	bank_details: inputBankDetails9,
	contact_email: z.string(),
	person_id: z.uuid(),
});
const inputEnableBody11 = z.strictObject({
	business_declarant_info: inputBusinessDeclarantInfo8.optional(),
	entity_type: z.string(),
	id: z.string(),
	individual_declarant_info: inputIndividualDeclarantInfo10.optional(),
});
const args2 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.union([inputEnableBody6, inputEnableBody11]).optional(),
});
const responseItemsItem12 = z.object({
	availables: z.record(z.string(), z.number()).nullish(),
	currency: z.string(),
	effective_at: z.string().nullish(),
	limit: z.number(),
	mandate_type: z.string().nullish(),
	requested_limit: z.number().nullish(),
	status: z.literal(['ACTIVE', 'REQUESTED']),
	type: inputType3,
	updated_at: z.string().nullish(),
});
const responseListFundingLimitsResult13 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem12).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args3 = z.strictObject({
	ccy: z.string().optional(),
	effective_at: z.iso.datetime({ offset: true }).optional(),
	mandate_type: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
});
const inputCreateAccountingFieldValueBody14 = z.strictObject({
	request_id: z.string(),
	accounting_field_id: z.uuid(),
	value: z.string(),
	value_label: z.string().optional(),
	external_id: z.string().optional(),
	legal_entity_ids: z.array(z.string()).optional(),
});
const responseCreateAccountingFieldValueResult15 = z.object({
	id: z.string().min(1),
	accounting_field_id: z.string(),
	value: z.string(),
	value_label: z.string().nullish(),
	external_id: z.string().nullish(),
	legal_entity_ids: z.array(z.string()).nullish(),
	status: z.literal(['ACTIVE', 'ARCHIVED']),
	created_at: z.string(),
	updated_at: z.string(),
});
const args4 = z.strictObject({ body: inputCreateAccountingFieldValueBody14 });
const responseListAccountingFieldValuesResult16 = z.object({
	items: z.array(responseCreateAccountingFieldValueResult15),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args6 = z.strictObject({
	accounting_field_id: z.uuid().optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
	status: z.literal(['ACTIVE', 'ARCHIVED']).optional(),
	external_id: z.string().optional(),
	legal_entity_id: z.string().optional(),
});
const inputUpdateAccountingFieldValueBody17 = z.strictObject({
	accounting_field_id: z.uuid(),
	value: z.string(),
	value_label: z.string().optional(),
	external_id: z.string().optional(),
	legal_entity_ids: z.array(z.string()).optional(),
	status: z.literal(['ACTIVE', 'ARCHIVED']),
});
const args7 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateAccountingFieldValueBody17,
});
const inputName18 = z.literal([
	'Custom field 1',
	'Custom field 2',
	'Custom field 3',
	'Custom field 4',
	'Custom field 5',
	'Custom field 6',
	'Custom field 7',
	'Custom field 8',
	'Custom field 9',
	'Custom field 10',
	'Custom field 11',
	'Custom field 12',
	'Custom field 13',
	'Custom field 14',
	'Custom field 15',
	'Custom field 16',
	'Custom field 17',
	'Custom field 18',
	'Custom field 19',
	'Custom field 20',
]);
const inputCreateAccountingFieldBody19 = z.strictObject({
	request_id: z.string(),
	name: inputName18,
	name_label: z.string().optional(),
});
const responseCreateAccountingFieldResult20 = z.object({
	id: z.string().min(1),
	name: z.string(),
	name_label: z.string().nullish(),
	status: z.literal(['ACTIVE', 'ARCHIVED']),
	created_at: z.string(),
	updated_at: z.string(),
});
const args8 = z.strictObject({ body: inputCreateAccountingFieldBody19 });
const responseListAccountingFieldsResult21 = z.object({
	items: z.array(responseCreateAccountingFieldResult20),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args10 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
	status: z.literal(['ACTIVE', 'ARCHIVED']).optional(),
});
const inputUpdateAccountingFieldBody22 = z.strictObject({
	name: inputName18,
	name_label: z.string().optional(),
});
const args11 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateAccountingFieldBody22,
});
const inputCreateGlaccountBody23 = z.strictObject({
	request_id: z.string(),
	code: z.string().optional(),
	value: z.string(),
	value_label: z.string().optional(),
	external_id: z.string().optional(),
	legal_entity_ids: z.array(z.string()).optional(),
});
const responseCreateGlaccountResult24 = z.object({
	id: z.string().min(1),
	code: z.string().nullish(),
	value: z.string(),
	value_label: z.string().nullish(),
	external_id: z.string().nullish(),
	legal_entity_ids: z.array(z.string()).nullish(),
	status: z.literal(['ACTIVE', 'ARCHIVED']),
	created_at: z.string(),
	updated_at: z.string(),
});
const args12 = z.strictObject({ body: inputCreateGlaccountBody23 });
const responseListGlaccountsResult25 = z.object({
	items: z.array(responseCreateGlaccountResult24),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args14 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
	status: z.literal(['ACTIVE', 'ARCHIVED']).optional(),
	external_id: z.string().optional(),
	legal_entity_id: z.string().optional(),
});
const inputUpdateGlaccountBody26 = z.strictObject({
	code: z.string().optional(),
	value: z.string(),
	value_label: z.string().optional(),
	external_id: z.string().optional(),
	legal_entity_ids: z.array(z.string()).optional(),
	status: z.literal(['ACTIVE', 'ARCHIVED']),
});
const args15 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateGlaccountBody26,
});
const inputCreateTaxCodeBody27 = z.strictObject({
	request_id: z.string(),
	value: z.string(),
	rate_percent: z.string(),
	value_label: z.string().optional(),
	external_id: z.string().optional(),
	legal_entity_ids: z.array(z.string()).optional(),
});
const responseCreateTaxCodeResult28 = z.object({
	id: z.string().min(1),
	value: z.string(),
	rate_percent: z.string(),
	value_label: z.string().nullish(),
	external_id: z.string().nullish(),
	legal_entity_ids: z.array(z.string()).nullish(),
	status: z.literal(['ACTIVE', 'ARCHIVED']),
	created_at: z.string(),
	updated_at: z.string(),
});
const args16 = z.strictObject({ body: inputCreateTaxCodeBody27 });
const responseListTaxCodesResult29 = z.object({
	items: z.array(responseCreateTaxCodeResult28),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const inputUpdateTaxCodeBody30 = z.strictObject({
	value: z.string(),
	rate_percent: z.string(),
	value_label: z.string().optional(),
	external_id: z.string().optional(),
	legal_entity_ids: z.array(z.string()).optional(),
	status: z.literal(['ACTIVE', 'ARCHIVED']),
});
const args19 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateTaxCodeBody30,
});
const inputAmount31 = z.strictObject({
	fixed_payout_amount: z.number().optional(),
	max_retained_balance: z.number().optional(),
});
const inputCondition32 = z.strictObject({
	currency: z.string(),
	threshold: z.strictObject({ balance_gt: z.number() }),
});
const inputPayment33 = z.strictObject({
	amount: inputAmount31,
	beneficiary_id: z.uuid().optional(),
	condition: inputCondition32,
	fee_paid_by: z.string().optional(),
	payer_id: z.uuid().optional(),
	reason: z.string(),
	reference: z.string().optional(),
	swift_charge_option: z.string().optional(),
});
const inputSchedule34 = z.strictObject({
	effective_date_time: z.string().optional(),
	execute_at: z.strictObject({ time: z.string(), time_zone: z.string() }),
	expiration_date_time: z.string().optional(),
	monthly_anchor: z.string().optional(),
	once_anchor: z.string().optional(),
	time_interval: z.string(),
	weekly_anchor: z.string().optional(),
});
const inputCreateAutoPaymentBody35 = z.strictObject({
	payment: inputPayment33,
	request_id: z.string(),
	schedule: inputSchedule34,
});
const responseAmount36 = z
	.object({
		fixed_payout_amount: z.number().nullish(),
		max_retained_balance: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCondition37 = z.object({
	currency: z.string(),
	threshold: z.object({ balance_gt: z.number() }),
});
const responsePayment38 = z.object({
	amount: responseAmount36,
	beneficiary_id: z.string().nullish(),
	condition: responseCondition37,
	fee_paid_by: z.string().nullish(),
	payer_id: z.string().nullish(),
	reason: z.string(),
	reference: z.string().nullish(),
	swift_charge_option: z.string().nullish(),
});
const responseSchedule39 = z.object({
	effective_date_time: z.string().nullish(),
	execute_at: z.object({ time: z.string(), time_zone: z.string() }),
	expiration_date_time: z.string().nullish(),
	monthly_anchor: z.string().nullish(),
	once_anchor: z.string().nullish(),
	time_interval: z.string(),
	weekly_anchor: z.string().nullish(),
});
const responseCreateAutoPaymentResult40 = z.object({
	id: z.string().min(1).nullish(),
	payment: responsePayment38,
	request_id: z.string(),
	schedule: responseSchedule39,
	status: z.string(),
});
const args20 = z.strictObject({ body: inputCreateAutoPaymentBody35 });
const responseListAutoPaymentsResult41 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateAutoPaymentResult40).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args22 = z.strictObject({
	from_created_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	to_created_at: z.string().optional(),
});
const args23 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreateAutoPaymentBody35,
});
const result24 = z.string();
const responseAdditionalInfo42 = z
	.object({
		business_area: z.string().nullish(),
		external_identifier: z.string().nullish(),
		legal_rep_first_name_in_chinese: z.string().nullish(),
		legal_rep_last_name_in_chinese: z.string().nullish(),
		personal_email: z.string().nullish(),
		personal_first_name_in_chinese: z.string().nullish(),
		personal_id_type: z.string().nullish(),
		personal_last_name_in_chinese: z.string().nullish(),
		recipient_account_id: z.string().nullish(),
		security_question: z.string().nullish(),
		security_question_answer: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCard43 = z
	.object({
		brand: z.string().nullish(),
		currency: z.string().nullish(),
		expiry_month: z.string().nullish(),
		expiry_year: z.string().nullish(),
		number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDigitalWallet44 = z.object({
	account_name: z.string(),
	country_code: z.string().nullish(),
	id_type: z.string(),
	id_value: z.string(),
	provider: z.string(),
});
const responseBeneficiary45 = z
	.object({
		additional_info: responseAdditionalInfo42.nullish(),
		card: responseCard43.nullish(),
		company_name: z.string().nullish(),
		digital_wallet: responseDigitalWallet44.nullish(),
		entity_type: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAdditionalInfo46 = z
	.object({
		business_registration_type: z.string().nullish(),
		external_id: z.string().nullish(),
		personal_email: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePayer47 = z.object({
	additional_info: responseAdditionalInfo46.nullish(),
	company_name: z.string().nullish(),
	entity_type: z.string(),
});
const responseItemsItem48 = z.object({
	beneficiary: responseBeneficiary45.nullish(),
	error_code: z.string().nullish(),
	id: z.string().min(1),
	linked_schedule_id: z.string().nullish(),
	message: z.string().nullish(),
	payer: responsePayer47.nullish(),
	payment_id: z.string().nullish(),
	payout_amount: z.number().nullish(),
	payout_currency: z.string().nullish(),
	status: z.string().nullish(),
	trigger_time: z.string().nullish(),
});
const responseListTaskResult49 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem48).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const inputCustomerData50 = z.strictObject({
	email: z.string().max(200).optional(),
	name: z.string().max(200).optional(),
	type: z.string().optional(),
});
const inputCustomerDataCollection51 = z.strictObject({
	name: z.literal(['AUTO', 'REQUIRED']).optional(),
	email: z.literal(['REQUIRED', 'DISABLED']).optional(),
	billing_address: z.string().optional(),
	tax_id: z.string().optional(),
});
const inputDiscountsItem52 = z.strictObject({
	coupon: z.strictObject({ id: z.string() }),
	type: z.string(),
});
const inputInvoiceData53 = z.strictObject({
	days_until_due: z.int().optional(),
	default_tax_percent: z.number().min(0).max(100).optional(),
	due_at: z.string().optional(),
	memo: z.string().max(200).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
});
const inputProduct54 = z.strictObject({
	description: z.string().max(500).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().max(200),
	tax_code: z.string().optional(),
	unit: z.string().max(30).optional(),
});
const inputPrice55 = z.strictObject({
	currency: z.string(),
	description: z.string().max(500).optional(),
	flat_amount: z.number().min(0).max(9999999999).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	pricing_model: z.string().optional(),
	product: inputProduct54.optional(),
	product_id: z.string().optional(),
	tax_included: z.boolean().optional(),
	unit_amount: z.number().min(0).max(9999999999).optional(),
});
const inputLineItemsItem56 = z.strictObject({
	discounts: z.array(inputDiscountsItem52).max(1).optional(),
	price: inputPrice55.optional(),
	price_id: z.string().optional(),
	quantity: z.int().min(1).optional(),
	rate_card_id: z.string().optional(),
	rate_card_version: z.int().optional(),
	tax_percent: z.number().min(0).max(100).optional(),
	type: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).optional(),
	entitlement_ids: z.array(z.string()).optional(),
});
const inputPaymentMethodSave57 = z.strictObject({
	mode: z.string().optional(),
	next_triggered_by: z.string().optional(),
});
const inputPaymentOptions58 = z.strictObject({
	automatic_currency_conversion: z
		.strictObject({ enabled: z.boolean() })
		.optional(),
	pay_by_invoice_enabled: z.boolean().optional(),
	payment_method_save: inputPaymentMethodSave57.optional(),
	payment_method_types: z.array(z.string()).optional(),
});
const inputDuration59 = z.strictObject({
	period: z.int().min(1),
	period_unit: z.string(),
});
const inputSubscriptionData60 = z.strictObject({
	days_until_due: z.int().optional(),
	default_invoice_template: z
		.strictObject({ invoice_memo: z.string().max(500).optional() })
		.optional(),
	default_tax_percent: z.number().min(0).max(100).optional(),
	duration: inputDuration59.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	starts_at: z.string().optional(),
	trial_ends_at: z.string().optional(),
	trial_entitlement_ids: z.array(z.string()).optional(),
});
const inputUiOptions61 = z.strictObject({
	hide_known_customer_data: z.boolean().optional(),
	theme_id: z.string().optional(),
});
const inputCreateBillingCheckoutBody62 = z.strictObject({
	back_url: z.string().optional(),
	billing_customer_id: z.string().optional(),
	currency: z.string().optional(),
	customer_data: inputCustomerData50.optional(),
	customer_data_collection: inputCustomerDataCollection51.optional(),
	discounts: z.array(inputDiscountsItem52).max(1).optional(),
	enable_automatic_tax: z.boolean().optional(),
	hosted_completion_page: z.strictObject({ display: z.boolean() }).optional(),
	invoice_data: inputInvoiceData53.optional(),
	legal_entity_id: z.string().optional(),
	line_items: z.array(inputLineItemsItem56).optional(),
	linked_payment_account_id: z.string().optional(),
	locale: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	mode: z.string(),
	payment_options: inputPaymentOptions58.optional(),
	request_id: z.string().max(64),
	return_url: z.string().optional(),
	subscription_data: inputSubscriptionData60.optional(),
	success_url: z.string().optional(),
	ui_options: inputUiOptions61.optional(),
	ui_mode: z.string().optional(),
});
const responseAutomaticTaxStatus63 = z.literal([
	'APPLIED',
	'LOCATION_NOT_SUPPORTED',
	'LOCATION_NOT_REGISTERED_BY_MERCHANT',
	'ADDRESS_INCOMPLETE',
	'DISABLED',
]);
const responseBillingCustomer64 = z
	.object({
		name: z.string().nullish(),
		type: z.literal(['BUSINESS', 'INDIVIDUAL']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCustomerData65 = z
	.object({ name: z.string().nullish(), type: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseCustomerDataCollection66 = z
	.object({ name: z.literal(['AUTO', 'REQUIRED']).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseDiscountsItem67 = z.object({
	coupon: z.object({ id: z.string().min(1) }).nullish(),
	type: z.string(),
});
const responseInvoiceData68 = z
	.object({
		days_until_due: z.int().nullish(),
		default_tax_percent: z.number().nullish(),
		due_at: z.string().nullish(),
		memo: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseLineItemsItem69 = z.object({
	discounts: z.array(responseDiscountsItem67),
	price_id: z.string().nullish(),
	quantity: z.int().nullish(),
	rate_card_id: z.string().nullish(),
	rate_card_version: z.int().nullish(),
	tax_percent: z.number().nullish(),
	type: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).nullish(),
	entitlement_ids: z.array(z.string()).nullish(),
});
const responsePaymentMethodSave70 = z
	.object({
		mode: z.string().nullish(),
		next_triggered_by: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentOptions71 = z
	.object({
		automatic_currency_conversion: z.object({ enabled: z.boolean() }).nullish(),
		pay_by_invoice_enabled: z.boolean().nullish(),
		payment_method_save: responsePaymentMethodSave70.nullish(),
		payment_method_types: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDefaultInvoiceTemplate72 = z
	.object({ invoice_memo: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubscriptionData73 = z.object({
	days_until_due: z.int(),
	default_invoice_template: responseDefaultInvoiceTemplate72.nullish(),
	default_tax_percent: z.number().nullish(),
	duration: z.object({ period: z.int(), period_unit: z.string() }).nullish(),
	recurring: z.object({ period: z.int(), period_unit: z.string() }),
	starts_at: z.string().nullish(),
	trial_ends_at: z.string().nullish(),
});
const responseUiOptions74 = z
	.object({
		hide_known_customer_data: z.boolean().nullish(),
		theme_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateBillingCheckoutResult75 = z.object({
	automatic_tax_status: responseAutomaticTaxStatus63,
	back_url: z.string().nullish(),
	billing_customer: responseBillingCustomer64.nullish(),
	billing_customer_id: z.string().nullish(),
	cancelled_at: z.string().nullish(),
	completed_at: z.string().nullish(),
	created_at: z.string(),
	currency: z.string().nullish(),
	customer_data: responseCustomerData65.nullish(),
	customer_data_collection: responseCustomerDataCollection66.nullish(),
	discounts: z.array(responseDiscountsItem67),
	enable_automatic_tax: z.boolean(),
	expires_at: z.string(),
	hosted_completion_page: z.object({ display: z.boolean() }).nullish(),
	id: z.string().min(1),
	invoice_data: responseInvoiceData68.nullish(),
	invoice_id: z.string().nullish(),
	legal_entity_id: z.string().nullish(),
	line_items: z.array(responseLineItemsItem69),
	linked_payment_account_id: z.string(),
	locale: z.string().nullish(),
	mode: z.string(),
	payment_options: responsePaymentOptions71.nullish(),
	payment_source_id: z.string().nullish(),
	return_url: z.string().nullish(),
	status: z.string(),
	subscription_data: responseSubscriptionData73.nullish(),
	subscription_id: z.string().nullish(),
	success_url: z.string().nullish(),
	ui_options: responseUiOptions74.nullish(),
	ui_mode: z.string(),
	updated_at: z.string(),
});
const args27 = z.strictObject({ body: inputCreateBillingCheckoutBody62 });
const responseListBillingCheckoutsResult76 = z.object({
	items: z.array(responseCreateBillingCheckoutResult75),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args29 = z.strictObject({
	subscription_id: z.string().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	status: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputUpdateBillingCheckoutBody77 = z.strictObject({
	metadata: z.record(z.string(), z.string()).optional(),
});
const args30 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBillingCheckoutBody77,
});
const inputAddress78 = z.strictObject({
	city: z.string().optional(),
	country_code: z.string(),
	postcode: z.string().optional(),
	state: z.string().optional(),
	street: z.string().optional(),
});
const inputCreateBillingCustomerBody79 = z.strictObject({
	address: inputAddress78.optional(),
	default_billing_currency: z.string().optional(),
	default_legal_entity_id: z.string().optional(),
	description: z.string().optional(),
	email: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().optional(),
	nickname: z.string().optional(),
	phone_number: z.string().optional(),
	request_id: z.string().max(64),
	tax_identification_number: z.string().optional(),
	type: z.literal(['BUSINESS', 'INDIVIDUAL']).optional(),
});
const responseAutomaticTaxEligibility80 = z.literal([
	'ELIGIBLE',
	'LOCATION_NOT_SUPPORTED',
	'ADDRESS_INCOMPLETE',
]);
const responseCreateBillingCustomerResult81 = z.object({
	automatic_tax_eligibility: responseAutomaticTaxEligibility80,
	created_at: z.string(),
	default_billing_currency: z.string().nullish(),
	default_legal_entity_id: z.string().nullish(),
	description: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	nickname: z.string().nullish(),
	type: z.literal(['BUSINESS', 'INDIVIDUAL']).nullish(),
	updated_at: z.string(),
});
const args32 = z.strictObject({ body: inputCreateBillingCustomerBody79 });
const responseMerchantAddress82 = z.object({
	country_code: z.string(),
	state: z.string().nullish(),
	suburb: z.string().nullish(),
	postcode: z.string().nullish(),
	street_address: z.array(z.string()).nullish(),
});
const responseListBillingCustomerBankTransferInstructionsResultItem83 =
	z.object({
		currency: z.string(),
		account_name: z.string(),
		account_category: z.literal(['CHECKING', 'SAVINGS', 'BUSINESS']).nullish(),
		bank_name: z.string().nullish(),
		swift_code: z.string().nullish(),
		transit_number: z.string().nullish(),
		institution_number: z.string().nullish(),
		charge_type: z.literal(['OUR']).nullish(),
		merchant_address: responseMerchantAddress82.nullish(),
	});
const responseListBillingCustomerBankTransferInstructionsResult84 = z.array(
	responseListBillingCustomerBankTransferInstructionsResultItem83,
);
const responseListBillingCustomersResult85 = z.object({
	items: z.array(responseCreateBillingCustomerResult81),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args35 = z.strictObject({
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	email: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputUpdateBillingCustomerBody86 = z.strictObject({
	address: inputAddress78.optional(),
	default_billing_currency: z.string().optional(),
	default_legal_entity_id: z.string().optional(),
	description: z.string().optional(),
	email: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().optional(),
	nickname: z.string().optional(),
	phone_number: z.string().optional(),
	tax_identification_number: z.string().optional(),
	type: z.literal(['BUSINESS', 'INDIVIDUAL']).optional(),
});
const args36 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBillingCustomerBody86,
});
const responseRetrieveBillingTransactionResult87 = z.object({
	amount: z.number(),
	billing_customer_id: z.string(),
	cancelled_at: z.string().nullish(),
	created_at: z.string(),
	currency: z.string(),
	external_id: z.string().nullish(),
	id: z.string().min(1),
	invoice_id: z.string().nullish(),
	linked_payment_account_id: z.string().nullish(),
	out_of_band: z.boolean().nullish(),
	payment_source_id: z.string().nullish(),
	status: z.string(),
	succeeded_at: z.string().nullish(),
	type: z.string().nullish(),
	updated_at: z.string(),
	credit_note_id: z.string().nullish(),
});
const responseListBillingTransactionsResult88 = z.object({
	items: z.array(responseRetrieveBillingTransactionResult87),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args38 = z.strictObject({
	invoice_id: z.string().optional(),
	credit_note_id: z.string().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputCreateCouponBody89 = z.strictObject({
	amount_off: z.number().min(0).max(9999999999).optional(),
	currency: z.string().optional(),
	description: z.string().optional(),
	discount_model: z.string(),
	duration: inputDuration59.optional(),
	duration_type: z.string(),
	expires_at: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().max(200),
	percentage_off: z.number().min(0).max(100).optional(),
	request_id: z.string().max(64),
});
const responseCreateCouponResult90 = z.object({
	active: z.boolean(),
	amount_off: z.number().nullish(),
	created_at: z.string(),
	currency: z.string().nullish(),
	description: z.string().nullish(),
	discount_model: z.string(),
	duration: z.object({ period: z.int(), period_unit: z.string() }).nullish(),
	duration_type: z.string(),
	expires_at: z.string().nullish(),
	id: z.string().min(1),
	name: z.string(),
	percentage_off: z.number().nullish(),
	times_redeemed: z.int(),
	updated_at: z.string(),
});
const args39 = z.strictObject({ body: inputCreateCouponBody89 });
const responseListCouponsResult91 = z.object({
	items: z.array(responseCreateCouponResult90),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args41 = z.strictObject({
	discount_model: z.string().optional(),
	active: z.boolean().optional(),
	duration_type: z.string().optional(),
	from_expires_at: z.iso.datetime({ offset: true }).optional(),
	to_expires_at: z.iso.datetime({ offset: true }).optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputUpdateCouponBody92 = z.strictObject({
	active: z.boolean().optional(),
	amount_off: z.number().optional(),
	currency: z.string().optional(),
	description: z.string().optional(),
	discount_model: z.string().optional(),
	duration: inputDuration59.optional(),
	duration_type: z.string().optional(),
	expires_at: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().optional(),
	percentage_off: z.number().min(0).max(100).optional(),
});
const args42 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCouponBody92,
});
const responseApplicableTo93 = z.object({
	subscription: z.object({ included_ids: z.array(z.string()) }),
});
const responseRetrieveCreditBalanceResult94 = z.object({
	billing_customer_id: z.string(),
	credit_unit_id: z.string(),
	applicable_to: responseApplicableTo93,
	available_balance: z.string(),
});
const args43 = z.strictObject({
	billing_customer_id: z.string(),
	credit_unit_id: z.string(),
	'applicable_to.subscription.included_ids': z.array(z.string()),
	credit_grant_type: z.literal(['PREPAID_CREDIT', 'PROMO_CREDIT']).optional(),
});
const inputCreateCreditGrantBody95 = z.strictObject({
	entitlement_id: z.string(),
	subscription_id: z.string(),
	request_id: z.string().max(64),
});
const responseCreateCreditGrantResult96 = z.object({
	id: z.string().min(1),
	billing_customer_id: z.string(),
	subscription_id: z.string().nullish(),
	entitlement_id: z.string(),
	type: z.literal(['PREPAID_CREDIT', 'PROMO_CREDIT']),
	credit_unit_id: z.string(),
	applicable_to: responseApplicableTo93,
	initial_balance: z.number(),
	balance: z.number(),
	status: z.literal(['PENDING', 'ACTIVE', 'EXPIRED', 'VOIDED']),
	starts_at: z.string(),
	expires_at: z.string().nullable().nullish(),
	voided_at: z.string().nullish(),
	created_at: z.string(),
	updated_at: z.string(),
});
const args44 = z.strictObject({ body: inputCreateCreditGrantBody95 });
const responseListCreditGrantsResult97 = z.object({
	items: z.array(responseCreateCreditGrantResult96),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args46 = z.strictObject({
	billing_customer_id: z.string().optional(),
	subscription_id: z.string().optional(),
	type: z.literal(['PREPAID_CREDIT', 'PROMO_CREDIT']).optional(),
	credit_unit_id: z.string().optional(),
	entitlement_id: z.string().optional(),
	status: z.literal(['PENDING', 'ACTIVE', 'EXPIRED', 'VOIDED']).optional(),
	from_starts_at: z.iso.datetime({ offset: true }).optional(),
	to_starts_at: z.iso.datetime({ offset: true }).optional(),
	from_expires_at: z.iso.datetime({ offset: true }).optional(),
	to_expires_at: z.iso.datetime({ offset: true }).optional(),
	page_size: z.int().min(1).max(1000).optional(),
	page_after: z.string().optional(),
	page_before: z.string().optional(),
});
const inputCreditGrantsCancelBody98 = z.strictObject({
	request_id: z.string().max(64),
	reason: z.string().optional(),
});
const args47 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreditGrantsCancelBody98,
});
const inputCreateCreditNoteBody99 = z.strictObject({
	custom_reason: z.string().max(500).optional(),
	invoice_id: z.string(),
	memo: z.string().max(500).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reason: z.string(),
	request_id: z.string().max(64),
	type: z.string(),
});
const responseTotalDiscountAmounts100 = z.array(
	z.object({ amount: z.number(), applied_discount_id: z.string() }),
);
const responseCreateCreditNoteResult101 = z.object({
	adjustment_amount: z.number(),
	billing_customer_id: z.string(),
	created_at: z.string(),
	currency: z.string(),
	custom_reason: z.string().nullish(),
	e_invoicing_document_id: z.string().nullish(),
	finalized_at: z.string().nullish(),
	id: z.string().min(1),
	invoice_id: z.string(),
	memo: z.string().nullish(),
	number: z.string(),
	out_of_band_amount: z.number(),
	reason: z.string(),
	refund_amount: z.number(),
	refund_status: z.string().nullish(),
	status: z.string(),
	total_amount: z.number(),
	total_discount_amounts: responseTotalDiscountAmounts100,
	total_tax_amount: z.number(),
	type: z.string(),
	updated_at: z.string(),
	voided_at: z.string().nullish(),
});
const args48 = z.strictObject({ body: inputCreateCreditNoteBody99 });
const responseListCreditNotesResult102 = z.object({
	items: z.array(responseCreateCreditNoteResult101),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args50 = z.strictObject({
	invoice_id: z.string().optional(),
	billing_customer_id: z.string().optional(),
	type: z.string().optional(),
	status: z.string().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputUpdateCreditNoteBody103 = z.strictObject({
	custom_reason: z.string().optional(),
	memo: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reason: z.string().optional(),
});
const args51 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCreditNoteBody103,
});
const inputLineItemsItem104 = z.strictObject({
	amount: z.number().min(0).max(9999999999).optional(),
	description: z.string().max(500).optional(),
	invoice_line_item_id: z.string().optional(),
	invoice_line_item_group_id: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	quantity: z.int().min(1).optional(),
	tax_included: z.boolean().optional(),
	unit_amount: z.number().min(0).max(9999999999).optional(),
});
const inputCreditNotesPreviewBody105 = z.strictObject({
	custom_reason: z.string().max(500).optional(),
	invoice_id: z.string(),
	line_items: z.array(inputLineItemsItem104).max(100),
	memo: z.string().max(500).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reason: z.string(),
	type: z.string(),
});
const responseTaxBreakdownItem106 = z.object({
	name: z.string(),
	tax_amount: z.number(),
	tax_percent: z.number(),
	taxable_amount: z.number(),
});
const responseLineItemsItem107 = z.object({
	amount: z.number(),
	currency: z.string(),
	description: z.string().nullish(),
	discount_amounts: responseTotalDiscountAmounts100,
	invoice_line_item_id: z.string().nullish(),
	quantity: z.int().nullish(),
	tax_amount: z.number().nullish(),
	tax_breakdown: z.array(responseTaxBreakdownItem106),
	tax_percent: z.number(),
	unit_amount: z.number().nullish(),
});
const responseCreditNotesPreviewResult108 = z.object({
	adjustment_amount: z.number().nullish(),
	billing_customer_id: z.string(),
	currency: z.string(),
	custom_reason: z.string().nullish(),
	invoice_id: z.string(),
	line_items: z.array(responseLineItemsItem107),
	memo: z.string().nullish(),
	reason: z.string().nullish(),
	refund_amount: z.number().nullish(),
	total_amount: z.number(),
	total_discount_amounts: responseTotalDiscountAmounts100,
	total_tax_amount: z.number(),
	type: z.string().nullish(),
});
const args52 = z.strictObject({ body: inputCreditNotesPreviewBody105 });
const inputCreditNotesFinalizeBody109 = z.strictObject({
	out_of_band_amount: z.number().optional(),
	refund_amount: z.number().optional(),
});
const args53 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreditNotesFinalizeBody109,
});
const result54 = z.object({ deleted: z.boolean(), id: z.string().min(1) });
const inputCreditNotesAddLineItemsBody110 = z.strictObject({
	line_items: z.array(inputLineItemsItem104).max(100),
	request_id: z.string().max(64),
});
const args56 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreditNotesAddLineItemsBody110,
});
const responsePriceTier111 = z.object({
	flat_amount: z.number().nullish(),
	level: z.int(),
	lower_bound: z.number().nullish(),
	unit_amount: z.number().nullish(),
	upper_bound: z.number().nullish(),
});
const responseCreditNotesRetrieveLineItemResult112 = z.object({
	amount: z.number(),
	created_at: z.string(),
	credit_note_id: z.string(),
	currency: z.string(),
	description: z.string().nullish(),
	discount_amounts: responseTotalDiscountAmounts100,
	id: z.string().min(1),
	invoice_line_item_id: z.string().nullish(),
	price_tier: responsePriceTier111.nullish(),
	quantity: z.int().nullish(),
	tax_amount: z.number().nullish(),
	tax_breakdown: z.array(responseTaxBreakdownItem106),
	tax_percent: z.number(),
	unit_amount: z.number().nullish(),
	updated_at: z.string(),
});
const args57 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	line_item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseCreditNotesListLineItemsResult113 = z.object({
	items: z.array(responseCreditNotesRetrieveLineItemResult112),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args58 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputLineItemsItem114 = z.strictObject({
	amount: z.number().optional(),
	description: z.string().optional(),
	id: z.string(),
	metadata: z.record(z.string(), z.string()).optional(),
	quantity: z.int().optional(),
	tax_included: z.boolean().optional(),
	unit_amount: z.number().optional(),
});
const inputCreditNotesUpdateLineItemsBody115 = z.strictObject({
	line_items: z.array(inputLineItemsItem114).max(100),
});
const args59 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreditNotesUpdateLineItemsBody115,
});
const inputCreditNotesDeleteLineItemsBody116 = z.strictObject({
	line_item_ids: z.array(z.string().max(100)).max(100),
});
const args60 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreditNotesDeleteLineItemsBody116,
});
const inputCreateCreditTransactionBody117 = z.strictObject({
	request_id: z.string().max(64),
	credit_grant_id: z.string(),
	amount: z.number(),
	reason: z.string().optional(),
});
const responseType118 = z.literal([
	'GRANT',
	'USAGE',
	'EXPIRATION',
	'VOIDED',
	'INCREASE',
	'DECREASE',
]);
const responseCreateCreditTransactionResult119 = z.object({
	id: z.string().min(1),
	credit_grant_id: z.string(),
	type: responseType118,
	amount: z.number(),
	credit_unit_id: z.string(),
	balance_after: z.number(),
	status: z.literal(['PENDING', 'CONFIRMED']),
	confirmed_at: z.string().nullable().nullish(),
	reason: z.string().nullish(),
	created_at: z.string(),
});
const args61 = z.strictObject({ body: inputCreateCreditTransactionBody117 });
const responseListCreditTransactionsResult120 = z.object({
	items: z.array(responseCreateCreditTransactionResult119),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args63 = z.strictObject({
	credit_grant_id: z.string().optional(),
	type: responseType118.optional(),
	credit_unit_id: z.string().optional(),
	status: z.literal(['PENDING', 'CONFIRMED']).optional(),
	from_confirmed_at: z.iso.datetime({ offset: true }).optional(),
	to_confirmed_at: z.iso.datetime({ offset: true }).optional(),
	page_size: z.int().min(1).max(1000).optional(),
	page_after: z.string().optional(),
	page_before: z.string().optional(),
});
const inputCreateCreditUnitBody121 = z.strictObject({
	request_id: z.string().max(64),
	id: z.string().optional(),
	name: z.string().min(1),
});
const responseCreateCreditUnitResult122 = z.object({
	id: z.string().min(1),
	name: z.string(),
	active: z.boolean().nullish(),
	created_at: z.string(),
	updated_at: z.string(),
});
const args64 = z.strictObject({ body: inputCreateCreditUnitBody121 });
const responseListCreditUnitsResult123 = z.object({
	items: z.array(responseCreateCreditUnitResult122),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args66 = z.strictObject({
	name: z.string().optional(),
	active: z.boolean().optional(),
	page_size: z.int().min(1).max(1000).optional(),
	page_after: z.string().optional(),
	page_before: z.string().optional(),
});
const inputUpdateCreditUnitBody124 = z.strictObject({
	name: z.string().optional(),
	active: z.boolean().optional(),
});
const args67 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCreditUnitBody124,
});
const inputValidityMode125 = z.literal([
	'VALID_UNTIL_NEXT_GRANT_STARTS',
	'CUSTOM_EXPIRATION',
	'NEVER',
]);
const inputValidityDuration126 = z.strictObject({
	period: z.int().min(1),
	period_unit: z.literal(['DAY', 'WEEK', 'MONTH', 'YEAR']),
});
const inputGrant127 = z.strictObject({
	amount: z.number(),
	credit_unit_id: z.string(),
	validity_mode: inputValidityMode125,
	validity_duration: inputValidityDuration126.nullable().optional(),
	frequency: z.strictObject({ type: z.literal(['ONE_TIME', 'RECURRING']) }),
});
const inputCreateEntitlementBody128 = z.strictObject({
	request_id: z.string().max(64),
	name: z.string().min(1),
	active: z.boolean().optional(),
	type: z.literal(['PREPAID_CREDIT', 'PROMO_CREDIT']),
	grant: inputGrant127,
	metadata: z.record(z.string(), z.string()).optional(),
});
const responseValidityDuration129 = z.object({
	period: z.int(),
	period_unit: z.literal(['DAY', 'WEEK', 'MONTH', 'YEAR']),
});
const responseFrequency130 = z
	.object({ type: z.literal(['ONE_TIME', 'RECURRING']).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseGrant131 = z.object({
	amount: z.number(),
	credit_unit_id: z.string(),
	validity_mode: inputValidityMode125,
	validity_duration: responseValidityDuration129.nullable().nullish(),
	frequency: responseFrequency130,
});
const responseCreateEntitlementResult132 = z.object({
	id: z.string().min(1),
	name: z.string(),
	active: z.boolean(),
	type: z.literal(['PREPAID_CREDIT', 'PROMO_CREDIT']),
	grant: responseGrant131,
	created_at: z.string(),
	updated_at: z.string(),
});
const args68 = z.strictObject({ body: inputCreateEntitlementBody128 });
const responseListEntitlementsResult133 = z.object({
	items: z.array(responseCreateEntitlementResult132),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args70 = z.strictObject({
	name: z.string().optional(),
	active: z.boolean().optional(),
	credit_unit_id: z.string().optional(),
	type: z.literal(['PREPAID_CREDIT', 'PROMO_CREDIT']).optional(),
	page_size: z.int().min(1).max(1000).optional(),
	page_after: z.string().optional(),
	page_before: z.string().optional(),
});
const inputUpdateEntitlementBody134 = z.strictObject({
	name: z.string().optional(),
	active: z.boolean().optional(),
	metadata: z.record(z.string(), z.string()).nullable().optional(),
});
const args71 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateEntitlementBody134,
});
const inputPaymentOptions135 = z.strictObject({
	payment_method_save: inputPaymentMethodSave57.optional(),
	payment_method_types: z.array(z.string()).optional(),
});
const inputCreateInvoiceBody136 = z.strictObject({
	billing_customer_id: z.string(),
	collection_method: z.string().optional(),
	currency: z.string(),
	days_until_due: z.int().optional(),
	default_tax_percent: z.number().min(0).max(100).optional(),
	discounts: z.array(inputDiscountsItem52).max(1).optional(),
	due_at: z.string().optional(),
	enable_automatic_tax: z.boolean().optional(),
	footer: z.string().optional(),
	legal_entity_id: z.string().optional(),
	linked_payment_account_id: z.string().optional(),
	memo: z.string().max(500).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	number: z.string().optional(),
	payment_options: inputPaymentOptions135.optional(),
	payment_source_id: z.string().optional(),
	request_id: z.string().max(64),
	ui_options: z.strictObject({ theme_id: z.string().optional() }).optional(),
});
const responseAppliedDiscountsItem137 = z.object({
	amount_off: z.number().nullish(),
	applied_to: z.string(),
	applied_to_id: z.string(),
	billing_customer_id: z.string(),
	checkout_id: z.string().nullish(),
	created_at: z.string(),
	currency: z.string().nullish(),
	discount_model: z.string(),
	duration: z.object({ period: z.int(), period_unit: z.string() }).nullish(),
	duration_type: z.string(),
	ends_at: z.string().nullish(),
	id: z.string().min(1),
	name: z.string(),
	percentage_off: z.number().nullish(),
	source: z.string(),
	source_id: z.string().nullish(),
	starts_at: z.string(),
	updated_at: z.string(),
});
const responseBankTransferInstructions138 = z.object({
	currency: z.string(),
	account_name: z.string(),
	account_category: z.literal(['CHECKING', 'SAVINGS', 'BUSINESS']).nullish(),
	bank_name: z.string().nullish(),
	swift_code: z.string().nullish(),
	transit_number: z.string().nullish(),
	institution_number: z.string().nullish(),
	charge_type: z.literal(['OUR']).nullish(),
	merchant_address: responseMerchantAddress82.nullish(),
	reference: z.string().nullish(),
});
const responsePaymentOptions139 = z
	.object({
		payment_method_save: responsePaymentMethodSave70.nullish(),
		payment_method_types: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseUiOptions140 = z
	.object({ theme_id: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateInvoiceResult141 = z.object({
	amount_due: z.number(),
	applied_discounts: z.array(responseAppliedDiscountsItem137),
	automatic_tax_status: responseAutomaticTaxStatus63,
	bank_transfer_instructions: responseBankTransferInstructions138.nullish(),
	billing_customer: responseBillingCustomer64.nullish(),
	billing_customer_id: z.string(),
	collection_method: z.string().nullish(),
	created_at: z.string(),
	credit_note_amount_after_payment: z.number().nullish(),
	credit_note_amount_before_payment: z.number().nullish(),
	currency: z.string(),
	days_until_due: z.int().nullish(),
	default_tax_percent: z.number().nullish(),
	due_at: z.string().nullish(),
	e_invoicing_document_id: z.string().nullish(),
	enable_automatic_tax: z.boolean(),
	finalized_at: z.string().nullish(),
	footer: z.string().nullish(),
	id: z.string().min(1),
	last_payment_attempt_at: z.string().nullish(),
	legal_entity_id: z.string().nullish(),
	linked_payment_account_id: z.string().nullish(),
	memo: z.string().nullish(),
	next_payment_attempt_at: z.string().nullish(),
	number: z.string().nullish(),
	paid_at: z.string().nullish(),
	paid_out_of_band: z.boolean(),
	past_payment_attempt_count: z.int().nullish(),
	payment_options: responsePaymentOptions139.nullish(),
	payment_source_id: z.string().nullish(),
	payment_status: z.string(),
	remaining_payment_attempt_count: z.int().nullish(),
	status: z.string(),
	subscription_id: z.string().nullish(),
	ui_options: responseUiOptions140.nullish(),
	total_amount: z.number(),
	total_discount_amounts: responseTotalDiscountAmounts100,
	total_tax_amount: z.number(),
	updated_at: z.string(),
	voided_at: z.string().nullish(),
});
const args72 = z.strictObject({ body: inputCreateInvoiceBody136 });
const responseListInvoicesResult142 = z.object({
	items: z.array(responseCreateInvoiceResult141),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args74 = z.strictObject({
	billing_customer_id: z.string().optional(),
	subscription_id: z.string().optional(),
	status: z.string().optional(),
	payment_status: z.string().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputDiscountsItem143 = z.strictObject({
	coupon: z.strictObject({ id: z.string() }),
	type: z.string().optional(),
});
const inputUpdateInvoiceBody144 = z.strictObject({
	billing_customer_id: z.string().optional(),
	collection_method: z.string().optional(),
	currency: z.string().optional(),
	days_until_due: z.int().optional(),
	default_tax_percent: z.number().min(0).max(100).optional(),
	discounts: z.array(inputDiscountsItem143).optional(),
	due_at: z.string().optional(),
	enable_automatic_tax: z.boolean().optional(),
	footer: z.string().optional(),
	legal_entity_id: z.string().optional(),
	linked_payment_account_id: z.string().optional(),
	memo: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payment_options: inputPaymentOptions135.optional(),
	payment_source_id: z.string().optional(),
	ui_options: z.strictObject({ theme_id: z.string().optional() }).optional(),
});
const args75 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateInvoiceBody144,
});
const inputItemsItem145 = z.strictObject({
	discounts: z.array(inputDiscountsItem52).max(1).optional(),
	price_id: z.string().optional(),
	quantity: z.int().min(1).optional(),
	rate_card_id: z.string().optional(),
	rate_card_version: z.int().optional(),
	tax_percent: z.number().min(0).max(100).optional(),
	id: z.string().optional(),
	deleted: z.boolean().optional(),
	proration_mode: z.literal(['NONE', 'PRORATED', 'ALL', 'CUSTOM']).optional(),
	proration_value: z.json().optional(),
});
const inputBillingAction146 = z.literal([
	'DEFER_CHARGE_AND_KEEP_CYCLE',
	'IMMEDIATE_CHARGE_AND_KEEP_CYCLE',
	'IMMEDIATE_CHARGE_AND_RESET_CYCLE',
]);
const inputInvoicesPreviewBody147 = z.strictObject({
	billing_customer_id: z.string().optional(),
	billing_cycle_anchor_at: z.string().optional(),
	default_tax_percent: z.number().min(0).max(100).optional(),
	discounts: z.array(inputDiscountsItem52).max(1).optional(),
	enable_automatic_tax: z.boolean().optional(),
	ends_at: z.string().optional(),
	items: z.array(inputItemsItem145).optional(),
	legal_entity_id: z.string().optional(),
	starts_at: z.string().optional(),
	subscription_id: z.string().optional(),
	trial_ends_at: z.string().optional(),
	billing_action: inputBillingAction146.optional(),
	default_proration_mode: z.literal(['NONE', 'PRORATED', 'ALL']).optional(),
	proration_date: z.iso.datetime({ offset: true }).optional(),
});
const responseTiersItem148 = z.object({
	flat_amount: z.number().nullish(),
	level: z.int(),
	lot: z.object({ rounding_mode: z.string(), size: z.int() }).nullish(),
	unit_amount: z.number().nullish(),
	unit_description: z.string().nullish(),
	upper_bound: z.number().nullish(),
});
const responsePrice149 = z.object({
	active: z.boolean(),
	billing_type: z.string().nullish(),
	created_at: z.string(),
	currency: z.string(),
	description: z.string().nullish(),
	flat_amount: z.number().nullish(),
	id: z.string().min(1),
	lot: z.object({ rounding_mode: z.string(), size: z.int() }).nullish(),
	meter_id: z.string().nullish(),
	metered: z.boolean(),
	pricing_model: z.string(),
	product_id: z.string(),
	recurring: z.object({ period: z.int(), period_unit: z.string() }).nullish(),
	tax_included: z.boolean(),
	tiers: z.array(responseTiersItem148).nullish(),
	type: z.string(),
	unit_amount: z.number().nullish(),
	unit_description: z.string().nullish(),
	updated_at: z.string(),
	purpose: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).nullish(),
	credit_unit_id: z.string().nullish(),
});
const responseItemsItem150 = z.object({
	amount: z.number(),
	applied_discounts: z.array(responseAppliedDiscountsItem137),
	currency: z.string(),
	discount_amounts: responseTotalDiscountAmounts100,
	period_ends_at: z.string().nullish(),
	period_starts_at: z.string().nullish(),
	price: responsePrice149,
	quantity: z.int(),
	remaining_creditable_quantity: z.number().nullish(),
	tax_amount: z.number().nullish(),
	tax_breakdown: z.array(responseTaxBreakdownItem106).nullish(),
	tax_percent: z.number().nullish(),
});
const responseInvoicesPreviewResult151 = z.object({
	applied_discounts: z.array(responseAppliedDiscountsItem137),
	automatic_tax_status: responseAutomaticTaxStatus63,
	billing_customer_id: z.string(),
	created_at: z.string(),
	currency: z.string(),
	default_tax_percent: z.number().nullish(),
	enable_automatic_tax: z.boolean(),
	items: z.array(responseItemsItem150),
	legal_entity_id: z.string().nullish(),
	subscription_id: z.string().nullish(),
	total_amount: z.number(),
	total_discount_amounts: responseTotalDiscountAmounts100,
	total_tax_amount: z.number(),
});
const args76 = z.strictObject({ body: inputInvoicesPreviewBody147 });
const args79 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ payment_source_id: z.string() }),
});
const inputPrice152 = z.strictObject({
	description: z.string().max(500).optional(),
	flat_amount: z.number().min(0).max(9999999999).optional(),
	pricing_model: z.string(),
	product: inputProduct54.optional(),
	product_id: z.string().optional(),
	tax_included: z.boolean().optional(),
	unit_amount: z.number().min(0).max(9999999999).optional(),
});
const inputLineItemsItem153 = z.strictObject({
	description: z.string().max(500).optional(),
	discounts: z.array(inputDiscountsItem52).max(1).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	price: inputPrice152.optional(),
	price_id: z.string().optional(),
	quantity: z.int().min(1).optional(),
	tax_percent: z.number().min(0).max(100).optional(),
});
const inputInvoicesAddLineItemsBody154 = z.strictObject({
	line_items: z.array(inputLineItemsItem153).max(100),
	request_id: z.string().max(64),
});
const args82 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputInvoicesAddLineItemsBody154,
});
const responseProduct155 = z.object({
	active: z.boolean(),
	created_at: z.string(),
	description: z.string().nullish(),
	id: z.string().min(1),
	name: z.string(),
	tax_code: z.string().nullish(),
	unit: z.string(),
	updated_at: z.string(),
});
const responsePrice156 = z.object({
	active: z.boolean(),
	billing_type: z.string().nullish(),
	created_at: z.string(),
	currency: z.string(),
	description: z.string().nullish(),
	flat_amount: z.number().nullish(),
	id: z.string().min(1),
	lot: z.object({ rounding_mode: z.string(), size: z.int() }).nullish(),
	meter_id: z.string().nullish(),
	metered: z.boolean(),
	pricing_model: z.string(),
	product: responseProduct155,
	product_id: z.string(),
	recurring: z.object({ period: z.int(), period_unit: z.string() }).nullish(),
	tax_included: z.boolean(),
	tiers: z.array(responseTiersItem148).nullish(),
	type: z.string(),
	unit_amount: z.number().nullish(),
	unit_description: z.string().nullish(),
	updated_at: z.string(),
	purpose: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).nullish(),
	credit_unit_id: z.string().nullish(),
});
const responseRateCardItem157 = z.object({
	created_at: z.string(),
	dimension_values: z.record(z.string(), z.string()),
	id: z.string().min(1),
	lot: z.object({ rounding_mode: z.string(), size: z.int() }).nullish(),
	pricing_model: z.string(),
	rate_card_id: z.string(),
	tiers: z.array(responseTiersItem148).nullish(),
	unit_amount: z.number().nullish(),
	unit_description: z.string().nullish(),
});
const responseInvoicesRetrieveLineItemResult158 = z.object({
	amount: z.number(),
	applied_discounts: z.array(responseAppliedDiscountsItem137),
	created_at: z.string(),
	currency: z.string(),
	description: z.string().nullish(),
	discount_amounts: responseTotalDiscountAmounts100,
	id: z.string().min(1),
	invoice_id: z.string(),
	label: z.string().nullish(),
	line_item_group_id: z.string().nullish(),
	period_ends_at: z.string().nullish(),
	period_starts_at: z.string().nullish(),
	price: responsePrice156.nullish(),
	quantity: z.int().nullish(),
	price_tier: responsePriceTier111.nullish(),
	rate_card_item: responseRateCardItem157.nullish(),
	rate_card_item_tier: responsePriceTier111.nullish(),
	remaining_creditable_amount: z.number().nullish(),
	remaining_creditable_quantity: z.number().nullish(),
	tax_amount: z.number().nullish(),
	tax_breakdown: z.array(responseTaxBreakdownItem106).nullish(),
	tax_percent: z.number().nullish(),
	updated_at: z.string(),
});
const args83 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseInvoicesListLineItemsResult159 = z.object({
	items: z.array(responseInvoicesRetrieveLineItemResult158),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const inputLineItemsItem160 = z.strictObject({
	description: z.string().optional(),
	discounts: z.array(inputDiscountsItem143).optional(),
	id: z.string(),
	metadata: z.record(z.string(), z.string()).optional(),
	quantity: z.int().min(1).optional(),
	tax_percent: z.number().optional(),
});
const inputInvoicesUpdateLineItemsBody161 = z.strictObject({
	line_items: z.array(inputLineItemsItem160).max(100),
});
const args85 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputInvoicesUpdateLineItemsBody161,
});
const responseRetrieveLineItemGroupsResult162 = z.object({
	id: z.string().min(1),
	invoice_id: z.string(),
	label: z.string().nullish(),
	period_ends_at: z.string().nullish(),
	period_starts_at: z.string().nullish(),
	total_amount: z.number().nullish(),
	total_discount_amount: z.number().nullish(),
	total_quantity: z.number().nullish(),
	total_remaining_creditable_amount: z.number().nullish(),
	total_remaining_creditable_quantity: z.number().nullish(),
	total_tax_amount: z.number().nullish(),
});
const args87 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	group_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListLineItemGroupsResult163 = z.object({
	items: z.array(responseRetrieveLineItemGroupsResult162),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const inputCreateMeterBody164 = z.strictObject({
	aggregation_method: z.literal(['SUM', 'MAX', 'LAST', 'COUNT', 'UNIQUE']),
	aggregation_property: z.string().optional(),
	description: z.string().max(500).optional(),
	dimension_keys: z.array(z.string()).optional(),
	event_name: z.string().max(200),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().max(200),
	request_id: z.string().max(64),
});
const responseCreateMeterResult165 = z.object({
	aggregation_method: z.string(),
	aggregation_property: z.string().nullish(),
	archived: z.boolean(),
	created_at: z.string(),
	description: z.string().nullish(),
	dimension_keys: z.array(z.string()).nullish(),
	event_name: z.string(),
	id: z.string().min(1),
	name: z.string(),
	updated_at: z.string(),
});
const args89 = z.strictObject({ body: inputCreateMeterBody164 });
const responseListMetersResult166 = z.object({
	items: z.array(responseCreateMeterResult165),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args91 = z.strictObject({
	archived: z.boolean().optional(),
	event_name: z.string().optional(),
	aggregation_method: z.string().optional(),
	aggregation_property: z.string().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputUpdateMeterBody167 = z.strictObject({
	description: z.string().optional(),
	dimension_keys: z.array(z.string()).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().max(200).optional(),
});
const args92 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateMeterBody167,
});
const responseItemsItem168 = z.object({
	billing_customer_id: z.string(),
	dimension_values: z.record(z.string(), z.string()).nullish(),
	event_count: z.int(),
	from_happened_at: z.string(),
	meter_id: z.string(),
	to_happened_at: z.string(),
	value: z.number(),
});
const responseListSummariesResult169 = z.object({
	items: z.array(responseItemsItem168),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args95 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	billing_customer_id: z.string(),
	from_happened_at: z.iso.datetime({ offset: true }),
	to_happened_at: z.iso.datetime({ offset: true }),
	grouped_by: z.string().optional(),
	grouped_by_dimensions: z.array(z.string()).optional(),
	dimension_filters: z.record(z.string(), z.string()).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputCreatePaymentSourceBody170 = z.strictObject({
	billing_customer_id: z.string(),
	external_id: z.string().max(200),
	linked_payment_account_id: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	request_id: z.string().max(64),
});
const responseCreatePaymentSourceResult171 = z.object({
	billing_customer_id: z.string(),
	created_at: z.string(),
	external_id: z.string(),
	id: z.string().min(1),
	linked_payment_account_id: z.string(),
	updated_at: z.string(),
});
const args96 = z.strictObject({ body: inputCreatePaymentSourceBody170 });
const responseListPaymentSourcesResult172 = z.object({
	items: z.array(responseCreatePaymentSourceResult171),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args98 = z.strictObject({
	billing_customer_id: z.string().optional(),
	linked_payment_account_id: z.string().optional(),
	external_id: z.string().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputLot173 = z.strictObject({
	rounding_mode: z.string(),
	size: z.int().min(2),
});
const inputRecurring174 = z.strictObject({
	period: z.int().optional(),
	period_unit: z.string(),
});
const inputTiersItem175 = z.strictObject({
	flat_amount: z.number().min(0).optional(),
	lot: inputLot173.optional(),
	unit_amount: z.number().min(0).optional(),
	unit_description: z.string().optional(),
	upper_bound: z.number().min(0).optional(),
});
const inputCreatePriceBody176 = z.strictObject({
	active: z.boolean().optional(),
	billing_type: z.string().optional(),
	currency: z.string(),
	description: z.string().max(500).optional(),
	flat_amount: z.number().min(0).max(9999999999).optional(),
	lot: inputLot173.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	meter_id: z.string().optional(),
	metered: z.boolean().optional(),
	pricing_model: z.string().optional(),
	product_id: z.string(),
	recurring: inputRecurring174.optional(),
	request_id: z.string().max(64),
	tax_included: z.boolean().optional(),
	tiers: z.array(inputTiersItem175).optional(),
	unit_amount: z.number().min(0).max(9999999999).optional(),
	unit_description: z.string().optional(),
	purpose: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).optional(),
	credit_unit_id: z.string().optional(),
});
const args99 = z.strictObject({ body: inputCreatePriceBody176 });
const responseListPricesResult177 = z.object({
	items: z.array(responsePrice149),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args101 = z.strictObject({
	product_id: z.string().optional(),
	active: z.boolean().optional(),
	currency: z.string().optional(),
	recurring_period: z.int().optional(),
	recurring_period_unit: z.literal(['DAY', 'WEEK', 'MONTH', 'YEAR']).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputUpdatePriceBody178 = z.strictObject({
	active: z.boolean().optional(),
	description: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	request_id: z.string().max(64).optional(),
});
const args102 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdatePriceBody178,
});
const inputCreateProductBody179 = z.strictObject({
	active: z.boolean().optional(),
	description: z.string().max(500).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().max(200),
	request_id: z.string().max(64),
	tax_code: z.string().optional(),
	unit: z.string().max(30).optional(),
});
const args103 = z.strictObject({ body: inputCreateProductBody179 });
const responseListProductsResult180 = z.object({
	items: z.array(responseProduct155),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args105 = z.strictObject({
	active: z.boolean().optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputUpdateProductBody181 = z.strictObject({
	active: z.boolean().optional(),
	description: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().max(200).optional(),
	request_id: z.string().max(64).optional(),
	tax_code: z.string().optional(),
	unit: z.string().optional(),
});
const args106 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateProductBody181,
});
const inputTiersItem182 = z.strictObject({
	flat_amount: z.number().min(0).optional(),
	unit_amount: z.number().min(0).optional(),
	unit_description: z.string().optional(),
	upper_bound: z.number().min(0).optional(),
});
const inputItemsItem183 = z.strictObject({
	dimension_values: z.record(z.string(), z.string()),
	lot: inputLot173.optional(),
	pricing_model: z.string(),
	tiers: z.array(inputTiersItem182).optional(),
	unit_amount: z.number().min(0).optional(),
	unit_description: z.string().optional(),
});
const inputCreateRateCardBody184 = z.strictObject({
	currency: z.string(),
	description: z.string().max(500).optional(),
	dimension_keys: z.array(z.string()),
	items: z.array(inputItemsItem183).min(1),
	metadata: z.record(z.string(), z.string()).optional(),
	meter_id: z.string(),
	name: z.string().max(200),
	product_id: z.string(),
	recurring: inputRecurring174,
	request_id: z.string().max(64),
	tax_included: z.boolean().optional(),
	purpose: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).optional(),
	credit_unit_id: z.string().optional(),
});
const responseCreateRateCardResult185 = z.object({
	active: z.boolean(),
	created_at: z.string(),
	currency: z.string(),
	description: z.string().nullish(),
	id: z.string().min(1),
	meter_id: z.string(),
	name: z.string(),
	product_id: z.string(),
	recurring: z.object({ period: z.int(), period_unit: z.string() }),
	tax_included: z.boolean(),
	updated_at: z.string(),
	purpose: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).nullish(),
	credit_unit_id: z.string().nullish(),
});
const args107 = z.strictObject({ body: inputCreateRateCardBody184 });
const responseListRateCardsResult186 = z.object({
	items: z.array(responseCreateRateCardResult185),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args109 = z.strictObject({
	active: z.boolean().optional(),
	currency: z.string().optional(),
	product_id: z.string().optional(),
	meter_id: z.string().optional(),
	recurring_period: z.int().optional(),
	recurring_period_unit: z.string().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputUpdateRateCardBody187 = z.strictObject({
	active: z.boolean().optional(),
	description: z.string().max(500).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().max(200).optional(),
});
const args110 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateRateCardBody187,
});
const inputItemsItem188 = z.strictObject({
	dimension_values: z.record(z.string(), z.string()).optional(),
	id: z.string().optional(),
	lot: inputLot173.optional(),
	pricing_model: z.string().optional(),
	tiers: z.array(inputTiersItem182).optional(),
	unit_amount: z.number().min(0).optional(),
	unit_description: z.string().optional(),
});
const inputCreateRateCardVersionBody189 = z.strictObject({
	dimension_keys: z.array(z.string()).optional(),
	items: z.array(inputItemsItem188).min(1),
	request_id: z.string().max(64),
});
const responseCreateRateCardVersionResult190 = z.object({
	created_at: z.string(),
	dimension_keys: z.array(z.string()),
	rate_card_id: z.string(),
	version: z.int(),
});
const args111 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreateRateCardVersionBody189,
});
const args112 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListRateCardVersionsResult191 = z.object({
	items: z.array(responseCreateRateCardVersionResult190),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args114 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListRateCardVersionItemsResult192 = z.object({
	items: z.array(responseRateCardItem157),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args115 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	dimension_filters: z.record(z.string(), z.string()).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputItemsItem193 = z.strictObject({
	discounts: z.array(inputDiscountsItem52).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	price: inputPrice55.optional(),
	price_id: z.string().optional(),
	quantity: z.int().min(1).optional(),
	rate_card_id: z.string().optional(),
	rate_card_version: z.int().optional(),
	tax_percent: z.number().min(0).max(100).optional(),
	type: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).optional(),
	entitlement_ids: z.array(z.string()).optional(),
});
const inputPaymentOptions194 = z.strictObject({
	payment_method_types: z.array(z.string()).optional(),
	payment_method_save: inputPaymentMethodSave57.optional(),
});
const inputCreateSubscriptionBody195 = z.strictObject({
	billing_customer_id: z.string(),
	billing_cycle_anchor_at: z.string().optional(),
	collection_method: z.literal([
		'AUTO_CHARGE',
		'CHARGE_ON_CHECKOUT',
		'OUT_OF_BAND',
	]),
	currency: z.string().optional(),
	days_until_due: z.int().min(0).optional(),
	default_invoice_template: z
		.strictObject({ invoice_memo: z.string().max(500).optional() })
		.optional(),
	default_tax_percent: z.number().min(0).max(100).optional(),
	discounts: z.array(inputDiscountsItem52).optional(),
	duration: inputDuration59.optional(),
	enable_automatic_tax: z.boolean().optional(),
	ends_at: z.string().optional(),
	items: z.array(inputItemsItem193),
	legal_entity_id: z.string().optional(),
	linked_payment_account_id: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payment_options: inputPaymentOptions194.optional(),
	payment_source_id: z.string().optional(),
	request_id: z.string().max(64),
	starts_at: z.string().optional(),
	trial_ends_at: z.string().optional(),
	trial_entitlement_ids: z.array(z.string()).optional(),
});
const responsePaymentOptions196 = z
	.object({
		payment_method_types: z.array(z.string()).nullish(),
		payment_method_save: responsePaymentMethodSave70.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateSubscriptionResult197 = z.object({
	applied_discounts: z.array(responseAppliedDiscountsItem137),
	automatic_tax_status: responseAutomaticTaxStatus63,
	billing_customer_id: z.string(),
	billing_cycle_anchor_at: z.string().nullish(),
	cancel_at_period_end: z.boolean(),
	cancel_requested_at: z.string().nullish(),
	collection_method: z.literal([
		'AUTO_CHARGE',
		'CHARGE_ON_CHECKOUT',
		'OUT_OF_BAND',
	]),
	created_at: z.string(),
	currency: z.string(),
	current_period_ends_at: z.string().nullish(),
	current_period_starts_at: z.string().nullish(),
	days_until_due: z.int(),
	default_invoice_template: responseDefaultInvoiceTemplate72.nullish(),
	default_tax_percent: z.number().nullish(),
	duration: z.object({ period: z.int(), period_unit: z.string() }).nullish(),
	enable_automatic_tax: z.boolean(),
	ends_at: z.string().nullish(),
	id: z.string().min(1),
	latest_invoice_id: z.string().nullish(),
	legal_entity_id: z.string().nullish(),
	linked_payment_account_id: z.string().nullish(),
	next_billing_at: z.string().nullish(),
	payment_options: responsePaymentOptions196.nullish(),
	payment_source_id: z.string().nullish(),
	recurring: z.object({ period: z.int(), period_unit: z.string() }),
	starts_at: z.string(),
	status: z.literal(['PENDING', 'IN_TRIAL', 'ACTIVE', 'UNPAID', 'CANCELLED']),
	trial_ends_at: z.string().nullish(),
	trial_starts_at: z.string().nullish(),
	updated_at: z.string(),
	trial_entitlement_ids: z.array(z.string()).nullish(),
});
const args116 = z.strictObject({ body: inputCreateSubscriptionBody195 });
const responseListSubscriptionsResult198 = z.object({
	items: z.array(responseCreateSubscriptionResult197),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args118 = z.strictObject({
	billing_customer_id: z.string().optional(),
	status: z.string().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	recurring_period: z.int().optional(),
	recurring_period_unit: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(1000).optional(),
});
const inputImmediateChargeOptions199 = z.strictObject({
	payment_behavior: z.literal(['ALLOW_UNPAID', 'ERROR_IF_UNPAID']).optional(),
	collection_method: z
		.literal(['AUTO_CHARGE', 'CHARGE_ON_CHECKOUT', 'OUT_OF_BAND'])
		.optional(),
	payment_source_id: z.string().optional(),
});
const inputItemsItem200 = z.strictObject({
	deleted: z.boolean().optional(),
	discounts: z.array(inputDiscountsItem52).optional(),
	id: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	price_id: z.string().optional(),
	proration_mode: z.literal(['NONE', 'PRORATED', 'ALL', 'CUSTOM']).optional(),
	quantity: z.int().min(1).optional(),
	rate_card_id: z.string().optional(),
	rate_card_version: z.int().optional(),
	tax_percent: z.number().min(0).max(100).optional(),
	proration_value: z.json().optional(),
	type: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).optional(),
	entitlement_ids: z.array(z.string()).optional(),
});
const inputUpdateSubscriptionBody201 = z.strictObject({
	billing_action: inputBillingAction146.optional(),
	cancel_at_period_end: z.boolean().optional(),
	collection_method: z
		.literal(['AUTO_CHARGE', 'CHARGE_ON_CHECKOUT', 'OUT_OF_BAND'])
		.optional(),
	days_until_due: z.int().min(0).optional(),
	default_invoice_template: z
		.strictObject({ invoice_memo: z.string().max(500).optional() })
		.optional(),
	default_proration_mode: z.literal(['NONE', 'PRORATED', 'ALL']).optional(),
	default_tax_percent: z.number().min(0).max(100).optional(),
	discounts: z.array(inputDiscountsItem143).max(1).optional(),
	duration: inputDuration59.optional(),
	enable_automatic_tax: z.boolean().optional(),
	ends_at: z.string().optional(),
	immediate_charge_options: inputImmediateChargeOptions199.optional(),
	items: z.array(inputItemsItem200).optional(),
	legal_entity_id: z.string().optional(),
	linked_payment_account_id: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payment_options: inputPaymentOptions194.optional(),
	payment_source_id: z.string().optional(),
	remaining_duration: inputDuration59.optional(),
	request_id: z.string().max(64),
	starts_at: z.string().optional(),
	trial_ends_at: z.string().optional(),
	proration_date: z.iso.datetime({ offset: true }).optional(),
	trial_entitlement_ids: z.array(z.string()).optional(),
});
const args119 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateSubscriptionBody201,
});
const inputSubscriptionsCancelBody202 = z.strictObject({
	proration_behavior: z.string(),
	request_id: z.string().max(64),
});
const args120 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSubscriptionsCancelBody202,
});
const responseRateCardVersion203 = z.object({
	created_at: z.string(),
	dimension_keys: z.array(z.string()),
	rate_card: responseCreateRateCardResult185,
	rate_card_id: z.string(),
	version: z.int(),
});
const responseRetrieveItemResult204 = z.object({
	applied_discounts: z.array(responseAppliedDiscountsItem137),
	created_at: z.string(),
	current_period_ends_at: z.string().nullish(),
	current_period_starts_at: z.string().nullish(),
	id: z.string().min(1),
	price: responsePrice156.nullish(),
	quantity: z.number().nullish(),
	rate_card_version: responseRateCardVersion203.nullish(),
	subscription_id: z.string(),
	tax_percent: z.number().nullish(),
	updated_at: z.string(),
	type: z.literal(['CHARGE', 'CREDIT_CONSUMPTION']).nullish(),
	entitlement_ids: z.array(z.string()).nullish(),
});
const responseSubscriptionsListItemsResult205 = z.object({
	items: z.array(responseRetrieveItemResult204),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const inputIngestBody206 = z.strictObject({
	billing_customer_id: z.string(),
	event_name: z.string().max(200),
	happened_at: z.iso.datetime({ offset: true }).optional(),
	merchant_event_id: z.string().max(64),
	properties: z.record(z.string(), z.string()),
});
const responseIngestResult207 = z.object({
	billing_customer_id: z.string(),
	event_name: z.string(),
	happened_at: z.string(),
	ingested_at: z.string(),
	merchant_event_id: z.string(),
	properties: z.record(z.string(), z.record(z.string(), z.json())),
	voided: z.boolean(),
	voided_at: z.string().nullish(),
});
const args123 = z.strictObject({ body: inputIngestBody206 });
const responseListCurrentResultItem208 = z
	.object({
		account_type: z.string().nullish(),
		available_amount: z.number().nullish(),
		currency: z.string().nullish(),
		pending_amount: z.number().nullish(),
		prepayment_amount: z.number().nullish(),
		reserved_amount: z.number().nullish(),
		total_amount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args124 = z.strictObject({
	account_type: z.string().optional(),
	'x-on-behalf-of': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const result124 = z.array(responseListCurrentResultItem208);
const responseItemsItem209 = z.object({
	account_type: z.string().nullish(),
	amount: z.number().nullish(),
	balance: z.number().nullish(),
	currency: z.string().nullish(),
	description: z.string().nullish(),
	fee: z.number().nullish(),
	id: z.string().min(1),
	posted_at: z.string().nullish(),
	reference: z.string().nullish(),
	source: z.string().nullish(),
	source_type: z.string().nullish(),
	transaction_type: z.string().nullish(),
});
const responseListHistoryResult210 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem209).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args125 = z.strictObject({
	account_type: z.string().optional(),
	currency: z.string().optional(),
	from_post_at: z.string().optional(),
	page: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	request_id: z.string().optional(),
	to_post_at: z.string().optional(),
	'x-on-behalf-of': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputCreateDepositBody211 = z.strictObject({
	amount: z.number(),
	currency: z.string(),
	deposit_type: z.literal(['DIRECT_DEBIT', 'FASTER_DIRECT_DEBIT']).optional(),
	funding_source_id: z.string(),
	reference: z.string().optional(),
	request_id: z.string(),
});
const responseProviderFailureDetails212 = z
	.object({
		code: z.string().nullish(),
		local_clearing_system: z.string().nullish(),
		message: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFailureDetails213 = z
	.object({
		code: z.string().nullish(),
		iso_code: z.string().nullish(),
		provider_failure_details: responseProviderFailureDetails212.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFee214 = z
	.object({ amount: z.number().nullish(), currency: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseDigitalWallet215 = z.object({
	account_name: z.string(),
	id_type: z.string().nullish(),
	id_value: z.string().nullish(),
	provider: z.string(),
});
const responseStablecoinWallet216 = z
	.object({ asset: z.string().nullish(), network: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responsePayer217 = z
	.object({
		country_code: z.string().nullish(),
		digital_wallet: responseDigitalWallet215.nullish(),
		name: z.string().nullish(),
		stablecoin_wallet: responseStablecoinWallet216.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseType218 = z.literal([
	'BANK_TRANSFER',
	'DIRECT_DEBIT',
	'DIGITAL_WALLET_TRANSFER',
	'AGGREGATE_FUNDS',
	'STABLECOIN_TRANSFER',
]);
const responseCreateDepositResult219 = z.object({
	amount: z.number().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	estimated_settled_at: z.string().nullish(),
	failure_details: responseFailureDetails213.nullish(),
	fee: responseFee214.nullish(),
	funding_source_id: z.string().nullish(),
	global_account_id: z.string().nullish(),
	id: z.string().min(1),
	payer: responsePayer217.nullish(),
	provider_transaction_id: z.string().nullish(),
	reference: z.string().nullish(),
	settled_at: z.string().nullish(),
	status: z.literal(['PENDING', 'SETTLED', 'REJECTED', 'REVERSED']).nullish(),
	type: responseType218.nullish(),
});
const args126 = z.strictObject({ body: inputCreateDepositBody211 });
const responseListDepositsResult220 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateDepositResult219).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus221 = z.literal([
	'NEW',
	'IN_REVIEW',
	'PENDING',
	'SETTLED',
	'REJECTED',
	'RETURNED',
]);
const responseRetrieveDirectDebitResult222 = z.object({
	amount: z.number(),
	created_at: z.string(),
	currency: z.string(),
	transaction_id: z.string(),
	global_account_id: z.string(),
	status: responseStatus221.nullish(),
	debtor_name: z.string().nullish(),
	statement_ref: z.string().nullish(),
	mandate_id: z.string().nullish(),
});
const args129 = z.strictObject({
	transaction_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListDirectDebitsResult223 = z.object({
	has_more: z.boolean(),
	items: z.array(responseRetrieveDirectDebitResult222),
});
const args130 = z.strictObject({
	from_created_date: z.string().optional(),
	to_created_date: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
});
const result131 = z.boolean();
const inputType224 = z.literal([
	'ACCOUNT_STATEMENT_REPORT',
	'BALANCE_ACTIVITY_REPORT',
	'ONLINE_PAYMENTS_TRANSACTION_REPORT',
	'SETTLEMENT_REPORT',
	'TRANSACTION_RECON_REPORT',
]);
const inputCreateFinancialReportBody225 = z.strictObject({
	additional_fields: z.array(z.string()).optional(),
	currencies: z.array(z.string()).optional(),
	file_format: z.literal(['CSV', 'EXCEL', 'PDF']),
	file_name: z.string().optional(),
	from_date: z.string(),
	report_options: z
		.strictObject({ include_reservations: z.boolean().optional() })
		.optional(),
	report_version: z.string().optional(),
	settlement_currencies: z.array(z.string()).optional(),
	statuses: z.array(z.string()).optional(),
	time_zone: z.string().optional(),
	to_date: z.string(),
	transaction_currencies: z.array(z.string()).optional(),
	transaction_types: z.array(z.string()).optional(),
	type: inputType224,
});
const responseReportParameters226 = z
	.object({
		currencies: z.array(z.string()).nullish(),
		from_date: z.string().nullish(),
		time_zone: z.string().nullish(),
		to_date: z.string().nullish(),
		transaction_types: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseType227 = z.literal([
	'ACCOUNT_STATEMENT_REPORT',
	'AGGREGATED_SETTLEMENT_REPORT',
	'BALANCE_ACTIVITY_REPORT',
	'ONLINE_PAYMENTS_TRANSACTION_REPORT',
	'SETTLEMENT_REPORT',
	'TRANSACTION_RECON_REPORT',
]);
const responseCreateFinancialReportResult228 = z.object({
	file_format: z.string().nullish(),
	file_name: z.string().nullish(),
	id: z.string().min(1),
	report_expires_at: z.string().nullish(),
	report_parameters: responseReportParameters226.nullish(),
	report_version: z.string().nullish(),
	status: z.literal(['COMPLETED', 'FAILED', 'PENDING']).nullish(),
	type: responseType227.nullish(),
});
const args132 = z.strictObject({ body: inputCreateFinancialReportBody225 });
const responseListFinancialReportsResult229 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateFinancialReportResult228).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args134 = z.strictObject({
	page_num: z.int().optional(),
	page_size: z.int().optional(),
});
const responseRetrieveFinancialTransactionResult230 = z.object({
	amount: z.number().nullish(),
	batch_id: z.string().nullish(),
	client_rate: z.number().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	currency_pair: z.string().nullish(),
	description: z.string().nullish(),
	estimated_settled_at: z.string().nullish(),
	fee: z.number().nullish(),
	funding_source_id: z.string().nullish(),
	id: z.string().min(1),
	net: z.number().nullish(),
	settled_at: z.string().nullish(),
	source_id: z.string().nullish(),
	source_type: z.string().nullish(),
	status: z.string().nullish(),
	transaction_type: z.string().nullish(),
});
const args135 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-on-behalf-of': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseListFinancialTransactionsResult231 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseRetrieveFinancialTransactionResult230).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args136 = z.strictObject({
	batch_id: z.string().optional(),
	currency: z.string().optional(),
	from_created_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	source_id: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
	'x-on-behalf-of': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputRequiredFeaturesItem232 = z.strictObject({
	currency: z.string(),
	transfer_method: z.string().optional(),
});
const inputCreateGlobalAccountBody233 = z.strictObject({
	alternate_account_identifiers: z
		.strictObject({ email: z.string().optional() })
		.optional(),
	country_code: z.string(),
	deposit_conversion_currency: z.string().optional(),
	nick_name: z.string().optional(),
	request_id: z.string(),
	required_features: z.array(inputRequiredFeaturesItem232),
});
const responseInstitution234 = z.object({
	branch_name: z.string().nullish(),
	city: z.string(),
	name: z.string(),
	zip_code: z.string().nullish(),
});
const responseRequiredFeaturesItem235 = z.object({
	currency: z.string(),
	transfer_method: z.string().nullish(),
});
const responseAliasTypes236 = z.array(
	z.literal(['EMAIL', 'PHONE_NUMBER', 'AUSTRALIAN_BUSINESS_NUMBER']),
);
const responseLocalClearingSystem237 = z.literal([
	'BANK_TRANSFER',
	'NPP',
	'OSKO',
	'DIRECT_ENTRY_TRANSFER',
	'BECS',
	'PAYTO',
	'EFT',
	'INTERAC',
	'SEPA',
	'SEPA_INSTANT',
	'TARGET2',
	'INTRADAGCLEARING',
	'KRONOS2',
	'STRAKSCLEARING',
	'BACS',
	'CHAPS',
	'FASTER_PAYMENTS',
	'ACH',
	'FPS',
	'RTGS',
	'ATM_PRIMA',
	'BI_FAST',
	'IPI',
	'SKN',
	'ZENGIN',
	'HOFINET',
	'SPEI',
	'DUITNOW',
	'GIRO',
	'RENTAS',
	'ELIXIR',
	'EXPRESS_ELIXIR',
	'SORBNET',
	'FAST',
	'FEDWIRE',
	'FEDNOW',
	'ZAHAV',
	'MASAV',
	'NAPAS',
	'CITAD',
	'TED',
	'PIX',
	'RTP',
	'INSTAPAY',
	'PESONET',
]);
const responseType238 = z.literal([
	'ach',
	'bsb',
	'sort_code',
	'bank_code',
	'branch_code',
	'fedwire',
	'fedNow',
	'rtp',
	'transit_number',
	'institution_number',
	'swift',
	'citad_bank_code',
	'cnpj',
]);
const responseSupportedFeaturesItem239 = z.object({
	alias_types: responseAliasTypes236.nullish(),
	currency: z.string(),
	local_clearing_system: responseLocalClearingSystem237.nullish(),
	routing_codes: z.array(
		z.object({ type: responseType238, value: z.string() }),
	),
	transfer_method: z.literal(['LOCAL', 'SWIFT']).nullish(),
	type: z.literal(['DEPOSIT', 'DIRECT_DEBIT']),
});
const responseCreateGlobalAccountResult240 = z.object({
	account_name: z.string(),
	account_type: z
		.literal(['Checking', 'Saving', 'Current', 'Payment'])
		.nullish(),
	alternate_account_identifiers: z.object({}).nullish(),
	country_code: z.string(),
	deposit_conversion_currency: z.string().nullish(),
	id: z.string().min(1),
	institution: responseInstitution234,
	nick_name: z.string().nullish(),
	request_id: z.string().nullish(),
	required_features: z.array(responseRequiredFeaturesItem235),
	status: z.string(),
	supported_features: z.array(responseSupportedFeaturesItem239),
	swift_code: z.string().nullish(),
});
const args137 = z.strictObject({ body: inputCreateGlobalAccountBody233 });
const responseRetrieveGlobalAccountResult241 = z.object({
	account_name: z.string(),
	account_type: z
		.literal(['Checking', 'Saving', 'Current', 'Payment'])
		.nullish(),
	alternate_account_identifiers: z.object({}).nullish(),
	close_reason: z.string().nullish(),
	country_code: z.string(),
	deposit_conversion_currency: z.string().nullish(),
	failure_reason: z.string().nullish(),
	id: z.string().min(1),
	institution: responseInstitution234,
	nick_name: z.string().nullish(),
	request_id: z.string().nullish(),
	required_features: z.array(responseRequiredFeaturesItem235),
	status: z.literal(['ACTIVE', 'CLOSED', 'PROCESSING', 'FAILED']),
	supported_features: z.array(responseSupportedFeaturesItem239),
	swift_code: z.string().nullish(),
});
const responseListGlobalAccountResult242 = z
	.object({
		items: z.array(responseRetrieveGlobalAccountResult241).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args139 = z.strictObject({
	country_code: z.string().optional(),
	from_created_at: z.string().optional(),
	nick_name: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
	'required_features.currency': z.string().optional(),
	status: z.string().optional(),
	'supported_features.currency': z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputUpdateGlobalAccountBody243 = z.strictObject({
	alternate_account_identifiers: z
		.strictObject({ email: z.string().optional() })
		.optional(),
	deposit_conversion_currency: z.string().optional(),
	nick_name: z.string(),
});
const args140 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateGlobalAccountBody243,
});
const inputAliasesCreateBody244 = z.strictObject({
	local_clearing_system: z.string(),
	request_id: z.string(),
	type: z.string(),
	value: z.string(),
});
const responseType245 = z.literal([
	'submit_verification_code',
	'request_new_verification_code',
	'complete_port',
]);
const responseNextAction246 = z.object({
	expires_at: z.string().nullish(),
	remaining_attempts: z.int().nullish(),
	type: responseType245,
});
const responseStatus247 = z.literal([
	'REQUIRES_ACTION',
	'PROCESSING',
	'ACTIVE',
	'PORT_INITIATED',
	'PORTED',
	'CANCELLATION_REQUESTED',
	'CANCELLED',
	'FAILED',
	'SUSPENSION_REQUESTED',
	'SUSPENDED',
]);
const responseAliasesCreateResult248 = z.object({
	global_account_id: z.string(),
	id: z.string().min(1),
	local_clearing_system: z.literal(['NPP']),
	next_action: responseNextAction246.nullish(),
	reason: z.string().nullish(),
	request_id: z.string(),
	status: responseStatus247,
	type: z.literal(['EMAIL', 'PHONE_NUMBER', 'AUSTRALIAN_BUSINESS_NUMBER']),
	value: z.string(),
});
const args142 = z.strictObject({
	global_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputAliasesCreateBody244,
});
const args143 = z.strictObject({
	global_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListAliasesResult249 = z
	.object({
		items: z.array(responseAliasesCreateResult248).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args144 = z.strictObject({
	from_created_at: z.string().optional(),
	global_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.string().optional(),
	page_size: z.int().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const args146 = z.strictObject({
	global_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ code: z.string() }),
});
const responseGlobalAccountRetrieveMandateResult250 = z.object({
	created_at: z.string(),
	creditor_name: z.string(),
	currency: z.string(),
	debtor_name: z.string(),
	global_account_id: z.string(),
	id: z.string().min(1),
	payment_scheme: z.string(),
	setup_time: z.string(),
	status: z.string(),
});
const responseListMandatesResult251 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseGlobalAccountRetrieveMandateResult250).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args150 = z.strictObject({
	from_created_at: z.string().optional(),
	global_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const responsePayerCountry252 = z.literal([
	'UNDEFINED',
	'AC',
	'AD',
	'AE',
	'AF',
	'AG',
	'AI',
	'AL',
	'AM',
	'AN',
	'AO',
	'AQ',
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
	'BU',
	'BV',
	'BW',
	'BY',
	'BZ',
	'CA',
	'CC',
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
	'CP',
	'CR',
	'CS',
	'CU',
	'CV',
	'CW',
	'CX',
	'CY',
	'CZ',
	'DE',
	'DG',
	'DJ',
	'DK',
	'DM',
	'DO',
	'DZ',
	'EA',
	'EC',
	'EE',
	'EG',
	'EH',
	'ER',
	'ES',
	'ET',
	'EU',
	'EZ',
	'FI',
	'FJ',
	'FK',
	'FM',
	'FO',
	'FR',
	'FX',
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
	'HT',
	'HU',
	'IC',
	'ID',
	'IE',
	'IL',
	'IM',
	'IN',
	'IO',
	'IQ',
	'IR',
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
	'KP',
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
	'MH',
	'MK',
	'ML',
	'MM',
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
	'NI',
	'NL',
	'NO',
	'NP',
	'NR',
	'NT',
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
	'RU',
	'RW',
	'SA',
	'SB',
	'SC',
	'SD',
	'SE',
	'SF',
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
	'SU',
	'SV',
	'SX',
	'SY',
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
	'TP',
	'TR',
	'TT',
	'TV',
	'TW',
	'TZ',
	'UA',
	'UG',
	'UK',
	'UM',
	'US',
	'UY',
	'UZ',
	'VA',
	'VC',
	'VE',
	'VG',
	'VI',
	'VN',
	'VU',
	'WF',
	'WS',
	'XI',
	'XU',
	'XK',
	'YE',
	'YT',
	'YU',
	'ZA',
	'ZM',
	'ZR',
	'ZW',
]);
const responseItemsItem253 = z.object({
	amount: z.number(),
	create_time: z.string().nullish(),
	currency: z.string(),
	description: z.string().nullish(),
	fee_amount: z.number().nullish(),
	fee_currency: z.string().nullish(),
	id: z.string().min(1).nullish(),
	payer_country: responsePayerCountry252.nullish(),
	payer_name: z.string().nullish(),
	status: z.literal(['PENDING', 'SETTLED', 'REJECTED', 'CANCELLED']).nullish(),
	type: z.literal(['DEBIT', 'CREDIT']).nullish(),
});
const responseGlobalAccountListTransactionsResult254 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem253).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args152 = z.strictObject({
	from_created_at: z.string().optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	to_created_at: z.string().optional(),
});
const inputCurrency255 = z.literal([
	'UNDEFINED',
	'AED',
	'AFN',
	'ALL',
	'AMD',
	'ANG',
	'AOA',
	'ARS',
	'AUD',
	'AWG',
	'AZN',
	'BAM',
	'BBD',
	'BDT',
	'BGN',
	'BHD',
	'BIF',
	'BMD',
	'BND',
	'BOB',
	'BOV',
	'BRL',
	'BSD',
	'BTN',
	'BWP',
	'BYN',
	'BYR',
	'BZD',
	'CAD',
	'CDF',
	'CHE',
	'CHF',
	'CHW',
	'CLF',
	'CLP',
	'CNY',
	'COP',
	'COU',
	'CRC',
	'CUC',
	'CUP',
	'CVE',
	'CZK',
	'DJF',
	'DKK',
	'DOP',
	'DZD',
	'EGP',
	'ERN',
	'ETB',
	'EUR',
	'FJD',
	'FKP',
	'GBP',
	'GEL',
	'GHS',
	'GIP',
	'GMD',
	'GNF',
	'GTQ',
	'GYD',
	'HKD',
	'HNL',
	'HRK',
	'HTG',
	'HUF',
	'IDR',
	'ILS',
	'INR',
	'IQD',
	'IRR',
	'ISK',
	'JMD',
	'JOD',
	'JPY',
	'KES',
	'KGS',
	'KHR',
	'KMF',
	'KPW',
	'KRW',
	'KWD',
	'KYD',
	'KZT',
	'LAK',
	'LBP',
	'LKR',
	'LRD',
	'LSL',
	'LTL',
	'LYD',
	'MAD',
	'MDL',
	'MGA',
	'MKD',
	'MMK',
	'MNT',
	'MOP',
	'MRO',
	'MRU',
	'MUR',
	'MVR',
	'MWK',
	'MXN',
	'MXV',
	'MYR',
	'MZN',
	'NAD',
	'NGN',
	'NIO',
	'NOK',
	'NPR',
	'NZD',
	'OMR',
	'PAB',
	'PEN',
	'PGK',
	'PHP',
	'PKR',
	'PLN',
	'PYG',
	'QAR',
	'RON',
	'RSD',
	'RUB',
	'RUR',
	'RWF',
	'SAR',
	'SBD',
	'SCR',
	'SDG',
	'SEK',
	'SGD',
	'SHP',
	'SLL',
	'SOS',
	'SRD',
	'SSP',
	'STD',
	'STN',
	'SVC',
	'SYP',
	'SZL',
	'THB',
	'TJS',
	'TMT',
	'TND',
	'TOP',
	'TRY',
	'TTD',
	'TWD',
	'TZS',
	'UAH',
	'UGX',
	'USD',
	'USN',
	'USS',
	'UYI',
	'UYU',
	'UZS',
	'VEF',
	'VES',
	'VND',
	'VUV',
	'WST',
	'XAF',
	'XAG',
	'XAU',
	'XBA',
	'XBB',
	'XBC',
	'XBD',
	'XCD',
	'XDR',
	'XOF',
	'XPD',
	'XPF',
	'XPT',
	'XSU',
	'XTS',
	'XUA',
	'XXX',
	'YER',
	'ZAR',
	'ZMW',
	'ZWL',
]);
const inputAuBank256 = z.strictObject({
	account_name: z.string(),
	account_number: z.string(),
	bsb: z.string(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
});
const inputAccountIdentifierType257 = z.literal([
	'EMAIL_ADDRESS',
	'PHONE_NUMBER',
	'ABN',
	'ACN',
	'ARBN',
	'ARSN',
	'ORGANISATION_IDENTIFIER',
]);
const inputAuPayid258 = z.strictObject({
	account_identifier_type: inputAccountIdentifierType257,
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	payid: z.string(),
});
const inputCaBank259 = z.strictObject({
	account_name: z.string().optional(),
	account_number: z.string().optional(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	institution_number: z.string().optional(),
	transit_number: z.string().optional(),
});
const inputEuBank260 = z.strictObject({
	account_name: z.string(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	iban: z.string(),
});
const inputGbBank261 = z.strictObject({
	account_name: z.string(),
	account_number: z.string().optional(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	sort_code: z.string().optional(),
});
const inputHkBank262 = z.strictObject({
	account_name: z.string(),
	account_number: z.string(),
	bank_code: z.string(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
});
const inputSchedule263 = z.strictObject({
	period: z.int(),
	period_unit: z.literal(['DAY', 'WEEK', 'MONTH', 'YEAR']),
});
const inputControls264 = z.strictObject({
	amount_type: z.literal(['VARIABLE', 'FIXED']).optional(),
	end_date: z.string().optional(),
	fixed_amount_per_transaction: z.number().optional(),
	max_amount_per_transaction: z.number().optional(),
	schedule: inputSchedule263.optional(),
});
const inputType265 = z.literal([
	'HK_ID',
	'PASSPORT',
	'BUSINESS_REGISTRATION_NUMBER',
	'CERTIFICATE_OF_INCORPORATION_NUMBER',
	'OTHERS',
	'NRIC',
	'FIN',
	'UEN',
]);
const inputType266 = z.literal([
	'AU_BECS_DEBIT',
	'US_ACH_DEBIT',
	'US_FEDWIRE_DEBIT',
	'GB_BACS_DEBIT',
	'EU_SEPA_DEBIT',
	'CA_EFT_DEBIT',
	'HK_FPS_DEBIT',
	'SG_EGIRO_DEBIT',
	'AU_PAYTO_DEBIT',
	'NZ_BECS_DEBIT',
]);
const inputMandate267 = z.strictObject({
	controls: inputControls264.optional(),
	email: z.string().optional(),
	identification_document: z
		.strictObject({ type: inputType265, value: z.string() })
		.optional(),
	preferred_reference: z.string().optional(),
	reuse_mandate_reference: z.string().optional(),
	signatory: z.string().optional(),
	type: inputType266,
	version: z.string().optional(),
});
const inputNzBank268 = z.strictObject({
	account_name: z.string(),
	account_number: z.string(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
});
const inputAccount269 = z.strictObject({
	id: z.string(),
	mask: z.string(),
	name: z.string(),
});
const inputPlaid270 = z.strictObject({
	account: inputAccount269,
	institution: z.strictObject({ id: z.string(), name: z.string() }),
	public_token: z.string(),
});
const inputPreferredVerificationType271 = z.literal([
	'MICRO_DEPOSIT',
	'PLATFORM_ENDORSEMENT',
	'PLAID',
	'TRUELAYER',
	'EGIRO',
	'MANDATE',
	'BASIQ',
]);
const inputSgBank272 = z.strictObject({
	account_name: z.string(),
	account_number: z.string(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	swift_code: z.string(),
});
const inputType273 = z.literal([
	'AU_BANK',
	'NZ_BANK',
	'US_BANK',
	'GB_BANK',
	'EU_BANK',
	'HK_BANK',
	'SG_BANK',
	'CA_BANK',
	'AU_PAYID',
]);
const inputUsBank274 = z.strictObject({
	account_name: z.string().optional(),
	account_number: z.string().optional(),
	account_type: z.literal(['CHECKING', 'SAVINGS']).optional(),
	ach: z.string().optional(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	fedwire: z.string().optional(),
});
const inputCreateLinkedAccountBody275 = z.strictObject({
	account_owner_identifier: z.string().optional(),
	au_bank: inputAuBank256.optional(),
	au_payid: inputAuPayid258.optional(),
	ca_bank: inputCaBank259.optional(),
	egiro: z
		.strictObject({ auth_id: z.int(), auth_reference: z.string() })
		.optional(),
	eu_bank: inputEuBank260.optional(),
	gb_bank: inputGbBank261.optional(),
	hk_bank: inputHkBank262.optional(),
	mandate: inputMandate267.optional(),
	nz_bank: inputNzBank268.optional(),
	plaid: inputPlaid270.optional(),
	preferred_verification_type: inputPreferredVerificationType271.optional(),
	request_id: z.string(),
	sg_bank: inputSgBank272.optional(),
	truelayer: z.strictObject({ code: z.string(), state: z.int() }).optional(),
	type: inputType273,
	us_bank: inputUsBank274.optional(),
});
const responseAuBank276 = z.object({
	account_name: z.string(),
	bsb: z.string(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
});
const responseAuPayid277 = z.object({
	account_identifier_type: inputAccountIdentifierType257,
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	payid: z.string(),
});
const responseCaBank278 = z.object({
	account_name: z.string().nullish(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	institution_number: z.string().nullish(),
	transit_number: z.string().nullish(),
});
const responseCapabilities279 = z
	.object({
		balance_check: z.boolean().nullish(),
		direct_debit_deposit: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEuBank280 = z.object({
	account_name: z.string(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	swift_code: z.string(),
});
const responseGbBank281 = z.object({
	account_name: z.string(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
});
const responseCandidateAccountsItem282 = z
	.object({
		account_identity: z.string().nullish(),
		bank_country_code: responsePayerCountry252.nullish(),
		currency: inputCurrency255.nullish(),
		entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']).nullish(),
		financial_institution_name: z.string().nullish(),
		name: z.string().nullish(),
		number: z.string().nullish(),
		type: z.literal(['PLAID', 'TRUELAYER', 'EGIRO', 'BASIQ']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseType283 = z.literal([
	'verify_micro_deposits',
	'confirm_account',
	'auth',
	'update_mandate',
	'external_authorize',
	'external_unsuspend_mandate',
]);
const responseNextAction284 = z.object({
	candidate_accounts: z.array(responseCandidateAccountsItem282).nullish(),
	micro_deposit_count: z.int(),
	remaining_attempts: z.int(),
	type: responseType283,
	verification_type: z.literal(['PLAID', 'TRUELAYER', 'EGIRO', 'BASIQ']),
});
const responseStatus285 = z.literal([
	'REQUIRES_ACTION',
	'PROCESSING',
	'SUCCEEDED',
	'FAILED',
	'SUSPENDED',
]);
const responseUsBank286 = z.object({
	account_name: z.string().nullish(),
	account_type: z.literal(['CHECKING', 'SAVINGS']).nullish(),
	ach: z.string().nullish(),
	currency: inputCurrency255,
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	fedwire: z.string().nullish(),
});
const responseCreateLinkedAccountResult287 = z.object({
	au_bank: responseAuBank276.nullish(),
	au_payid: responseAuPayid277.nullish(),
	ca_bank: responseCaBank278.nullish(),
	capabilities: responseCapabilities279.nullish(),
	eu_bank: responseEuBank280.nullish(),
	failure_details: responseFailureDetails213.nullish(),
	gb_bank: responseGbBank281.nullish(),
	hk_bank: responseGbBank281.nullish(),
	id: z.string().min(1),
	next_action: responseNextAction284.nullish(),
	nz_bank: responseGbBank281.nullish(),
	reason: z.string().nullish(),
	sg_bank: responseEuBank280.nullish(),
	status: responseStatus285,
	supported_currencies: z.array(inputCurrency255),
	type: inputType273,
	us_bank: responseUsBank286.nullish(),
});
const args153 = z.strictObject({ body: inputCreateLinkedAccountBody275 });
const responseListLinkedAccountsResult288 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateLinkedAccountResult287).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args155 = z.strictObject({
	country_code: z.string().optional(),
	from_created_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputEgiro289 = z.strictObject({
	entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']),
	redirect_url: z.string(),
	reference: z.string(),
	swift_code: z.string(),
});
const inputPlaid290 = z.strictObject({
	client_name: z.string(),
	country_code: z.string(),
	language: z.string().optional(),
	link_customization_name: z.string().optional(),
	redirect_url: z.string().optional(),
});
const inputTruelayer291 = z.strictObject({
	country_code: z.string(),
	provider_id: z.string(),
	redirect_url: z.string(),
});
const inputAuthBody292 = z.strictObject({
	egiro: inputEgiro289.optional(),
	plaid: inputPlaid290.optional(),
	truelayer: inputTruelayer291.optional(),
	type: z.literal(['PLAID', 'TRUELAYER', 'EGIRO', 'BASIQ']),
});
const responseAuthResult293 = z
	.object({
		truelayer: z.object({}).nullish(),
		type: z.literal(['PLAID', 'TRUELAYER', 'EGIRO', 'BASIQ']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args156 = z.strictObject({ body: inputAuthBody292 });
const args157 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputAuthBody292,
});
const args158 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ amounts: z.array(z.number()) }),
});
const responseItemsItem294 = z
	.object({
		available_amount: z.number().nullish(),
		currency: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseListBalancesResult295 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem294).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args161 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ account_identity: z.string() }),
});
const result161 = z.record(z.string(), z.json());
const inputCompleteAuthBody296 = z.strictObject({
	auth_id: z.string().optional(),
	auth_reference: z.string().optional(),
	code: z.string().optional(),
	state: z.int().optional(),
	type: z.literal(['PLAID', 'TRUELAYER', 'EGIRO', 'BASIQ']),
});
const args162 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCompleteAuthBody296,
});
const responseControls297 = z
	.object({
		amount_type: z.literal(['VARIABLE', 'FIXED']).nullish(),
		end_date: z.string().nullish(),
		fixed_amount_per_transaction: z.number().nullish(),
		max_amount_per_transaction: z.number().nullish(),
		schedule: responseValidityDuration129.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseLinkedAccountsRetrieveMandateResult298 = z.object({
	accepted_at: z.string(),
	controls: responseControls297.nullish(),
	reference: z.string().nullish(),
	signatory: z.string(),
	status: z.literal(['PROCESSING', 'ACTIVE', 'INACTIVE']),
	type: inputType266,
	version: z.string(),
});
const args164 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputMandate267,
});
const responseRetrieveSettlementResult299 = z
	.object({
		amount: z.number().nullish(),
		created_at: z.string().nullish(),
		currency: z.string().nullish(),
		estimated_settled_at: z.string().nullish(),
		fee: z.number().nullish(),
		settlement_id: z.string().nullish(),
		settled_at: z.string().nullish(),
		status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseListSettlementResult300 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseRetrieveSettlementResult299).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args166 = z.strictObject({
	currency: z.string(),
	from_settled_at: z.string(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	status: z.string(),
	to_settled_at: z.string(),
});
const responseListReportResult301 = z
	.object({
		created_at: z.string().nullish(),
		settlement_id: z.string().nullish(),
		report_status: z.literal(['READY', 'IN_PROGRESS']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args167 = z.strictObject({
	file_format: z.string().optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseEligibleBinsItem302 = z.object({
	number: z.string(),
	interchange_percentages: z.array(z.string()),
	supported_form_factors: z.array(z.literal(['VIRTUAL', 'PHYSICAL'])),
});
const responseRetrieveCardProfileResult303 = z.object({
	id: z.string().min(1),
	program_type: z.string(),
	program_brand: z.string(),
	eligible_bins: z.array(responseEligibleBinsItem302).nullish(),
});
const responseListCardProfilesResult304 = z.object({
	items: z.array(responseRetrieveCardProfileResult303),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args169 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().optional(),
});
const responseConversionDetails305 = z
	.object({
		from_currency: z.string().nullish(),
		rate: z.number().nullish(),
		to_currency: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFeeDetailsItem306 = z
	.object({
		amount: z.number().nullish(),
		currency: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAdditionalMerchantInfo307 = z
	.object({
		merchant_brand_category_id: z.int().nullish(),
		merchant_brand_id: z.string().nullish(),
		merchant_brand_name: z.string().nullish(),
		merchant_brand_subcategory_id: z.int().nullish(),
		merchant_logo_url: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseMerchant308 = z
	.object({
		additional_merchant_info: responseAdditionalMerchantInfo307.nullish(),
		category_code: z.string().nullish(),
		city: z.string().nullish(),
		country: z.string().nullish(),
		identifier: z.string().nullish(),
		name: z.string().nullish(),
		postcode: z.string().nullish(),
		state: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRiskDetails309 = z
	.object({
		risk_actions_performed: z.array(z.string()).nullish(),
		risk_factors: z.array(z.string()).nullish(),
		three_dsecure_outcome: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrieveCardTransactionEventResult310 = z.object({
	acquiring_institution_identifier: z.string().nullish(),
	auth_code: z.string().nullish(),
	billing_amount: z.number().nullish(),
	billing_currency: z.string().nullish(),
	card_id: z.string().nullish(),
	card_transaction_id: z.string().nullish(),
	conversion_details: responseConversionDetails305.nullish(),
	created_at: z.string().nullish(),
	expiry_date: z.string().nullish(),
	failure_reason: z.string().nullish(),
	fee_details: z.array(responseFeeDetailsItem306).nullish(),
	id: z.string().min(1),
	lifecycle_id: z.string().nullish(),
	masked_card_number: z.string().nullish(),
	merchant: responseMerchant308.nullish(),
	network_transaction_id: z.string().nullish(),
	pos_entry_mode: z.string().nullish(),
	process_result: z.string().nullish(),
	retrieval_ref: z.string().nullish(),
	risk_details: responseRiskDetails309.nullish(),
	subtype: z.string().nullish(),
	transaction_amount: z.number().nullish(),
	transaction_category: z.string().nullish(),
	transaction_currency: z.string().nullish(),
	transacted_at: z.string().nullish(),
	type: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inputType311 = z.literal([
	'AUTHORIZATION',
	'CLEARING',
	'REVERSAL_AUTH',
	'UNKNOWN',
]);
const responseListCardTransactionEventsResult312 = z.object({
	items: z.array(responseRetrieveCardTransactionEventResult310),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args171 = z.strictObject({
	billing_currency: z.string().optional(),
	card_id: z.uuid().optional(),
	card_transaction_id: z.uuid().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	lifecycle_id: z.uuid().optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	type: inputType311.optional(),
});
const responseBillingAmountsItem313 = z
	.object({
		currency: z.string().nullish(),
		total_authorized: z.number().nullish(),
		total_credited: z.number().nullish(),
		total_debited: z.number().nullish(),
		total_declined: z.number().nullish(),
		total_expired: z.number().nullish(),
		total_pending: z.number().nullish(),
		total_reversed: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrieveLifecyclesResult314 = z.object({
	billing_amounts: z.array(responseBillingAmountsItem313).nullish(),
	card_id: z.string().nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	updated_at: z.string().nullish(),
});
const responseListLifecyclesResult315 = z.object({
	items: z.array(responseRetrieveLifecyclesResult314),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args173 = z.strictObject({
	card_id: z.uuid().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
});
const responseRetrieveCardTransactionResult316 = z.object({
	billing_amounts: responseBillingAmountsItem313.nullish(),
	card_id: z.string().nullish(),
	created_at: z.string().nullish(),
	expiry_date: z.string().nullish(),
	failure_reason: z.string().nullish(),
	fee_details: z.array(responseFeeDetailsItem306).nullish(),
	fund_direction: z.string().nullish(),
	id: z.string().min(1),
	lifecycle_id: z.string().nullish(),
	masked_card_number: z.string().nullish(),
	merchant: responseMerchant308.nullish(),
	status: z.string().nullish(),
	transaction_amounts: responseBillingAmountsItem313.nullish(),
	updated_at: z.string().nullish(),
});
const inputStatus317 = z.literal([
	'AUTHORIZED',
	'CLEARED',
	'DECLINED',
	'EXPIRED',
	'REVERSED',
	'VERIFIED',
	'UNKNOWN',
]);
const responseListCardTransactionsResult318 = z.object({
	items: z.array(responseRetrieveCardTransactionResult316),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args175 = z.strictObject({
	billing_currency: z.string().optional(),
	card_id: z.uuid().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	lifecycle_id: z.uuid().optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
	status: inputStatus317.optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
});
const inputAddress319 = z.strictObject({
	city: z.string(),
	country: z.string(),
	line1: z.string(),
	line2: z.string().optional(),
	postcode: z.string(),
	state: z.string().optional(),
});
const inputBusinessIdentifiersItem320 = z.strictObject({
	country_code: z.string().optional(),
	number: z.string().optional(),
	type: z.literal(['BRN', 'EIN', 'SSN', 'VAT']).optional(),
});
const inputEmployersItem321 = z.strictObject({
	business_identifiers: z.array(inputBusinessIdentifiersItem320).optional(),
	business_name: z.string().optional(),
});
const inputIdentification322 = z.strictObject({
	country: z.string(),
	document_back_file_id: z.string().optional(),
	document_front_file_id: z.string().optional(),
	expiry_date: z.iso.date(),
	gender: z.literal(['M', 'F']).optional(),
	number: z.string(),
	state: z.string().optional(),
	type: z.literal(['PASSPORT', 'DRIVERS_LICENSE', 'ID_CARD']),
});
const inputName323 = z.strictObject({
	first_name: z.string(),
	last_name: z.string(),
	middle_name: z.string().optional(),
	title: z.string().optional(),
});
const inputIndividual324 = z.strictObject({
	address: inputAddress319,
	cardholder_agreement_terms_consent_obtained: z.string().optional(),
	date_of_birth: z.iso.date(),
	employers: z.array(inputEmployersItem321).optional(),
	express_consent_obtained: z.string(),
	identification: inputIdentification322.optional(),
	name: inputName323,
	nationality: z.string().optional(),
	paperless_notification_consent_obtained: z.string().optional(),
	privacy_policy_terms_consent_obtained: z.string().optional(),
	tax_identification_number: z.string().optional(),
});
const inputCreateCardholderBody325 = z.strictObject({
	email: z.string(),
	individual: inputIndividual324,
	mobile_number: z.string().optional(),
	postal_address: inputAddress319.optional(),
	type: z.string(),
});
const responseBusinessIdentifiersItem326 = z
	.object({
		country_code: z.string().nullish(),
		number: z.string().nullish(),
		type: z.literal(['BRN', 'EIN', 'SSN', 'VAT']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEmployersItem327 = z
	.object({
		business_identifiers: z.array(responseBusinessIdentifiersItem326).nullish(),
		business_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseName328 = z
	.object({ middle_name: z.string().nullish(), title: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseIndividual329 = z.object({
	employers: z.array(responseEmployersItem327).nullish(),
	name: responseName328,
});
const responsePostalAddress330 = z.object({
	city: z.string(),
	country: z.string(),
	line1: z.string(),
	line2: z.string().nullish(),
	postcode: z.string(),
	state: z.string().nullish(),
});
const responseCreateCardholderResult331 = z
	.object({
		cardholder_id: z.string().nullish(),
		individual: responseIndividual329.nullish(),
		postal_address: responsePostalAddress330.nullish(),
		status: z
			.literal(['INCOMPLETE', 'PENDING', 'READY', 'DISABLED', 'DELETED'])
			.nullish(),
		type: z.literal(['INDIVIDUAL', 'DELEGATE']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args176 = z.strictObject({ body: inputCreateCardholderBody325 });
const responseListCardholdersResult332 = z.object({
	has_more: z.boolean(),
	items: z.array(responseCreateCardholderResult331),
});
const args178 = z.strictObject({
	cardholder_status: z
		.literal(['PENDING', 'READY', 'DISABLED', 'INCOMPLETE'])
		.optional(),
	email: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
});
const inputUpdateCardholderBody333 = z.strictObject({
	individual: inputIndividual324.optional(),
	mobile_number: z.string().optional(),
	postal_address: inputAddress319.optional(),
	type: z.string().optional(),
});
const args179 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCardholderBody333,
});
const responseDeleteCardholderResult334 = z
	.object({
		cardholder_id: z.string().nullish(),
		deleted: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const inputAlertSettings335 = z.strictObject({
	low_remaining_transaction_limit: z
		.strictObject({ enabled: z.boolean(), percent: z.int() })
		.optional(),
});
const inputAllowedMerchantBrands336 = z.strictObject({
	categories: z.array(z.string()).optional(),
	ids: z.array(z.uuid()).optional(),
	subcategories: z.array(z.string()).optional(),
});
const inputBlockedTransactionUsagesItem337 = z.strictObject({
	transaction_scope: z.string().optional(),
	usage_scope: z.string().optional(),
});
const inputCashWithdrawalLimits338 = z.array(
	z.strictObject({ amount: z.number(), interval: z.string() }),
);
const inputTransactionLimits339 = z.strictObject({
	cash_withdrawal_limits: inputCashWithdrawalLimits338.optional(),
	currency: z.string().optional(),
	limits: inputCashWithdrawalLimits338,
});
const inputAuthorizationControls340 = z.strictObject({
	active_from: z.string().optional(),
	active_to: z.string().optional(),
	allowed_currencies: z.array(z.string()).optional(),
	allowed_merchant_brands: inputAllowedMerchantBrands336.optional(),
	allowed_merchant_categories: z.array(z.string()).optional(),
	allowed_merchant_countries: z.array(z.string()).optional(),
	allowed_transaction_count: z.literal(['SINGLE', 'MULTIPLE']),
	blocked_transaction_usages: z
		.array(inputBlockedTransactionUsagesItem337)
		.optional(),
	transaction_limits: inputTransactionLimits339,
});
const inputDeliveryDetails341 = z.strictObject({
	mobile_number: z.string().optional(),
	preferred_delivery_mode: z.string().optional(),
});
const inputProgram342 = z.strictObject({
	bin: z.string().optional(),
	card_profile_id: z.uuid().optional(),
	interchange_percent: z.string().optional(),
	purpose: z.string(),
	sub_type: z.string().optional(),
	type: z.string().optional(),
});
const inputCreateCardBody343 = z.strictObject({
	activate_on_issue: z.boolean().optional(),
	auto_close_date: z.iso.date().optional(),
	additional_cardholder_ids: z.array(z.uuid()).optional(),
	alert_settings: inputAlertSettings335.optional(),
	authorization_controls: inputAuthorizationControls340,
	brand: z.string().optional(),
	cardholder_id: z.uuid(),
	client_data: z.string().optional(),
	created_by: z.string(),
	delivery_details: inputDeliveryDetails341.optional(),
	form_factor: z.string(),
	funding_source_id: z.uuid().optional(),
	is_personalized: z.boolean(),
	metadata: z.record(z.string(), z.string()).optional(),
	nick_name: z.string().optional(),
	note: z.string().optional(),
	postal_address: inputAddress319.optional(),
	program: inputProgram342,
	purpose: z.string().optional(),
	request_id: z.string(),
});
const responseAlertSettings344 = z
	.object({
		low_remaining_transaction_limit: z
			.object({ enabled: z.boolean(), percent: z.int() })
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCardStatus345 = z.literal([
	'PENDING',
	'FAILED',
	'INACTIVE',
	'ACTIVE',
	'LOST',
	'STOLEN',
	'CLOSED',
	'BLOCKED',
	'EXPIRED',
	'UNKNOWN',
]);
const responseAllCardVersionsItem346 = z
	.object({
		card_status: responseCardStatus345.nullish(),
		card_version: z.int().nullish(),
		created_at: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAllowedMerchantBrands347 = z
	.object({
		categories: z.array(z.string()).nullish(),
		ids: z.array(z.string()).nullish(),
		subcategories: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBlockedTransactionUsagesItem348 = z
	.object({
		transaction_scope: z.string().nullish(),
		usage_scope: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTransactionLimits349 = z.object({
	cash_withdrawal_limits: z
		.array(z.object({ amount: z.number(), interval: z.string() }))
		.nullish(),
	currency: z.string().nullish(),
	limits: z.array(z.object({ amount: z.number(), interval: z.string() })),
});
const responseAuthorizationControls350 = z.object({
	active_from: z.string().nullish(),
	active_to: z.string().nullish(),
	allowed_currencies: z.array(z.string()).nullish(),
	allowed_merchant_brands: responseAllowedMerchantBrands347.nullish(),
	allowed_merchant_categories: z.array(z.string()).nullish(),
	allowed_merchant_countries: z.array(z.string()).nullish(),
	allowed_transaction_count: z.literal(['SINGLE', 'MULTIPLE']),
	blocked_transaction_usages: z
		.array(responseBlockedTransactionUsagesItem348)
		.nullish(),
	transaction_limits: responseTransactionLimits349,
});
const responseDeliveryVendor351 = z.literal([
	'UNKNOWN',
	'AU_POST',
	'EMS',
	'HK_POST',
	'CITY_LINK',
	'DHL',
	'CN_POST',
	'PL_POST',
	'USPS',
	'FEDEX',
]);
const responseStatus352 = z.literal([
	'PENDING',
	'PRINTED',
	'FAILED_TO_PRINT',
	'DISPATCHED',
	'IN_TRANSIT',
	'OUT_FOR_DELIVERY',
	'DELIVERED',
	'DELIVERY_FAILED',
	'DELIVERY_DELAYED',
	'UNKNOWN',
]);
const responseDeliveryDetails353 = z
	.object({
		delivery_mode: z.literal(['MAIL', 'EXPRESS', 'UNKNOWN']).nullish(),
		delivery_vendor: responseDeliveryVendor351.nullish(),
		preferred_delivery_mode: z
			.literal(['MAIL', 'EXPRESS', 'UNKNOWN'])
			.nullish(),
		status: responseStatus352.nullish(),
		status_description: z.string().nullish(),
		tracked: z.boolean().nullish(),
		tracking_link: z.string().nullish(),
		tracking_number: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePrimaryContactDetails354 = z
	.object({ full_name: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseType355 = z.literal([
	'UNKNOWN',
	'DEBIT',
	'PREPAID',
	'CREDIT',
	'DEFERRED_DEBIT',
]);
const responseProgram356 = z
	.object({
		card_profile_id: z.string().nullish(),
		interchange_percent: z.string().nullish(),
		purpose: z.literal(['CONSUMER', 'COMMERCIAL']).nullish(),
		sub_type: z
			.literal(['GOOD_FUNDS_CREDIT', 'B2B_TRAVEL', 'UNKNOWN'])
			.nullish(),
		type: responseType355.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePurpose357 = z.literal([
	'SUBSCRIPTIONS',
	'OFFICE_SUPPLIES',
	'MARKETING_EXPENSES',
	'TRAVEL_EXPENSES',
	'CLIENT_EXPENSES',
	'TEAM_EXPENSES',
	'ONLINE_PURCHASING',
	'BUSINESS_EXPENSES',
	'OTHER',
]);
const responseCreateCardResult358 = z
	.object({
		activate_on_issue: z.boolean().nullish(),
		auto_close_date: z.string().nullish(),
		additional_cardholder_ids: z.array(z.string()).nullish(),
		alert_settings: responseAlertSettings344.nullish(),
		all_card_versions: z.array(responseAllCardVersionsItem346).nullish(),
		authorization_controls: responseAuthorizationControls350.nullish(),
		brand: z.string().nullish(),
		card_id: z.string().nullish(),
		card_status: responseCardStatus345.nullish(),
		card_version: z.int().nullish(),
		cardholder_id: z.string().nullish(),
		client_data: z.string().nullish(),
		created_at: z.string().nullish(),
		created_by: z.string().nullish(),
		delivery_details: responseDeliveryDetails353.nullish(),
		form_factor: z.literal(['PHYSICAL', 'VIRTUAL']).nullish(),
		funding_source_id: z.string().nullish(),
		is_personalized: z.boolean().nullish(),
		name_on_card: z.string().nullish(),
		nick_name: z.string().nullish(),
		note: z.string().nullish(),
		postal_address: responsePostalAddress330.nullish(),
		primary_contact_details: responsePrimaryContactDetails354.nullish(),
		program: responseProgram356.nullish(),
		purpose: responsePurpose357.nullish(),
		request_id: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args181 = z.strictObject({ body: inputCreateCardBody343 });
const responseItemsItem359 = z.object({
	additional_cardholder_ids: z.array(z.string()).nullish(),
	brand: z.string(),
	card_id: z.string(),
	card_status: responseCardStatus345,
	cardholder_id: z.string().nullish(),
	created_at: z.string(),
	nick_name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseListCardsResult360 = z.object({
	has_more: z.boolean(),
	items: z.array(responseItemsItem359),
});
const args183 = z.strictObject({
	card_status: responseCardStatus345.optional(),
	cardholder_id: z.uuid().optional(),
	from_created_at: z.string().optional(),
	from_updated_at: z.string().optional(),
	nick_name: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	to_created_at: z.string().optional(),
	to_updated_at: z.string().optional(),
});
const inputTransactionLimits361 = z.strictObject({
	cash_withdrawal_limits: inputCashWithdrawalLimits338,
	currency: z.string().optional(),
	limits: inputCashWithdrawalLimits338,
});
const inputAuthorizationControls362 = z.strictObject({
	active_from: z.string().optional(),
	active_to: z.string().optional(),
	allowed_currencies: z.array(z.string()).optional(),
	allowed_merchant_brands: inputAllowedMerchantBrands336.optional(),
	allowed_merchant_categories: z.array(z.string()).optional(),
	allowed_merchant_countries: z.array(z.string()).optional(),
	blocked_transaction_usages: z
		.array(inputBlockedTransactionUsagesItem337)
		.optional(),
	transaction_limits: inputTransactionLimits361.optional(),
});
const inputUpdateCardBody363 = z.strictObject({
	additional_cardholder_ids: z.array(z.uuid()).optional(),
	alert_settings: inputAlertSettings335.optional(),
	authorization_controls: inputAuthorizationControls362.optional(),
	auto_close_date: z.iso.date().optional(),
	card_status: z.string().optional(),
	cardholder_id: z.uuid().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	nick_name: z.string().optional(),
	purpose: z.string().optional(),
});
const args184 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCardBody363,
});
const responseCashWithdrawalLimitsItem364 = z.object({
	amount: z.number(),
	interval: z.string(),
	remaining: z.number(),
});
const responseListLimitsResult365 = z
	.object({
		cash_withdrawal_limits: z
			.array(responseCashWithdrawalLimitsItem364)
			.nullish(),
		currency: z.string().nullish(),
		limits: z.array(responseCashWithdrawalLimitsItem364).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRemoteAuthSettings366 = z
	.object({
		created_at: z.string().nullish(),
		default_action: z.literal(['AUTHORIZED', 'DECLINED']).nullish(),
		enabled: z.boolean().nullish(),
		updated_at: z.string().nullish(),
		version: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseMethodsItem367 = z
	.object({ name: z.string().nullish(), path: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseRemoteCallConfig368 = z
	.object({ methods: z.array(responseMethodsItem367).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseRemoteProvisioningConfig369 = z
	.object({
		default_action: z
			.literal(['UNKNOWN', 'CONDITIONAL_APPROVAL', 'GENERIC_DECLINE'])
			.nullish(),
		enabled: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePerTransactionLimitsItem370 = z
	.object({
		currency: z.string().nullish(),
		default: z.number().nullish(),
		maximum: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSpendingLimitSettings371 = z
	.object({
		per_transaction_limits: z
			.array(responsePerTransactionLimitsItem370)
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseListConfigResult372 = z.object({
	blocked_transaction_usages: z
		.array(responseBlockedTransactionUsagesItem348)
		.nullish(),
	enable_auto_conversion: z.boolean(),
	primary_currency: z.string(),
	remote_auth_settings: responseRemoteAuthSettings366.nullish(),
	remote_call_config: responseRemoteCallConfig368.nullish(),
	remote_provisioning_config: responseRemoteProvisioningConfig369.nullish(),
	spending_limit_settings: responseSpendingLimitSettings371,
});
const args186 = z.strictObject({});
const inputRemoteAuth373 = z.strictObject({
	default_action: z.string().optional(),
	enabled: z.boolean().optional(),
	new_shared_secret: z.boolean().optional(),
	url: z.string().optional(),
	version: z.int().optional(),
});
const inputMethodsItem374 = z.strictObject({
	name: z.string().optional(),
	path: z.string().optional(),
});
const inputRemoteCallConfig375 = z.strictObject({
	methods: z.array(inputMethodsItem374).optional(),
	url: z.string().optional(),
});
const inputRemoteProvisioningConfig376 = z.strictObject({
	default_action: z
		.literal(['UNKNOWN', 'CONDITIONAL_APPROVAL', 'GENERIC_DECLINE'])
		.optional(),
	enabled: z.boolean().optional(),
});
const inputUpdateConfigBody377 = z.strictObject({
	enable_auto_conversion: z.boolean().optional(),
	primary_currency: z.string().optional(),
	remote_auth: inputRemoteAuth373.optional(),
	remote_call_config: inputRemoteCallConfig375.optional(),
	remote_provisioning_config: inputRemoteProvisioningConfig376.optional(),
});
const args187 = z.strictObject({ body: inputUpdateConfigBody377 });
const responseRetrieveMerchantBrandResult378 = z.object({
	id: z.string().min(1),
	logo_url: z.string().nullish(),
	name: z.string().nullish(),
});
const responseListMerchantBrandsResult379 = z.object({
	items: z.array(responseRetrieveMerchantBrandResult378),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args189 = z.strictObject({
	name: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
});
const inputAdditionalInfo380 = z.strictObject({
	actual_delivery_date: z.string().optional(),
	attempted_return_date: z.string().optional(),
	card_charge_permission_withdrawn_date: z.string().optional(),
	expected_delivery_date: z.string().optional(),
	order_cancellation_date: z.string().optional(),
	returned_date: z.string().optional(),
});
const inputReason381 = z.literal([
	'SUSPECTED_FRAUD',
	'UNAUTHORIZED_TRANSACTION',
	'DUPLICATED_TRANSACTION',
	'PAID_BY_OTHER_MEANS',
	'GOODS_SERVICE_NOT_AS_DESCRIBED',
	'GOODS_DAMAGED',
	'GOODS_SERVICE_NOT_RECEIVED',
	'REFUND_UNPROCESSED',
	'GOODS_SERVICE_CANCELED',
	'RECURRING_CANCELED',
	'OTHER',
]);
const inputCreateTransactionDisputeBody382 = z.strictObject({
	additional_info: inputAdditionalInfo380.optional(),
	amount: z.number().optional(),
	card_transaction_event_id: z.uuid(),
	evidence_files: z.array(z.string()).optional(),
	notes: z.string().optional(),
	reason: inputReason381.optional(),
	reference: z.string().optional(),
});
const responseAdditionalInfo383 = z
	.object({
		actual_delivery_date: z.string().nullish(),
		attempted_return_date: z.string().nullish(),
		card_charge_permission_withdrawn_date: z.string().nullish(),
		expected_delivery_date: z.string().nullish(),
		order_cancellation_date: z.string().nullish(),
		returned_date: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDetailedStatus384 = z.literal([
	'DISPUTE_FILED',
	'PRE_ARB_RECEIVED',
	'PRE_ARB_DECLINED_BY_ISSUER',
	'ARBITRATION_RECEIVED',
	'DISPUTE_DECLINED',
	'PRE_ARB_DELIVERED',
	'PRE_ARB_DECLINED_BY_ACQUIRER',
	'ARB_DELIVERED',
	'WON',
	'LOST',
]);
const responseStatus385 = z.literal([
	'DRAFT',
	'EXPIRED',
	'SUBMITTED',
	'REJECTED',
	'CANCELED',
	'IN_PROGRESS',
	'WON',
	'LOST',
]);
const responseUpdateHistoryItem386 = z
	.object({
		evidence_files: z.array(z.string()).nullish(),
		note: z.string().nullish(),
		updated_at: z.string().nullish(),
		updated_by: z.literal(['CUSTOMER', 'AIRWALLEX']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateTransactionDisputeResult387 = z.object({
	additional_info: responseAdditionalInfo383.nullish(),
	amount: z.number().nullish(),
	card_transaction_event_id: z.string().nullish(),
	created_at: z.string().nullish(),
	detailed_status: responseDetailedStatus384.nullish(),
	id: z.string().min(1),
	notes: z.string().nullish(),
	reason: inputReason381.nullish(),
	reference: z.string().nullish(),
	status: responseStatus385.nullish(),
	update_history: z.array(responseUpdateHistoryItem386).nullish(),
	updated_at: z.string().nullish(),
	updated_by: z.literal(['CUSTOMER', 'AIRWALLEX']).nullish(),
});
const args190 = z.strictObject({ body: inputCreateTransactionDisputeBody382 });
const responseListTransactionDisputesResult388 = z
	.object({
		items: z.array(responseCreateTransactionDisputeResult387).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args192 = z.strictObject({
	card_transaction_event_id: z.uuid().optional(),
	card_transaction_id: z.uuid().optional(),
	detailed_status: responseDetailedStatus384.optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	from_updated_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
	reason: inputReason381.optional(),
	reference: z.string().optional(),
	status: responseStatus385.optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	to_updated_at: z.iso.datetime({ offset: true }).optional(),
	updated_by: z.literal(['CUSTOMER', 'AIRWALLEX']).optional(),
});
const inputUpdateTransactionDisputeBody389 = z.strictObject({
	additional_info: inputAdditionalInfo380.optional(),
	amount: z.number().optional(),
	evidence_files: z.array(z.string()).optional(),
	notes: z.string().optional(),
	reason: inputReason381.optional(),
	request_id: z.uuid(),
});
const args193 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateTransactionDisputeBody389,
});
const inputCreditLimitsItem390 = z.strictObject({
	currency: z.string().optional(),
	limit: z.number().optional(),
});
const inputBorrowerSettings391 = z.strictObject({
	activation_status: z.literal(['ACTIVE', 'INACTIVE']).optional(),
	credit_limits: z.array(inputCreditLimitsItem390).optional(),
});
const inputCreateBorrowerBody392 = z.strictObject({
	account_id: z.string(),
	borrower_type: z.literal(['CREDIT']),
	credit: z
		.strictObject({ borrower_settings: inputBorrowerSettings391 })
		.optional(),
	request_id: z.string(),
});
const responseBalancesItem393 = z
	.object({
		available_amount: z.number().nullish(),
		available_credit: z.number().nullish(),
		currency: z.string().nullish(),
		reserved_amount: z.number().nullish(),
		utilized_credit: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreditLimitsItem394 = z
	.object({ currency: z.string().nullish(), limit: z.number().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseBorrowerSettings395 = z
	.object({
		activation_status: z.literal(['ACTIVE', 'INACTIVE']).nullish(),
		credit_limits: z.array(responseCreditLimitsItem394).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCredit396 = z
	.object({ borrower_settings: responseBorrowerSettings395.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateBorrowerResult397 = z.object({
	account_id: z.string().nullish(),
	balances: z.array(responseBalancesItem393).nullish(),
	borrower_type: z.literal(['CREDIT']).nullish(),
	credit: responseCredit396.nullish(),
	id: z.string().min(1),
});
const args196 = z.strictObject({
	lender_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreateBorrowerBody392,
});
const responseListBorrowerResult398 = z
	.object({
		hasMore: z.boolean().nullish(),
		items: z.array(responseCreateBorrowerResult397).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args197 = z.strictObject({
	activation_statuses: z.array(z.string()).optional(),
	borrower_account_ids: z.array(z.string()).optional(),
	lender_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
});
const args198 = z.strictObject({
	borrower_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	lender_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBorrowerBody399 = z.strictObject({
	credit: z
		.strictObject({ borrower_settings: inputBorrowerSettings391 })
		.optional(),
	request_id: z.string(),
});
const args199 = z.strictObject({
	borrower_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	lender_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBorrowerBody399,
});
const responseBalancesItem400 = z
	.object({
		available_amount: z.number().nullish(),
		currency: z.string().nullish(),
		reserved_amount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseLendingSettings401 = z
	.object({
		activation_status: z.literal(['ACTIVE', 'INACTIVE']).nullish(),
		lending_limits: z.array(responseCreditLimitsItem394).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseLendingStatisticsItem402 = z
	.object({
		currency: z.string().nullish(),
		limit_allocated: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrieveLenderResult403 = z.object({
	account_id: z.string().nullish(),
	balances: z.array(responseBalancesItem400).nullish(),
	id: z.string().min(1),
	lending_settings: responseLendingSettings401.nullish(),
	lending_statistics: z.array(responseLendingStatisticsItem402).nullish(),
});
const args200 = z.strictObject({
	lender_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseItemsItem404 = z.object({
	id: z.string().min(1),
	business_name: z.string(),
	business_name_english: z.string().nullish(),
});
const responseListBusinessesResult405 = z.object({
	items: z.array(responseItemsItem404),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args201 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
});
const responseItemsItem406 = z.object({
	id: z.string().min(1),
	field_key: z.string(),
	value: z.string(),
});
const responseListUserFieldValuesResult407 = z.object({
	items: z.array(responseItemsItem406),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args203 = z.strictObject({
	field_key: z.string().optional(),
	value: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
});
const result205 = z.object({ id: z.string().min(1), deleted: z.boolean() });
const args206 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ value: z.string() }),
});
const args207 = z.strictObject({
	body: z.strictObject({ value: z.string(), field_key: z.string() }),
});
const inputStatusItem408 = z.literal([
	'READY_TO_INVITE',
	'INVITED',
	'INVITE_EXPIRED',
	'INVITE_REJECTED',
	'ACTIVE',
	'SUSPENDED',
	'REMOVED',
]);
const responseItemsItem409 = z.object({
	id: z.string().min(1),
	profile: z.object({}),
	display_name: z.string(),
	status: inputStatusItem408,
	business_id: z.string(),
	manager_user_id: z.string().nullish(),
	user_fields: z.record(z.string(), z.string()).nullish(),
	invitation_expires_at: z.string().nullish(),
	updated_at: z.string(),
});
const responseListUsersResult410 = z.object({
	items: z.array(responseItemsItem409),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args208 = z.strictObject({
	status: z.array(inputStatusItem408).optional(),
	business_id: z.string().optional(),
	profile: z.strictObject({ email: z.string().optional() }).optional(),
	user_fields: z.record(z.string(), z.string()).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
});
const inputUpdateUserBody411 = z.strictObject({
	display_name: z.string().optional(),
	business_id: z.string().optional(),
	manager_user_id: z.string().nullable().optional(),
	user_fields: z.record(z.string(), z.string().nullable()).optional(),
});
const args214 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateUserBody411,
});
const inputSendUserInvitationBody412 = z.strictObject({
	profile: z.strictObject({ email: z.string() }),
	display_name: z.string(),
	business_id: z.string(),
	manager_user_id: z.string().optional(),
	user_fields: z.record(z.string(), z.string()).optional(),
});
const args215 = z.strictObject({ body: inputSendUserInvitationBody412 });
const responseDelayed413 = z
	.object({ delay_in_days: z.int().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseDelayedRolling414 = z
	.object({
		delay_in_days: z.int().nullish(),
		rolling_percentage: z.number().nullish(),
		rolling_window_in_days: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRolling415 = z
	.object({
		rolling_percentage: z.number().nullish(),
		rolling_window_in_days: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrieveReservePlanResult416 = z
	.object({
		delayed: responseDelayed413.nullish(),
		delayed_rolling: responseDelayedRolling414.nullish(),
		rolling: responseRolling415.nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseItemsItem417 = z
	.object({
		active: z.boolean().nullish(),
		flows: z.array(z.string()).nullish(),
		name: z.string().nullish(),
		transaction_currencies: z.array(z.string()).nullish(),
		transaction_mode: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseListPaymentMethodTypesResult418 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem417).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args217 = z.strictObject({
	active: z.boolean().optional(),
	country_code: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	transaction_currency: z.string().optional(),
	transaction_mode: z.string().optional(),
});
const responseResources419 = z
	.object({ logo_url: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseItemsItem420 = z.object({
	bank_name: z.string(),
	display_name: z.string(),
	resources: responseResources419,
});
const responseListBanksResult421 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem420).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args218 = z.strictObject({
	country_code: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	payment_method_type: z.string(),
});
const responseListApplepayRegisteredDomainsResult422 = z
	.object({ items: z.array(z.string()).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const args219 = z.strictObject({
	'x-on-behalf-of': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const args220 = z.strictObject({
	'x-on-behalf-of': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ items: z.array(z.string()) }),
});
const inputApplepayRegisteredDomainsRemoveItemsBody423 = z.strictObject({
	items: z.array(z.string()),
	reason: z.string().optional(),
});
const args221 = z.strictObject({
	'x-on-behalf-of': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputApplepayRegisteredDomainsRemoveItemsBody423,
});
const inputCreateConversionQuoteBody424 = z.strictObject({
	merchant_currency: z.string(),
	request_id: z.string(),
	shopper_currency: z.string(),
	validity_period: z.literal(['HR_1', 'HR_24']).optional(),
});
const responseCreateConversionQuoteResult425 = z.object({
	conversion_rate: z.number().nullish(),
	created_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	id: z.string().min(1),
	merchant_currency: z.string().nullish(),
	shopper_currency: z.string().nullish(),
	status: z.string().nullish(),
	validity_period: z.string().nullish(),
});
const args223 = z.strictObject({ body: inputCreateConversionQuoteBody424 });
const responseAppliedToPayment426 = z
	.object({
		amount: z.number().nullish(),
		currency: z.string().nullish(),
		customer_balance_transaction_id: z.string().nullish(),
		payment_attempt_id: z.string().nullish(),
		payment_intent_amount: z.number().nullish(),
		payment_intent_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBankTransferInstructions427 = z
	.object({
		account_name: z.string().nullish(),
		bank_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePayer428 = z
	.object({
		account_name: z.string().nullish(),
		bank_name: z.string().nullish(),
		customer_id: z.string().nullish(),
		payer_email: z.string().nullish(),
		payer_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBankTransfer429 = z
	.object({
		amount: z.number().nullish(),
		bank_transfer_instructions: responseBankTransferInstructions427.nullish(),
		currency: z.string().nullish(),
		payer: responsePayer428.nullish(),
		received_at: z.string().nullish(),
		status: z
			.literal(['RECEIVED', 'PENDING_REVIEW', 'FAILED', 'SUCCEEDED'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRemitter430 = z
	.object({
		account_name: z.string().nullish(),
		bank_reference: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBankTransferReversal431 = z
	.object({
		amount: z.number().nullish(),
		beneficiary: responseBankTransferInstructions427.nullish(),
		currency: z.string().nullish(),
		customer_balance_transaction_id: z.string().nullish(),
		failure_code: z.string().nullish(),
		failure_reason: z.string().nullish(),
		payment_attempt_id: z.string().nullish(),
		payment_intent_id: z.string().nullish(),
		refund_id: z.string().nullish(),
		remitter: responseRemitter430.nullish(),
		reversal_fee: z.number().nullish(),
		reversal_reason: z.string().nullish(),
		status: z
			.literal(['CREATED', 'PENDING_REVIEW', 'FAILED', 'SUCCEEDED'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseType432 = z.literal([
	'bank_transfer',
	'bank_transfer_reversal',
	'applied_to_payment',
]);
const responseRetrieveCustomerBalanceTransactionResult433 = z.object({
	applied_to_payment: responseAppliedToPayment426.nullish(),
	bank_transfer: responseBankTransfer429.nullish(),
	bank_transfer_reversal: responseBankTransferReversal431.nullish(),
	created_at: z.string(),
	id: z.string().min(1),
	type: responseType432,
	updated_at: z.string().nullish(),
});
const inputCreateCustomerBody434 = z.strictObject({
	address: inputAddress78.optional(),
	business_name: z.string().optional(),
	email: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	merchant_customer_id: z.string(),
	metadata: z.record(z.string(), z.string()).optional(),
	phone_number: z.string().optional(),
	request_id: z.string(),
});
const responseCreateCustomerResult435 = z.object({
	business_name: z.string().nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	merchant_customer_id: z.string().nullish(),
	request_id: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args226 = z.strictObject({ body: inputCreateCustomerBody434 });
const responseListCustomersResult436 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateCustomerResult435).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args228 = z.strictObject({
	from_created_at: z.string().optional(),
	merchant_customer_id: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	to_created_at: z.string().optional(),
});
const inputUpdateCustomerBody437 = z.strictObject({
	address: inputAddress78.optional(),
	business_name: z.string().optional(),
	email: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	merchant_customer_id: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	phone_number: z.string().optional(),
	request_id: z.string(),
});
const args229 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCustomerBody437,
});
const inputCustomsDetails438 = z.strictObject({
	customs_code: z.string(),
	merchant_customs_name: z.string(),
	merchant_customs_number: z.string(),
});
const inputShopperDetails439 = z.strictObject({
	shopper_id: z.string(),
	shopper_name: z.string(),
});
const inputSubOrder440 = z.strictObject({
	amount: z.number(),
	currency: z.string(),
	order_number: z.string(),
	provider_order_id: z.string().optional(),
	shipping_fee: z.number(),
});
const inputCreateCustomsDeclarationBody441 = z.strictObject({
	customs_details: inputCustomsDetails438,
	payment_intent_id: z.string(),
	request_id: z.string(),
	shopper_details: inputShopperDetails439.optional(),
	sub_order: inputSubOrder440.optional(),
});
const responseCustomsDetails442 = z.object({
	customs_code: z.string(),
	merchant_customs_name: z.string(),
	merchant_customs_number: z.string(),
});
const responseSubOrder443 = z.object({
	amount: z.number(),
	currency: z.string(),
	order_number: z.string(),
	provider_order_id: z.string().nullish(),
	shipping_fee: z.number(),
});
const responseCreateCustomsDeclarationResult444 = z.object({
	awx_request_id: z.string().nullish(),
	created_at: z.string().nullish(),
	customs_details: responseCustomsDetails442.nullish(),
	customs_status_message: z.string().nullish(),
	id: z.string().min(1),
	payment_method_type: z.string().nullish(),
	provider_transaction_id: z.string().nullish(),
	request_id: z.string().nullish(),
	shopper_identity_check_result: z.string().nullish(),
	status: z.string().nullish(),
	sub_order: responseSubOrder443.nullish(),
	updated_at: z.string().nullish(),
	verification_department_code: z.string().nullish(),
	verification_department_transaction_id: z.string().nullish(),
});
const args230 = z.strictObject({ body: inputCreateCustomsDeclarationBody441 });
const inputUpdateCustomsDeclarationBody445 = z.strictObject({
	customs_code: z.string().optional(),
	merchant_customs_name: z.string().optional(),
	merchant_customs_number: z.string().optional(),
	request_id: z.string(),
	shopper_details: inputShopperDetails439.optional(),
	sub_order_amount: z.number().optional(),
});
const args232 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCustomsDeclarationBody445,
});
const args233 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ request_id: z.string() }),
});
const inputCreateFundsSplitReversalBody446 = z.strictObject({
	amount: z.string(),
	funds_split_id: z.string(),
	metadata: z.record(z.string(), z.json()).optional(),
	request_id: z.string(),
});
const responseCreateFundsSplitReversalResult447 = z.object({
	amount: z.number().nullish(),
	created_at: z.string().nullish(),
	funds_split_id: z.string().nullish(),
	id: z.string().min(1),
	request_id: z.string().nullish(),
	status: z.string().nullish(),
});
const args234 = z.strictObject({
	'x-on-behalf-of': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateFundsSplitReversalBody446,
});
const responseListFundsSplitReversalsResult448 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateFundsSplitReversalResult447).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args236 = z.strictObject({
	funds_split_id: z.string(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
});
const inputCreateFundsSplitBody449 = z.strictObject({
	amount: z.string(),
	auto_release: z.boolean().optional(),
	destination: z.string(),
	metadata: z.record(z.string(), z.json()).optional(),
	request_id: z.string(),
	source_id: z.string(),
	source_type: z.string(),
});
const responseCreateFundsSplitResult450 = z.object({
	amount: z.string().nullish(),
	auto_release: z.boolean().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	destination: z.string().nullish(),
	id: z.string().min(1),
	request_id: z.string().nullish(),
	source_id: z.string().nullish(),
	source_type: z.string().nullish(),
	status: z.string().nullish(),
});
const args237 = z.strictObject({
	'x-on-behalf-of': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateFundsSplitBody449,
});
const responseListFundsSplitsResult451 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateFundsSplitResult450).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args239 = z.strictObject({
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	source_id: z.string(),
	source_type: z.string(),
});
const responseFulfillmentItem452 = z.object({
	id: z.string().min(1),
	line_item_ids: z.array(z.string()),
	selected_destination_id: z.string(),
	selected_option_id: z.string(),
	type: z.string(),
});
const responseAgenticPaymentData453 = z
	.object({ fulfillment: z.array(responseFulfillmentItem452).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseFailureDetails454 = z
	.object({
		code: z.string().nullish(),
		details: z.record(z.string(), z.json()).nullish(),
		message: z.string().nullish(),
		trace_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCard455 = z
	.object({
		authorization_type: z.string().nullish(),
		auto_capture: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentMethodOptions456 = z
	.object({ card: responseCard455.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrievePaymentAttemptResult457 = z.object({
	acquirer_reference_number: z.string().nullish(),
	agentic_payment_data: responseAgenticPaymentData453.nullish(),
	amount: z.number().nullish(),
	authorization_code: z.string().nullish(),
	captured_amount: z.number().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	dcc_data: responseFee214.nullish(),
	failure_code: z.string().nullish(),
	failure_details: responseFailureDetails454.nullish(),
	id: z.string().min(1),
	merchant_advice_code: z.string().nullish(),
	merchant_order_id: z.string().nullish(),
	payment_consent_id: z.string().nullish(),
	payment_intent_id: z.string().nullish(),
	payment_method_options: responsePaymentMethodOptions456.nullish(),
	payment_method_transaction_id: z.string().nullish(),
	provider_original_response_code: z.string().nullish(),
	provider_original_response_description: z.string().nullish(),
	provider_transaction_id: z.string().nullish(),
	refunded_amount: z.number().nullish(),
	settle_via: z.string().nullish(),
	status: z.string().nullish(),
	terminal_id: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseListPaymentAttemptsResult458 = z
	.object({
		has_more: z.boolean().nullish(),
		page_before: z.string().nullable().nullish(),
		page_after: z.string().nullable().nullish(),
		items: z.array(responseRetrievePaymentAttemptResult457).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args242 = z.strictObject({
	currency: z.string().optional(),
	from_created_at: z.string().optional(),
	page: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	payment_intent_id: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputPaymentSchedule459 = z.strictObject({
	period: z.int().optional(),
	period_unit: z.string().optional(),
});
const inputTermsOfUse460 = z.strictObject({
	billing_cycle_charge_day: z.int().optional(),
	billing_cycle_charge_month: z.int().min(1).max(12).optional(),
	end_date: z.string().optional(),
	first_payment_amount: z.number().optional(),
	fixed_payment_amount: z.number().optional(),
	max_payment_amount: z.number().optional(),
	min_payment_amount: z.number().optional(),
	payment_amount_type: z.string(),
	payment_currency: z.string().optional(),
	payment_schedule: inputPaymentSchedule459.optional(),
	start_date: z.string().optional(),
	total_billing_cycles: z.int().optional(),
});
const inputCreatePaymentConsentBody461 = z.strictObject({
	connected_account_id: z.string().optional(),
	customer_id: z.string(),
	merchant_trigger_reason: z
		.literal(['installments', 'scheduled', 'unscheduled'])
		.optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	next_triggered_by: z.literal(['customer', 'merchant']),
	request_id: z.string(),
	terms_of_use: inputTermsOfUse460.optional(),
});
const responseFailureReason462 = z
	.object({
		code: z.string().nullish(),
		details: z.record(z.string(), z.json()).nullish(),
		message: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBacsDirectDebit463 = z
	.object({
		ddi_reference: z.string().nullish(),
		service_user_number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSepaDirectDebit464 = z
	.object({
		creditor_identifier: z.string().nullish(),
		reference: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseMandate465 = z
	.object({
		accepted_at: z.string().nullish(),
		bacs_direct_debit: responseBacsDirectDebit463.nullish(),
		sepa_direct_debit: responseSepaDirectDebit464.nullish(),
		type: z.string().nullish(),
		version: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseNextAction466 = z
	.object({
		content_type: z.string().nullish(),
		data: z.record(z.string(), z.json()).nullish(),
		fallback_url: z.string().nullish(),
		method: z.string().nullish(),
		micro_deposit_count: z.int().nullish(),
		package_name: z.string().nullish(),
		qrcode: z.string().nullish(),
		remaining_attempts: z.int().nullish(),
		stage: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentSchedule467 = z
	.object({ period: z.int().nullish(), period_unit: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseTermsOfUse468 = z.object({
	billing_cycle_charge_day: z.int().nullish(),
	billing_cycle_charge_month: z.int().nullish(),
	end_date: z.string().nullish(),
	first_payment_amount: z.number().nullish(),
	fixed_payment_amount: z.number().nullish(),
	max_payment_amount: z.number().nullish(),
	min_payment_amount: z.number().nullish(),
	payment_amount_type: z.string(),
	payment_currency: z.string().nullish(),
	payment_schedule: responsePaymentSchedule467.nullish(),
	start_date: z.string().nullish(),
	total_billing_cycles: z.int().nullish(),
});
const responseCreatePaymentConsentResult469 = z.object({
	connected_account_id: z.string().nullish(),
	created_at: z.string(),
	customer_id: z.string(),
	disable_reason: z.string().nullish(),
	failure_reason: responseFailureReason462.nullish(),
	id: z.string().min(1),
	initial_payment_intent_id: z.string().nullish(),
	mandate: responseMandate465.nullish(),
	merchant_trigger_reason: z.string().nullish(),
	next_action: responseNextAction466.nullish(),
	next_triggered_by: z.string(),
	request_id: z.string(),
	status: z.string(),
	terms_of_use: responseTermsOfUse468.nullish(),
	updated_at: z.string(),
});
const args243 = z.strictObject({ body: inputCreatePaymentConsentBody461 });
const responseListPaymentConsentsResult470 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreatePaymentConsentResult469).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args245 = z.strictObject({
	customer_id: z.string().optional(),
	from_created_at: z.string().optional(),
	merchant_trigger_reason: z.string().optional(),
	next_triggered_by: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	payment_method_id: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputUpdatePaymentConsentBody471 = z.strictObject({
	metadata: z.record(z.string(), z.json()).optional(),
	request_id: z.string(),
});
const args246 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdatePaymentConsentBody471,
});
const inputBrowser472 = z.strictObject({
	java_enabled: z.boolean().optional(),
	javascript_enabled: z.boolean().optional(),
	user_agent: z.string().optional(),
});
const inputLocation473 = z.strictObject({
	lat: z.string().optional(),
	lon: z.string().optional(),
});
const inputMobile474 = z.strictObject({
	device_model: z.string().optional(),
	os_type: z.string().optional(),
	os_version: z.string().optional(),
});
const inputDeviceData475 = z.strictObject({
	accept_header: z.string().optional(),
	browser: inputBrowser472.optional(),
	device_id: z.string().optional(),
	ip_address: z.string().optional(),
	language: z.string().optional(),
	location: inputLocation473.optional(),
	mobile: inputMobile474.optional(),
	screen_color_depth: z.int().optional(),
	screen_height: z.int().optional(),
	screen_width: z.int().optional(),
	timezone: z.string().optional(),
});
const inputAchDirectDebit476 = z.strictObject({
	aba_routing_number: z.string().optional(),
	account_number: z.string().optional(),
	business_account: z.boolean().optional(),
	mandate_version: z.string().optional(),
	owner_email: z.string().optional(),
	owner_name: z.string().optional(),
	verification_method: z.string().optional(),
});
const inputAlipaycn477 = z.strictObject({
	flow: z.string(),
	os_type: z.string().optional(),
});
const inputBilling478 = z.strictObject({
	address: inputAddress78.optional(),
	email: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputEmv479 = z.strictObject({
	emv_data: z.string(),
	encrypted_pin_data: z.string().optional(),
});
const inputThreeDs480 = z.strictObject({
	eci_indicator: z.string().optional(),
	online_payment_cryptogram: z.string(),
});
const inputAuthenticationMethod481 = z.strictObject({
	emv: inputEmv479.optional(),
	three_ds: inputThreeDs480.optional(),
	type: z.string(),
});
const inputTokenizedCard482 = z.strictObject({
	authentication_method: inputAuthenticationMethod481.optional(),
	device_manufacturer_identifier: z.string().optional(),
	expiry_month: z.string(),
	expiry_year: z.string(),
	name: z.string().optional(),
	number: z.string(),
});
const inputApplepay483 = z.strictObject({
	billing: inputBilling478.optional(),
	encrypted_payment_token: z.string().optional(),
	payment_data_type: z.string().optional(),
	tokenized_card: inputTokenizedCard482.optional(),
});
const inputAddress484 = z.strictObject({
	country_code: z.string().optional(),
	line1: z.string(),
	line2: z.string().optional(),
	postcode: z.string(),
	state: z.string().optional(),
	town: z.string(),
});
const inputBacsDirectDebit485 = z.strictObject({
	account_number: z.string().optional(),
	address: inputAddress484.optional(),
	bank_name: z.string().optional(),
	business_account: z.boolean().optional(),
	mandate_version: z.string().optional(),
	owner_email: z.string().optional(),
	owner_name: z.string().optional(),
	sort_code: z.string().optional(),
	verification_method: z.string().optional(),
});
const inputBecsDirectDebit486 = z.strictObject({
	account_number: z.string(),
	bsb_number: z.string(),
	business_account: z.boolean().optional(),
	mandate_version: z.string().optional(),
	owner_email: z.string(),
	owner_name: z.string(),
});
const inputAdditionalInfo487 = z.strictObject({
	merchant_verification_value: z.string().optional(),
	token_requestor_id: z.string().optional(),
});
const inputExternalThreeDs488 = z.strictObject({
	authentication_value: z.string().optional(),
	ds_transaction_id: z.uuid().optional(),
	eci: z.string().optional(),
	three_ds_exemption: z.string().optional(),
	three_ds_server_transaction_id: z.uuid().optional(),
	version: z.string().optional(),
});
const inputCard489 = z.strictObject({
	additional_info: inputAdditionalInfo487.optional(),
	billing: inputBilling478.optional(),
	cryptogram: z.string().optional(),
	cvc: z.string().optional(),
	expiry_month: z.string().optional(),
	expiry_year: z.string().optional(),
	external_three_ds: inputExternalThreeDs488.optional(),
	name: z.string().optional(),
	number: z.string().optional(),
	number_type: z.string().optional(),
	three_ds_action: z.string().optional(),
});
const inputEftDirectDebit490 = z.strictObject({
	account_number: z.string().optional(),
	business_account: z.boolean().optional(),
	institution_number: z.string().optional(),
	mandate_version: z.string().optional(),
	owner_email: z.string().optional(),
	owner_name: z.string().optional(),
	transit_number: z.string().optional(),
	verification_method: z.string().optional(),
});
const inputGooglepay491 = z.strictObject({
	billing: inputBilling478.optional(),
	encrypted_payment_token: z.string().optional(),
	external_three_ds: inputExternalThreeDs488.optional(),
	payment_data_type: z.string().optional(),
	tokenized_card: inputTokenizedCard482.optional(),
});
const inputBsb492 = z.strictObject({
	account_name: z.string(),
	account_number: z.string(),
	bsb_number: z.string(),
});
const inputPayId493 = z.strictObject({
	australian_business_number: z.string().optional(),
	organisation_id: z.string().optional(),
	owner_email: z.string().optional(),
	payer_name: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputPayto494 = z.strictObject({
	bsb: inputBsb492.optional(),
	pay_id: inputPayId493.optional(),
});
const inputAddress495 = z.strictObject({
	country_code: z.string().optional(),
	postcode: z.string(),
	street: z.string(),
	town: z.string(),
});
const inputSepaDirectDebit496 = z.strictObject({
	address: inputAddress495.optional(),
	bank_name: z.string().optional(),
	business_account: z.boolean().optional(),
	country_code: z.string().optional(),
	iban: z.string().optional(),
	mandate_version: z.string().optional(),
	owner_email: z.string().optional(),
	owner_name: z.string().optional(),
	verification_method: z.string().optional(),
});
const inputWechatpay497 = z.strictObject({
	channel: z.literal(['pos', 'ecom']).optional(),
	flow: z.string(),
	open_id: z.string().optional(),
});
const inputPaymentMethod498 = z.strictObject({
	ach_direct_debit: inputAchDirectDebit476.optional(),
	alipaycn: inputAlipaycn477.optional(),
	alipayhk: inputAlipaycn477.optional(),
	applepay: inputApplepay483.optional(),
	bacs_direct_debit: inputBacsDirectDebit485.optional(),
	becs_direct_debit: inputBecsDirectDebit486.optional(),
	card: inputCard489.optional(),
	dana: inputAlipaycn477.optional(),
	eft_direct_debit: inputEftDirectDebit490.optional(),
	gcash: inputAlipaycn477.optional(),
	googlepay: inputGooglepay491.optional(),
	id: z.string().optional(),
	kakaopay: inputAlipaycn477.optional(),
	payto: inputPayto494.optional(),
	rabbit_line_pay: inputAlipaycn477.optional(),
	sepa_direct_debit: inputSepaDirectDebit496.optional(),
	tng: inputAlipaycn477.optional(),
	truemoney: inputAlipaycn477.optional(),
	type: z.string(),
	wechatpay: inputWechatpay497.optional(),
});
const inputRiskControlOptions499 = z.strictObject({
	skip_risk_processing: z.boolean().optional(),
	tra_applicable: z.boolean().optional(),
});
const inputApplepay500 = z.strictObject({
	amount: z.number().optional(),
	currency: z.string(),
});
const inputGooglepay501 = z.strictObject({
	amount: z.number().optional(),
	currency: z.string(),
	external_three_ds: inputExternalThreeDs488.optional(),
	three_ds_action: z.string().optional(),
});
const inputVerificationOptions502 = z.strictObject({
	applepay: inputApplepay500.optional(),
	card: inputApplepay500.optional(),
	googlepay: inputGooglepay501.optional(),
	wechatpay: z.strictObject({ currency: z.string().optional() }).optional(),
});
const inputVerifyBody503 = z.strictObject({
	descriptor: z.string().optional(),
	device_data: inputDeviceData475.optional(),
	payment_method: inputPaymentMethod498.optional(),
	request_id: z.string(),
	return_url: z.string().optional(),
	risk_control_options: inputRiskControlOptions499.optional(),
	verification_options: inputVerificationOptions502.optional(),
});
const args247 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputVerifyBody503,
});
const inputVerifyContinueBody504 = z.strictObject({
	micro_deposit: z
		.strictObject({ amounts: z.array(z.number()).optional() })
		.optional(),
	request_id: z.string(),
	type: z.literal(['retry_micro_debit', 'verify_micro_deposits']).optional(),
});
const args248 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputVerifyContinueBody504,
});
const responseRefund505 = z
	.object({ amount: z.number().nullish(), reason: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseAcceptDetailsItem506 = z
	.object({
		accepted_at: z.string().nullish(),
		accepted_by: z.string().nullish(),
		description: z.string().nullish(),
		reason: z.string().nullish(),
		refund: responseRefund505.nullish(),
		stage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRecommendation507 = z
	.object({
		action: z.string().nullish(),
		evidence_to_submit: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAiDisputeAutomation508 = z
	.object({
		recommendation: responseRecommendation507.nullish(),
		status: z.string().nullish(),
		unavailable_reason: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCustomerInfo509 = z
	.object({
		device_id: z.string().nullish(),
		ip: z.string().nullish(),
		name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDeliveryInfo510 = z
	.object({
		delivered_at: z.string().nullish(),
		fee_amount: z.number().nullish(),
		fee_currency: z.string().nullish(),
		name: z.string().nullish(),
		shipped_at: z.string().nullish(),
		shipping_company: z.string().nullish(),
		shipping_method: z.string().nullish(),
		status: z.string().nullish(),
		tracking_number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEvidence511 = z
	.object({
		access_activity_file_ids: z.array(z.string()).nullish(),
		authenticity_proof_file_ids: z.array(z.string()).nullish(),
		customer_communication_file_ids: z.array(z.string()).nullish(),
		duplicate_acquirer_reference_number: z.string().nullish(),
		duplicate_explanation: z.string().nullish(),
		duplicate_payment_file_ids: z.array(z.string()).nullish(),
		duplicate_transaction_amount_currency: z.string().nullish(),
		duplicate_transaction_created_at: z.string().nullish(),
		merchant_business_model_description: z.string().nullish(),
		order_fulfilled_at: z.string().nullish(),
		order_fulfillment_file_ids: z.array(z.string()).nullish(),
		order_snapshot_file_ids: z.array(z.string()).nullish(),
		previous_dispute_won_on_same_card_file_ids: z.array(z.string()).nullish(),
		previous_purchase_similar_product_file_ids: z.array(z.string()).nullish(),
		product_consumption_file_ids: z.array(z.string()).nullish(),
		product_description: z.string().nullish(),
		product_snapshot_file_ids: z.array(z.string()).nullish(),
		refund_policy_file_ids: z.array(z.string()).nullish(),
		refund_policy_url: z.string().nullish(),
		user_agreement_file_ids: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSeller512 = z
	.object({ identifier: z.string().nullish(), name: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseProductsItem513 = z
	.object({
		category: z.string().nullish(),
		code: z.string().nullish(),
		desc: z.string().nullish(),
		effective_end_at: z.string().nullish(),
		effective_start_at: z.string().nullish(),
		image_url: z.string().nullish(),
		name: z.string().nullish(),
		quantity: z.int().nullish(),
		seller: responseSeller512.nullish(),
		sku: z.string().nullish(),
		type: z.string().nullish(),
		unit_price: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOrderInfo514 = z.object({
	created_at: z.string().nullish(),
	id: z.string().min(1),
	invoice_number: z.string().nullish(),
	products: z.array(responseProductsItem513).nullish(),
	total_amount: z.number().nullish(),
	total_currency: z.string().nullish(),
});
const responseSellerInfo515 = z
	.object({
		name: z.string().nullish(),
		store_name: z.string().nullish(),
		store_physical_address: z.string().nullish(),
		store_url: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDocumentsItem516 = z
	.object({
		description: z.string().nullish(),
		file_ids: z.array(z.string()).nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSupportingDocuments517 = z
	.object({
		customer_communication_documents: z.array(z.string()).nullish(),
		customer_signature_documents: z.array(z.string()).nullish(),
		documents: z.array(responseDocumentsItem516).nullish(),
		duplicate_charge_defense_documents: z.array(z.string()).nullish(),
		generated_files: z.array(z.string()).nullish(),
		other_documents: z.array(z.string()).nullish(),
		proof_of_delivery_documents: z.array(z.string()).nullish(),
		receipt_documents: z.array(z.string()).nullish(),
		refund_policy_documents: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseChallengeDetailsItem518 = z
	.object({
		challenge_method: z.string().nullish(),
		challenged_at: z.string().nullish(),
		challenged_by: z.string().nullish(),
		customer_info: responseCustomerInfo509.nullish(),
		delivery_info: responseDeliveryInfo510.nullish(),
		evidence: responseEvidence511.nullish(),
		order_info: responseOrderInfo514.nullish(),
		product_description: z.string().nullish(),
		product_type: z.string().nullish(),
		reason: z.string().nullish(),
		refund_refusal_reason: z.string().nullish(),
		seller_info: responseSellerInfo515.nullish(),
		stage: z.string().nullish(),
		supporting_documents: responseSupportingDocuments517.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseReason519 = z
	.object({
		description: z.string().nullish(),
		original_code: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRefundsItem520 = z.object({
	acquirer_reference_number: z.string().nullish(),
	id: z.string().min(1),
});
const responseRetrievePaymentDisputeResult521 = z.object({
	accept_details: z.array(responseAcceptDetailsItem506).nullish(),
	acquirer_reference_number: z.string().nullish(),
	ai_dispute_automation: responseAiDisputeAutomation508.nullish(),
	amount: z.number().nullish(),
	card_brand: z.string().nullish(),
	challenge_details: z.array(responseChallengeDetailsItem518).nullish(),
	connected_account_id: z.string().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	customer_id: z.string().nullish(),
	customer_name: z.string().nullish(),
	due_at: z.string().nullish(),
	id: z.string().min(1),
	issuer_comment: z.string().nullish(),
	issuer_documents: z.array(z.string()).nullish(),
	merchant_order_id: z.string().nullish(),
	mode: z.string().nullish(),
	payment_attempt_id: z.string().nullish(),
	payment_intent_id: z.string().nullish(),
	payment_method_type: z.string().nullish(),
	reason: responseReason519.nullish(),
	refunds: z.array(responseRefundsItem520).nullish(),
	stage: z.string().nullish(),
	status: z.string().nullish(),
	transaction_type: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseListPaymentDisputesResult522 = z
	.object({
		items: z.array(responseRetrievePaymentDisputeResult521).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args251 = z.strictObject({
	connected_account_id: z.string().optional(),
	customer_id: z.string().optional(),
	customer_name: z.string().optional(),
	from_created_at: z.string().optional(),
	from_due_at: z.string().optional(),
	from_updated_at: z.string().optional(),
	merchant_order_id: z.string().optional(),
	page: z.string().optional(),
	payment_intent_id: z.string().optional(),
	payment_method_type: z.string().optional(),
	reason_code: z.string().optional(),
	size: z.int().optional(),
	stage: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
	to_due_at: z.string().optional(),
	to_updated_at: z.string().optional(),
	transaction_type: z.string().optional(),
});
const args252 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ metadata: z.record(z.string(), z.string()) }),
});
const inputRefund523 = z.strictObject({
	amount: z.number().optional(),
	reason: z.string().optional(),
});
const inputAcceptBody524 = z.strictObject({
	accepted_by: z.string().optional(),
	description: z.string().optional(),
	reason: z.string().optional(),
	refund: inputRefund523.optional(),
	request_id: z.string(),
});
const args253 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputAcceptBody524,
});
const inputCustomerInfo525 = z.strictObject({
	billing_address: z.string().optional(),
	device_id: z.string().optional(),
	email: z.string().optional(),
	ip: z.string().optional(),
	name: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputDeliveryInfo526 = z.strictObject({
	address: z.string().optional(),
	delivered_at: z.iso.datetime({ offset: true }).optional(),
	fee_amount: z.number().optional(),
	fee_currency: z.string().optional(),
	name: z.string().optional(),
	phone_number: z.string().optional(),
	shipped_at: z.iso.datetime({ offset: true }).optional(),
	shipping_company: z.string().optional(),
	shipping_method: z.string().optional(),
	status: z.string().optional(),
	tracking_number: z.string().optional(),
});
const inputDuplicateChargeInfo527 = z.strictObject({
	explanation: z.string().optional(),
	payment_id: z.string().optional(),
});
const inputEvidence528 = z.strictObject({
	access_activity_file_ids: z.array(z.string()).optional(),
	authenticity_proof_file_ids: z.array(z.string()).optional(),
	customer_communication_file_ids: z.array(z.string()).optional(),
	duplicate_acquirer_reference_number: z.string().optional(),
	duplicate_explanation: z.string().optional(),
	duplicate_payment_file_ids: z.array(z.string()).optional(),
	duplicate_transaction_amount_currency: z.string().optional(),
	duplicate_transaction_created_at: z.iso.datetime({ offset: true }).optional(),
	merchant_business_model_description: z.string().optional(),
	order_fulfilled_at: z.iso.datetime({ offset: true }).optional(),
	order_fulfillment_file_ids: z.array(z.string()).optional(),
	order_snapshot_file_ids: z.array(z.string()).optional(),
	previous_dispute_won_on_same_card_file_ids: z.array(z.string()).optional(),
	previous_purchase_similar_product_file_ids: z.array(z.string()).optional(),
	product_consumption_file_ids: z.array(z.string()).optional(),
	product_description: z.string().optional(),
	product_snapshot_file_ids: z.array(z.string()).optional(),
	refund_policy_file_ids: z.array(z.string()).optional(),
	refund_policy_url: z.string().optional(),
	user_agreement_file_ids: z.array(z.string()).optional(),
});
const inputSeller529 = z.strictObject({
	identifier: z.string().optional(),
	name: z.string().optional(),
});
const inputProductsItem530 = z.strictObject({
	category: z.string().optional(),
	code: z.string().optional(),
	desc: z.string().optional(),
	effective_end_at: z.string().optional(),
	effective_start_at: z.string().optional(),
	image_url: z.string().optional(),
	name: z.string().optional(),
	quantity: z.int().optional(),
	seller: inputSeller529.optional(),
	sku: z.string().optional(),
	type: z.string().optional(),
	unit_price: z.number().optional(),
	url: z.string().optional(),
});
const inputOrderInfo531 = z.strictObject({
	created_at: z.iso.datetime({ offset: true }).optional(),
	id: z.string().optional(),
	invoice_number: z.string().optional(),
	products: z.array(inputProductsItem530).optional(),
	total_amount: z.number().optional(),
	total_currency: z.string().optional(),
});
const inputSellerInfo532 = z.strictObject({
	name: z.string().optional(),
	store_name: z.string().optional(),
	store_physical_address: z.string().optional(),
	store_url: z.string().optional(),
});
const inputDocumentsItem533 = z.strictObject({
	description: z.string().optional(),
	file_ids: z.array(z.string()).optional(),
	type: z.string().optional(),
});
const inputSupportingDocuments534 = z.strictObject({
	customer_communication_documents: z.array(z.string()).optional(),
	customer_signature_documents: z.array(z.string()).optional(),
	documents: z.array(inputDocumentsItem533).optional(),
	duplicate_charge_defense_documents: z.array(z.string()).optional(),
	other_documents: z.array(z.string()).optional(),
	proof_of_delivery_documents: z.array(z.string()).optional(),
	receipt_documents: z.array(z.string()).optional(),
	refund_policy_documents: z.array(z.string()).optional(),
});
const inputChallengeBody535 = z.strictObject({
	challenge_method: z.string().optional(),
	challenged_by: z.string().optional(),
	customer_info: inputCustomerInfo525.optional(),
	delivery_info: inputDeliveryInfo526.optional(),
	description: z.string().optional(),
	duplicate_charge_info: inputDuplicateChargeInfo527.optional(),
	evidence: inputEvidence528.optional(),
	order_info: inputOrderInfo531.optional(),
	product_description: z.string().optional(),
	product_type: z.string().optional(),
	reason: z.string().optional(),
	refund_refusal_reason: z.string().optional(),
	request_id: z.string(),
	seller_info: inputSellerInfo532.optional(),
	supporting_documents: inputSupportingDocuments534.optional(),
});
const args254 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputChallengeBody535,
});
const responseMatchResults536 = z
	.object({
		same_amount: z.boolean().nullish(),
		same_device_id: z.boolean().nullish(),
		same_email_address: z.boolean().nullish(),
		same_fingerprint: z.boolean().nullish(),
		same_ip_address: z.boolean().nullish(),
		same_payment_method: z.boolean().nullish(),
		same_shipping_address: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseItemsItem537 = z
	.object({
		captured_amount: z.number().nullish(),
		created_at: z.string().nullish(),
		currency: z.string().nullish(),
		disputed: z.boolean().nullish(),
		fraudulent: z.boolean().nullish(),
		match_results: responseMatchResults536.nullish(),
		merchant_order_id: z.string().nullish(),
		payment_intent_id: z.string().nullish(),
		refunded_amount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseListRelatedPaymentIntentsResult538 = z
	.object({
		items: z.array(responseItemsItem537).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args255 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.string().optional(),
	page_size: z.int().optional(),
});
const inputAddress539 = z.strictObject({
	city: z.string().optional(),
	country_code: z.string(),
	line1: z.string().optional(),
	line2: z.string().optional(),
	postcode: z.string().optional(),
	state: z.string().optional(),
});
const inputRecipient540 = z.strictObject({
	account_number: z.string().optional(),
	address: inputAddress539.optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	middle_name: z.string().optional(),
});
const inputSender541 = z.strictObject({
	address: inputAddress539.optional(),
	date_of_birth: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	middle_name: z.string().optional(),
});
const inputAccountFundingData542 = z.strictObject({
	recipient: inputRecipient540.optional(),
	sender: inputSender541.optional(),
	transfer_between_own_accounts: z.boolean().optional(),
	type: z.string(),
});
const inputLinkedSocialNetworksItem543 = z.strictObject({
	email: z.string().optional(),
	name: z.string().optional(),
	profile_id: z.string().optional(),
});
const inputPurchaseSummariesItem544 = z.strictObject({
	currency: z.string().optional(),
	first_successful_purchase_date: z.string().optional(),
	last_successful_purchase_date: z.string().optional(),
	payment_method_type: z.string(),
	successful_purchase_amount: z.number().optional(),
	successful_purchase_count: z.int().optional(),
});
const inputCustomerActivityData545 = z.strictObject({
	account_type: z.string().optional(),
	first_successful_order_date: z.string().optional(),
	last_login_ip_address: z.string().optional(),
	last_modified_at: z.string().optional(),
	linked_social_networks: z.array(inputLinkedSocialNetworksItem543).optional(),
	purchase_summaries: z.array(inputPurchaseSummariesItem544).optional(),
	registered_via_social_media: z.boolean().optional(),
	registration_date: z.string().optional(),
	registration_ip_address: z.string().optional(),
});
const inputCustomer546 = z.strictObject({
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	reference: z.string().optional(),
});
const inputProductsItem547 = z.strictObject({
	code: z.string().optional(),
	commodity_code: z.string().optional(),
	description: z.string().optional(),
	discount_amount: z.number().optional(),
	quantity: z.int().optional(),
	tax_percent: z.number().optional(),
	total_amount: z.number().optional(),
	total_tax_amount: z.number().optional(),
	unit: z.string().optional(),
	unit_price: z.number().optional(),
});
const inputShipping548 = z.strictObject({
	address: inputAddress78.optional(),
	date: z.string().optional(),
	fee_amount: z.number().optional(),
	from_postcode: z.string().optional(),
});
const inputEnhancedSchemeData549 = z.strictObject({
	customer: inputCustomer546.optional(),
	customer_tax_identifier: z.string().optional(),
	duty_amount: z.number().optional(),
	invoice_reference: z.string().optional(),
	local_tax_amount: z.number().optional(),
	merchant_tax_identifier: z.string().optional(),
	national_tax_amount: z.number().optional(),
	products: z.array(inputProductsItem547).optional(),
	shipping: inputShipping548.optional(),
	summary_commodity_code: z.string().optional(),
	total_tax_amount: z.number().optional(),
	vat_invoice_reference: z.string().optional(),
});
const inputEventsItem550 = z.strictObject({
	arena_location: inputAddress78.optional(),
	arena_name: z.string().optional(),
	arena_seat_number: z.string().optional(),
	company: z.string().optional(),
	customer_name: z.string().optional(),
	customer_title: z.string().optional(),
	ends_at: z.string().optional(),
	name: z.string(),
	starts_at: z.string().optional(),
	type: z.string().optional(),
});
const inputOnlineTicketAgencyData551 = z.strictObject({
	events: z.array(inputEventsItem550).optional(),
});
const inputAddress552 = z.strictObject({
	city: z.string(),
	country_code: z.string(),
	postcode: z.string(),
	state: z.string().optional(),
	street: z.string(),
});
const inputRatingsItem553 = z.strictObject({
	score: z.string().optional(),
	source: z.string().optional(),
	type: z.string().optional(),
});
const inputAccommodationsItem554 = z.strictObject({
	address: inputAddress552,
	check_in_date: z.string(),
	check_out_date: z.string(),
	early_checkin: z.boolean().optional(),
	guest_email: z.string().optional(),
	guest_name: z.string().optional(),
	guest_nationality: z.string(),
	guest_phone: z.string(),
	late_checkout: z.boolean().optional(),
	name: z.string(),
	pre_tax_amount: z.number().optional(),
	ratings: z.array(inputRatingsItem553).optional(),
	room_type: z.string(),
	tax_amount: z.number().optional(),
	type: z.string(),
});
const inputInsurancesItem555 = z.strictObject({
	company: z.string(),
	price: z.number(),
	type: z.string(),
});
const inputBusesItem556 = z.strictObject({
	arrival_city: z.string(),
	carrier: z.string().optional(),
	class_of_service: z.string(),
	departure_city: z.string(),
	insurances: z.array(inputInsurancesItem555).optional(),
	passenger_identifier: z.string().optional(),
	passenger_name: z.string(),
	passenger_title: z.string().optional(),
	price: z.number().optional(),
	scheduled_arrival_at: z.string().optional(),
	scheduled_departure_at: z.string().optional(),
});
const inputDropOffAddress557 = z.strictObject({
	city: z.string(),
	country_code: z.string(),
	postcode: z.string().optional(),
	state: z.string().optional(),
	street: z.string(),
});
const inputVehicle558 = z.strictObject({
	condition: z.string().optional(),
	license_plate: z.string(),
	manufacture_year: z.string().optional(),
	manufacturer: z.string(),
	model: z.string(),
	vin: z.string().optional(),
});
const inputCarRentalsItem559 = z.strictObject({
	agreement_number: z.string(),
	driver_email: z.string().optional(),
	driver_name: z.string(),
	driver_nationality: z.string(),
	driver_phone: z.string().optional(),
	drop_off_address: inputDropOffAddress557.optional(),
	drop_off_at: z.string(),
	insurances: z.array(inputInsurancesItem555).optional(),
	pick_up_address: inputDropOffAddress557.optional(),
	pick_up_at: z.string(),
	pre_tax_amount: z.number().optional(),
	tax_amount: z.number().optional(),
	vehicle: inputVehicle558.optional(),
});
const inputCustomer560 = z.strictObject({
	loyalty_program_name: z.string().optional(),
	loyalty_program_points: z.int().optional(),
	loyalty_program_tier: z.string().optional(),
	type: z.string().optional(),
});
const inputFlightsItem561 = z.strictObject({
	arrival_airport_code: z.string(),
	arrival_city: z.string(),
	arrival_country: z.string(),
	class_of_service: z.string().optional(),
	departure_airport_code: z.string(),
	departure_city: z.string(),
	departure_country: z.string(),
	flight_number: z.string(),
	insurances: z.array(inputInsurancesItem555).optional(),
	passenger_email: z.string().optional(),
	passenger_name: z.string(),
	passenger_nationality: z.string(),
	passenger_phone: z.string().optional(),
	pre_tax_amount: z.number().optional(),
	scheduled_arrival_at: z.string(),
	scheduled_departure_at: z.string(),
	seat_number: z.string().optional(),
	tax_amount: z.number().optional(),
	type: z.string(),
});
const inputOrder562 = z.strictObject({
	cancellable: z.boolean(),
	created_at: z.string(),
	prepayment_model: z.string().optional(),
});
const inputOnlineTravelAgencyData563 = z.strictObject({
	accommodations: z.array(inputAccommodationsItem554).optional(),
	buses: z.array(inputBusesItem556).optional(),
	car_rentals: z.array(inputCarRentalsItem559).optional(),
	customer: inputCustomer560.optional(),
	ferries: z.array(inputBusesItem556).optional(),
	flights: z.array(inputFlightsItem561).optional(),
	order: inputOrder562.optional(),
	trains: z.array(inputBusesItem556).optional(),
});
const inputAdditionalInfo564 = z.strictObject({
	account_funding_data: inputAccountFundingData542.optional(),
	customer_activity_data: inputCustomerActivityData545.optional(),
	enhanced_scheme_data: inputEnhancedSchemeData549.optional(),
	online_ticket_agency_data: inputOnlineTicketAgencyData551.optional(),
	online_travel_agency_data: inputOnlineTravelAgencyData563.optional(),
});
const inputCustomer565 = z.strictObject({
	address: inputAddress78.optional(),
	business_name: z.string().optional(),
	email: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	merchant_customer_id: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputExternalRecurringData566 = z.strictObject({
	initial_payment: z.boolean().optional(),
	lifecycle_id: z.string().optional(),
	merchant_trigger_reason: z.string().optional(),
	original_transaction_id: z.string().optional(),
	terms_of_use: inputTermsOfUse460.optional(),
	triggered_by: z.string(),
});
const inputFundsSplitDataItem567 = z.strictObject({
	amount: z.number(),
	destination: z.string().optional(),
});
const inputSalesSummary568 = z.strictObject({
	currency: z.string().optional(),
	period: z.string().optional(),
	sales_amount: z.number().optional(),
	sales_count: z.int().optional(),
});
const inputAdditionalInfo569 = z.strictObject({
	address_updated_at: z.string().optional(),
	email_updated_at: z.string().optional(),
	password_updated_at: z.string().optional(),
	products_updated_at: z.string().optional(),
	sales_summary: inputSalesSummary568.optional(),
});
const inputBusinessInfo570 = z.strictObject({
	address: inputAddress78.optional(),
	email: z.string().optional(),
	phone_number: z.string().optional(),
	rating: z.number().optional(),
	registration_date: z.string().optional(),
});
const inputSellersItem571 = z.strictObject({
	additional_info: inputAdditionalInfo569.optional(),
	business_info: inputBusinessInfo570.optional(),
	identifier: z.string().optional(),
	name: z.string().optional(),
});
const inputShipping572 = z.strictObject({
	address: inputAddress78.optional(),
	fee_amount: z.number().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	phone_number: z.string().optional(),
	shipping_delayed_at: z.string().optional(),
	shipping_method: z.string().optional(),
});
const inputSupplier573 = z.strictObject({
	address: inputAddress78.optional(),
	business_name: z.string().optional(),
	email: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputOrder574 = z.strictObject({
	discount: z.strictObject({ coupon_code: z.string().optional() }).optional(),
	foreign_retailer_amount: z.number().optional(),
	products: z.array(inputProductsItem530).optional(),
	sellers: z.array(inputSellersItem571).optional(),
	shipping: inputShipping572.optional(),
	supplier: inputSupplier573.optional(),
	surcharge: z.strictObject({ amount: z.number() }).optional(),
	tip: z.strictObject({ amount: z.number() }).optional(),
	type: z.string().optional(),
});
const inputPaymentConsent575 = z.strictObject({
	merchant_trigger_reason: z
		.literal(['installments', 'scheduled', 'unscheduled'])
		.optional(),
	next_triggered_by: z.string(),
	terms_of_use: inputTermsOfUse460.optional(),
});
const inputKoreanCard576 = z.strictObject({
	business_number: z.string().optional(),
	date_of_birth: z.string().optional(),
	password_first2: z.string(),
});
const inputCard577 = z.strictObject({
	additional_info: inputAdditionalInfo487.optional(),
	billing: inputBilling478.optional(),
	cryptogram: z.string().optional(),
	cvc: z.string().optional(),
	expiry_month: z.string().optional(),
	expiry_year: z.string().optional(),
	external_three_ds: inputExternalThreeDs488.optional(),
	korean_card: inputKoreanCard576.optional(),
	name: z.string().optional(),
	number: z.string().optional(),
	number_type: z.string().optional(),
});
const inputTerminalInfo578 = z.strictObject({
	mobile_device: z.boolean().optional(),
	pin_entry_capability: z.string(),
	support_single_tap_with_pin: z.boolean().optional(),
	supported_pan_entry_modes: z.array(z.string()),
	terminal_identifier: z.string(),
	terminal_type: z.string().optional(),
	use_embedded_reader: z.boolean().optional(),
});
const inputCardPresent579 = z.strictObject({
	cardholder_verification_method: z.string(),
	emv_tags: z.string().optional(),
	encrypted_pin: z.string().optional(),
	expiry_month: z.string().optional(),
	expiry_year: z.string().optional(),
	fallback: z.boolean().optional(),
	fallback_reason: z.string().optional(),
	key_serial_number: z.string().optional(),
	number: z.string().optional(),
	pan_entry_mode: z.string(),
	terminal_info: inputTerminalInfo578,
	track1: z.string().optional(),
	track2: z.string().optional(),
});
const inputPayNow580 = z.strictObject({
	channel: z.literal(['pos', 'ecom']).optional(),
	shopper_name: z.string().optional(),
});
const inputPaymentMethod581 = z.strictObject({
	applepay: inputApplepay483.optional(),
	card: inputCard577.optional(),
	card_present: inputCardPresent579.optional(),
	googlepay: inputGooglepay491.optional(),
	id: z.string().optional(),
	pay_now: inputPayNow580.optional(),
	type: z.string().optional(),
	wechatpay: inputWechatpay497.optional(),
});
const inputMerchantTriggerReason582 = z.literal([
	'delayed_charges',
	'incremental_authorization',
	'no_show',
	'partial_shipment',
	'reauthorization',
	'resubmission',
]);
const inputCard583 = z.strictObject({
	authorization_type: z.string().optional(),
	auto_capture: z.boolean().optional(),
	card_input_via: z.string().optional(),
	merchant_trigger_reason: inputMerchantTriggerReason582.optional(),
	three_ds_action: z.string().optional(),
});
const inputPaymentMethodOptions584 = z.strictObject({
	card: inputCard583.optional(),
	wechatpay: z
		.strictObject({ enable_funds_split: z.boolean().optional() })
		.optional(),
});
const inputCreatePaymentIntentBody585 = z.strictObject({
	additional_info: inputAdditionalInfo564.optional(),
	amount: z.number(),
	connected_account_id: z.string().optional(),
	currency: z.string(),
	customer: inputCustomer565.optional(),
	customer_id: z.string().optional(),
	descriptor: z.string().optional(),
	device_data: inputDeviceData475.optional(),
	external_recurring_data: inputExternalRecurringData566.optional(),
	funds_split_data: z.array(inputFundsSplitDataItem567).optional(),
	merchant_category_code: z.string().optional(),
	merchant_order_id: z.string(),
	merchant_website_url: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	order: inputOrder574.optional(),
	payment_consent: inputPaymentConsent575.optional(),
	payment_method: inputPaymentMethod581.optional(),
	payment_method_options: inputPaymentMethodOptions584.optional(),
	request_id: z.string(),
	return_url: z.string().optional(),
	risk_control_options: inputRiskControlOptions499.optional(),
});
const responseRecipient586 = z
	.object({ middle_name: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseAccountFundingData587 = z.object({
	recipient: responseRecipient586.nullish(),
	sender: responseRecipient586.nullish(),
	transfer_between_own_accounts: z.boolean().nullish(),
	type: z.string(),
});
const responseLinkedSocialNetworksItem588 = z
	.object({ name: z.string().nullish(), profile_id: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responsePurchaseSummariesItem589 = z.object({
	currency: z.string().nullish(),
	first_successful_purchase_date: z.string().nullish(),
	last_successful_purchase_date: z.string().nullish(),
	payment_method_type: z.string(),
	successful_purchase_amount: z.number().nullish(),
	successful_purchase_count: z.int().nullish(),
});
const responseCustomerActivityData590 = z
	.object({
		account_type: z.string().nullish(),
		first_successful_order_date: z.string().nullish(),
		last_login_ip_address: z.string().nullish(),
		last_modified_at: z.string().nullish(),
		linked_social_networks: z
			.array(responseLinkedSocialNetworksItem588)
			.nullish(),
		purchase_summaries: z.array(responsePurchaseSummariesItem589).nullish(),
		registered_via_social_media: z.boolean().nullish(),
		registration_date: z.string().nullish(),
		registration_ip_address: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCustomer591 = z
	.object({ reference: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseProductsItem592 = z
	.object({
		code: z.string().nullish(),
		commodity_code: z.string().nullish(),
		description: z.string().nullish(),
		discount_amount: z.number().nullish(),
		quantity: z.int().nullish(),
		tax_percent: z.number().nullish(),
		total_amount: z.number().nullish(),
		total_tax_amount: z.number().nullish(),
		unit: z.string().nullish(),
		unit_price: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseShipping593 = z
	.object({
		date: z.string().nullish(),
		fee_amount: z.number().nullish(),
		from_postcode: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEnhancedSchemeData594 = z
	.object({
		customer: responseCustomer591.nullish(),
		customer_tax_identifier: z.string().nullish(),
		duty_amount: z.number().nullish(),
		invoice_reference: z.string().nullish(),
		local_tax_amount: z.number().nullish(),
		merchant_tax_identifier: z.string().nullish(),
		national_tax_amount: z.number().nullish(),
		products: z.array(responseProductsItem592).nullish(),
		shipping: responseShipping593.nullish(),
		summary_commodity_code: z.string().nullish(),
		total_tax_amount: z.number().nullish(),
		vat_invoice_reference: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseArenaLocation595 = z.object({
	city: z.string().nullish(),
	country_code: z.string(),
	postcode: z.string().nullish(),
	state: z.string().nullish(),
	street: z.string().nullish(),
});
const responseEventsItem596 = z.object({
	arena_location: responseArenaLocation595.nullish(),
	arena_name: z.string().nullish(),
	arena_seat_number: z.string().nullish(),
	company: z.string().nullish(),
	customer_name: z.string().nullish(),
	customer_title: z.string().nullish(),
	ends_at: z.string().nullish(),
	name: z.string(),
	starts_at: z.string().nullish(),
	type: z.string().nullish(),
});
const responseOnlineTicketAgencyData597 = z
	.object({ events: z.array(responseEventsItem596).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseRatingsItem598 = z
	.object({
		score: z.string().nullish(),
		source: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAccommodationsItem599 = z.object({
	check_in_date: z.string(),
	check_out_date: z.string(),
	early_checkin: z.boolean().nullish(),
	guest_email: z.string().nullish(),
	guest_name: z.string().nullish(),
	guest_nationality: z.string(),
	guest_phone: z.string(),
	late_checkout: z.boolean().nullish(),
	name: z.string(),
	pre_tax_amount: z.number().nullish(),
	ratings: z.array(responseRatingsItem598).nullish(),
	room_type: z.string(),
	tax_amount: z.number().nullish(),
	type: z.string(),
});
const responseInsurancesItem600 = z.object({
	company: z.string(),
	price: z.number(),
	type: z.string(),
});
const responseBusesItem601 = z.object({
	arrival_city: z.string(),
	carrier: z.string().nullish(),
	class_of_service: z.string(),
	departure_city: z.string(),
	insurances: z.array(responseInsurancesItem600).nullish(),
	passenger_identifier: z.string().nullish(),
	passenger_name: z.string(),
	passenger_title: z.string().nullish(),
	price: z.number().nullish(),
	scheduled_arrival_at: z.string().nullish(),
	scheduled_departure_at: z.string().nullish(),
});
const responseDropOffAddress602 = z.object({
	city: z.string(),
	country_code: z.string(),
	postcode: z.string().nullish(),
	state: z.string().nullish(),
	street: z.string(),
});
const responseVehicle603 = z.object({
	condition: z.string().nullish(),
	license_plate: z.string(),
	manufacture_year: z.string().nullish(),
	manufacturer: z.string(),
	model: z.string(),
	vin: z.string().nullish(),
});
const responseCarRentalsItem604 = z.object({
	agreement_number: z.string(),
	driver_email: z.string().nullish(),
	driver_name: z.string(),
	driver_nationality: z.string(),
	driver_phone: z.string().nullish(),
	drop_off_address: responseDropOffAddress602.nullish(),
	drop_off_at: z.string(),
	insurances: z.array(responseInsurancesItem600).nullish(),
	pick_up_address: responseDropOffAddress602.nullish(),
	pick_up_at: z.string(),
	pre_tax_amount: z.number().nullish(),
	tax_amount: z.number().nullish(),
	vehicle: responseVehicle603.nullish(),
});
const responseCustomer605 = z
	.object({
		loyalty_program_name: z.string().nullish(),
		loyalty_program_points: z.int().nullish(),
		loyalty_program_tier: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFlightsItem606 = z.object({
	arrival_airport_code: z.string(),
	arrival_city: z.string(),
	arrival_country: z.string(),
	class_of_service: z.string().nullish(),
	departure_airport_code: z.string(),
	departure_city: z.string(),
	departure_country: z.string(),
	flight_number: z.string(),
	insurances: z.array(responseInsurancesItem600).nullish(),
	passenger_email: z.string().nullish(),
	passenger_name: z.string(),
	passenger_nationality: z.string(),
	passenger_phone: z.string().nullish(),
	pre_tax_amount: z.number().nullish(),
	scheduled_arrival_at: z.string(),
	scheduled_departure_at: z.string(),
	seat_number: z.string().nullish(),
	tax_amount: z.number().nullish(),
	type: z.string(),
});
const responseOrder607 = z.object({
	cancellable: z.boolean(),
	created_at: z.string(),
	prepayment_model: z.string().nullish(),
});
const responseOnlineTravelAgencyData608 = z
	.object({
		accommodations: z.array(responseAccommodationsItem599).nullish(),
		buses: z.array(responseBusesItem601).nullish(),
		car_rentals: z.array(responseCarRentalsItem604).nullish(),
		customer: responseCustomer605.nullish(),
		ferries: z.array(responseBusesItem601).nullish(),
		flights: z.array(responseFlightsItem606).nullish(),
		order: responseOrder607.nullish(),
		trains: z.array(responseBusesItem601).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAdditionalInfo609 = z
	.object({
		account_funding_data: responseAccountFundingData587.nullish(),
		customer_activity_data: responseCustomerActivityData590.nullish(),
		enhanced_scheme_data: responseEnhancedSchemeData594.nullish(),
		online_ticket_agency_data: responseOnlineTicketAgencyData597.nullish(),
		online_travel_agency_data: responseOnlineTravelAgencyData608.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCustomer610 = z
	.object({
		business_name: z.string().nullish(),
		merchant_customer_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFundsSplitDataItem611 = z.object({
	amount: z.number(),
	destination: z.string().nullish(),
});
const responseDccData612 = z
	.object({
		amount: z.number().nullish(),
		client_rate: z.number().nullish(),
		currency: z.string().nullish(),
		currency_pair: z.string().nullish(),
		rate_expiry: z.string().nullish(),
		rate_timestamp: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseNextAction613 = z
	.object({
		content_type: z.string().nullish(),
		data: z.record(z.string(), z.json()).nullish(),
		dcc_data: responseDccData612.nullish(),
		fallback_url: z.string().nullish(),
		method: z.string().nullish(),
		package_name: z.string().nullish(),
		qrcode: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDiscount614 = z
	.object({ coupon_code: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseSalesSummary615 = z
	.object({
		currency: z.string().nullish(),
		period: z.string().nullish(),
		sales_amount: z.number().nullish(),
		sales_count: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAdditionalInfo616 = z
	.object({
		address_updated_at: z.string().nullish(),
		email_updated_at: z.string().nullish(),
		products_updated_at: z.string().nullish(),
		sales_summary: responseSalesSummary615.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBusinessInfo617 = z
	.object({
		rating: z.number().nullish(),
		registration_date: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSellersItem618 = z
	.object({
		additional_info: responseAdditionalInfo616.nullish(),
		business_info: responseBusinessInfo617.nullish(),
		identifier: z.string().nullish(),
		name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseShipping619 = z
	.object({
		fee_amount: z.number().nullish(),
		shipping_company: z.string().nullish(),
		shipping_delayed_at: z.string().nullish(),
		shipping_method: z.string().nullish(),
		tracking_number: z.string().nullish(),
		tracking_url: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOrder620 = z
	.object({
		discount: responseDiscount614.nullish(),
		foreign_retailer_amount: z.number().nullish(),
		products: z.array(responseProductsItem513).nullish(),
		sellers: z.array(responseSellersItem618).nullish(),
		shipping: responseShipping619.nullish(),
		surcharge: z
			.object({ amount: z.number(), percent: z.number().nullish() })
			.nullish(),
		tip: z.object({ amount: z.number() }).nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentConsent621 = z.object({
	merchant_trigger_reason: z.string().nullish(),
	next_triggered_by: z.string(),
	terms_of_use: responseTermsOfUse468.nullish(),
});
const responseCard622 = z
	.object({
		authorization_type: z.string().nullish(),
		auto_capture: z.boolean().nullish(),
		card_input_via: z.string().nullish(),
		merchant_trigger_reason: inputMerchantTriggerReason582.nullish(),
		three_ds_action: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseWechatpay623 = z
	.object({ enable_funds_split: z.boolean().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentMethodOptions624 = z
	.object({
		card: responseCard622.nullish(),
		wechatpay: responseWechatpay623.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRiskControlOptions625 = z
	.object({
		skip_risk_processing: z.boolean().nullish(),
		tra_applicable: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFailureCode626 = z.literal([
	'time_limit_reached',
	'count_limit_reached',
	'declined',
]);
const responseDunning627 = z.object({
	status: z.literal(['ACTIVE', 'SUCCEEDED', 'FAILED', 'CANCELLED']),
	failure_code: responseFailureCode626.nullish(),
	max_attempts: z.int(),
	expires_at: z.string(),
});
const responseCreatePaymentIntentResult628 = z.object({
	additional_info: responseAdditionalInfo609.nullish(),
	amount: z.number().nullish(),
	cancellation_reason: z.string().nullish(),
	cancelled_at: z.string().nullish(),
	captured_amount: z.number().nullish(),
	connected_account_id: z.string().nullish(),
	conversion_quote_id: z.string().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	customer: responseCustomer610.nullish(),
	customer_id: z.string().nullish(),
	descriptor: z.string().nullish(),
	funds_split_data: z.array(responseFundsSplitDataItem611).nullish(),
	id: z.string().min(1),
	invoice_id: z.string().nullish(),
	latest_payment_attempt: responseRetrievePaymentAttemptResult457.nullish(),
	merchant_category_code: z.string().nullish(),
	merchant_order_id: z.string().nullish(),
	merchant_website_url: z.string().nullish(),
	next_action: responseNextAction613.nullish(),
	order: responseOrder620.nullish(),
	payment_consent: responsePaymentConsent621.nullish(),
	payment_consent_id: z.string().nullish(),
	payment_link_id: z.string().nullish(),
	payment_method_options: responsePaymentMethodOptions624.nullish(),
	request_id: z.string().nullish(),
	return_url: z.string().nullish(),
	risk_control_options: responseRiskControlOptions625.nullish(),
	smart_retry: z.object({ dunning: responseDunning627 }).nullish(),
	status: z.string().nullish(),
	triggered_by: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args256 = z.strictObject({ body: inputCreatePaymentIntentBody585 });
const responseItemsItem629 = z.object({
	additional_info: responseAdditionalInfo609.nullish(),
	amount: z.number().nullish(),
	cancellation_reason: z.string().nullish(),
	cancelled_at: z.string().nullish(),
	captured_amount: z.number().nullish(),
	connected_account_id: z.string().nullish(),
	conversion_quote_id: z.string().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	customer: responseCustomer610.nullish(),
	customer_id: z.string().nullish(),
	descriptor: z.string().nullish(),
	funds_split_data: z.array(responseFundsSplitDataItem611).nullish(),
	id: z.string().min(1),
	invoice_id: z.string().nullish(),
	latest_payment_attempt: z.object({ id: z.string().min(1) }).nullish(),
	merchant_category_code: z.string().nullish(),
	merchant_order_id: z.string().nullish(),
	merchant_website_url: z.string().nullish(),
	next_action: responseNextAction613.nullish(),
	order: responseOrder620.nullish(),
	payment_consent: responsePaymentConsent621.nullish(),
	payment_consent_id: z.string().nullish(),
	payment_link_id: z.string().nullish(),
	payment_method_options: responsePaymentMethodOptions624.nullish(),
	request_id: z.string().nullish(),
	return_url: z.string().nullish(),
	risk_control_options: responseRiskControlOptions625.nullish(),
	smart_retry: z.object({ dunning: responseDunning627 }).nullish(),
	status: z.string().nullish(),
	triggered_by: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseListPaymentIntentsResult630 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem629).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args258 = z.strictObject({
	connected_account_id: z.string().optional(),
	currency: z.string().optional(),
	from_created_at: z.string().optional(),
	merchant_order_id: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	payment_consent_id: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputAdditionalInfo631 = z.strictObject({
	account_funding_data: inputAccountFundingData542.optional(),
	customer_activity_data: inputCustomerActivityData545.optional(),
	enhanced_scheme_data: inputEnhancedSchemeData549.optional(),
});
const inputShipping632 = z.strictObject({
	address: inputAddress78.optional(),
	fee_amount: z.number().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	phone_number: z.string().optional(),
	shipping_company: z.string().optional(),
	shipping_delayed_at: z.string().optional(),
	shipping_method: z.string().optional(),
	tracking_number: z.string().optional(),
	tracking_url: z.string().optional(),
});
const inputOrder633 = z.strictObject({
	discount: z.strictObject({ coupon_code: z.string().optional() }).optional(),
	foreign_retailer_amount: z.number().optional(),
	products: z.array(inputProductsItem530).optional(),
	sellers: z.array(inputSellersItem571).optional(),
	shipping: inputShipping632.optional(),
	surcharge: z.strictObject({ amount: z.number().optional() }).optional(),
	tip: z.strictObject({ amount: z.number().optional() }).optional(),
	type: z.string().optional(),
});
const inputUpdatePaymentIntentBody634 = z.strictObject({
	additional_info: inputAdditionalInfo631.optional(),
	amount: z.number().optional(),
	conversion_quote_id: z.string().optional(),
	currency: z.string().optional(),
	customer: inputCustomer565.optional(),
	customer_id: z.string().optional(),
	descriptor: z.string().optional(),
	merchant_order_id: z.string().optional(),
	merchant_website_url: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	order: inputOrder633.optional(),
	request_id: z.string(),
	return_url: z.string().optional(),
});
const args259 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdatePaymentIntentBody634,
});
const inputFulfillmentItem635 = z.strictObject({
	id: z.string(),
	line_item_ids: z.array(z.string()),
	selected_destination_id: z.string(),
	selected_option_id: z.string(),
	type: z.string(),
});
const inputAgenticPaymentData636 = z.strictObject({
	checkout_session_id: z.string(),
	fulfillment: z.array(inputFulfillmentItem635).optional(),
});
const inputBilling637 = z.strictObject({
	address: inputAddress78.optional(),
	date_of_birth: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputAfterpay638 = z.strictObject({
	billing: inputBilling637.optional(),
	shopper_email: z.string(),
});
const inputAlfamart639 = z.strictObject({
	shopper_email: z.string(),
	shopper_name: z.string(),
});
const inputAlipaycn640 = z.strictObject({
	flow: z.string(),
	os_type: z.string().optional(),
	channel: z.literal(['pos', 'ecom']).optional(),
});
const inputBankTransfer641 = z.strictObject({
	bank_name: z.string().optional(),
	country_code: z.string().optional(),
	expires_at: z.string().optional(),
	ga_mode: z.string().optional(),
	shopper_email: z.string().optional(),
	shopper_name: z.string().optional(),
	transfer_type: z.string().optional(),
});
const inputBitpay642 = z.strictObject({
	country_code: z.string(),
	shopper_name: z.string(),
});
const inputBoost643 = z.strictObject({
	shopper_email: z.string().optional(),
	shopper_name: z.string().optional(),
	shopper_phone: z.string().optional(),
});
const inputCartesBancaires644 = z.strictObject({
	avalgo: z.string().optional(),
	exemption: z.string().max(4).optional(),
	score: z.string().max(2).optional(),
});
const inputExternalThreeDs645 = z.strictObject({
	authentication_value: z.string().optional(),
	cartes_bancaires: inputCartesBancaires644.optional(),
	ds_transaction_id: z.uuid().optional(),
	eci: z.string().optional(),
	requestor_challenge_indicator: z.string().max(2).optional(),
	three_ds_exemption: z.string().optional(),
	three_ds_server_transaction_id: z.uuid().optional(),
	version: z.string().optional(),
});
const inputCard646 = z.strictObject({
	additional_info: inputAdditionalInfo487.optional(),
	agentic_token: z.string().optional(),
	billing: inputBilling478.optional(),
	cryptogram: z.string().optional(),
	cvc: z.string().optional(),
	expiry_month: z.string().optional(),
	expiry_year: z.string().optional(),
	external_three_ds: inputExternalThreeDs645.optional(),
	korean_card: inputKoreanCard576.optional(),
	name: z.string().optional(),
	number: z.string().optional(),
	number_type: z.string().optional(),
});
const inputFpx647 = z.strictObject({
	bank_name: z.string(),
	shopper_email: z.string().optional(),
	shopper_name: z.string().optional(),
	shopper_phone: z.string().optional(),
});
const inputIdeal648 = z.strictObject({
	bank_name: z.string().optional(),
	shopper_name: z.string().optional(),
});
const inputBilling649 = z.strictObject({
	address: inputAddress78.optional(),
	date_of_birth: z.string().optional(),
	email: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputKlarna650 = z.strictObject({
	billing: inputBilling649.optional(),
	country_code: z.string(),
	language: z.string().optional(),
});
const inputKonbini651 = z.strictObject({
	shopper_email: z.string(),
	shopper_name: z.string(),
	shopper_phone: z.string(),
});
const inputOctopus652 = z.strictObject({
	channel: z.literal(['pos', 'ecom']).optional(),
	flow: z.string().optional(),
	os_type: z.string().optional(),
});
const inputOnlineBanking653 = z.strictObject({
	bank_name: z.string().optional(),
	country_code: z.string(),
	shopper_email: z.string().optional(),
	shopper_name: z.string().optional(),
	shopper_phone: z.string().optional(),
});
const inputOvo654 = z.strictObject({
	shopper_email: z.string().optional(),
	shopper_name: z.string().optional(),
});
const inputPaypal655 = z.strictObject({
	country_code: z.string().optional(),
	shopper_name: z.string().optional(),
});
const inputPaysafecard656 = z.strictObject({
	country_code: z.string(),
	shopper_email: z.string().optional(),
	shopper_name: z.string(),
});
const inputPaysafecash657 = z.strictObject({
	country_code: z.string(),
	shopper_email: z.string(),
	shopper_name: z.string(),
});
const inputPaysera658 = z.strictObject({
	bank_name: z.string(),
	country_code: z.string(),
	shopper_name: z.string(),
});
const inputTabby659 = z.strictObject({
	language: z.string().optional(),
	shopper_email: z.string().optional(),
	shopper_name: z.string().optional(),
	shopper_phone: z.string().optional(),
});
const inputVerkkopankki660 = z.strictObject({
	bank_name: z.string(),
	shopper_email: z.string(),
	shopper_name: z.string(),
});
const inputPaymentMethod661 = z.strictObject({
	ach_direct_debit: inputAchDirectDebit476.optional(),
	afterpay: inputAfterpay638.optional(),
	alfamart: inputAlfamart639.optional(),
	alipaycn: inputAlipaycn640.optional(),
	alipayhk: inputAlipaycn640.optional(),
	applepay: inputApplepay483.optional(),
	atome: z.strictObject({ shopper_phone: z.string().optional() }).optional(),
	bacs_direct_debit: inputBacsDirectDebit485.optional(),
	bancontact: z.strictObject({ shopper_name: z.string() }).optional(),
	bank_transfer: inputBankTransfer641.optional(),
	becs_direct_debit: inputBecsDirectDebit486.optional(),
	bitpay: inputBitpay642.optional(),
	blik: z.strictObject({ shopper_name: z.string() }).optional(),
	boost: inputBoost643.optional(),
	card: inputCard646.optional(),
	card_present: inputCardPresent579.optional(),
	cash_app_pay: z.strictObject({ flow: z.string().optional() }).optional(),
	dana: inputAlipaycn477.optional(),
	doku_ewallet: inputAlfamart639.optional(),
	dragonpay: inputBoost643.optional(),
	duit_now: z.strictObject({ shopper_name: z.string().optional() }).optional(),
	eft_direct_debit: inputEftDirectDebit490.optional(),
	eps: z.strictObject({ shopper_name: z.string() }).optional(),
	esun: inputBoost643.optional(),
	family_mart: inputBoost643.optional(),
	fps: z.strictObject({ flow: z.string().optional() }).optional(),
	fpx: inputFpx647.optional(),
	gcash: inputAlipaycn477.optional(),
	go_pay: z.strictObject({ shopper_name: z.string().optional() }).optional(),
	googlepay: inputGooglepay491.optional(),
	grabpay: z.strictObject({ shopper_name: z.string().optional() }).optional(),
	hi_life: inputBoost643.optional(),
	id: z.string().optional(),
	ideal: inputIdeal648.optional(),
	indomaret: inputAlfamart639.optional(),
	jenius_pay: inputAlfamart639.optional(),
	kakaopay: inputAlipaycn477.optional(),
	klarna: inputKlarna650.optional(),
	konbini: inputKonbini651.optional(),
	linkaja: inputAlfamart639.optional(),
	maxima: z.strictObject({ shopper_name: z.string() }).optional(),
	multibanco: z.strictObject({ shopper_name: z.string() }).optional(),
	mybank: z.strictObject({ shopper_name: z.string() }).optional(),
	narvesen: z.strictObject({ shopper_name: z.string() }).optional(),
	octopus: inputOctopus652.optional(),
	online_banking: inputOnlineBanking653.optional(),
	ovo: inputOvo654.optional(),
	p24: inputAlfamart639.optional(),
	pay_now: inputPayNow580.optional(),
	paybybankapp: z.strictObject({ shopper_name: z.string() }).optional(),
	payeasy: inputKonbini651.optional(),
	paypal: inputPaypal655.optional(),
	paypost: z.strictObject({ shopper_name: z.string() }).optional(),
	paysafecard: inputPaysafecard656.optional(),
	paysafecash: inputPaysafecash657.optional(),
	paysera: inputPaysera658.optional(),
	payto: inputPayto494.optional(),
	payu: z.strictObject({ shopper_name: z.string() }).optional(),
	perlas_terminals: z.strictObject({ shopper_name: z.string() }).optional(),
	prompt_pay: z
		.strictObject({ shopper_name: z.string().optional() })
		.optional(),
	rabbit_line_pay: inputAlipaycn477.optional(),
	satispay: inputBitpay642.optional(),
	sepa_direct_debit: inputSepaDirectDebit496.optional(),
	seven_eleven: inputBoost643.optional(),
	shopee_pay: inputBoost643.optional(),
	skrill: inputPaysafecash657.optional(),
	tabby: inputTabby659.optional(),
	tng: inputAlipaycn477.optional(),
	truemoney: inputAlipaycn477.optional(),
	trustly: inputPaysafecard656.optional(),
	type: z.string().optional(),
	verkkopankki: inputVerkkopankki660.optional(),
	wechatpay: inputWechatpay497.optional(),
	zip: z.strictObject({ shopper_name: z.string() }).optional(),
});
const inputMerchantTriggerReason662 = z.literal([
	'delayed_charges',
	'no_show',
	'partial_shipment',
	'reauthorization',
	'resubmission',
]);
const inputCard663 = z.strictObject({
	authorization_type: z.string().optional(),
	auto_capture: z.boolean().optional(),
	merchant_trigger_reason: inputMerchantTriggerReason662.optional(),
});
const inputPaymentMethodOptions664 = z.strictObject({
	afterpay: z.strictObject({ auto_capture: z.boolean().optional() }).optional(),
	card: inputCard663.optional(),
	klarna: z.strictObject({ auto_capture: z.boolean().optional() }).optional(),
	wechatpay: z
		.strictObject({ enable_funds_split: z.boolean().optional() })
		.optional(),
});
const inputDunning665 = z.strictObject({
	max_attempts: z.int().min(1).max(10).optional(),
	expires_after_days: z.int().min(1).max(60).optional(),
});
const inputPaymentIntentsConfirmBody666 = z.strictObject({
	agentic_payment_data: inputAgenticPaymentData636.optional(),
	customer_id: z.string().optional(),
	device_data: inputDeviceData475.optional(),
	external_recurring_data: inputExternalRecurringData566.optional(),
	funds_split_data: z.array(inputFundsSplitDataItem567).optional(),
	payment_consent: inputPaymentConsent575.optional(),
	payment_consent_id: z.string().optional(),
	payment_method: inputPaymentMethod661.optional(),
	payment_method_options: inputPaymentMethodOptions664.optional(),
	smart_retry: z
		.strictObject({ dunning: inputDunning665.optional() })
		.optional(),
	request_id: z.string(),
	return_url: z.string().optional(),
	triggered_by: z.string().optional(),
});
const args260 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPaymentIntentsConfirmBody666,
});
const inputCaptureBody667 = z.strictObject({
	amount: z.number().optional(),
	funds_split_data: z.array(inputFundsSplitDataItem567).optional(),
	request_id: z.string(),
});
const args261 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCaptureBody667,
});
const inputCardPinData668 = z.strictObject({
	encrypted_pin: z.string(),
	key_serial_number: z.string().optional(),
});
const inputConfirmContinueBody669 = z.strictObject({
	card_pin_data: inputCardPinData668.optional(),
	micro_deposit: z
		.strictObject({ amounts: z.array(z.number()).optional() })
		.optional(),
	request_id: z.string(),
	type: z.literal(['submit_card_pin_data', 'verify_micro_deposits']).optional(),
});
const args262 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputConfirmContinueBody669,
});
const args263 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ amount: z.number(), request_id: z.string() }),
});
const inputPaymentIntentsCancelBody670 = z.strictObject({
	cancellation_reason: z.string().optional(),
	request_id: z.string(),
});
const args264 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPaymentIntentsCancelBody670,
});
const inputCollectableShopperInfo671 = z.strictObject({
	billing_address: z.boolean().optional(),
	message: z.boolean().optional(),
	phone_number: z.boolean().optional(),
	reference: z.boolean().optional(),
	shipping_address: z.boolean().optional(),
});
const inputCreatePaymentLinkBody672 = z.strictObject({
	amount: z.number().optional(),
	collectable_shopper_info: inputCollectableShopperInfo671.optional(),
	connected_account_id: z.string().optional(),
	currency: z.string().optional(),
	customer_id: z.string().optional(),
	default_currency: z.string().optional(),
	description: z.string().max(500).optional(),
	expires_at: z.iso.datetime({ offset: true }).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reference: z.string().max(200).optional(),
	reusable: z.boolean(),
	supported_currencies: z.array(z.string()).optional(),
	ui_options: z.strictObject({ theme_id: z.string().optional() }).optional(),
	title: z.string().max(200),
});
const responseCollectableShopperInfo673 = z
	.object({ message: z.boolean().nullish(), reference: z.boolean().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreatePaymentLinkResult674 = z.object({
	active: z.boolean().nullish(),
	amount: z.number().nullish(),
	collectable_shopper_info: responseCollectableShopperInfo673.nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	customer_id: z.string().nullish(),
	default_currency: z.string().nullish(),
	description: z.string().nullish(),
	expires_at: z.string().nullish(),
	id: z.string().min(1),
	latest_successful_payment_intent_id: z.string().nullish(),
	reference: z.string().nullish(),
	reusable: z.boolean().nullish(),
	status: z.string().nullish(),
	successful_payment_intent_count: z.int().nullish(),
	supported_currencies: z.array(z.string()).nullish(),
	ui_options: responseUiOptions140.nullish(),
	title: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args265 = z.strictObject({ body: inputCreatePaymentLinkBody672 });
const responseListPaymentLinksResult675 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreatePaymentLinkResult674).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args267 = z.strictObject({
	active: z.boolean().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	page_num: z.int().min(0).optional(),
	page_size: z.int().min(1).max(1000).optional(),
	reusable: z.boolean().optional(),
	status: z.string().optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
});
const inputUpdatePaymentLinkBody676 = z.strictObject({
	amount: z.number().optional(),
	collectable_shopper_info: inputCollectableShopperInfo671.optional(),
	currency: z.string().optional(),
	default_currency: z.string().optional(),
	description: z.string().max(500).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reference: z.string().max(200).optional(),
	supported_currencies: z.array(z.string()).optional(),
	ui_options: z.strictObject({ theme_id: z.string().optional() }).optional(),
	title: z.string().max(200).optional(),
});
const args268 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdatePaymentLinkBody676,
});
const args269 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ shopper_email: z.string().max(100) }),
});
const inputCard677 = z.strictObject({
	additional_info: inputAdditionalInfo487.optional(),
	billing: inputBilling478.optional(),
	expiry_month: z.string().optional(),
	expiry_year: z.string().optional(),
	name: z.string().optional(),
	number: z.string().optional(),
	number_type: z.string().optional(),
});
const inputCreatePaymentMethodBody678 = z.strictObject({
	applepay: inputApplepay483.optional(),
	card: inputCard677.optional(),
	customer_id: z.string(),
	googlepay: inputApplepay483.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	request_id: z.string(),
	type: z.literal(['card', 'applepay', 'googlepay']),
});
const responseMicroDebit679 = z
	.object({ status: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseAchDirectDebit680 = z
	.object({
		business_account: z.boolean().nullish(),
		micro_debit: responseMicroDebit679.nullish(),
		micro_deposit: responseMicroDebit679.nullish(),
		owner_email: z.string().nullish(),
		owner_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseApplepay681 = z
	.object({
		billing: z.object({}).nullish(),
		lifecycle_id: z.string().nullish(),
		payment_data_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBacsDirectDebit682 = z
	.object({
		bank_name: z.string().nullish(),
		business_account: z.boolean().nullish(),
		micro_deposit: responseMicroDebit679.nullish(),
		owner_email: z.string().nullish(),
		owner_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAdditionalInfo683 = z
	.object({
		merchant_verification_value: z.string().nullish(),
		token_requestor_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseKoreanCard684 = z
	.object({ business_number: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseCard685 = z
	.object({
		additional_info: responseAdditionalInfo683.nullish(),
		billing: z.object({}).nullish(),
		bin: z.string().nullish(),
		brand: z.string().nullish(),
		card_type: z.string().nullish(),
		expiry_month: z.string().nullish(),
		expiry_year: z.string().nullish(),
		fingerprint: z.string().nullish(),
		is_commercial: z.boolean().nullish(),
		issuer_country_code: z.string().nullish(),
		issuer_name: z.string().nullish(),
		korean_card: responseKoreanCard684.nullish(),
		last4: z.string().nullish(),
		lifecycle_id: z.string().nullish(),
		name: z.string().nullish(),
		number_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEftDirectDebit686 = z
	.object({
		business_account: z.boolean().nullish(),
		institution_number: z.string().nullish(),
		micro_debit: responseMicroDebit679.nullish(),
		micro_deposit: responseMicroDebit679.nullish(),
		owner_email: z.string().nullish(),
		owner_name: z.string().nullish(),
		transit_number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSepaDirectDebit687 = z
	.object({
		bank_name: z.string().nullish(),
		business_account: z.boolean().nullish(),
		country_code: z.string().nullish(),
		micro_debit: responseMicroDebit679.nullish(),
		micro_deposit: responseMicroDebit679.nullish(),
		owner_email: z.string().nullish(),
		owner_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreatePaymentMethodResult688 = z.object({
	ach_direct_debit: responseAchDirectDebit680.nullish(),
	applepay: responseApplepay681.nullish(),
	bacs_direct_debit: responseBacsDirectDebit682.nullish(),
	becs_direct_debit: responseAchDirectDebit680.nullish(),
	card: responseCard685.nullish(),
	created_at: z.string().nullish(),
	customer_id: z.string().nullish(),
	eft_direct_debit: responseEftDirectDebit686.nullish(),
	googlepay: responseApplepay681.nullish(),
	id: z.string().min(1),
	request_id: z.string().nullish(),
	sepa_direct_debit: responseSepaDirectDebit687.nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args272 = z.strictObject({ body: inputCreatePaymentMethodBody678 });
const responseListPaymentMethodsResult689 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreatePaymentMethodResult688).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args274 = z.strictObject({
	customer_id: z.string().optional(),
	from_created_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
	type: z.string().optional(),
});
const inputCard690 = z.strictObject({
	billing: inputBilling478.optional(),
	expiry_month: z.string().optional(),
	expiry_year: z.string().optional(),
});
const args275 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ card: inputCard690, request_id: z.string() }),
});
const inputCreateRefundBody691 = z.strictObject({
	amount: z.number().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payment_attempt_id: z.string().optional(),
	payment_intent_id: z.string().optional(),
	reason: z.string().optional(),
	request_id: z.string(),
});
const responseCreateRefundResult692 = z.object({
	acquirer_reference_number: z.string().nullish(),
	amount: z.number().nullish(),
	connected_account_id: z.string().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	failure_details: responseFailureDetails454.nullish(),
	id: z.string().min(1),
	payment_attempt_id: z.string().nullish(),
	payment_intent_id: z.string().nullish(),
	reason: z.string().nullish(),
	request_id: z.string().nullish(),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args277 = z.strictObject({ body: inputCreateRefundBody691 });
const responseListRefundsResult693 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateRefundResult692).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args279 = z.strictObject({
	connected_account_id: z.string().optional(),
	currency: z.string().optional(),
	from_created_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	payment_attempt_id: z.string().optional(),
	payment_intent_id: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const responseFeeDetailsListItem694 = z
	.object({
		exchange_rate: z.number().nullish(),
		fee_currency: z.string().nullish(),
		fee_subtotal_amount: z.number().nullish(),
		fee_type: z.string().nullish(),
		incurred_at: z.string().nullish(),
		payment_method_number_or_id: z.string().nullish(),
		settlement_currency: z.string().nullish(),
		settlement_subtotal_amount: z.number().nullish(),
		settlement_tax_amount: z.number().nullish(),
		settlement_total_amount: z.number().nullish(),
		source_status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseItemsItem695 = z
	.object({
		account_id: z.string().nullish(),
		acquirer_reference_number: z.string().nullish(),
		card_category: z.string().nullish(),
		card_funding: z.string().nullish(),
		card_issuing_or_shopper_country: z.string().nullish(),
		card_transaction_region: z.string().nullish(),
		connected_account_id: z.string().nullish(),
		created_at: z.string().nullish(),
		customer_email: z.string().nullish(),
		customer_id: z.string().nullish(),
		customer_name: z.string().nullish(),
		customer_phone: z.string().nullish(),
		descriptor: z.string().nullish(),
		dispute_reason: z.string().nullish(),
		dispute_reason_code: z.string().nullish(),
		dispute_status: z.string().nullish(),
		exchange_rate: z.number().nullish(),
		fee_details_list: z.array(responseFeeDetailsListItem694).nullish(),
		fees: z.number().nullish(),
		gross_amount: z.number().nullish(),
		issuing_or_originating_bank: z.string().nullish(),
		merchant_customer_id: z.string().nullish(),
		net_amount: z.number().nullish(),
		order_id: z.string().nullish(),
		payment_attempt_ids: z.array(z.string()).nullish(),
		payment_created_time: z.string().nullish(),
		payment_intent_id: z.string().nullish(),
		payment_link_reference: z.string().nullish(),
		payment_method_type: z.string().nullish(),
		request_id: z.string().nullish(),
		settled_at: z.string().nullish(),
		settlement_batch_id: z.string().nullish(),
		settlement_currency: z.string().nullish(),
		shipping_city: z.string().nullish(),
		shipping_country: z.string().nullish(),
		shipping_name: z.string().nullish(),
		shipping_postal_code: z.string().nullish(),
		shipping_state: z.string().nullish(),
		source_entity: z.string().nullish(),
		source_id: z.string().nullish(),
		subscription_id: z.string().nullish(),
		taxes_on_fees: z.number().nullish(),
		transaction_amount: z.number().nullish(),
		transaction_currency: z.string().nullish(),
		transaction_id: z.string().nullish(),
		transaction_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseListSettlementRecordsResult696 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem695).nullish(),
		page_after: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args280 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().optional(),
	payment_intent_id: z.string().optional(),
	settlement_id: z.string().optional(),
});
const inputCreateTerminalBody697 = z.strictObject({
	activation_code: z.string(),
	connected_account_id: z.string().optional(),
	nickname: z.string().optional(),
	request_id: z.string(),
});
const responseCreateTerminalResult698 = z.object({
	admin_password_status: z.string().nullish(),
	connected_account_id: z.string().nullish(),
	id: z.string().min(1),
	model: z.string().nullish(),
	nickname: z.string().nullish(),
	refund_password_status: z.string().nullish(),
	serial_number: z.string().nullish(),
	status: z.string().nullish(),
});
const args281 = z.strictObject({ body: inputCreateTerminalBody697 });
const responseListTerminalsResult699 = z
	.object({
		items: z.array(responseCreateTerminalResult698).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args283 = z.strictObject({
	connected_account_id: z.string().optional(),
	device_model: z.string().optional(),
	nickname: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
	serial_number: z.string().optional(),
	status: z.string().optional(),
});
const inputUpdateTerminalBody700 = z.strictObject({
	nickname: z.string().optional(),
	request_id: z.string(),
});
const args284 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateTerminalBody700,
});
const inputCard701 = z.strictObject({
	authorization_type: z.string().optional(),
	auto_capture: z.boolean().optional(),
});
const inputProcessPaymentIntentBody702 = z.strictObject({
	payment_intent_id: z.string(),
	payment_method: z.strictObject({ type: z.string() }).optional(),
	payment_method_options: z
		.strictObject({ card: inputCard701.optional() })
		.optional(),
	request_id: z.string(),
});
const args286 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputProcessPaymentIntentBody702,
});
const inputFundingSource703 = z.strictObject({
	deposit_type: z.string().optional(),
	id: z.uuid().optional(),
	reference: z.string().optional(),
});
const inputCreateBatchTransferBody704 = z.strictObject({
	funding_source: inputFundingSource703.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().optional(),
	remarks: z.string().optional(),
	request_id: z.string(),
	transfer_date: z.string().optional(),
});
const responseFunding705 = z.object({
	deposit_type: z.string().nullish(),
	failure_details: responseFailureDetails213.nullish(),
	funding_source_id: z.string().nullish(),
	reference: z.string().nullish(),
	status: z.string(),
});
const responseQuotesItem706 = z
	.object({
		amount_beneficiary_receives: z.number().nullish(),
		amount_payer_pays: z.number().nullish(),
		client_rate: z.number().nullish(),
		currency_pair: z.string().nullish(),
		fee_amount: z.number().nullish(),
		fee_currency: z.string().nullish(),
		source_currency: z.string().nullish(),
		transfer_currency: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseValidity707 = z.literal([
	'MIN_1',
	'MIN_15',
	'MIN_30',
	'HR_1',
	'HR_4',
	'HR_8',
	'HR_24',
]);
const responseQuoteSummary708 = z.object({
	expires_at: z.string(),
	last_quoted_at: z.string(),
	quotes: z.array(responseQuotesItem706).nullish(),
	validity: responseValidity707.nullish(),
});
const responseCreateBatchTransferResult709 = z.object({
	funding: responseFunding705.nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	quote_summary: responseQuoteSummary708.nullish(),
	remarks: z.string().nullish(),
	request_id: z.string(),
	short_reference_id: z.string(),
	status: z.string(),
	total_item_count: z.int(),
	transfer_date: z.string().nullish(),
	updated_at: z.string(),
	valid_item_count: z.int(),
});
const args290 = z.strictObject({ body: inputCreateBatchTransferBody704 });
const responseListBatchTransfersResult710 = z
	.object({
		items: z.array(responseCreateBatchTransferResult709).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args292 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().optional(),
	request_id: z.string().optional(),
	short_reference_id: z.string().optional(),
	status: z.string().optional(),
});
const inputApplicationFeeOptionsItem711 = z.strictObject({
	amount: z.string().optional(),
	currency: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	percentage: z.string().optional(),
	source_type: z.literal(['CONVERSION', 'TRANSFER']).optional(),
	type: z.literal(['FIXED', 'PERCENTAGE']).optional(),
});
const inputAdditionalInfo712 = z.strictObject({
	business_area: z.string().optional(),
	business_phone_number: z.string().optional(),
	business_registration_number: z.string().optional(),
	external_identifier: z.string().optional(),
	legal_rep_bank_account_number: z.string().optional(),
	legal_rep_first_name_in_chinese: z.string().optional(),
	legal_rep_id_number: z.string().optional(),
	legal_rep_last_name_in_chinese: z.string().optional(),
	legal_rep_mobile_number: z.string().optional(),
	personal_email: z.string().optional(),
	personal_first_name_in_chinese: z.string().optional(),
	personal_id_number: z.string().optional(),
	personal_id_type: z.string().optional(),
	personal_last_name_in_chinese: z.string().optional(),
	personal_mobile_number: z.string().optional(),
	recipient_account_id: z.string().optional(),
	security_question: z.string().optional(),
	security_question_answer: z.string().optional(),
});
const inputAddress713 = z.strictObject({
	city: z.string().optional(),
	country_code: z.string().optional(),
	postcode: z.string().optional(),
	state: z.string().optional(),
	street_address: z.string().optional(),
});
const inputBankDetails714 = z.strictObject({
	account_currency: z.string(),
	account_name: z.string(),
	account_name_alias: z.string().optional(),
	account_number: z.string().optional(),
	account_routing_type1: z.string().optional(),
	account_routing_type2: z.string().optional(),
	account_routing_value1: z.string().optional(),
	account_routing_value2: z.string().optional(),
	bank_account_category: z.string().optional(),
	bank_branch: z.string().optional(),
	bank_country_code: z.string(),
	bank_name: z.string().optional(),
	bank_state: z.string().optional(),
	bank_street_address: z.string().optional(),
	binding_mobile_number: z.string().optional(),
	fingerprint: z.string().optional(),
	iban: z.string().optional(),
	intermediary_bank_name: z.string().optional(),
	intermediary_bank_swift_code: z.string().optional(),
	local_clearing_system: z.string().optional(),
	swift_code: z.string().optional(),
});
const inputCard715 = z.strictObject({
	cardholder_name: z.string(),
	expiry_month: z.string().optional(),
	expiry_year: z.string().optional(),
	token: z.string(),
});
const inputDigitalWallet716 = z.strictObject({
	account_name: z.string(),
	country_code: z.string().optional(),
	id_type: z.string(),
	id_value: z.string(),
	provider: z.string(),
});
const inputBeneficiary717 = z.strictObject({
	additional_info: inputAdditionalInfo712.optional(),
	address: inputAddress713.optional(),
	bank_details: inputBankDetails714.optional(),
	card: inputCard715.optional(),
	company_name: z.string().optional(),
	date_of_birth: z.string().optional(),
	digital_wallet: inputDigitalWallet716.optional(),
	entity_type: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	type: z.string().optional(),
});
const inputAdditionalInfo718 = z.strictObject({
	business_registration_number: z.string().optional(),
	business_registration_type: z.string().optional(),
	external_id: z.string().optional(),
	personal_email: z.string().optional(),
	personal_id_number: z.string().optional(),
});
const inputAddress719 = z.strictObject({
	city: z.string().optional(),
	country_code: z.string(),
	postcode: z.string().optional(),
	state: z.string().optional(),
	street_address: z.string().optional(),
});
const inputPayer720 = z.strictObject({
	additional_info: inputAdditionalInfo718.optional(),
	address: inputAddress719,
	company_name: z.string().optional(),
	date_of_birth: z.string().optional(),
	entity_type: z.string(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
});
const inputItemsItem721 = z.strictObject({
	application_fee_options: z
		.array(inputApplicationFeeOptionsItem711)
		.optional(),
	beneficiary: inputBeneficiary717.optional(),
	beneficiary_id: z.uuid().optional(),
	fee_paid_by: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payer: inputPayer720.optional(),
	payer_id: z.uuid().optional(),
	reason: z.string(),
	reference: z.string(),
	remarks: z.string().optional(),
	request_id: z.string(),
	source_amount: z.number().optional(),
	source_currency: z.string(),
	swift_charge_option: z.string().optional(),
	transfer_amount: z.number().optional(),
	transfer_currency: z.string(),
	transfer_method: z.string(),
});
const args293 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ items: z.array(inputItemsItem721) }),
});
const args294 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ validity: responseValidity707.optional() }).optional(),
});
const args297 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ item_ids: z.array(z.uuid()) }),
});
const responseErrorsItem722 = z
	.object({
		code: z.string().nullish(),
		params: z.record(z.string(), z.json()).nullish(),
		source: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseApplicationFeeOptionsItem723 = z
	.object({
		amount: z.string().nullish(),
		currency: z.string().nullish(),
		percentage: z.string().nullish(),
		source_type: z.literal(['CONVERSION', 'TRANSFER']).nullish(),
		type: z.literal(['FIXED', 'PERCENTAGE']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseApplicationFeesItem724 = z
	.object({
		amount: z.string().nullish(),
		currency: z.string().nullish(),
		source_type: z.literal(['CONVERSION', 'TRANSFER']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBeneficiary725 = z
	.object({
		additional_info: responseAdditionalInfo42.nullish(),
		card: responseCard43.nullish(),
		company_name: z.string().nullish(),
		digital_wallet: responseDigitalWallet44.nullish(),
		entity_type: z.string().nullish(),
		stablecoin_wallet: z
			.object({ asset: z.string(), network: z.string() })
			.nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTransferDraft726 = z.object({
	amount_beneficiary_receives: z.number(),
	amount_payer_pays: z.number(),
	application_fee_options: z
		.array(responseApplicationFeeOptionsItem723)
		.nullish(),
	application_fees: z.array(responseApplicationFeesItem724).nullish(),
	beneficiary: responseBeneficiary725,
	beneficiary_id: z.string().nullish(),
	fee_amount: z.number(),
	fee_currency: z.string(),
	fee_paid_by: z.string(),
	payer: responsePayer47,
	payer_id: z.string().nullish(),
	reason: z.string(),
	reference: z.string(),
	remarks: z.string().nullish(),
	request_id: z.string(),
	short_reference_id: z.string(),
	source_amount: z.number(),
	source_currency: z.string(),
	transfer_amount: z.number(),
	transfer_currency: z.string(),
	transfer_date: z.string(),
	transfer_method: z.string(),
});
const responseItemsItem727 = z.object({
	errors: z.array(responseErrorsItem722).nullish(),
	id: z.string().min(1),
	request_id: z.string(),
	status: z.string(),
	transfer_draft: responseTransferDraft726.nullish(),
	transfer_id: z.string().nullish(),
	updated_at: z.string(),
});
const responseBatchTransfersListItemsResult728 = z
	.object({
		items: z.array(responseItemsItem727).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const inputStablecoinWallet729 = z.strictObject({
	asset: z.string(),
	network: z.string(),
	address: z.string(),
});
const inputBeneficiary730 = z.strictObject({
	additional_info: inputAdditionalInfo712.optional(),
	address: inputAddress713.optional(),
	bank_details: inputBankDetails714.optional(),
	card: inputCard715.optional(),
	company_name: z.string().optional(),
	date_of_birth: z.string().optional(),
	digital_wallet: inputDigitalWallet716.optional(),
	stablecoin_wallet: inputStablecoinWallet729.optional(),
	entity_type: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	type: z.string().optional(),
});
const inputCreateBeneficiaryBody731 = z.strictObject({
	beneficiary: inputBeneficiary730,
	nickname: z.string().optional(),
	payer_entity_type: z.string().optional(),
	sca_exemptible: z.boolean().optional(),
	transfer_methods: z.array(z.string()),
	transfer_reason: z.string().optional(),
});
const responseCreateBeneficiaryResult732 = z.object({
	beneficiary: responseBeneficiary725,
	id: z.string().min(1),
	nickname: z.string().nullish(),
	payer_entity_type: z.string().nullish(),
	sca_exemptible: z.boolean().nullish(),
	transfer_methods: z.array(z.string()),
});
const args299 = z.strictObject({ body: inputCreateBeneficiaryBody731 });
const responseListBeneficiariesResult733 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateBeneficiaryResult732).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args301 = z.strictObject({
	bank_account_number: z.string().optional(),
	company_name: z.string().optional(),
	entity_type: z.string().optional(),
	from_date: z.iso.datetime({ offset: true }).optional(),
	name: z.string().optional(),
	nick_name: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	sca_exemptible: z.boolean().optional(),
	to_date: z.iso.datetime({ offset: true }).optional(),
	type: z.array(z.string()).optional(),
});
const inputBeneficiary734 = z.strictObject({
	additional_info: inputAdditionalInfo712.optional(),
	address: inputAddress713.optional(),
	bank_details: inputBankDetails714.optional(),
	card: inputCard715.optional(),
	company_name: z.string().optional(),
	date_of_birth: z.string().optional(),
	digital_wallet: inputDigitalWallet716.optional(),
	entity_type: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	stablecoin_wallet: inputStablecoinWallet729.optional(),
	type: z.string().optional(),
});
const inputUpdateBeneficiaryBody735 = z.strictObject({
	beneficiary: inputBeneficiary734,
	nickname: z.string().optional(),
	payer_entity_type: z.string().optional(),
	sca_exemptible: z.boolean().optional(),
	transfer_methods: z.array(z.string()),
	transfer_reason: z.string().optional(),
});
const args302 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBeneficiaryBody735,
});
const args303 = z.strictObject({ body: inputUpdateBeneficiaryBody735 });
const inputBankDetails736 = z.strictObject({
	account_name: z.string().optional(),
	account_number: z.string().optional(),
	account_routing_type1: z.string().optional(),
	account_routing_value1: z.string().optional(),
	bank_country_code: z.string().optional(),
	iban: z.string().optional(),
	local_clearing_system: z.string().optional(),
	swift_code: z.string().optional(),
});
const inputVerifyAccountBody737 = z.strictObject({
	bank_details: inputBankDetails736.optional(),
	entity_type: z.string(),
	transfer_method: z.string(),
});
const responseDetails738 = z
	.object({
		account_name_match_result: z.string().nullish(),
		resolved_account_name: z.string().nullish(),
		resolved_bank_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseVerifyAccountResult739 = z
	.object({
		code: z.string().nullish(),
		details: responseDetails738.nullish(),
		message: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args304 = z.strictObject({ body: inputVerifyAccountBody737 });
const inputGenerateApiSchemasBody740 = z.strictObject({
	type: z.literal(['BANK_ACCOUNT']).optional(),
	entity_type: z.string().optional(),
	bank_country_code: z.string().optional(),
	account_currency: z.string().optional(),
	transfer_method: z.string().optional(),
	local_clearing_system: z.string().optional(),
});
const inputGenerateApiSchemasBody741 = z.strictObject({
	type: z.literal(['DIGITAL_WALLET']).optional(),
	entity_type: z.string().optional(),
	provider: z.string().optional(),
});
const inputGenerateApiSchemasBody742 = z.strictObject({
	type: z.literal(['STABLECOIN_WALLET']),
	entity_type: z.string(),
});
const inputGenerateApiSchemasBody743 = z.union([
	inputGenerateApiSchemasBody740,
	inputGenerateApiSchemasBody741,
	z.strictObject({ type: z.literal(['CARD']).optional() }),
	inputGenerateApiSchemasBody742,
]);
const responseCondition744 = z
	.object({
		type: z.literal(['BANK_ACCOUNT']).nullish(),
		entity_type: z.string().nullish(),
		bank_country_code: z.string().nullish(),
		account_currency: z.string().nullish(),
		transfer_method: z.string().nullish(),
		local_clearing_system: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFieldsItem745 = z
	.object({
		key: z.string().nullish(),
		path: z.string().nullish(),
		required: z.boolean().nullish(),
		rule: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateApiSchemasResult746 = z
	.object({
		condition: responseCondition744.nullish(),
		fields: z.array(responseFieldsItem745).nullish(),
		key: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCondition747 = z
	.object({
		type: z.literal(['DIGITAL_WALLET']).nullish(),
		entity_type: z.string().nullish(),
		provider: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateApiSchemasResult748 = z
	.object({
		condition: responseCondition747.nullish(),
		fields: z.array(responseFieldsItem745).nullish(),
		key: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCondition749 = z
	.object({ type: z.literal(['CARD']).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateApiSchemasResult750 = z
	.object({
		condition: responseCondition749.nullish(),
		fields: z.array(responseFieldsItem745).nullish(),
		key: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCondition751 = z
	.object({
		type: z.literal(['STABLECOIN_WALLET']).nullish(),
		entity_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateApiSchemasResult752 = z
	.object({
		condition: responseCondition751.nullish(),
		fields: z.array(responseFieldsItem745).nullish(),
		key: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateApiSchemasResult753 = z.union([
	responseGenerateApiSchemasResult746,
	responseGenerateApiSchemasResult748,
	responseGenerateApiSchemasResult750,
	responseGenerateApiSchemasResult752,
]);
const args306 = z.strictObject({
	body: inputGenerateApiSchemasBody743.optional(),
});
const inputGenerateFormSchemasBody754 = z.strictObject({
	type: z.literal(['DIGITAL_WALLET']),
	entity_type: z.string().optional(),
	provider: z.string().optional(),
});
const inputGenerateFormSchemasBody755 = z.union([
	inputGenerateApiSchemasBody740,
	inputGenerateFormSchemasBody754,
	z.strictObject({ type: z.literal(['CARD']) }),
	inputGenerateApiSchemasBody742,
]);
const responseType756 = z.literal([
	'INPUT',
	'SELECT',
	'RADIO',
	'TRANSFER_METHOD',
	'DYNAMIC_SELECT',
]);
const responseQueryParamsItem757 = z
	.object({
		name: z.string().nullish(),
		pattern: z.string().nullish(),
		required: z.boolean().nullish(),
		value_of: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDynamicOptions758 = z
	.object({ query_params: z.array(responseQueryParamsItem757).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseField759 = z
	.object({
		default: z.string().nullish(),
		description: z.string().nullish(),
		example: z.string().nullish(),
		key: z.string().nullish(),
		label: z.string().nullish(),
		placeholder: z.string().nullish(),
		refresh: z.boolean().nullish(),
		tip: z.string().nullish(),
		type: responseType756.nullish(),
		dynamic_options: responseDynamicOptions758.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFieldsItem760 = z
	.object({
		enabled: z.boolean().nullish(),
		field: responseField759.nullish(),
		path: z.string().nullish(),
		required: z.boolean().nullish(),
		rule: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateFormSchemasResult761 = z
	.object({
		condition: responseCondition744.nullish(),
		fields: z.array(responseFieldsItem760).nullish(),
		key: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateFormSchemasResult762 = z
	.object({
		condition: responseCondition747.nullish(),
		fields: z.array(responseFieldsItem760).nullish(),
		key: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateFormSchemasResult763 = z
	.object({
		condition: responseCondition749.nullish(),
		fields: z.array(responseFieldsItem760).nullish(),
		key: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateFormSchemasResult764 = z
	.object({
		condition: responseCondition751.nullish(),
		fields: z.array(responseFieldsItem760).nullish(),
		key: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateFormSchemasResult765 = z.union([
	responseGenerateFormSchemasResult761,
	responseGenerateFormSchemasResult762,
	responseGenerateFormSchemasResult763,
	responseGenerateFormSchemasResult764,
]);
const args307 = z.strictObject({
	body: inputGenerateFormSchemasBody755.optional(),
});
const inputBeneficiariesSchemaBody766 = z.strictObject({
	create_beneficiary_request: inputUpdateBeneficiaryBody735.optional(),
	relaxed_validation: z.string().optional(),
	use_beneficiary_full_address: z.string().optional(),
});
const responseCode767 = z.literal([
	'INTERNAL_ERROR',
	'INVALID_TYPE',
	'IRRELEVANT_VALUE',
	'MISSING_DECISION_VALUE',
	'MISSING_REQUIRED_VALUE',
	'SCHEMA_UNKNOWN',
	'FAILED_VALIDATION_FUNCTIONS',
	'ERROR_VALIDATION_FAILED',
	'PROVIDER_VERIFICATION_FAILED',
]);
const responseErrorDetailsItem768 = z
	.object({ code: z.string().nullish(), message: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseExpectedType769 = z.literal([
	'array',
	'boolean',
	'number',
	'object',
	'string',
	'date',
	'enum',
]);
const responseSchemaUnknownReason770 = z.literal([
	'DEPENDENCY_NOT_PROVIDED',
	'DEPENDENCY_INVALID',
	'INTERNAL_ERROR',
]);
const responseName771 = z.literal([
	'AccountCurrencyMatchesPaymentCurrency',
	'Alphanumeric',
	'AlphanumericIncludingPunctuation',
	'AlphanumericIncludingSpaces',
	'LengthOneOf',
	'Boolean',
	'BPayAlphanumeric',
	'ChineseCharacters',
	'ChineseCharactersIncludingPunctuation',
	'CNAccountNameMatchesFirstLastNameInChinese',
	'CNAccountNameNotFI',
	'Date',
	'DateTime',
	'DigitsOnly',
	'NotDigitsOnly',
	'Email',
	'Equal',
	'IbanCountryOneOf',
	'IbanOrAccountNumberIsMandatory',
	'Length',
	'MayNotSpecifyPayer',
	'MaxLength',
	'MinItems',
	'MinLength',
	'MinMaxLength',
	'NumberOfDecimalPlaces',
	'OneOf',
	'PaymentAmountOrSourceAmountIsSpecified',
	'PositiveNumber',
	'SwiftCodeMatchesCountry',
	'NoPOBoxAddress',
	'EmojisIsNotSupported',
	'ShouldNotTransferToSameAccountWithFXForward',
	'ShouldNotFXForwardWithInvalidReason',
	'AccountNumberIsNotVaild',
	'PEPersonalNumberIsVaild',
	'BOPersonalNumberIsVaild',
	'AlphanumericIncludingDotHyphen',
	'ValidPostCode',
	'ShouldNotContainSpace',
	'BRBranchNameIsVaildForBancodoBrasilSA',
	'BRBranchNameIsVaildForBancoSantanderBrasilSAORItauUnibancoSA',
	'BRBranchNameIsVaildForCaixaCEFORBancoBradescoSA',
	'BRBranchNameIsVaild',
	'BRCheckingsAccountNumberIsValidForCaixaCEF',
	'BRSavingsAccountNumberIdValidForCaixaCEF',
	'BRAccountNumberIsValidForBancodoBrasilSA',
	'BRAccountNumberIsValidForBancoSantanderBrasilSA',
	'BRAccountNumberIsValidForBancoBradescoSA',
	'BRAccountNumberIsValidForItauUnibancoSA',
	'BRAccountNumberIsValidForHSBCBankBrasilSA',
	'PhoneNumberFormat',
	'PhoneNumberCountryCode',
	'PhoneNumberLength',
	'BankAccountNumberIsValid',
	'AccountRoutingValue1IsReal',
	'MAMXNZAccountPrefixIsReal',
	'HKAccountPrefixIsReal',
	'BeneficiaryContactExists',
	'BeneficiaryContactIsValid',
	'BeneficiaryContactStreetAddressIsValid',
	'BeneficiaryContactSupportsPaymentMethod',
	'BillerIdIsReal',
	'CNAreaCodeIsReal',
	'CNBankCodeIsReal',
	'NepaleseBankCodeIsReal',
	'GteToday',
	'IbanIsValid',
	'IbanBankIsValid',
	'LocalClearingSystemIrrelevant',
	'MaxAmount',
	'MinAmount',
	'MinMaxAge',
	'PayerContactExists',
	'PayerContactIsValid',
	'PayerFromAccountIsValid',
	'PaymentChannelNotSupported',
	'PaymentOrderInfo_ItemTotalCorrect',
	'PaymentOrderInfo_OrdersAllSameCurrency',
	'PaymentOrderInfo_TotalEqualsPaymentAmount',
	'PaymentOrderInfo_TotalEqualsSourceAmount',
	'ScenarioIsNotSubmit',
	'SwiftCodeIsReal',
	'SwiftCodeIsSupported',
	'WhitespaceTrimmed',
	'MinCNPersonalIdAge',
	'PersonalIdAgeRange',
	'CNPersonalIdIsValid',
	'CNBankNumberIsQualify',
	'MetadataSizeIsValid',
	'PaperCheckEnabled',
	'CNBeneficiaryIsValid',
	'CNBeneficiaryCompanyIsValid',
	'JPBranchCodeIsReal',
	'RecipientIsAccountUBO',
	'MyBankDateSharingIsEnabled',
	'MyBankPaymentCollectionIsEnabled',
	'CABranchCodeIsReal',
	'SecurityQuestionAnswerRequired',
	'StablecoinWalletNetworkIsValid',
]);
const responseValidationFunctionsItem772 = z
	.object({
		name: responseName771.nullish(),
		parameters: z.record(z.string(), z.json()).nullish(),
		server_side_only: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseErrorsValue773 = z
	.object({
		code: responseCode767.nullish(),
		description: z.string().nullish(),
		error_details: z.array(responseErrorDetailsItem768).nullish(),
		expected_type: responseExpectedType769.nullish(),
		schema_depends_on: z.string().nullish(),
		schema_unknown_reason: responseSchemaUnknownReason770.nullish(),
		validation_functions: z.array(responseValidationFunctionsItem772).nullish(),
		value: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSchemaValue774 = z
	.object({
		depends_on: z.string().nullish(),
		relevant: z.boolean().nullish(),
		required: z.boolean().nullish(),
		rules_known: z.boolean().nullish(),
		schema_input_only: z.boolean().nullish(),
		schema_unknown_reason: responseSchemaUnknownReason770.nullish(),
		type: responseExpectedType769.nullish(),
		validation_functions: z.array(responseValidationFunctionsItem772).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBeneficiariesSchemaResult775 = z
	.object({
		errors: z.record(z.string(), responseErrorsValue773).nullish(),
		schema: z.record(z.string(), responseSchemaValue774).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args308 = z.strictObject({ body: inputBeneficiariesSchemaBody766 });
const responseItemsItem776 = z
	.object({ label: z.string().nullish(), value: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseListSupportedFinancialInstitutionsResult777 = z
	.object({
		items: z.array(responseItemsItem776).nullish(),
		truncated: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args309 = z.strictObject({
	account_currency: z.string(),
	bank_country_code: z.string(),
	bank_identifier: z.string().optional(),
	entity_type: z.string(),
	keyword: z.string().optional(),
	local_clearing_system: z.string().optional(),
	transfer_method: z.string(),
});
const inputType778 = z.literal([
	'W_9',
	'W_8_BEN',
	'W_8_BEN_E',
	'W_8_ECI',
	'W_8_EXP',
	'W_8_IMY',
	'8233',
]);
const inputTag779 = z.literal([
	'RESIDENCY_PROOF',
	'NON_US_TAX_PROOF',
	'INCOME_ITEM_STATEMENT',
	'WITHHOLDING_CERTIFICATION',
	'WITHHOLDING_STATEMENT',
	'TAX_EXEMPTION_INCOME_STATEMENT',
	'US_COUNSEL_CONCLUSION',
	'AFFIDAVIT',
	'FOREIGN_SCHOLAR_ATTACHMENT',
]);
const inputSupportingDocumentsItem780 = z.strictObject({
	tag: inputTag779,
	file_id: z.string(),
	description: z.string().optional(),
});
const inputTaxIdentifier781 = z.strictObject({
	type: z.literal(['SSN', 'EIN', 'ITIN', 'QI_EIN', 'WP_EIN', 'WT_EIN']),
	number: z.string(),
});
const inputAddress782 = z.strictObject({
	country_code: z.string(),
	country_name: z.string(),
	address_line1: z.string(),
	address_line2: z.string().optional(),
	postcode: z.string(),
	state: z.string(),
	state_code: z.string().optional(),
	suburb: z.string(),
});
const inputEntityType783 = z.literal([
	'PARTNERSHIP',
	'CORPORATION',
	'SIMPLE_TRUST',
	'TAX_EXEMPT_ORGANIZATION',
	'COMPLEX_TRUST',
	'FOREIGN_GOVERNMENT_CONTROLLED_ENTITY',
	'CENTRAL_BANK_OF_ISSUE',
	'PRIVATE_FOUNDATION',
	'ESTATE',
	'FOREIGN_GOVERNMENT_INTEGRAL_PART',
	'GRANTOR_TRUST',
	'DISREGARDED_ENTITY',
	'INTERNATIONAL_ORGANIZATION',
	'FOREIGN_GOVERNMENT',
	'FOREIGN_CENTRAL_BANK_OF_ISSUE',
	'FOREIGN_TAX_EXEMPT_ORGANIZATION',
	'FOREIGN_PRIVATE_FOUNDATION',
	'GOVERNMENT_OF_A_US_TERRITORY',
	'QI',
	'NONQUALIFIED_INTERMEDIARY',
	'TERRITORY_FINANCIAL_INSTITUTION',
	'US_BRANCH',
	'WITHHOLDING_FOREIGN_PARTNERSHIP',
	'WITHHOLDING_FOREIGN_TRUST',
	'NONWITHHOLDING_FOREIGN_PARTNERSHIP',
	'NONWITHHOLDING_FOREIGN_SIMPLE_TRUST',
	'NONWITHHOLDING_FOREIGN_GRANTOR_TRUST',
]);
const inputW8ExpCertification784 = z.strictObject({
	foreign_government: z.boolean().optional(),
	integral_part_of_government: z.boolean().optional(),
	integral_part_government_name: z.string().optional(),
	controlled_entity: z.boolean().optional(),
	controlling_government_name: z.string().optional(),
	no_commercial_activity: z.boolean().optional(),
	no_us_commercial_activity: z.boolean().optional(),
	international_organization: z.boolean().optional(),
	foreign_central_bank_of_issue: z.boolean().optional(),
	has_irs_determination_letter: z.boolean().optional(),
	irs_determination_letter_date: z.string().optional(),
	has_us_counsel_opinion: z.boolean().optional(),
	not_private_foundation: z.boolean().optional(),
	private_foundation: z.boolean().optional(),
	us_territory_government: z.boolean().optional(),
});
const inputQi785 = z.strictObject({
	qi_status: z.boolean().optional(),
	assumes_primary_withholding: z.boolean().optional(),
	assumes_primary_withholding_ptp_sales: z.boolean().optional(),
	assumes_primary_withholding_as_ptp_nominee: z.boolean().optional(),
	assumes_primary_withholding_as_qsl: z.boolean().optional(),
	assumes_primary_withholding_us_interest: z.boolean().optional(),
	assumes_1099_reporting_for_us_persons: z.boolean().optional(),
	does_not_assume_1099_reporting: z.boolean().optional(),
	meets_requirements_for_us_payee_pool: z.boolean().optional(),
	has_documentation_for_us_payee_pool: z.boolean().optional(),
	qdd_status: z.boolean().optional(),
});
const inputNonqualifiedIntermediary786 = z.strictObject({
	not_acting_as_qi: z.boolean().optional(),
	has_provide_withholding_statement: z.boolean().optional(),
	meets_requirements_for_us_payee_pool: z.boolean().optional(),
	assumes_primary_withholding_as_qsl: z.boolean().optional(),
	withholding_statement_consistency_verified: z.boolean().optional(),
});
const inputTerritoryFinancialInstitution787 = z.strictObject({
	territory_financial_institution: z.boolean().optional(),
	agrees_treat_as_us_person: z.boolean().optional(),
	has_provide_withholding_statement: z.boolean().optional(),
	agrees_treat_as_us_person_for_ptp_sales: z.boolean().optional(),
	agrees_act_as_nominee_for_ptp_distributions: z.boolean().optional(),
	not_nominee_for_ptp_distributions: z.boolean().optional(),
});
const inputUsBranch788 = z.strictObject({
	us_branch: z.boolean().optional(),
	agrees_treat_as_us_person: z.boolean().optional(),
	has_provide_withholding_statement: z.boolean().optional(),
	agrees_act_as_us_person_for_ptp_sales: z.boolean().optional(),
	agrees_act_as_nominee_for_ptp_distributions: z.boolean().optional(),
	not_nominee_for_ptp_distributions: z.boolean().optional(),
});
const inputWithholdingForeignEntity789 = z.strictObject({
	compliance_with_agreement: z.boolean().optional(),
});
const inputNonwithholdingForeignEntity790 = z.strictObject({
	non_eci_payment: z.boolean().optional(),
	partner_in_lower_tier_partnership: z.boolean().optional(),
	has_receive_amount_from_partnership_transfer: z.boolean().optional(),
	has_provide_modified_amount_statement: z.boolean().optional(),
	acts_on_behalf_of_grantors: z.boolean().optional(),
	reliable_for_alternative_withholding: z.boolean().optional(),
});
const inputW8ImyCertification791 = z.strictObject({
	qi: inputQi785.optional(),
	nonqualified_intermediary: inputNonqualifiedIntermediary786.optional(),
	territory_financial_institution:
		inputTerritoryFinancialInstitution787.optional(),
	us_branch: inputUsBranch788.optional(),
	withholding_foreign_entity: inputWithholdingForeignEntity789.optional(),
	nonwithholding_foreign_entity: inputNonwithholdingForeignEntity790.optional(),
});
const inputType792 = z.literal([
	'INDIVIDUAL_OR_SOLE_PROPRIETOR',
	'C_CORPORATION',
	'S_CORPORATION',
	'PARTNERSHIP',
	'TRUST_OR_ESTATE',
	'LLC',
	'OTHER',
]);
const inputTaxClassification793 = z.strictObject({
	type: inputType792,
	llc_type: z.literal(['C', 'S', 'P']).optional(),
	has_foreign_beneficiaries: z.boolean().optional(),
});
const inputProfileDetails794 = z.strictObject({
	name: z.string(),
	tax_identifier: inputTaxIdentifier781,
	address: inputAddress782,
	country: z.string().optional(),
	date_of_birth: z.string().optional(),
	disregarded_entity_name: z.string().optional(),
	entity_type: inputEntityType783.optional(),
	foreign_tax_identifier: z.string().optional(),
	reference_number: z.string().optional(),
	mailing_address: inputAddress782.optional(),
	w8_exp_certification: inputW8ExpCertification784.optional(),
	w8_imy_certification: inputW8ImyCertification791.optional(),
	business_name: z.string().optional(),
	tax_classification: inputTaxClassification793.optional(),
	electronic_delivery_consent: z.boolean().optional(),
	business_address: inputAddress782.optional(),
	taxable_income_items: z.string().optional(),
	passport_number: z.string().optional(),
	visa_type: z.string().optional(),
	entry_to_us_date: z.string().optional(),
	current_non_immigrant_status: z.string().optional(),
	current_non_immigrant_status_expiry_date: z.string().optional(),
	foreign_scholar: z.boolean().optional(),
	us_address: inputAddress782.optional(),
	independent_personal_services: z.string().optional(),
	total_paid_compensation: z.string().optional(),
	exempt_from_withholding: z.boolean().optional(),
	tax_treaty: z.string().optional(),
	tax_article: z.string().optional(),
	total_compensation: z.string().optional(),
	has_non_compensatory_income: z.boolean().optional(),
	non_compensatory_total_income: z.string().optional(),
	non_compensatory_tax_treaty: z.string().optional(),
	non_compensatory_tax_article: z.string().optional(),
	non_compensatory_exempt_amount: z.string().optional(),
	exemption_justification: z.string().optional(),
});
const inputCreateBeneficiaryTaxProfileBody795 = z.strictObject({
	type: inputType778,
	external_id: z.string(),
	signature_name: z.string(),
	supporting_documents: z.array(inputSupportingDocumentsItem780).optional(),
	profile_details: inputProfileDetails794,
});
const responseStatus796 = z.literal([
	'SUBMITTED',
	'REJECTED',
	'ACTION_REQUIRED',
	'SUPERSEDED',
	'READY',
]);
const responseSupportingDocumentsItem797 = z.object({
	tag: inputTag779,
	file_id: z.string(),
	description: z.string().nullish(),
});
const responseType798 = z.literal([
	'TAX_IDENTIFIER',
	'STATE',
	'CITY',
	'COUNTRY_CODE',
	'BUSINESS_NAME',
	'PHONE_NUMBER',
]);
const responsePayerInfoRequiredItem799 = z
	.object({
		type: responseType798.nullish(),
		description: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRequirements800 = z
	.object({
		payer_info_required: z.array(responsePayerInfoRequiredItem799).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTaxIdentifier801 = z.object({
	type: z.literal(['SSN', 'EIN', 'ITIN', 'QI_EIN', 'WP_EIN', 'WT_EIN']),
	number: z.string(),
});
const responseMailingAddress802 = z.object({
	country_code: z.string(),
	country_name: z.string(),
	address_line1: z.string(),
	address_line2: z.string().nullish(),
	postcode: z.string(),
	state: z.string(),
	state_code: z.string().nullish(),
	suburb: z.string(),
});
const responseW8ExpCertification803 = z
	.object({
		foreign_government: z.boolean().nullish(),
		integral_part_of_government: z.boolean().nullish(),
		integral_part_government_name: z.string().nullish(),
		controlled_entity: z.boolean().nullish(),
		controlling_government_name: z.string().nullish(),
		no_commercial_activity: z.boolean().nullish(),
		no_us_commercial_activity: z.boolean().nullish(),
		international_organization: z.boolean().nullish(),
		foreign_central_bank_of_issue: z.boolean().nullish(),
		has_irs_determination_letter: z.boolean().nullish(),
		irs_determination_letter_date: z.string().nullish(),
		has_us_counsel_opinion: z.boolean().nullish(),
		not_private_foundation: z.boolean().nullish(),
		private_foundation: z.boolean().nullish(),
		us_territory_government: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseQi804 = z
	.object({
		qi_status: z.boolean().nullish(),
		assumes_primary_withholding: z.boolean().nullish(),
		assumes_primary_withholding_ptp_sales: z.boolean().nullish(),
		assumes_primary_withholding_as_ptp_nominee: z.boolean().nullish(),
		assumes_primary_withholding_as_qsl: z.boolean().nullish(),
		assumes_primary_withholding_us_interest: z.boolean().nullish(),
		assumes_1099_reporting_for_us_persons: z.boolean().nullish(),
		does_not_assume_1099_reporting: z.boolean().nullish(),
		meets_requirements_for_us_payee_pool: z.boolean().nullish(),
		has_documentation_for_us_payee_pool: z.boolean().nullish(),
		qdd_status: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseNonqualifiedIntermediary805 = z
	.object({
		not_acting_as_qi: z.boolean().nullish(),
		has_provide_withholding_statement: z.boolean().nullish(),
		meets_requirements_for_us_payee_pool: z.boolean().nullish(),
		assumes_primary_withholding_as_qsl: z.boolean().nullish(),
		withholding_statement_consistency_verified: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTerritoryFinancialInstitution806 = z
	.object({
		territory_financial_institution: z.boolean().nullish(),
		agrees_treat_as_us_person: z.boolean().nullish(),
		has_provide_withholding_statement: z.boolean().nullish(),
		agrees_treat_as_us_person_for_ptp_sales: z.boolean().nullish(),
		agrees_act_as_nominee_for_ptp_distributions: z.boolean().nullish(),
		not_nominee_for_ptp_distributions: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseUsBranch807 = z
	.object({
		us_branch: z.boolean().nullish(),
		agrees_treat_as_us_person: z.boolean().nullish(),
		has_provide_withholding_statement: z.boolean().nullish(),
		agrees_act_as_us_person_for_ptp_sales: z.boolean().nullish(),
		agrees_act_as_nominee_for_ptp_distributions: z.boolean().nullish(),
		not_nominee_for_ptp_distributions: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseWithholdingForeignEntity808 = z
	.object({ compliance_with_agreement: z.boolean().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseNonwithholdingForeignEntity809 = z
	.object({
		non_eci_payment: z.boolean().nullish(),
		partner_in_lower_tier_partnership: z.boolean().nullish(),
		has_receive_amount_from_partnership_transfer: z.boolean().nullish(),
		has_provide_modified_amount_statement: z.boolean().nullish(),
		acts_on_behalf_of_grantors: z.boolean().nullish(),
		reliable_for_alternative_withholding: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseW8ImyCertification810 = z
	.object({
		qi: responseQi804.nullish(),
		nonqualified_intermediary: responseNonqualifiedIntermediary805.nullish(),
		territory_financial_institution:
			responseTerritoryFinancialInstitution806.nullish(),
		us_branch: responseUsBranch807.nullish(),
		withholding_foreign_entity: responseWithholdingForeignEntity808.nullish(),
		nonwithholding_foreign_entity:
			responseNonwithholdingForeignEntity809.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTaxClassification811 = z.object({
	type: inputType792,
	llc_type: z.literal(['C', 'S', 'P']).nullish(),
	has_foreign_beneficiaries: z.boolean().nullish(),
});
const responseProfileDetails812 = z.object({
	name: z.string(),
	tax_identifier: responseTaxIdentifier801,
	country: z.string().nullish(),
	disregarded_entity_name: z.string().nullish(),
	entity_type: inputEntityType783.nullish(),
	foreign_tax_identifier: z.string().nullish(),
	reference_number: z.string().nullish(),
	mailing_address: responseMailingAddress802.nullish(),
	w8_exp_certification: responseW8ExpCertification803.nullish(),
	w8_imy_certification: responseW8ImyCertification810.nullish(),
	business_name: z.string().nullish(),
	tax_classification: responseTaxClassification811.nullish(),
	electronic_delivery_consent: z.boolean().nullish(),
	business_address: responseMailingAddress802.nullish(),
	taxable_income_items: z.string().nullish(),
	passport_number: z.string().nullish(),
	visa_type: z.string().nullish(),
	entry_to_us_date: z.string().nullish(),
	current_non_immigrant_status: z.string().nullish(),
	current_non_immigrant_status_expiry_date: z.string().nullish(),
	foreign_scholar: z.boolean().nullish(),
	us_address: responseMailingAddress802.nullish(),
	independent_personal_services: z.string().nullish(),
	total_paid_compensation: z.string().nullish(),
	exempt_from_withholding: z.boolean().nullish(),
	tax_treaty: z.string().nullish(),
	tax_article: z.string().nullish(),
	total_compensation: z.string().nullish(),
	has_non_compensatory_income: z.boolean().nullish(),
	non_compensatory_total_income: z.string().nullish(),
	non_compensatory_tax_treaty: z.string().nullish(),
	non_compensatory_tax_article: z.string().nullish(),
	non_compensatory_exempt_amount: z.string().nullish(),
	exemption_justification: z.string().nullish(),
});
const responseCreateBeneficiaryTaxProfileResult813 = z.object({
	id: z.string().min(1),
	version: z.int(),
	status: responseStatus796,
	type: inputType778,
	external_id: z.string(),
	signature_name: z.string().nullish(),
	supporting_documents: z.array(responseSupportingDocumentsItem797).nullish(),
	requirements: responseRequirements800.nullish(),
	profile_details: responseProfileDetails812.nullish(),
	failure_reason: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args310 = z.strictObject({
	body: inputCreateBeneficiaryTaxProfileBody795,
});
const responseListBeneficiaryTaxProfilesResult814 = z.object({
	items: z.array(responseCreateBeneficiaryTaxProfileResult813),
	page_before: z.string().nullish(),
	page_after: z.string().nullish(),
});
const args312 = z.strictObject({
	external_id: z.string().optional(),
	status: responseStatus796.optional(),
	type: inputType778.optional(),
	page: z.string().optional(),
	page_size: z.int().min(10).max(200).optional(),
	from_created_at: z.string().optional(),
	to_created_at: z.string().optional(),
});
const args314 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	type: inputType778.optional(),
	page: z.string().optional(),
	page_size: z.int().min(10).max(200).optional(),
	from_created_at: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputCreateBeneficiaryTaxProfileAmendmentBody815 = z.strictObject({
	type: inputType778,
	signature_name: z.string(),
	supporting_documents: z.array(inputSupportingDocumentsItem780).optional(),
	profile_details: inputProfileDetails794,
});
const responseCreateBeneficiaryTaxProfileAmendmentResult816 = z.object({
	id: z.string().min(1),
	type: inputType778,
	status: z.literal(['PENDING', 'APPROVED', 'REJECTED']).nullish(),
	beneficiary_tax_profile:
		responseCreateBeneficiaryTaxProfileResult813.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args315 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreateBeneficiaryTaxProfileAmendmentBody815,
});
const args316 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	amendment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseStatus817 = z.literal([
	'NOT_READY',
	'FILING_NOT_APPLICABLE',
	'FILING_OPTIONAL',
	'FILING_REQUIRED',
	'FILING_IN_PROGRESS',
	'FILED',
	'ACCEPTED',
	'REJECTED',
	'EXPIRED',
]);
const responsePayerInfo818 = z
	.object({
		name: z.string().nullish(),
		tax_identifier: responseTaxIdentifier801.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRecipientInfo819 = z
	.object({
		name: z.string().nullish(),
		tax_identifier: responseTaxIdentifier801.nullish(),
		beneficiary_tax_profile_id: z.string().nullish(),
		beneficiary_tax_profile_version: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrieveBeneficiaryTaxStatementResult820 = z.object({
	id: z.string().min(1),
	external_id: z.string(),
	tax_year: z.int(),
	type: z.literal(['1099-NEC', '1099-K']),
	status: responseStatus817,
	payer_info: responsePayerInfo818.nullish(),
	recipient_info: responseRecipientInfo819.nullish(),
	total_taxable_amount: z.string().nullish(),
	rejection_reason: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseListBeneficiaryTaxStatementsResult821 = z.object({
	items: z.array(responseRetrieveBeneficiaryTaxStatementResult820),
	page_before: z.string().nullish(),
	page_after: z.string().nullish(),
});
const args318 = z.strictObject({
	external_id: z.string().optional(),
	status: responseStatus817.optional(),
	tax_year: z.int(),
	page: z.string().optional(),
	page_size: z.int().min(10).max(200).optional(),
});
const inputCreatePayerBody822 = z.strictObject({
	nickname: z.string().optional(),
	payer: inputPayer720,
});
const responseCreatePayerResult823 = z.object({
	id: z.string().min(1),
	nickname: z.string().nullish(),
	payer: responsePayer47.nullish(),
});
const args320 = z.strictObject({ body: inputCreatePayerBody822 });
const responseListPayersResult824 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreatePayerResult823).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args322 = z.strictObject({
	entity_type: z.string().optional(),
	from_date: z.iso.datetime({ offset: true }).optional(),
	name: z.string().optional(),
	nick_name: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	to_date: z.iso.datetime({ offset: true }).optional(),
});
const args323 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreatePayerBody822,
});
const inputPayersSchemaBody825 = z.strictObject({
	create_payer_request: inputCreatePayerBody822.optional(),
	relaxed_validation: z.string().optional(),
	use_payer_full_address: z.string().optional(),
});
const args326 = z.strictObject({ body: inputPayersSchemaBody825 });
const inputCreateTransferBody826 = z.strictObject({
	application_fee_options: z
		.array(inputApplicationFeeOptionsItem711)
		.optional(),
	beneficiary: inputBeneficiary730.optional(),
	beneficiary_id: z.string().optional(),
	client_data: z.string().optional(),
	fee_paid_by: z.string().optional(),
	lock_rate_on_create: z.boolean().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payer: inputPayer720.optional(),
	payer_id: z.string().optional(),
	quote_id: z.string().optional(),
	reason: z.string(),
	reference: z.string(),
	remarks: z.string().optional(),
	request_id: z.string(),
	source_amount: z.string().optional(),
	source_currency: z.string().optional(),
	swift_charge_option: z.string().optional(),
	transfer_amount: z.string().optional(),
	transfer_currency: z.string(),
	transfer_date: z.string().optional(),
	transfer_method: z.string().optional(),
});
const responseDispatchInfo827 = z
	.object({
		external_reference: z.string().nullish(),
		external_reference_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDetails828 = z
	.object({
		type: z.string().nullish(),
		reason_codes: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFailure829 = z
	.object({
		code: z.string().nullish(),
		message: z.string().nullish(),
		details: responseDetails828.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFunding830 = z.object({
	deposit_type: z.string().nullish(),
	failure_details: responseFailureDetails213.nullish(),
	failure_reason: z.string().nullish(),
	funding_source_id: z.string().nullish(),
	status: z.string(),
});
const responseCreateTransferResult831 = z.object({
	amount_beneficiary_receives: z.number(),
	amount_payer_pays: z.number(),
	application_fee_options: z
		.array(responseApplicationFeeOptionsItem723)
		.nullish(),
	application_fees: z.array(responseApplicationFeesItem724).nullish(),
	batch_transfer_id: z.string().nullish(),
	beneficiary: responseBeneficiary725,
	beneficiary_id: z.string().nullish(),
	conversion: z
		.object({ currency_pair: z.string(), rate: z.number() })
		.nullish(),
	created_at: z.string(),
	dispatch_date: z.string().nullish(),
	dispatch_info: responseDispatchInfo827.nullish(),
	failure: responseFailure829.nullish(),
	fee_amount: z.number(),
	fee_currency: z.string(),
	fee_paid_by: z.string(),
	funding: responseFunding830,
	id: z.string().min(1),
	lock_rate_on_create: z.boolean().nullish(),
	payer: responsePayer47,
	payer_id: z.string().nullish(),
	prepayment: z.object({ amount: z.number(), currency: z.string() }).nullish(),
	reason: z.string(),
	reference: z.string(),
	remarks: z.string().nullish(),
	request_id: z.string(),
	short_reference_id: z.string(),
	source_amount: z.number(),
	source_currency: z.string(),
	status: z.string(),
	swift_charge_option: z.string().nullish(),
	transfer_amount: z.number(),
	transfer_currency: z.string(),
	transfer_date: z.string(),
	transfer_method: z.string(),
	updated_at: z.string(),
});
const args327 = z.strictObject({ body: inputCreateTransferBody826 });
const responseListTransfersResult832 = z
	.object({
		items: z.array(responseCreateTransferResult831).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args329 = z.strictObject({
	batch_transfer_id: z.uuid().optional(),
	beneficiary_id: z.uuid().optional(),
	from_created_at: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
	request_id: z.string().optional(),
	short_reference_id: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
	transfer_currency: z.string().optional(),
});
const inputTransfersValidateBody833 = z.strictObject({
	application_fee_options: z
		.array(inputApplicationFeeOptionsItem711)
		.optional(),
	beneficiary: inputBeneficiary717.optional(),
	beneficiary_id: z.string().optional(),
	client_data: z.string().optional(),
	fee_paid_by: z.string().optional(),
	lock_rate_on_create: z.boolean().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payer: inputPayer720.optional(),
	payer_id: z.string().optional(),
	quote_id: z.string().optional(),
	reason: z.string(),
	reference: z.string(),
	remarks: z.string().optional(),
	request_id: z.string(),
	source_amount: z.string().optional(),
	source_currency: z.string().optional(),
	swift_charge_option: z.string().optional(),
	transfer_amount: z.string().optional(),
	transfer_currency: z.string(),
	transfer_date: z.string().optional(),
	transfer_method: z.string().optional(),
});
const args331 = z.strictObject({ body: inputTransfersValidateBody833 });
const responseItemsItem834 = z.object({
	amount: z.number().nullish(),
	beneficiary_bank_account_name: z.string().nullish(),
	beneficiary_bank_account_number: z.string().nullish(),
	client_request_id: z.string().nullish(),
	closing_balance: z.number().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	debit_credit_flag: z.literal(['DEBIT', 'CREDIT']).nullish(),
	id: z.string().min(1),
	opening_balance: z.number().nullish(),
	posted_at: z.string().nullish(),
	reason: z.string().nullish(),
	reference: z.string().nullish(),
	remitter_name: z.string().nullish(),
	remitting_bank: z.string().nullish(),
	request_id: z.string().nullish(),
	type: z.string().nullish(),
});
const responseListReconciliationBalancesResult835 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem834).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args333 = z.strictObject({
	client_request_id: z.string().optional(),
	currency: z.string().optional(),
	from_posted_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	to_posted_at: z.string().optional(),
	type: z.string().optional(),
});
const args334 = z.strictObject({
	not_found_as_error: z.boolean().optional(),
	body: z.array(z.string()),
});
const responseItemsItem836 = z.object({
	amount: z.number().nullish(),
	beneficiary_bank_account_name: z.string().nullish(),
	beneficiary_bank_account_number: z.string().nullish(),
	client_request_id: z.string().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	id: z.string().min(1),
	reason: z.string().nullish(),
	reference: z.string().nullish(),
	remitter_name: z.string().nullish(),
	remitting_bank: z.string().nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
});
const responseListReconciliationTransactionsResult837 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem836).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args335 = z.strictObject({
	client_request_id: z.string().optional(),
	from_created_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	to_created_at: z.string().optional(),
	type: z.string().optional(),
});
const inputIssuingFraudFeedbackBody838 = z.strictObject({
	authorization_id: z.string(),
	cardholder_decision: z.string().optional(),
});
const responseIssuingFraudFeedbackResult839 = z
	.object({
		authorization_id: z.string().nullish(),
		card_id: z.string().nullish(),
		cardholder_decision: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args337 = z.strictObject({ body: inputIssuingFraudFeedbackBody838 });
const responseAttachmentsItem840 = z
	.object({ file_id: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseIdentityDocument841 = z
	.object({
		back_file_id: z.string().nullish(),
		front_file_id: z.string().nullish(),
		issuing_country: z.string().nullish(),
		number: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseType842 = z.literal([
	'TEXT',
	'ATTACHMENT',
	'IDENTITY_DOCUMENT',
	'CONFIRMATION',
	'LIVENESS',
	'ADDRESS',
]);
const responseAnswer843 = z
	.object({
		attachments: z.array(responseAttachmentsItem840).nullish(),
		comment: z.string().nullish(),
		confirmed: z.boolean().nullish(),
		identity_document: responseIdentityDocument841.nullish(),
		text: z.string().nullish(),
		type: responseType842.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDescription844 = z
	.object({ en: z.string().nullish(), zh: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus845 = z.literal([
	'NOT_STARTED',
	'STARTED',
	'SUBMITTED',
	'SUCCEEDED',
	'FAILED',
]);
const responseLiveness846 = z
	.object({ status: responseStatus845.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseSourcesItem847 = z.object({
	id: z.string().min(1),
	person: z.object({}).nullish(),
	type: z.string().nullish(),
});
const responseUploadedOrdersItem848 = z
	.object({ order_id: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseQuestionsItem849 = z.object({
	answer: responseAnswer843.nullish(),
	attachments: z.array(responseAttachmentsItem840).nullish(),
	comment: z.string().nullish(),
	description: responseDescription844.nullish(),
	id: z.string().min(1),
	key: z.string().nullish(),
	liveness: responseLiveness846.nullish(),
	sources: z.array(responseSourcesItem847).nullish(),
	title: responseDescription844.nullish(),
	uploaded_orders: z.array(responseUploadedOrdersItem848).nullish(),
});
const responseActiveRequest850 = z
	.object({
		created_at: z.string().nullish(),
		expires_at: z.string().nullish(),
		questions: z.array(responseQuestionsItem849).nullish(),
		updated_at: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrieveRequestForInformationRfiResult851 = z.object({
	account_id: z.string().nullish(),
	active_request: responseActiveRequest850.nullish(),
	answered_requests: z.array(responseActiveRequest850).nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	status: z.string().nullish(),
	sub_type: z.string().nullish(),
	type: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseListRequestForInformationRfiResult852 = z
	.object({
		items: z.array(responseRetrieveRequestForInformationRfiResult851).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args339 = z.strictObject({
	end_created_at: z.string().optional(),
	from_created_at: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
	statuses: z.array(z.string()).optional(),
	types: z.array(z.string()).optional(),
});
const inputAddress853 = z.strictObject({
	address_line1: z.string().optional(),
	address_line2: z.string().optional(),
	country_code: z.string().optional(),
	postcode: z.string().optional(),
	state: z.string().optional(),
	suburb: z.string().optional(),
});
const inputIdentityDocument854 = z.strictObject({
	back_file_id: z.string().optional(),
	front_file_id: z.string().optional(),
	issuing_country: z.string().optional(),
	number: z.string().optional(),
	type: z.string().optional(),
});
const inputAnswer855 = z.strictObject({
	address: inputAddress853.optional(),
	attachments: z
		.array(z.strictObject({ file_id: z.string().optional() }))
		.optional(),
	comment: z.string().optional(),
	confirmed: z.boolean().optional(),
	identity_document: inputIdentityDocument854.optional(),
	text: z.string().optional(),
	type: responseType842.optional(),
});
const inputQuestionsItem856 = z.strictObject({
	answer: inputAnswer855.optional(),
	id: z.string().optional(),
});
const inputRespondBody857 = z.strictObject({
	questions: z.array(inputQuestionsItem856).optional(),
});
const args340 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputRespondBody857,
});
const responseFile858 = z
	.object({ name: z.string().nullish(), expires_at: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrieveRiskReportResult859 = z.object({
	id: z.string().min(1),
	status: z.literal(['PENDING', 'COMPLETED', 'FAILED']),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	type: z.literal(['PAYMENT_FRAUD_REPORT']).nullish(),
	file: responseFile858.nullish(),
	failure_reason: z.string().nullish(),
});
const inputGenerateRiskReportBody860 = z.strictObject({
	start_date: z.iso.date(),
	end_date: z.iso.date(),
	type: z.literal(['PAYMENT_FRAUD_REPORT']),
});
const args342 = z.strictObject({ body: inputGenerateRiskReportBody860 });
const inputCreateSellerBody861 = z.strictObject({
	address: inputAddress853.optional(),
	business_identification_number: z.string().optional(),
	email: z.string().optional(),
	industry_code: z.string().optional(),
	legal_entity_name: z.string().optional(),
	merchant_category_code: z.string().optional(),
	phone_number: z.string().optional(),
	registration_country: z.string().optional(),
	registration_date: z.string().optional(),
	trading_name: z.string().optional(),
	websites: z.array(z.strictObject({ url: z.string().optional() })).optional(),
});
const responseCreateSellerResult862 = z.object({
	created_at: z.string().nullish(),
	id: z.string().min(1),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args343 = z.strictObject({ body: inputCreateSellerBody861 });
const responseDetails863 = z
	.object({
		industry_code: z.string().nullish(),
		legal_entity_name: z.string().nullish(),
		merchant_category_code: z.string().nullish(),
		registration_country: z.string().nullish(),
		registration_date: z.string().nullish(),
		trading_name: z.string().nullish(),
		websites: z.array(z.object({})).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrieveSellerResult864 = z.object({
	created_at: z.string().nullish(),
	details: responseDetails863.nullish(),
	id: z.string().min(1),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseRetrieveWatchlistResult865 = z.object({
	action: z.string().nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	reason: z.string().nullish(),
	request_id: z.string().nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
	updated_at: z.string().nullish(),
	value: z.string().nullish(),
});
const args346 = z.strictObject({
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListWatchlistResult866 = z
	.object({
		items: z.array(responseRetrieveWatchlistResult865).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args347 = z.strictObject({
	action: z.string().optional(),
	from_created_at: z.iso.datetime({ offset: true }).optional(),
	page: z.string().optional(),
	page_size: z.int().min(1).max(2000).optional(),
	status: z.string().optional(),
	to_created_at: z.iso.datetime({ offset: true }).optional(),
	type: z.string().optional(),
	value: z.string().optional(),
});
const inputUpdateWatchlistBody867 = z.strictObject({
	reason: z.string().optional(),
	request_id: z.string(),
	status: z.string().optional(),
	value: z.string().optional(),
});
const args348 = z.strictObject({
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateWatchlistBody867,
});
const inputCreateWatchlistBody868 = z.strictObject({
	action: z.string(),
	reason: z.string().optional(),
	request_id: z.string(),
	status: z.string().optional(),
	type: z.string(),
	value: z.string(),
});
const args349 = z.strictObject({ body: inputCreateWatchlistBody868 });
const inputTag869 = z.literal([
	'DRIVERS_LICENSE_FRONT',
	'DRIVERS_LICENSE_BACK',
	'PERSONAL_ID_FRONT',
	'PERSONAL_ID_BACK',
	'PASSPORT',
	'MEDICARE_CARD',
	'OTHER',
]);
const inputAdditionalFilesItem870 = z.strictObject({
	description: z.string().optional(),
	file_id: z.string().optional(),
	tag: inputTag869.optional(),
});
const inputAttachments871 = z.strictObject({
	additional_files: z.array(inputAdditionalFilesItem870).optional(),
});
const inputEstimatedMonthlyRevenue872 = z.strictObject({
	amount: z.string().optional(),
	currency: z.string().optional(),
});
const inputAccountUsage873 = z.strictObject({
	estimated_monthly_revenue: inputEstimatedMonthlyRevenue872.optional(),
	product_reference: z.array(z.string()).optional(),
});
const inputTag874 = z.literal([
	'ACRA_COMPANY_PROFILE_DOCUMENT',
	'ANNUAL_REPORT',
	'ANNUAL_RETURN',
	'ARTICLES_OF_ASSOCIATION',
	'ASIC_CURRENT_COMPANY_EXTRACT',
	'ASSUMED_NAME_CERTIFICATE',
	'AUTHORIZED_SIGNATORY_DISCLOSURE',
	'BUSINESS_LICENSE',
	'CERTIFICATE_OF_INCORPORATION',
	'CERTIFICATION_REGISTRATION',
	'COMPANY_CERTIFICATE',
	'COMPANY_CONSTITUTION',
	'COMPANY_PROFILE',
	'CONFIRMATION_STATEMENT',
	'DIRECTOR_LIST',
	'EIN_LETTER',
	'LEGAL_NAME_AND_ADDRESS',
	'OPERATING_AGREEMENT',
	'PARTNERSHIP_AGREEMENT',
	'REGISTRATION_CERTIFICATE',
	'SHAREHOLDING_STRUCTURE_CHART',
	'SUPPORTIVE_OTHER',
	'TRUST_DEED',
	'UNIT_HOLDER_REGISTER',
	'UBO_SUPPORTIVE',
	'THIRD_PARTY_SHAREHOLDING_DOCUMENT',
]);
const inputBusinessDocumentsItem875 = z.strictObject({
	description: z.string().optional(),
	file_id: z.string().optional(),
	tag: inputTag874.optional(),
});
const inputAttachments876 = z.strictObject({
	business_documents: z.array(inputBusinessDocumentsItem875).optional(),
});
const inputBusinessStructure877 = z.literal([
	'COMPANY',
	'CORPORATION',
	'GENERAL_PARTNERSHIP',
	'LIMITED_LIABILITY_COMPANY',
	'LIMITED_LIABILITY_PARTNERSHIP',
	'LIMITED_PARTNERSHIP',
	'PARTNERSHIP',
	'SELF_MANAGED_SUPER_FUND',
	'SOLE_PROPRIETOR',
	'NON_REGISTERED_SOLE_PROPRIETOR',
	'TRUST',
	'OTHER',
]);
const inputBusinessDetails878 = z.strictObject({
	account_usage: inputAccountUsage873.optional(),
	as_trustee: z.boolean().optional(),
	attachments: inputAttachments876.optional(),
	business_address: inputAddress853.optional(),
	business_identifiers: z.array(inputBusinessIdentifiersItem320).optional(),
	business_name: z.string().optional(),
	business_name_english: z.string().optional(),
	business_name_trading: z.string().optional(),
	business_start_date: z.string().optional(),
	business_structure: inputBusinessStructure877.optional(),
	contact_number: z.string().optional(),
	description_of_goods_or_services: z.string().optional(),
	explanation_for_high_risk_countries_exposure: z.string().optional(),
	exports_goods_or_services: z.boolean().optional(),
	fax_number: z.string().optional(),
	has_governing_document: z.boolean().optional(),
	has_member_holding_public_office: z.boolean().optional(),
	has_nominee_shareholders: z.boolean().optional(),
	has_prior_financial_institution_refusal: z.boolean().optional(),
	has_ringgit_borrowing: z.boolean().optional(),
	industry_category_code: z.string().optional(),
	no_shareholders_with_over_25percent: z.boolean().optional(),
	operating_country: z.array(z.string()).optional(),
	registration_address: inputAddress853.optional(),
	registration_address_english: inputAddress853.optional(),
	state_of_incorporation: z.string().optional(),
	url: z.string().optional(),
});
const inputTag879 = z.literal([
	'PERSON_PURPORTING_TO_ACT_AUTHORISATION_LETTER',
	'PERSON_NAME_CHANGE_CERTIFICATE',
	'APPLICANT_SIGNATURE',
	'PROOF_OF_ADDRESS',
	'VIDEO_SELFIE',
	'PHOTO_SELFIE',
	'SUPPORTIVE_OTHER',
	'APPOINTMENT_DOCUMENT',
]);
const inputBusinessPersonDocumentsItem880 = z.strictObject({
	description: z.string().optional(),
	file_id: z.string().optional(),
	tag: inputTag879.optional(),
});
const inputAttachments881 = z.strictObject({
	business_person_documents: z
		.array(inputBusinessPersonDocumentsItem880)
		.optional(),
});
const inputDriversLicense882 = z.strictObject({
	back_file_id: z.string().optional(),
	effective_at: z.iso.date().optional(),
	expire_at: z.iso.date().optional(),
	front_file_id: z.string().optional(),
	gender: z.string().optional(),
	issuing_state: z.string().optional(),
	number: z.string().optional(),
	version: z.string().optional(),
});
const inputPassport883 = z.strictObject({
	effective_at: z.iso.date().optional(),
	expire_at: z.iso.date().optional(),
	front_file_id: z.string().optional(),
	mrz_line1: z.string().optional(),
	mrz_line2: z.string().optional(),
	number: z.string().optional(),
});
const inputPersonalId884 = z.strictObject({
	back_file_id: z.string().optional(),
	effective_at: z.iso.date().optional(),
	expire_at: z.iso.date().optional(),
	front_file_id: z.string().optional(),
	number: z.string().optional(),
});
const inputTaxId885 = z.strictObject({
	number: z.string().optional(),
	type: z.literal(['SSN', 'VAT', 'ITIN', 'OTHERS']).optional(),
});
const inputPrimary886 = z.strictObject({
	drivers_license: inputDriversLicense882.optional(),
	identification_type: z
		.literal(['DRIVERS_LICENCE', 'PASSPORT', 'PERSONAL_ID', 'TAX_ID'])
		.optional(),
	issuing_country_code: z.string().optional(),
	passport: inputPassport883.optional(),
	personal_id: inputPersonalId884.optional(),
	tax_id: inputTaxId885.optional(),
});
const inputIdentifications887 = z.strictObject({
	primary: inputPrimary886.optional(),
	secondary: inputPrimary886.optional(),
});
const inputRolesItem888 = z.literal([
	'AUTHORISED_PERSON',
	'BENEFICIAL_OWNER',
	'CONTROLLING_PERSON',
	'DIRECTOR',
	'LEGAL_REPRESENTATIVE',
	'SIGNATORY',
]);
const inputBusinessPersonDetailsItem889 = z.strictObject({
	attachments: inputAttachments881.optional(),
	date_of_birth: z.iso.date().optional(),
	email: z.string().optional(),
	first_name: z.string().optional(),
	first_name_english: z.string().optional(),
	identifications: inputIdentifications887.optional(),
	job_title: z.string().optional(),
	last_name: z.string().optional(),
	last_name_english: z.string().optional(),
	live_selfie_file_id: z.string().optional(),
	middle_name: z.string().optional(),
	middle_name_english: z.string().optional(),
	nationality: z.string().optional(),
	ownership_percentage: z.number().optional(),
	phone_number: z.string().optional(),
	residential_address: inputAddress853.optional(),
	roles: z.array(inputRolesItem888).optional(),
});
const inputCardUsageItem890 = z.literal([
	'GENERAL_EXPENSES',
	'BUSINESS_EXPENSES',
	'EDUCATION',
	'TRAVEL_TRANSPORT',
	'INSURANCE',
	'SERVICES',
	'BILLS_UTILITIES',
	'INVESTMENT',
	'FEES_CHARGES',
	'HEALTHCARE',
	'HOUSING',
	'NO_CARD_USAGE',
]);
const inputCollectionFromItem891 = z.literal([
	'ALLOWANCE_FROM_FAMILY',
	'BENEFITS_FROM_STATE',
	'EMPLOYMENT_INCOME',
	'INVESTMENT_INCOME_NONPROPERTY',
	'INCOME_FROM_PROPERTY',
	'INCOME_FROM_MARKETPLLACES',
	'INSURANCE',
	'LOANS',
	'SAVINGS',
	'OTHER_THIRD_PARTIES',
	'PAYMENT_REFUNDS',
]);
const inputPayoutToItem892 = z.literal([
	'CONNECTED_AWX_ACCOUNT',
	'EDUCATIONAL_INSTITUTIONS',
	'FRIENDS_OR_RELATIVES',
	'MARKETPLACE_PLATFORM',
	'MARKETPLACE_SELLERS',
	'MOBILITY_PLATFORM',
	'OTHER_THIRD_PARTY_INDIVIDUALS',
	'OWN_BANK_ACCOUNT',
]);
const inputProductReferenceItem893 = z.literal([
	'CREATE_CARDS',
	'MAKE_TRANSFERS',
	'MARKETPLACE_WALLET',
	'MOBILITY_WALLET',
	'OTHERS',
	'PAYROLL_WALLET',
	'RECEIVE_TRANSFERS',
	'TRADE_SECURITIES',
	'TUITION_PAYMENTS',
]);
const inputAccountUsage894 = z.strictObject({
	card_usage: z.array(inputCardUsageItem890).optional(),
	collection_country_codes: z.array(z.string()).optional(),
	collection_from: z.array(inputCollectionFromItem891).optional(),
	expected_monthly_transaction_volume:
		inputEstimatedMonthlyRevenue872.optional(),
	payout_country_codes: z.array(z.string()).optional(),
	payout_to: z.array(inputPayoutToItem892).optional(),
	product_reference: z.array(inputProductReferenceItem893).optional(),
});
const inputTag895 = z.literal([
	'PERSON_NAME_CHANGE_CERTIFICATE',
	'PROOF_OF_ADDRESS',
	'SUPPORTIVE_OTHER',
	'VIDEO_SELFIE',
	'PHOTO_SELFIE',
]);
const inputIndividualDocumentsItem896 = z.strictObject({
	description: z.string().optional(),
	file_id: z.string().optional(),
	tag: inputTag895.optional(),
});
const inputAttachments897 = z.strictObject({
	individual_documents: z.array(inputIndividualDocumentsItem896).optional(),
});
const inputEmployer898 = z.strictObject({
	business_identifiers: z.array(inputBusinessIdentifiersItem320).optional(),
	business_name: z.string().optional(),
	industry_category_code: z.string().optional(),
});
const inputIdentificationType899 = z.literal([
	'DRIVERS_LICENSE',
	'MEDICARE_CARD',
	'PASSPORT',
	'PERSONAL_ID',
	'TAX_ID',
]);
const inputMedicareCard900 = z.strictObject({
	back_file_id: z.string().optional(),
	card_number: z.string().optional(),
	color: z.literal(['BLUE', 'GREEN', 'YELLOW']).optional(),
	effective_at: z.iso.date().optional(),
	expire_at: z.iso.date().optional(),
	front_file_id: z.string().optional(),
	reference_number: z.string().optional(),
});
const inputTaxId901 = z.strictObject({
	number: z.string().optional(),
	type: z.literal(['SSN', 'ITIN']).optional(),
});
const inputPrimary902 = z.strictObject({
	drivers_license: inputDriversLicense882.optional(),
	identification_type: inputIdentificationType899.optional(),
	issuing_country_code: z.string().optional(),
	medicare_card: inputMedicareCard900.optional(),
	passport: inputPassport883.optional(),
	personal_id: inputPersonalId884.optional(),
	tax_id: inputTaxId901.optional(),
});
const inputIdentifications903 = z.strictObject({
	primary: inputPrimary902.optional(),
	secondary: inputPrimary902.optional(),
});
const inputOccupation904 = z.literal([
	'ACCOUNTANT',
	'ADMINISTRATION',
	'ARCHITECTURE',
	'ARTIST',
	'ATHLETE',
	'BEAUTY',
	'BUSINESSMAN',
	'CONSTRUCTION',
	'COOK',
	'DELIVERY',
	'DESIGNER',
	'ENGINEER',
	'FINANCE',
	'GOVERNMENT',
	'HEALTHCARE',
	'INSURANCE',
	'JOURNALIST',
	'LEGAL',
	'MANAGER',
	'MARKETING',
	'MEDIA',
	'MILITARY',
	'NURSE',
	'OFFICER',
	'OTHERS',
	'PILOT',
	'PROGRAMMER',
	'PRODUCTION',
	'REAL_ESTATE',
	'SALESPERSON',
	'SELF_EMPLOYMENT',
	'STUDENT',
	'SURVEYOR',
	'TEACHER',
	'TECHNICIAN',
	'TRAVEL',
	'UNEMPLOYED',
	'WAITER',
]);
const inputOtherNamesItem905 = z.strictObject({
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	middle_name: z.string().optional(),
});
const inputIndividualDetails906 = z.strictObject({
	account_usage: inputAccountUsage894.optional(),
	attachments: inputAttachments897.optional(),
	date_of_birth: z.iso.date().optional(),
	employer: inputEmployer898.optional(),
	estimated_monthly_income: inputEstimatedMonthlyRevenue872.optional(),
	first_name: z.string().optional(),
	first_name_english: z.string().optional(),
	has_member_holding_public_office: z.boolean().optional(),
	has_prior_financial_institution_refusal: z.boolean().optional(),
	identifications: inputIdentifications903.optional(),
	last_name: z.string().optional(),
	last_name_english: z.string().optional(),
	live_selfie_file_id: z.string().optional(),
	middle_name: z.string().optional(),
	middle_name_english: z.string().optional(),
	nationality: z.string().optional(),
	occupation: inputOccupation904.optional(),
	other_names: z.array(inputOtherNamesItem905).optional(),
	phone_number: z.string().optional(),
	photo_holding_identification_file_id: z.string().optional(),
	residential_address: inputAddress853.optional(),
	residential_address_english: inputAddress853.optional(),
});
const inputEstimatedTransactionVolume907 = z.strictObject({
	average_amount_per_transaction: z.string(),
	currency: z.string(),
	max_amount_per_transaction: z.string(),
	monthly_transaction_amount: z.string(),
});
const inputOperatingModelsItem908 = z.literal([
	'ONLINE_CHECKOUT',
	'INVOICES_OR_CUSTOM_ORDER_LINKS',
	'IN_PERSON',
]);
const inputPaymentDistributionItem909 = z.strictObject({
	payment_type: z.literal(['CARDS', 'BANK_DIRECT_DEBIT', 'OTHER']).optional(),
	percentage: z.string().optional(),
});
const inputStoreDetails910 = z.strictObject({
	cross_border_transaction_percent: z.string(),
	dispute_percent: z.string().optional(),
	employee_size: z.int().optional(),
	estimated_transaction_volume: inputEstimatedTransactionVolume907,
	financial_statements: z
		.array(z.strictObject({ file_id: z.string().optional() }))
		.optional(),
	fulfillment_days: z.int(),
	industry_code: z.string(),
	mcc: z.string().optional(),
	operating_models: z.array(inputOperatingModelsItem908),
	payment_distribution: z.array(inputPaymentDistributionItem909).optional(),
	refund_percent: z.string().optional(),
	selling_to_country_codes: z.array(z.string()).optional(),
	shipping_from_country_codes: z.array(z.string()).optional(),
	store_address: inputAddress853.optional(),
	store_description: z.string(),
	store_name: z.string(),
	store_photos: z.array(z.strictObject({ file_id: z.string() })).optional(),
	store_websites: z.array(z.strictObject({ url: z.string() })).optional(),
});
const inputBusinessPersonDetailsItem911 = z.strictObject({
	attachments: inputAttachments881.optional(),
	date_of_birth: z.iso.date().optional(),
	email: z.string().optional(),
	first_name: z.string().optional(),
	first_name_english: z.string().optional(),
	identifications: inputIdentifications887.optional(),
	job_title: z.string().optional(),
	last_name: z.string().optional(),
	last_name_english: z.string().optional(),
	live_selfie_file_id: z.string().optional(),
	middle_name: z.string().optional(),
	middle_name_english: z.string().optional(),
	nationality: z.string().optional(),
	phone_number: z.string().optional(),
	residential_address: inputAddress853.optional(),
	roles: z.array(inputRolesItem888).optional(),
});
const inputBusinessDetails912 = z.strictObject({
	attachments: inputAttachments876.optional(),
	business_identifiers: z.array(inputBusinessIdentifiersItem320).optional(),
	business_name: z.string().optional(),
	business_name_english: z.string().optional(),
	business_person_details: z
		.array(inputBusinessPersonDetailsItem911)
		.optional(),
	business_structure: z
		.literal(['COMPANY', 'PARTNERSHIP', 'SOLE_PROPRIETOR'])
		.optional(),
	contact_number: z.string().optional(),
	description_of_goods_or_services: z.string().optional(),
	explanation_for_high_risk_countries_exposure: z.string().optional(),
	industry_category_code: z.string().optional(),
	operating_country: z.array(z.string()).optional(),
	registration_address: inputAddress853.optional(),
	registration_address_english: inputAddress853.optional(),
	url: z.string().optional(),
});
const inputTag913 = z.literal([
	'DRIVERS_LICENSE_FRONT',
	'DRIVERS_LICENSE_BACK',
	'PERSONAL_ID_FRONT',
	'PERSONAL_ID_BACK',
	'PASSPORT',
]);
const inputIdentityFilesItem914 = z.strictObject({
	description: z.string().optional(),
	file_id: z.string().optional(),
	tag: inputTag913.optional(),
});
const inputAttachments915 = z.strictObject({
	identity_files: z.array(inputIdentityFilesItem914).optional(),
});
const inputIndividualDetailsItem916 = z.strictObject({
	address: inputAddress853.optional(),
	attachments: inputAttachments915.optional(),
	date_of_birth: z.iso.date().optional(),
	first_name: z.string().optional(),
	first_name_english: z.string().optional(),
	identification_drivers_license_version: z.string().optional(),
	identification_number: z.string().optional(),
	identification_type: z.string().optional(),
	last_name: z.string().optional(),
	last_name_english: z.string().optional(),
	nationality: z.string().optional(),
});
const inputTrusteeDetails917 = z.strictObject({
	business_details: inputBusinessDetails912.optional(),
	individual_details: z.array(inputIndividualDetailsItem916).optional(),
	legal_entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']).optional(),
});
const inputAccountDetails918 = z.strictObject({
	attachments: inputAttachments871.optional(),
	business_details: inputBusinessDetails878.optional(),
	business_person_details: z
		.array(inputBusinessPersonDetailsItem889)
		.optional(),
	individual_details: inputIndividualDetails906.optional(),
	legal_entity_id: z.string().optional(),
	legal_entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']).optional(),
	store_details: inputStoreDetails910.optional(),
	trustee_details: inputTrusteeDetails917.optional(),
});
const inputDeviceData919 = z.strictObject({
	ip_address: z.string().optional(),
	user_agent: z.string().optional(),
});
const inputTermsAndConditions920 = z.strictObject({
	agreed_at: z.string().optional(),
	device_data: inputDeviceData919.optional(),
	service_agreement_type: z.literal(['FULL', 'RECIPIENT']).optional(),
});
const inputCustomerAgreements921 = z.strictObject({
	agreed_to_biometrics_consent: z.boolean().optional(),
	agreed_to_data_usage: z.boolean().optional(),
	agreed_to_terms_and_conditions: z.boolean().optional(),
	opt_in_for_marketing: z.boolean().optional(),
	terms_and_conditions: inputTermsAndConditions920.optional(),
});
const inputPrimaryContact922 = z.strictObject({
	email: z.string().optional(),
	mobile: z.string().optional(),
});
const inputCreateAccountBody923 = z.strictObject({
	account_details: inputAccountDetails918.optional(),
	customer_agreements: inputCustomerAgreements921.optional(),
	identifier: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	nickname: z.string().optional(),
	primary_contact: inputPrimaryContact922.optional(),
});
const responseAdditionalFilesItem924 = z
	.object({
		description: z.string().nullish(),
		file_id: z.string().nullish(),
		tag: inputTag869.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAttachments925 = z
	.object({
		additional_files: z.array(responseAdditionalFilesItem924).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEstimatedMonthlyRevenue926 = z
	.object({ amount: z.string().nullish(), currency: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseAccountUsage927 = z
	.object({
		estimated_monthly_revenue: responseEstimatedMonthlyRevenue926.nullish(),
		product_reference: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTag928 = z.literal([
	'ACRA_COMPANY_PROFILE_DOCUMENT',
	'ANNUAL_REPORT',
	'ANNUAL_RETURN',
	'ARTICLES_OF_ASSOCIATION',
	'ASIC_CURRENT_COMPANY_EXTRACT',
	'ASSUMED_NAME_CERTIFICATE',
	'AUTHORIZED_SIGNATORY_DISCLOSURE',
	'BUSINESS_LICENSE',
	'CERTIFICATE_OF_INCORPORATION',
	'CERTIFICATION_REGISTRATION',
	'COMPANY_CERTIFICATE',
	'COMPANY_CONSTITUTION',
	'COMPANY_PROFILE',
	'CONFIRMATION_STATEMENT',
	'DIRECTOR_LIST',
	'LEGAL_NAME_AND_ADDRESS',
	'OPERATING_AGREEMENT',
	'PARTNERSHIP_AGREEMENT',
	'REGISTRATION_CERTIFICATE',
	'SHAREHOLDING_STRUCTURE_CHART',
	'SUPPORTIVE_OTHER',
	'TRUST_DEED',
	'UNIT_HOLDER_REGISTER',
	'UBO_SUPPORTIVE',
	'THIRD_PARTY_SHAREHOLDING_DOCUMENT',
	'EIN_LETTER',
]);
const responseBusinessDocumentsItem929 = z
	.object({
		description: z.string().nullish(),
		file_id: z.string().nullish(),
		tag: responseTag928.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAttachments930 = z
	.object({
		business_documents: z.array(responseBusinessDocumentsItem929).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBusinessAddress931 = z
	.object({
		address_line1: z.string().nullish(),
		address_line2: z.string().nullish(),
		country_code: z.string().nullish(),
		postcode: z.string().nullish(),
		state: z.string().nullish(),
		suburb: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBusinessDetails932 = z
	.object({
		account_usage: responseAccountUsage927.nullish(),
		as_trustee: z.boolean().nullish(),
		attachments: responseAttachments930.nullish(),
		business_address: responseBusinessAddress931.nullish(),
		business_identifiers: z.array(responseBusinessIdentifiersItem326).nullish(),
		business_name: z.string().nullish(),
		business_name_english: z.string().nullish(),
		business_name_trading: z.string().nullish(),
		business_start_date: z.string().nullish(),
		business_structure: inputBusinessStructure877.nullish(),
		description_of_goods_or_services: z.string().nullish(),
		explanation_for_high_risk_countries_exposure: z.string().nullish(),
		exports_goods_or_services: z.boolean().nullish(),
		fax_number: z.string().nullish(),
		has_governing_document: z.boolean().nullish(),
		has_member_holding_public_office: z.boolean().nullish(),
		has_nominee_shareholders: z.boolean().nullish(),
		has_prior_financial_institution_refusal: z.boolean().nullish(),
		has_ringgit_borrowing: z.boolean().nullish(),
		industry_category_code: z.string().nullish(),
		no_shareholders_with_over_25percent: z.boolean().nullish(),
		operating_country: z.array(z.string()).nullish(),
		registration_address: responseBusinessAddress931.nullish(),
		registration_address_english: responseBusinessAddress931.nullish(),
		state_of_incorporation: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBusinessPersonDocumentsItem933 = z
	.object({
		description: z.string().nullish(),
		file_id: z.string().nullish(),
		tag: inputTag879.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAttachments934 = z
	.object({
		business_person_documents: z
			.array(responseBusinessPersonDocumentsItem933)
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDriversLicense935 = z
	.object({
		back_file_id: z.string().nullish(),
		effective_at: z.string().nullish(),
		expire_at: z.string().nullish(),
		front_file_id: z.string().nullish(),
		gender: z.string().nullish(),
		issuing_state: z.string().nullish(),
		number: z.string().nullish(),
		version: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePassport936 = z
	.object({
		effective_at: z.string().nullish(),
		expire_at: z.string().nullish(),
		front_file_id: z.string().nullish(),
		mrz_line1: z.string().nullish(),
		mrz_line2: z.string().nullish(),
		number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePersonalId937 = z
	.object({
		back_file_id: z.string().nullish(),
		effective_at: z.string().nullish(),
		expire_at: z.string().nullish(),
		front_file_id: z.string().nullish(),
		number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePrimary938 = z
	.object({
		drivers_license: responseDriversLicense935.nullish(),
		identification_type: z
			.literal(['DRIVERS_LICENCE', 'PASSPORT', 'PERSONAL_ID', 'TAX_ID'])
			.nullish(),
		issuing_country_code: z.string().nullish(),
		passport: responsePassport936.nullish(),
		personal_id: responsePersonalId937.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseIdentifications939 = z
	.object({
		primary: responsePrimary938.nullish(),
		secondary: responsePrimary938.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBusinessPersonDetailsItem940 = z
	.object({
		attachments: responseAttachments934.nullish(),
		first_name_english: z.string().nullish(),
		identifications: responseIdentifications939.nullish(),
		job_title: z.string().nullish(),
		last_name_english: z.string().nullish(),
		live_selfie_file_id: z.string().nullish(),
		middle_name: z.string().nullish(),
		middle_name_english: z.string().nullish(),
		nationality: z.string().nullish(),
		person_id: z.string().nullish(),
		residential_address: responseBusinessAddress931.nullish(),
		roles: z.array(inputRolesItem888).nullish(),
		ownership_percentage: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAccountUsage941 = z
	.object({
		card_usage: z.array(inputCardUsageItem890).nullish(),
		collection_country_codes: z.array(z.string()).nullish(),
		collection_from: z.array(inputCollectionFromItem891).nullish(),
		expected_monthly_transaction_volume:
			responseEstimatedMonthlyRevenue926.nullish(),
		payout_country_codes: z.array(z.string()).nullish(),
		payout_to: z.array(inputPayoutToItem892).nullish(),
		product_reference: z.array(inputProductReferenceItem893).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseIndividualDocumentsItem942 = z
	.object({
		description: z.string().nullish(),
		file_id: z.string().nullish(),
		tag: inputTag895.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAttachments943 = z
	.object({
		individual_documents: z.array(responseIndividualDocumentsItem942).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEmployer944 = z
	.object({
		business_identifiers: z.array(responseBusinessIdentifiersItem326).nullish(),
		business_name: z.string().nullish(),
		industry_category_code: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseMedicareCard945 = z
	.object({
		back_file_id: z.string().nullish(),
		color: z.literal(['BLUE', 'GREEN', 'YELLOW']).nullish(),
		effective_at: z.string().nullish(),
		expire_at: z.string().nullish(),
		front_file_id: z.string().nullish(),
		reference_number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePrimary946 = z
	.object({
		drivers_license: responseDriversLicense935.nullish(),
		identification_type: inputIdentificationType899.nullish(),
		issuing_country_code: z.string().nullish(),
		medicare_card: responseMedicareCard945.nullish(),
		passport: responsePassport936.nullish(),
		personal_id: responsePersonalId937.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseIdentifications947 = z
	.object({
		primary: responsePrimary946.nullish(),
		secondary: responsePrimary946.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseIndividualDetails948 = z
	.object({
		account_usage: responseAccountUsage941.nullish(),
		attachments: responseAttachments943.nullish(),
		employer: responseEmployer944.nullish(),
		estimated_monthly_income: responseEstimatedMonthlyRevenue926.nullish(),
		first_name_english: z.string().nullish(),
		has_member_holding_public_office: z.boolean().nullish(),
		has_prior_financial_institution_refusal: z.boolean().nullish(),
		identifications: responseIdentifications947.nullish(),
		last_name_english: z.string().nullish(),
		live_selfie_file_id: z.string().nullish(),
		middle_name: z.string().nullish(),
		middle_name_english: z.string().nullish(),
		nationality: z.string().nullish(),
		occupation: inputOccupation904.nullish(),
		other_names: z.array(responseRecipient586).nullish(),
		person_id: z.string().nullish(),
		photo_holding_identification_file_id: z.string().nullish(),
		residential_address: responseBusinessAddress931.nullish(),
		residential_address_english: responseBusinessAddress931.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEstimatedTransactionVolume949 = z.object({
	average_amount_per_transaction: z.string(),
	currency: z.string(),
	max_amount_per_transaction: z.string(),
	monthly_transaction_amount: z.string(),
});
const responsePaymentDistributionItem950 = z
	.object({
		payment_type: z.literal(['CARDS', 'BANK_DIRECT_DEBIT', 'OTHER']).nullish(),
		percentage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStoreDetails951 = z.object({
	cross_border_transaction_percent: z.string(),
	dispute_percent: z.string().nullish(),
	employee_size: z.int().nullish(),
	estimated_transaction_volume: responseEstimatedTransactionVolume949,
	financial_statements: z.array(responseAttachmentsItem840).nullish(),
	fulfillment_days: z.int(),
	industry_code: z.string(),
	mcc: z.string().nullish(),
	operating_models: z.array(inputOperatingModelsItem908),
	payment_distribution: z.array(responsePaymentDistributionItem950).nullish(),
	refund_percent: z.string().nullish(),
	selling_to_country_codes: z.array(z.string()).nullish(),
	shipping_from_country_codes: z.array(z.string()).nullish(),
	store_address: responseBusinessAddress931.nullish(),
	store_description: z.string(),
	store_name: z.string(),
	store_photos: z.array(z.object({ file_id: z.string() })).nullish(),
	store_websites: z.array(z.object({})).nullish(),
});
const responseBusinessPersonDetailsItem952 = z
	.object({
		attachments: responseAttachments934.nullish(),
		first_name_english: z.string().nullish(),
		identifications: responseIdentifications939.nullish(),
		job_title: z.string().nullish(),
		last_name_english: z.string().nullish(),
		live_selfie_file_id: z.string().nullish(),
		middle_name: z.string().nullish(),
		middle_name_english: z.string().nullish(),
		nationality: z.string().nullish(),
		person_id: z.string().nullish(),
		residential_address: responseBusinessAddress931.nullish(),
		roles: z.array(inputRolesItem888).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBusinessDetails953 = z
	.object({
		attachments: responseAttachments930.nullish(),
		business_identifiers: z.array(responseBusinessIdentifiersItem326).nullish(),
		business_name: z.string().nullish(),
		business_name_english: z.string().nullish(),
		business_person_details: z
			.array(responseBusinessPersonDetailsItem952)
			.nullish(),
		business_structure: z
			.literal(['COMPANY', 'PARTNERSHIP', 'SOLE_PROPRIETOR'])
			.nullish(),
		description_of_goods_or_services: z.string().nullish(),
		explanation_for_high_risk_countries_exposure: z.string().nullish(),
		industry_category_code: z.string().nullish(),
		operating_country: z.array(z.string()).nullish(),
		registration_address: responseBusinessAddress931.nullish(),
		registration_address_english: responseBusinessAddress931.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseIdentityFilesItem954 = z
	.object({
		description: z.string().nullish(),
		file_id: z.string().nullish(),
		tag: inputTag913.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAttachments955 = z
	.object({ identity_files: z.array(responseIdentityFilesItem954).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseIndividualDetailsItem956 = z
	.object({
		attachments: responseAttachments955.nullish(),
		first_name_english: z.string().nullish(),
		identification_drivers_license_version: z.string().nullish(),
		identification_type: z.string().nullish(),
		last_name_english: z.string().nullish(),
		nationality: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTrusteeDetails957 = z
	.object({
		business_details: responseBusinessDetails953.nullish(),
		individual_details: z.array(responseIndividualDetailsItem956).nullish(),
		legal_entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAccountDetails958 = z
	.object({
		attachments: responseAttachments925.nullish(),
		business_details: responseBusinessDetails932.nullish(),
		business_person_details: z
			.array(responseBusinessPersonDetailsItem940)
			.nullish(),
		individual_details: responseIndividualDetails948.nullish(),
		legal_entity_id: z.string().nullish(),
		legal_entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']).nullish(),
		store_details: responseStoreDetails951.nullish(),
		trustee_details: responseTrusteeDetails957.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDeviceData959 = z
	.object({
		ip_address: z.string().nullish(),
		user_agent: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTermsAndConditions960 = z
	.object({
		agreed_at: z.string().nullish(),
		device_data: responseDeviceData959.nullish(),
		service_agreement_type: z.literal(['FULL', 'RECIPIENT']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCustomerAgreements961 = z
	.object({
		agreed_to_biometrics_consent: z.boolean().nullish(),
		agreed_to_data_usage: z.boolean().nullish(),
		agreed_to_terms_and_conditions: z.boolean().nullish(),
		opt_in_for_marketing: z.boolean().nullish(),
		terms_and_conditions: responseTermsAndConditions960.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseNextAction962 = z
	.object({ type: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseReactivateDetails963 = z
	.object({
		message: z.string().nullish(),
		reactivated_at: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAgreementToTermsAndConditionsRequired964 = z
	.object({
		endpoint: z.string().nullish(),
		message: z.string().nullish(),
		method: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOtherItem965 = z
	.object({
		error_code: z.literal(['OTHER']).nullish(),
		message: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseErrorCode966 = z.literal([
	'FACE_CLOSE_TO_BORDER',
	'FACE_CROPPED',
	'FACE_IS_BLOCKED',
	'FACE_NOT_FOUND',
	'FACE_OVER_ROTATED',
	'FACE_TOO_CLOSE',
	'FACE_TOO_SMALL',
	'FAILED_TO_PROCESS_IMAGE',
	'LIVENESS_CHECK_FAILED',
	'OTHER',
	'TOO_MANY_FACES',
	'UNKNOWN',
]);
const responsePhotoFileIdRequired967 = z
	.object({
		error_code: responseErrorCode966.nullish(),
		message: z.string().nullish(),
		photo_file_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePhotoHoldingIdRequiredItem968 = z
	.object({
		error_code: z.literal(['FACE_MATCHING_FAILED']).nullish(),
		front_file_id: z.string().nullish(),
		message: z.string().nullish(),
		photo_file_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseErrorCode969 = z.literal([
	'ADDRESS_NOT_FOUND',
	'BLURRY_IMAGE',
	'DATA_COMPARISON_TOO_LOW',
	'DOCUMENT_TYPE_FAILED',
	'DOCUMENT_VALIDATION_FAILED',
	'EXPIRED_DOCUMENT',
	'FACE_MATCHING_FAILED',
	'FAILED_TO_PROCESS',
	'GLARE_IMAGE',
	'OTHER',
]);
const responsePrimaryIdentificationRequiredItem970 = z
	.object({
		back_file_id: z.string().nullish(),
		error_code: responseErrorCode969.nullish(),
		front_file_id: z.string().nullish(),
		message: z.string().nullish(),
		middle_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseReasonForDuplicateAccountRequiredItem971 = z
	.object({
		error_code: z
			.literal(['CONFIRM_REASON_FOR_SECOND_ACCOUNT', 'OTHER'])
			.nullish(),
		message: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRequirements972 = z
	.object({
		agreement_to_terms_and_conditions_required:
			responseAgreementToTermsAndConditionsRequired964.nullish(),
		other: z.array(responseOtherItem965).nullish(),
		photo_file_id_required: responsePhotoFileIdRequired967.nullish(),
		photo_holding_id_required: z
			.array(responsePhotoHoldingIdRequiredItem968)
			.nullish(),
		primary_identification_required: z
			.array(responsePrimaryIdentificationRequiredItem970)
			.nullish(),
		reason_for_duplicate_account_required: z
			.array(responseReasonForDuplicateAccountRequiredItem971)
			.nullish(),
		secondary_identification_required: z
			.array(responsePrimaryIdentificationRequiredItem970)
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus973 = z.literal([
	'CREATED',
	'SUBMITTED',
	'ACTION_REQUIRED',
	'ACTIVE',
	'SUSPENDED',
	'DORMANT',
	'CLOSED',
]);
const responseSuspendDetailsItem974 = z.object({
	code: z.string(),
	details: z.record(z.string(), z.string()).nullish(),
	message: z.string().nullish(),
	suspended_at: z.string().nullish(),
});
const responseCreateAccountResult975 = z.object({
	account_details: responseAccountDetails958.nullish(),
	created_at: z.string().nullish(),
	customer_agreements: responseCustomerAgreements961.nullish(),
	id: z.string().min(1),
	identifier: z.string().nullish(),
	next_action: responseNextAction962.nullish(),
	nickname: z.string().nullish(),
	primary_contact: z.object({}).nullish(),
	reactivate_details: responseReactivateDetails963.nullish(),
	requirements: responseRequirements972.nullish(),
	status: responseStatus973.nullish(),
	suspend_details: z.array(responseSuspendDetailsItem974).nullish(),
	view_type: z.string().nullish(),
});
const args350 = z.strictObject({ body: inputCreateAccountBody923 });
const inputAccountStatus976 = z.literal([
	'ACTION_REQUIRED',
	'ACTIVE',
	'CLOSED',
	'CREATED',
	'DORMANT',
	'SUBMITTED',
	'SUSPENDED',
]);
const responseBusinessPersonDocumentsItem977 = z
	.object({
		description: z.json().nullish(),
		file_id: z.json().nullish(),
		tag: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAttachments978 = z
	.object({
		business_person_documents: z
			.array(responseBusinessPersonDocumentsItem977)
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDriversLicense979 = z
	.object({
		back_file_id: z.json().nullish(),
		effective_at: z.json().nullish(),
		expire_at: z.json().nullish(),
		front_file_id: z.json().nullish(),
		gender: z.json().nullish(),
		issuing_state: z.json().nullish(),
		number: z.json().nullish(),
		version: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePassport980 = z
	.object({
		effective_at: z.json().nullish(),
		expire_at: z.json().nullish(),
		front_file_id: z.json().nullish(),
		mrz_line1: z.json().nullish(),
		mrz_line2: z.json().nullish(),
		number: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePersonalId981 = z
	.object({
		back_file_id: z.json().nullish(),
		effective_at: z.json().nullish(),
		expire_at: z.json().nullish(),
		front_file_id: z.json().nullish(),
		number: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePrimary982 = z
	.object({
		drivers_license: responseDriversLicense979.nullish(),
		identification_type: z
			.literal(['DRIVERS_LICENCE', 'PASSPORT', 'PERSONAL_ID', 'TAX_ID'])
			.nullish(),
		issuing_country_code: z.string().nullish(),
		passport: responsePassport980.nullish(),
		personal_id: responsePersonalId981.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseIdentifications983 = z
	.object({
		primary: responsePrimary982.nullish(),
		secondary: responsePrimary982.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBusinessPersonDetailsItem984 = z
	.object({
		attachments: responseAttachments978.nullish(),
		first_name_english: z.string().nullish(),
		identifications: responseIdentifications983.nullish(),
		job_title: z.string().nullish(),
		last_name_english: z.string().nullish(),
		live_selfie_file_id: z.string().nullish(),
		middle_name: z.string().nullish(),
		middle_name_english: z.string().nullish(),
		nationality: z.string().nullish(),
		person_id: z.string().nullish(),
		residential_address: responseBusinessAddress931.nullish(),
		roles: z.array(inputRolesItem888).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBusinessDetails985 = z
	.object({
		attachments: responseAttachments930.nullish(),
		business_identifiers: z.array(responseBusinessIdentifiersItem326).nullish(),
		business_name: z.string().nullish(),
		business_name_english: z.string().nullish(),
		business_person_details: z
			.array(responseBusinessPersonDetailsItem984)
			.nullish(),
		business_structure: z
			.literal(['COMPANY', 'PARTNERSHIP', 'SOLE_PROPRIETOR'])
			.nullish(),
		description_of_goods_or_services: z.string().nullish(),
		explanation_for_high_risk_countries_exposure: z.string().nullish(),
		industry_category_code: z.string().nullish(),
		operating_country: z.array(z.string()).nullish(),
		registration_address: responseBusinessAddress931.nullish(),
		registration_address_english: responseBusinessAddress931.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTrusteeDetails986 = z
	.object({
		business_details: responseBusinessDetails985.nullish(),
		individual_details: z.array(responseIndividualDetailsItem956).nullish(),
		legal_entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAccountDetails987 = z
	.object({
		attachments: responseAttachments925.nullish(),
		business_details: responseBusinessDetails932.nullish(),
		business_person_details: z
			.array(responseBusinessPersonDetailsItem940)
			.nullish(),
		individual_details: responseIndividualDetails948.nullish(),
		legal_entity_id: z.string().nullish(),
		legal_entity_type: z.literal(['BUSINESS', 'INDIVIDUAL']).nullish(),
		store_details: responseStoreDetails951.nullish(),
		trustee_details: responseTrusteeDetails986.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseItemsItem988 = z.object({
	account_details: responseAccountDetails987.nullish(),
	created_at: z.string().nullish(),
	customer_agreements: responseCustomerAgreements961.nullish(),
	id: z.string().min(1),
	identifier: z.string().nullish(),
	next_action: responseNextAction962.nullish(),
	nickname: z.string().nullish(),
	primary_contact: z.object({}).nullish(),
	reactivate_details: responseReactivateDetails963.nullish(),
	requirements: responseRequirements972.nullish(),
	status: responseStatus973.nullish(),
	suspend_details: z.array(responseSuspendDetailsItem974).nullish(),
	view_type: z.string().nullish(),
});
const responseListAccountsResult989 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseItemsItem988).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args353 = z.strictObject({
	account_status: inputAccountStatus976.optional(),
	from_created_at: z.string().optional(),
	identifier: z.string().optional(),
	metadata: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	to_created_at: z.string().optional(),
});
const inputBusinessDetails990 = z.strictObject({
	account_usage: inputAccountUsage873.optional(),
	as_trustee: z.boolean().optional(),
	attachments: inputAttachments876.optional(),
	business_address: inputAddress853.optional(),
	business_identifiers: z.array(inputBusinessIdentifiersItem320).optional(),
	business_name: z.string().optional(),
	business_name_english: z.string().optional(),
	business_name_trading: z.string().optional(),
	business_start_date: z.string().optional(),
	business_structure: z
		.literal(['COMPANY', 'PARTNERSHIP', 'SOLE_PROPRIETOR'])
		.optional(),
	contact_number: z.string().optional(),
	description_of_goods_or_services: z.string().optional(),
	explanation_for_high_risk_countries_exposure: z.string().optional(),
	fax_number: z.string().optional(),
	has_governing_document: z.boolean().optional(),
	has_member_holding_public_office: z.boolean().optional(),
	has_prior_financial_institution_refusal: z.boolean().optional(),
	industry_category_code: z.string().optional(),
	operating_country: z.array(z.string()).optional(),
	registration_address: inputAddress853.optional(),
	registration_address_english: inputAddress853.optional(),
	state_of_incorporation: z.string().optional(),
	trust_name: z.string().optional(),
	url: z.string().optional(),
});
const inputAccountDetails991 = z.strictObject({
	business_details: inputBusinessDetails990.optional(),
	business_person_details: z
		.array(inputBusinessPersonDetailsItem889)
		.optional(),
	individual_details: inputIndividualDetails906.optional(),
	store_details: inputStoreDetails910.optional(),
	trustee_details: inputTrusteeDetails917.optional(),
});
const inputUpdateAccountBody992 = z.strictObject({
	account_details: inputAccountDetails991.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	nickname: z.string().optional(),
});
const args354 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateAccountBody992,
});
const args356 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputTermsAndConditions920,
});
const args357 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ message: z.string().optional() }),
});
const result357 = z.array(responseCreateAccountResult975);
const inputCreateAmendmentBody993 = z.strictObject({
	primary_contact: inputPrimaryContact922.optional(),
	store_details: inputStoreDetails910.optional(),
	target: z
		.literal(['account_details.store_details', 'primary_contact'])
		.optional(),
});
const responseCreateAmendmentResult994 = z.object({
	id: z.string().min(1),
	primary_contact: z.object({}).nullish(),
	status: z.string().nullish(),
	store_details: responseStoreDetails951.nullish(),
	target: z
		.literal(['account_details.store_details', 'primary_contact'])
		.nullish(),
});
const args359 = z.strictObject({ body: inputCreateAmendmentBody993 });
const args360 = z.strictObject({
	amendment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result361 = z.object({ account_name: z.string() });
const inputCreateChargeBody995 = z.strictObject({
	amount: z.string(),
	currency: z.string(),
	reason: z.string(),
	reference: z.string(),
	request_id: z.string(),
	source: z.string(),
});
const responseCreateChargeResult996 = z.object({
	amount: z.number(),
	created_at: z.string(),
	currency: z.string(),
	fee: z.number(),
	id: z.string().min(1),
	reason: z.string(),
	reference: z.string(),
	request_id: z.string(),
	short_reference_id: z.string(),
	source: z.string(),
	status: z.string(),
	updated_at: z.string(),
});
const args362 = z.strictObject({ body: inputCreateChargeBody995 });
const responseListChargesResult997 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateChargeResult996).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args364 = z.strictObject({
	currency: z.string().optional(),
	from_created_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	request_id: z.string().optional(),
	source: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputBrand998 = z.literal([
	'MASTERCARD',
	'VISA',
	'UNION_PAY',
	'AMERICAN_EXPRESS',
	'JCB',
	'DISCOVER',
	'DINERS_CLUB_INTERNATIONAL',
]);
const inputThreeDsecureOutcome999 = z.literal([
	'ATTEMPTED',
	'AUTHENTICATED',
	'FAILED',
	'NOT_APPLICABLE',
	'NOT_REQUESTED',
]);
const inputCardPaymentData1000 = z.strictObject({
	amount: z.string().optional(),
	brand: inputBrand998.optional(),
	card_issuing_country: z.string().optional(),
	card_token: z.string().optional(),
	card_type: z.literal(['CREDIT', 'DEBIT', 'PREPAID']).optional(),
	cardholder_name: z.string().optional(),
	created_at: z.string().optional(),
	deposit_id: z.string().optional(),
	ip_address: z.string().optional(),
	payment_method: z
		.literal(['APPLE_PAY', 'GOOGLE_PAY', 'CARD_ON_FILE'])
		.optional(),
	three_dsecure_outcome: inputThreeDsecureOutcome999.optional(),
});
const inputMerchantData1001 = z.strictObject({
	business_name: z.string().optional(),
	business_registration_date: z.string().optional(),
	business_registration_number: z.string().optional(),
	business_trading_name: z.string().optional(),
	industry_category_code: z.string().optional(),
	merchant_identifier: z.string().optional(),
	registration_country: z.string().optional(),
	store_urls: z.array(z.string()).optional(),
});
const inputAdditionalInfo1002 = z.strictObject({
	card_payment_data: inputCardPaymentData1000.optional(),
	merchant_data: inputMerchantData1001.optional(),
});
const inputCreateConnectedAccountTransferBody1003 = z.strictObject({
	additional_info: inputAdditionalInfo1002.optional(),
	amount: z.string(),
	currency: z.string(),
	destination: z.string(),
	reason: z.string(),
	reference: z.string(),
	request_id: z.string(),
});
const responseCardPaymentData1004 = z
	.object({
		amount: z.string().nullish(),
		brand: inputBrand998.nullish(),
		card_issuing_country: z.string().nullish(),
		card_type: z.literal(['CREDIT', 'DEBIT', 'PREPAID']).nullish(),
		created_at: z.string().nullish(),
		deposit_id: z.string().nullish(),
		ip_address: z.string().nullish(),
		three_dsecure_outcome: inputThreeDsecureOutcome999.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseMerchantData1005 = z
	.object({
		business_name: z.string().nullish(),
		business_registration_date: z.string().nullish(),
		business_trading_name: z.string().nullish(),
		industry_category_code: z.string().nullish(),
		merchant_identifier: z.string().nullish(),
		registration_country: z.string().nullish(),
		store_urls: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAdditionalInfo1006 = z
	.object({
		card_payment_data: responseCardPaymentData1004.nullish(),
		merchant_data: responseMerchantData1005.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateConnectedAccountTransferResult1007 = z.object({
	additional_info: responseAdditionalInfo1006.nullish(),
	amount: z.number(),
	created_at: z.string(),
	currency: z.string(),
	destination: z.string(),
	failure_reasons: z.array(z.string()).nullish(),
	fee: z.number(),
	id: z.string().min(1),
	reason: z.string(),
	reference: z.string(),
	request_id: z.string(),
	short_reference_id: z.string(),
	status: z.string(),
	updated_at: z.string(),
});
const args365 = z.strictObject({
	body: inputCreateConnectedAccountTransferBody1003,
});
const responseListConnectedAccountTransfersResult1008 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateConnectedAccountTransferResult1007).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args367 = z.strictObject({
	currency: z.string().optional(),
	destination: z.string().optional(),
	from_created_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	request_id: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputCreateHostedFlowBody1009 = z.strictObject({
	account_id: z.string(),
	error_url: z.string().optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	return_url: z.string().optional(),
	template: z.string(),
});
const responseCreateHostedFlowResult1010 = z.object({
	id: z.string().min(1),
	result: z.record(z.string(), z.json()).nullish(),
	status: z.literal(['INIT', 'PROCESSING', 'FINISHED']).nullish(),
});
const args368 = z.strictObject({
	body: inputCreateHostedFlowBody1009.optional(),
});
const responseHostedFlowsAuthorizeResult1011 = z.object({
	authorization_code: z.string().nullish(),
	id: z.string().min(1),
	result: z.record(z.string(), z.json()).nullish(),
	status: z.literal(['INIT', 'PROCESSING', 'FINISHED']).nullish(),
});
const args370 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ identity: z.string().optional() }).optional(),
});
const inputOauth21012 = z.strictObject({
	redirect_uri: z.string(),
	response_type: z.string(),
	scope: z.array(z.string()),
	state: z.string().optional(),
});
const inputField1013 = z.literal([
	'email',
	'first_name',
	'last_name',
	'mobile_number',
	'business_name',
	'country',
	'contact_name',
]);
const inputPrefilledFormdataItem1014 = z.strictObject({
	field: inputField1013,
	value: z.string(),
	verified: z.boolean().optional(),
	editable: z.boolean().optional(),
});
const inputCreateInvitationLinkBody1015 = z.strictObject({
	account_id: z.string().optional(),
	mode: z.string(),
	oauth2: inputOauth21012.optional(),
	scale_connect: z.strictObject({ redirect_uri: z.string() }).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	identifier: z.string().optional(),
	prefilled_formdata: z.array(inputPrefilledFormdataItem1014).optional(),
});
const responseOauth21016 = z.object({
	redirect_uri: z.string(),
	response_type: z.string(),
	scope: z.array(z.string()),
	state: z.string().nullish(),
});
const responsePrefilledFormdataItem1017 = z.object({
	field: inputField1013,
	value: z.string(),
	verified: z.boolean().nullish(),
	editable: z.boolean().nullish(),
});
const responseCreateInvitationLinkResult1018 = z.object({
	account_id: z.string().nullish(),
	created_at: z.string().nullish(),
	expire_at: z.string().nullish(),
	id: z.string().min(1).nullish(),
	identifier: z.string().nullish(),
	mode: z.string().nullish(),
	oauth2: responseOauth21016.nullish(),
	prefilled_formdata: z.array(responsePrefilledFormdataItem1017).nullish(),
	scale_connect: z.object({ redirect_uri: z.string() }),
});
const args371 = z.strictObject({ body: inputCreateInvitationLinkBody1015 });
const inputCreateOffboardingBody1019 = z.strictObject({
	comment: z.string().optional(),
	reason_code: z.string(),
});
const responseCreateOffboardingResult1020 = z.object({
	comment: z.string().nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	reason_code: z.string().nullish(),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args373 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreateOffboardingBody1019,
});
const args374 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListOffboardingResult1021 = z
	.object({
		items: z.array(responseCreateOffboardingResult1020).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args375 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	from_created_at: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
	status: z.literal(['CANCELLED', 'COMPLETED', 'PENDING']).optional(),
	to_created_at: z.string().optional(),
});
const responseLimitBalancesItem1022 = z
	.object({
		available_amount: z.number().nullish(),
		currency: z.string().nullish(),
		reserved_amount: z.number().nullish(),
		total_amount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSupportedCurrenciesItem1023 = z
	.object({
		currency: z.string().nullish(),
		low_balance_threshold: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRetrievePlatformLiquidityProgramResult1024 = z.object({
	supported_connected_account_regions: z.array(z.string()).nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	limit_balances: z.array(responseLimitBalancesItem1022).nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	supported_currencies: z.array(responseSupportedCurrenciesItem1023).nullish(),
	updated_at: z.string().nullish(),
});
const inputDepositBody1025 = z.strictObject({
	amount: z.number(),
	currency: z.string(),
	request_id: z.string(),
});
const args377 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputDepositBody1025,
});
const responseCreateProgramSpendingAccountResult1026 = z.object({
	connected_account_id: z.string().nullish(),
	created_at: z.string().nullish(),
	funding_source_id: z.string().nullish(),
	id: z.string().min(1),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args379 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ connected_account_id: z.string() }),
});
const responseLimitBalancesItem1027 = z.object({
	available_amount: z.number(),
	currency: z.string(),
	reserved_amount: z.number(),
	total_amount: z.number(),
});
const responseRetrieveProgramSpendingAccountsResult1028 = z.object({
	connected_account_id: z.string().nullish(),
	created_at: z.string().nullish(),
	funding_source_id: z.string().nullish(),
	id: z.string().min(1).nullish(),
	limit_balances: z.array(responseLimitBalancesItem1027).nullish(),
	limit_policy: z.literal(['BYPASSED', 'ENFORCED']),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args380 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	spending_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListProgramSpendingAccountsResult1029 = z
	.object({
		items: z.array(responseRetrieveProgramSpendingAccountsResult1028).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args381 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.string().optional(),
	page_size: z.int().min(10).max(100).optional(),
});
const inputLimitAdjustments1030 = z.array(
	z.strictObject({ amount: z.number(), currency: z.string() }),
);
const inputProgramSpendingAccountsAdjustLimitsBody1031 = z.strictObject({
	limit_adjustments: inputLimitAdjustments1030.optional(),
	limit_policy: z.literal(['BYPASSED', 'ENFORCED']),
	request_id: z.string(),
});
const args382 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	spending_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputProgramSpendingAccountsAdjustLimitsBody1031,
});
const responseItemsItem1032 = z.object({
	amount: z.number().nullish(),
	available_limit: z.number().nullish(),
	connected_account_id: z.string().nullish(),
	currency: z.string().nullish(),
	id: z.string().min(1),
	posted_at: z.string().nullish(),
	source_id: z.string().nullish(),
	transaction_type: z.string().nullish(),
});
const responsePlatformLiquidityProgramsListTransactionsResult1033 = z
	.object({
		items: z.array(responseItemsItem1032).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args383 = z.strictObject({
	connected_account_id: z.string().optional(),
	currency: z.string().optional(),
	from_post_at: z.string().optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.string().optional(),
	page_size: z.int().optional(),
	to_post_at: z.string().optional(),
});
const inputType1034 = z.literal([
	'TRANSACTION_RECON_REPORT',
	'PAYOUT_REPORT',
	'BALANCE_REPORT',
	'ACCOUNT_REPORT',
	'ISSUING_TRANSACTION_REPORT',
	'APPLICATION_FEE_REPORT',
	'PLATFORM_LIQUIDITY_TRANSACTION_REPORT',
	'PLATFORM_LIQUIDITY_EOD_BALANCE_REPORT',
]);
const inputCreatePlatformReportBody1035 = z.strictObject({
	file_format: z.literal(['CSV']),
	file_name: z.string().optional(),
	from_created_at: z.string().optional(),
	from_updated_at: z.string().optional(),
	to_created_at: z.string().optional(),
	to_updated_at: z.string().optional(),
	type: inputType1034,
});
const args384 = z.strictObject({ body: inputCreatePlatformReportBody1035 });
const result384 = z.object({ id: z.string().min(1) });
const responseRetrievePlatformReportResult1036 = z.object({
	download_url_expires_at: z.string().nullish(),
	failed_reason: z
		.literal(['REPORT_SIZE_LIMIT_EXCEEDED', 'SYSTEM_FAILURE'])
		.nullish(),
	file_format: z.string().nullish(),
	file_name: z.string().nullish(),
	from_created_at: z.string().nullish(),
	from_updated_at: z.string().nullish(),
	id: z.string().min(1),
	status: z.literal(['PENDING', 'COMPLETED', 'FAILED']).nullish(),
	to_created_at: z.string().nullish(),
	to_updated_at: z.string().nullish(),
	type: z.string().nullish(),
});
const responsePayer1037 = z
	.object({ name: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseMatchingPspSettlementRequired1038 = z
	.object({ message: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseRequirements1039 = z
	.object({
		matching_psp_settlement_required:
			responseMatchingPspSettlementRequired1038.nullish(),
		psp_settlement_intent_required:
			responseMatchingPspSettlementRequired1038.nullish(),
		reference_disambiguation_required: z
			.object({ message: z.string() })
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseListPspSettlementDepositsResult1040 = z
	.object({
		amount: z.string().nullish(),
		currency: z.string().nullish(),
		deposit_id: z.string().nullish(),
		deposited_at: z.string().nullish(),
		global_account_id: z.string().nullish(),
		holding_account_id: z.string().nullish(),
		payer: responsePayer1037.nullish(),
		psp_settlement_intent_id: z.string().nullish(),
		reference: z.string().nullish(),
		requirements: responseRequirements1039.nullish(),
		status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args386 = z.strictObject({
	deposit_id: z.string().optional(),
	from_deposited_at: z.string().optional(),
	global_account_id: z.string().optional(),
	holding_account_id: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	status: z.string().optional(),
	to_deposited_at: z.string().optional(),
});
const inputCreatePspSettlementIntentBody1041 = z.strictObject({
	associate_by_deposit_ids: z.array(z.string()).optional(),
	currency: z.string(),
	expected_settlement_date: z.string(),
	global_account_id: z.string(),
	metadata: z.record(z.string(), z.string()).optional(),
	request_id: z.string(),
	settlement_reference: z.string(),
});
const responseRequirements1042 = z
	.object({
		matching_psp_settlement_required:
			responseMatchingPspSettlementRequired1038.nullish(),
		reference_disambiguation_required: z
			.object({ message: z.string() })
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreatePspSettlementIntentResult1043 = z.object({
	associate_by_deposit_ids: z.array(z.string()).nullish(),
	associated_deposit_ids: z.array(z.string()).nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	expected_settlement_date: z.string().nullish(),
	global_account_id: z.string().nullish(),
	id: z.string().min(1),
	request_id: z.string().nullish(),
	requirements: responseRequirements1042.nullish(),
	settlement_reference: z.string().nullish(),
	status: z.string().nullish(),
});
const args387 = z.strictObject({
	body: inputCreatePspSettlementIntentBody1041,
});
const responseListPspSettlementIntentsResult1044 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreatePspSettlementIntentResult1043).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args389 = z.strictObject({
	from_created_at: z.string().optional(),
	global_account_id: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	settlement_reference: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputUpdatePspSettlementIntentBody1045 = z.strictObject({
	associate_by_deposit_ids: z.array(z.string()).optional(),
	currency: z.string().optional(),
	expected_settlement_date: z.string().optional(),
	global_account_id: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	request_id: z.string(),
	settlement_reference: z.string().optional(),
});
const args390 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdatePspSettlementIntentBody1045,
});
const responseRetrievePspSettlementSplitResult1046 = z.object({
	amount: z.string().nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	settlement_type: z.string().nullish(),
	status: z.string().nullish(),
	target_account_id: z.string().nullish(),
});
const responseListPspSettlementSplitsResult1047 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseRetrievePspSettlementSplitResult1046).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args394 = z.strictObject({
	from_created_at: z.string().optional(),
	global_account_id: z.string().optional(),
	holding_account_id: z.string().optional(),
	identifier: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	psp_settlement_intent_id: z.string().optional(),
	settlement_type: z.string().optional(),
	status: z.string().optional(),
	target_account_id: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputSplitsItem1048 = z.strictObject({
	amount: z.string(),
	identifier: z.string(),
	settlement_type: z.string(),
	target_account_id: z.string(),
});
const inputSplitPspSettlementIntentBody1049 = z.strictObject({
	request_id: z.string(),
	splits: z.array(inputSplitsItem1048),
});
const responseSplitPspSettlementIntentResult1050 = z.object({
	psp_settlement_intent_id: z.string(),
	request_id: z.string(),
});
const args395 = z.strictObject({
	psp_settlement_intent_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSplitPspSettlementIntentBody1049,
});
const args396 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ request_id: z.string() }).optional(),
});
const responseSettlementReportsPrepareResult1051 = z
	.object({
		create_at: z.string().nullish(),
		file_id: z.string().nullish(),
		settlement_report_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args398 = z.strictObject({
	body: z.strictObject({ deposit_id: z.string(), file_id: z.string() }),
});
const responseSessionInfo1052 = z
	.object({
		application: z.string().nullish(),
		ip_address: z.string().nullish(),
		location: z.string().nullish(),
		operating_system: z.string().nullish(),
		user_agent: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseItemsItem1053 = z.object({
	account_id: z.string().nullish(),
	event_details: z.record(z.string(), z.json()).nullish(),
	event_time: z.string().nullish(),
	event_type: z.string().nullish(),
	id: z.string().min(1),
	operator_info: responseNextAction962.nullish(),
	session_info: responseSessionInfo1052.nullish(),
});
const responseListSecurityAuditLogsResult1054 = z
	.object({
		items: z.array(responseItemsItem1053).nullish(),
		page_after: z.string().nullish(),
		page_before: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args399 = z.strictObject({
	end_event_time: z.string().optional(),
	from_event_time: z.string().optional(),
	page: z.string().optional(),
	page_size: z.int().optional(),
});
const inputAccountingFieldSelectionsItem1055 = z.strictObject({
	type: z.literal(['GENERAL_LEDGER_ACCOUNT', 'TAX_CODE', 'OTHER']),
	source_id: z.uuid(),
});
const inputLineItemsItem1056 = z.strictObject({
	description: z.string().optional(),
	quantity: z.string(),
	unit_price: z.string(),
	accounting_field_selections: z
		.array(inputAccountingFieldSelectionsItem1055)
		.optional(),
	purchase_order_line_item_id: z.uuid().optional(),
});
const inputCreateBillBody1057 = z.strictObject({
	request_id: z.string(),
	external_id: z.string(),
	legal_entity_id: z.string(),
	vendor_id: z.uuid(),
	invoice_number: z.string(),
	issued_date: z.string(),
	due_date: z.string(),
	billing_currency: inputCurrency255,
	tax_status: z.literal(['TAX_EXCLUSIVE', 'TAX_INCLUSIVE']),
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
	line_items: z.array(inputLineItemsItem1056),
	description: z.string().optional(),
	purchase_order_id: z.uuid().optional(),
	attachments: z.array(z.uuid()).optional(),
});
const responseStatus1058 = z.literal([
	'DRAFT',
	'AWAITING_APPROVAL',
	'AWAITING_PAYMENT',
	'PAYMENT_IN_PROGRESS',
	'PAID',
	'REJECTED',
	'SCHEDULED',
]);
const responseTransfer1059 = z.object({
	transfer_id: z.string(),
	account_id: z.string(),
	multi_bill: z.boolean(),
	source_amount: z.string().nullish(),
	source_currency: inputCurrency255.nullish(),
	transfer_date: z.string(),
});
const responseCardTransaction1060 = z.object({
	card_transaction_id: z.string(),
	card_id: z.string(),
	account_id: z.string(),
	card_funding_type: z.literal(['CREDIT', 'CASH']),
	source_amount: z.string(),
	source_currency: inputCurrency255,
	transacted_at: z.string(),
});
const responseBillPaymentsItem1061 = z.object({
	created_at: z.string(),
	id: z.string().min(1),
	type: z.literal(['TRANSFER', 'CARD_TRANSACTION', 'EXTERNAL']),
	amount: z.string(),
	currency: inputCurrency255,
	transfer: responseTransfer1059.nullish(),
	card_transaction: responseCardTransaction1060.nullish(),
});
const responseAttachmentsItem1062 = z.object({
	id: z.string().min(1),
	content_type: z.string(),
	file_name: z.string(),
	created_at: z.string(),
});
const responseAccountingFieldSelectionsItem1063 = z.object({
	source_id: z.string(),
	type: z.literal(['GENERAL_LEDGER_ACCOUNT', 'TAX_CODE', 'OTHER']),
	name: z.string().nullish(),
	external_id: z.string().nullish(),
	value: z.string(),
	value_label: z.string().nullish(),
});
const responseLineItemsItem1064 = z.object({
	id: z.string().min(1),
	unit_price: z.string().nullish(),
	quantity: z.string().nullish(),
	description: z.string().nullish(),
	total_amount: z.string(),
	tax_amount: z.string().nullish(),
	accounting_field_selections: z.array(
		responseAccountingFieldSelectionsItem1063,
	),
	purchase_order_line_item_id: z.string().nullish(),
});
const responseCreateBillResult1065 = z.object({
	id: z.string().min(1),
	legal_entity_id: z.string(),
	invoice_number: z.string().nullish(),
	billing_amount: z.string(),
	billing_currency: inputCurrency255.nullish(),
	status: responseStatus1058,
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
	sync_error_message: z.string().nullish(),
	tax_status: z.literal(['TAX_EXCLUSIVE', 'TAX_INCLUSIVE', 'UNSPECIFIED']),
	description: z.string().nullish(),
	approvers: z.array(z.string()),
	issued_date: z.string().nullish(),
	due_date: z.string().nullish(),
	vendor_id: z.string().nullish(),
	purchase_order_id: z.string().nullish(),
	bill_payments: z.array(responseBillPaymentsItem1061),
	external_id: z.string().nullish(),
	attachments: z.array(responseAttachmentsItem1062),
	line_items: z.array(responseLineItemsItem1064),
	created_at: z.string(),
	updated_at: z.string(),
});
const args400 = z.strictObject({ body: inputCreateBillBody1057 });
const responseListBillsResult1066 = z.object({
	items: z.array(responseCreateBillResult1065),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args402 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
	from_created_at: z.string().optional(),
	to_created_at: z.string().optional(),
	from_updated_at: z.string().optional(),
	to_updated_at: z.string().optional(),
	status: responseStatus1058.optional(),
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']).optional(),
	legal_entity_id: z.string().optional(),
	purchase_order_id: z.uuid().optional(),
});
const inputSyncBillsBody1067 = z.strictObject({
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
	sync_error_message: z.string().optional(),
});
const args404 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSyncBillsBody1067,
});
const inputLineItemsItem1068 = z.strictObject({
	transaction_amount: z.string(),
	description: z.string().optional(),
	accounting_field_selections: z
		.array(inputAccountingFieldSelectionsItem1055)
		.optional(),
});
const inputAddExpenseLineItemsBody1069 = z.strictObject({
	request_id: z.string().max(64),
	line_items: z.array(inputLineItemsItem1068).min(1).max(100),
});
const responseStatus1070 = z.literal([
	'DRAFT',
	'AWAITING_APPROVAL',
	'REJECTED',
	'APPROVED',
	'ARCHIVED',
	'DELETED',
]);
const responseCardTransaction1071 = z.object({
	card_transaction_id: z.string().nullish(),
	status: z.literal(['AUTHORIZED', 'CLEARED', 'REVERSED']),
	amount: z.string(),
	currency: z.string(),
});
const responseAccountingFieldSelectionsItem1072 = z.object({
	source_id: z.string(),
	type: z.literal(['MERCHANT']),
	name: z.string().nullish(),
	external_id: z.string().nullish(),
	value: z.string(),
	value_label: z.string().nullish(),
});
const responseLineItemsItem1073 = z.object({
	id: z.string().min(1),
	transaction_amount: z.string().nullish(),
	description: z.string().nullish(),
	accounting_field_selections: z.array(
		responseAccountingFieldSelectionsItem1063,
	),
});
const responseCommentsItem1074 = z.object({
	content: z.string(),
	created_by: z.string().nullish(),
	created_at: z.string(),
});
const responseAddExpenseLineItemsResult1075 = z.object({
	id: z.string().min(1),
	account_id: z.string(),
	legal_entity_id: z.string(),
	card_id: z.string(),
	card_type: z.literal(['COMPANY', 'EMPLOYEE']),
	status: responseStatus1070,
	card_transaction: responseCardTransaction1071,
	sync_status: z.literal([
		'NOT_SYNCED',
		'READY_TO_SYNC',
		'SYNCED',
		'SYNC_FAILED',
	]),
	billing_currency: z.string(),
	billing_amount: z.string(),
	description: z.string().nullish(),
	merchant: z.string().nullish(),
	invoice_number: z.string().nullish(),
	approvers: z.array(z.string()),
	created_at: z.string(),
	updated_at: z.string(),
	settled_at: z.string().nullish(),
	accounting_field_selections: z.array(
		responseAccountingFieldSelectionsItem1072,
	),
	attachments: z.array(responseAttachmentsItem1062),
	line_items: z.array(responseLineItemsItem1073),
	comments: z.array(responseCommentsItem1074),
	attendees: z
		.array(z.object({ external: z.boolean(), name: z.string() }))
		.nullish(),
});
const args405 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputAddExpenseLineItemsBody1069,
});
const inputDeleteExpenseLineItemsBody1076 = z.strictObject({
	line_item_ids: z.array(z.uuid()).min(1).max(100),
});
const args406 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputDeleteExpenseLineItemsBody1076,
});
const inputAttendeesItem1077 = z.strictObject({
	external: z.boolean(),
	name: z.string().optional(),
	email: z.string().optional(),
});
const inputUpdateExpenseBody1078 = z.strictObject({
	description: z.string().optional(),
	merchant: z.string().optional(),
	invoice_number: z.string().optional(),
	attendees: z.array(inputAttendeesItem1077).optional(),
});
const args407 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateExpenseBody1078,
});
const inputLineItemsItem1079 = z.strictObject({
	id: z.uuid(),
	transaction_amount: z.string().optional(),
	description: z.string().optional(),
	accounting_field_selections: z
		.array(inputAccountingFieldSelectionsItem1055)
		.optional(),
});
const inputUpdateExpenseLineItemsBody1080 = z.strictObject({
	line_items: z.array(inputLineItemsItem1079).min(1).max(100),
});
const args408 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateExpenseLineItemsBody1080,
});
const inputCardTransaction1081 = z.strictObject({
	status: z.array(z.literal(['AUTHORIZED', 'CLEARED', 'REVERSED'])).optional(),
});
const inputSyncStatus1082 = z.array(
	z.literal(['NOT_SYNCED', 'READY_TO_SYNC', 'SYNCED', 'SYNC_FAILED']),
);
const responseListExpensesResult1083 = z.object({
	items: z.array(responseAddExpenseLineItemsResult1075),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args410 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
	from_created_at: z.string().optional(),
	to_created_at: z.string().optional(),
	status: z.array(responseStatus1070).optional(),
	card_transaction: inputCardTransaction1081.optional(),
	card_type: z.array(z.literal(['COMPANY', 'EMPLOYEE'])).optional(),
	sync_status: inputSyncStatus1082.optional(),
	legal_entity_id: z.string().optional(),
});
const inputSyncExpensesBody1084 = z.strictObject({
	sync_status: z.literal(['READY_TO_SYNC', 'SYNCED', 'SYNC_FAILED']),
});
const args411 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSyncExpensesBody1084,
});
const inputRecurrence1085 = z.strictObject({
	frequency: z.literal(['WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']),
	iterations: z.int(),
});
const inputLineItemsItem1086 = z.strictObject({
	description: z.string().optional(),
	quantity: z.string(),
	unit_price: z.string(),
	accounting_field_selections: z
		.array(inputAccountingFieldSelectionsItem1055)
		.optional(),
});
const inputAddress1087 = z.strictObject({
	street_address: z.string().optional(),
	city: z.string().optional(),
	state: z.string().optional(),
	postcode: z.string().optional(),
	country_code: responsePayerCountry252.optional(),
});
const inputVendorContact1088 = z.strictObject({
	contact_name: z.string().optional(),
	company_name: z.string().optional(),
	email: z.string().optional(),
	phone_number: z.string().optional(),
	address: inputAddress1087.optional(),
});
const inputContacts1089 = z.strictObject({
	vendor_contact: inputVendorContact1088.optional(),
	shipping_contact: inputVendorContact1088.optional(),
	billing_contact: inputVendorContact1088.optional(),
});
const inputCreatePurchaseOrderBody1090 = z.strictObject({
	request_id: z.string(),
	external_id: z.string(),
	legal_entity_id: z.string(),
	vendor_id: z.uuid(),
	purchase_order_number: z.string(),
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
	billing_currency: inputCurrency255,
	owner_email: z.string().optional(),
	recurrence: inputRecurrence1085.optional(),
	line_items: z.array(inputLineItemsItem1086),
	description: z.string().optional(),
	note: z.string().optional(),
	net_payment_terms_in_days: z.int().optional(),
	promise_date: z.string().optional(),
	contacts: inputContacts1089.optional(),
	attachments: z.array(z.uuid()).optional(),
});
const responseRecurrence1091 = z.object({
	frequency: z.literal(['WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']),
	iterations: z.int(),
});
const responseVendorContact1092 = z
	.object({
		contact_name: z.string().nullish(),
		company_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseContacts1093 = z
	.object({
		vendor_contact: responseVendorContact1092.nullish(),
		shipping_contact: responseVendorContact1092.nullish(),
		billing_contact: responseVendorContact1092.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseLineItemsItem1094 = z.object({
	id: z.string().min(1),
	description: z.string().nullish(),
	quantity: z.string(),
	unit_price: z.string(),
	accounting_field_selections: z.array(
		responseAccountingFieldSelectionsItem1063,
	),
});
const responseCreatePurchaseOrderResult1095 = z.object({
	id: z.string().min(1),
	legal_entity_id: z.string(),
	vendor_id: z.string(),
	billing_currency: inputCurrency255,
	recurring_amount: z.string().nullish(),
	total_amount: z.string(),
	billed_amount: z.string(),
	purchase_order_number: z.string(),
	external_id: z.string().nullish(),
	status: z.literal(['OPEN', 'COMPLETED', 'ARCHIVED', 'CLOSED']),
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
	sync_error_message: z.string().nullish(),
	recurrence: responseRecurrence1091.nullish(),
	description: z.string().nullish(),
	note: z.string().nullish(),
	net_payment_terms_in_days: z.int().nullish(),
	promise_date: z.string().nullish(),
	approvers: z.array(z.string()),
	owner_email: z.string().nullish(),
	contacts: responseContacts1093.nullish(),
	attachments: z.array(responseAttachmentsItem1062),
	line_items: z.array(responseLineItemsItem1094),
	comments: z.array(responseCommentsItem1074),
	created_at: z.string(),
	updated_at: z.string(),
});
const args412 = z.strictObject({ body: inputCreatePurchaseOrderBody1090 });
const responseListPurchaseOrdersResult1096 = z.object({
	items: z.array(responseCreatePurchaseOrderResult1095),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args414 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
	from_created_at: z.string().optional(),
	to_created_at: z.string().optional(),
	from_updated_at: z.string().optional(),
	to_updated_at: z.string().optional(),
	status: z.literal(['OPEN', 'COMPLETED', 'ARCHIVED', 'CLOSED']).optional(),
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']).optional(),
	legal_entity_id: z.string().optional(),
	external_id: z.string().optional(),
});
const responseLineItemsItem1097 = z.object({
	id: z.string().min(1),
	billing_amount: z.string(),
	transaction_amount: z.string(),
	tax_amount: z.string().nullish(),
	accounting_field_selections: z.array(
		responseAccountingFieldSelectionsItem1063,
	),
});
const responseRetrieveReimbursementResult1098 = z.object({
	id: z.string().min(1),
	description: z.string().nullish(),
	merchant_name: z.string().nullish(),
	transaction_amount: z.string(),
	transaction_currency: z.string().nullish(),
	billing_amount: z.string(),
	transaction_date: z.string().nullish(),
	line_items: z.array(responseLineItemsItem1097),
	attachments: z.array(responseAttachmentsItem1062),
	comments: z.array(responseCommentsItem1074),
	accounting_field_selections: z.array(
		responseAccountingFieldSelectionsItem1063,
	),
	created_at: z.string(),
	updated_at: z.string(),
	attendees: z
		.array(z.object({ external: z.boolean(), name: z.string() }))
		.nullish(),
});
const args416 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	reimbursement_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseStatus1099 = z.literal([
	'DRAFT',
	'AWAITING_APPROVAL',
	'AWAITING_PAYMENT',
	'PAYMENT_IN_PROGRESS',
	'PAID',
	'DELETED',
	'REJECTED',
	'MARKED_AS_PAID',
]);
const responseRetrieveReimbursementReportsResult1100 = z.object({
	id: z.string().min(1),
	legal_entity_id: z.string(),
	name: z.string().nullish(),
	status: responseStatus1099,
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
	billing_currency: z.string().nullish(),
	approvers: z.array(z.string()),
	created_by: z.string().nullish(),
	created_at: z.string(),
	updated_at: z.string(),
	beneficiary_id: z.string().nullish(),
	comments: z.array(responseCommentsItem1074),
	reimbursement_report_transfer_ids: z.array(z.string()),
});
const responseRetrieveTransfersResult1101 = z.object({
	id: z.string().min(1),
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
	account_id: z.string(),
	beneficiary_id: z.string(),
	transfer_id: z.string(),
});
const args418 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	transfer_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListReimbursementsResult1102 = z.object({
	items: z.array(responseRetrieveReimbursementResult1098),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args419 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
});
const responseListReimbursementReportsResult1103 = z.object({
	items: z.array(responseRetrieveReimbursementReportsResult1100),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args420 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
	from_updated_at: z.string().optional(),
	to_updated_at: z.string().optional(),
	status: z.array(responseStatus1099).optional(),
	sync_status: z
		.array(z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']))
		.optional(),
	legal_entity_id: z.string().optional(),
	approver: z.string().optional(),
});
const inputSpendReimbursementReportsSyncBody1104 = z.strictObject({
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
});
const args421 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSpendReimbursementReportsSyncBody1104,
});
const args422 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	transfer_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSpendReimbursementReportsSyncBody1104,
});
const inputContactsItem1105 = z.strictObject({
	contact_name: z.string().optional(),
	email: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputCreateVendorBody1106 = z.strictObject({
	request_id: z.string(),
	external_id: z.string(),
	name: z.string(),
	legal_entity_ids: z.array(z.string()),
	status: z.literal(['DRAFT', 'AWAITING_APPROVAL', 'ACTIVE', 'ARCHIVED']),
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
	owner_email: z.string().optional(),
	business_registration_number: z.string().optional(),
	business_name: z.string().optional(),
	country_code: responsePayerCountry252.optional(),
	address: inputAddress1087.optional(),
	contacts: z.array(inputContactsItem1105).optional(),
	attachments: z.array(z.uuid()).optional(),
});
const responseContactsItem1107 = z
	.object({ contact_name: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateVendorResult1108 = z.object({
	id: z.string().min(1),
	legal_entity_ids: z.array(z.string()),
	name: z.string(),
	business_name: z.string().nullish(),
	country_code: responsePayerCountry252.nullish(),
	status: z.literal(['DRAFT', 'AWAITING_APPROVAL', 'ACTIVE', 'ARCHIVED']),
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']),
	sync_error_message: z.string().nullish(),
	approvers: z.array(z.string()),
	owner_email: z.string().nullish(),
	external_id: z.string().nullish(),
	contacts: z.array(responseContactsItem1107),
	attachments: z.array(responseAttachmentsItem1062),
	comments: z.array(responseCommentsItem1074),
	created_at: z.string(),
	updated_at: z.string(),
});
const args424 = z.strictObject({ body: inputCreateVendorBody1106 });
const responseListVendorsResult1109 = z.object({
	items: z.array(responseCreateVendorResult1108),
	page_after: z.string().nullish(),
	page_before: z.string().nullish(),
});
const args426 = z.strictObject({
	page: z.string().optional(),
	page_size: z.int().min(1).max(100).optional(),
	from_created_at: z.string().optional(),
	to_created_at: z.string().optional(),
	from_updated_at: z.string().optional(),
	to_updated_at: z.string().optional(),
	status: z
		.literal(['DRAFT', 'AWAITING_APPROVAL', 'ACTIVE', 'ARCHIVED'])
		.optional(),
	sync_status: z.literal(['NOT_SYNCED', 'SYNCED', 'SYNC_FAILED']).optional(),
	legal_entity_id: z.string().optional(),
	external_id: z.string().optional(),
});
const responseRetrieveConnectedStoreResult1110 = z.object({
	default_currency: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	platform: z.string().nullish(),
	platform_seller_id: z.string().nullish(),
	status: z.literal(['CONNECTED', 'DISCONNECTED']).nullish(),
});
const responseListConnectedStoresResult1111 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseRetrieveConnectedStoreResult1110).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseValuesItem1112 = z
	.object({
		answer: z.literal(['Yes', 'No']).nullish(),
		name: z.string().nullish(),
		question: z.string().nullish(),
		type: z.literal(['LIST', 'CODE', 'QUESTION']).nullish(),
		value: z.string().nullish(),
		values: z.array(z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseValuesItem1113 = z
	.object({
		answer: z.literal(['Yes', 'No']).nullish(),
		name: z.string().nullish(),
		question: z.string().nullish(),
		type: z.literal(['LIST', 'CODE', 'QUESTION']).nullish(),
		value: z.string().nullish(),
		values: z.array(responseValuesItem1112).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseValuesItem1114 = z
	.object({
		answer: z.literal(['Yes', 'No']).nullish(),
		name: z.string().nullish(),
		question: z.string().nullish(),
		type: z.literal(['LIST', 'CODE', 'QUESTION']).nullish(),
		value: z.string().nullish(),
		values: z.array(responseValuesItem1113).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseValuesItem1115 = z
	.object({
		answer: z.literal(['Yes', 'No']).nullish(),
		name: z.string().nullish(),
		question: z.string().nullish(),
		type: z.literal(['LIST', 'CODE', 'QUESTION']).nullish(),
		value: z.string().nullish(),
		values: z.array(responseValuesItem1114).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseListIndustryCategoriesResultItem1116 = z
	.object({
		answer: z.literal(['Yes', 'No']).nullish(),
		name: z.string().nullish(),
		question: z.string().nullish(),
		type: z.literal(['LIST', 'CODE', 'QUESTION']).nullish(),
		value: z.string().nullish(),
		values: z.array(responseValuesItem1115).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const result430 = z.array(responseListIndustryCategoriesResultItem1116);
const responseListInvalidConversionDatesResult1117 = z.object({
	currency_pair: z.string(),
	invalid_conversion_dates: z.array(
		z.object({ date: z.string(), reason: z.string() }),
	),
});
const args431 = z.strictObject({ currency_pair: z.string() });
const responseConversion1118 = z.object({
	buy_currencies: z.array(z.string()),
	sell_currencies: z.array(z.string()),
});
const result432 = z.object({ conversion: responseConversion1118 });
const responseRetrieveExpiringQuotaResult1119 = z.object({
	currency: z.string(),
	expire_by: z.string(),
	expiring_order_amount: z.number(),
});
const args433 = z.strictObject({
	type: z.literal(['CN_INBOUND', 'ID_OUTBOUND', 'VN_OUTBOUND']).optional(),
});
const responseRetrieveQuotaResult1120 = z.object({
	available_order_amount: z.number(),
	currency: z.string(),
	history_order_amount: z.number(),
});
const inputUploadOrderItemsBodyItem1121 = z.strictObject({
	category: z.string(),
	currency: z.string(),
	description: z.string().optional(),
	item_name: z.string(),
	item_quantity: z.number(),
	item_reference: z.string().optional(),
	item_unit_price: z.number(),
	item_url: z.string(),
	line_total: z.number(),
	order_datetime: z.string(),
	order_id: z.string(),
	shipment_provider: z.string(),
	shipment_tracking_number: z.string(),
});
const args435 = z.strictObject({
	allow_partial_success: z.boolean().optional(),
	types: z.literal(['CN_INBOUND', 'ID_OUTBOUND', 'VN_OUTBOUND']).optional(),
	body: z.array(inputUploadOrderItemsBodyItem1121),
});
const inputFundingSource1122 = z.strictObject({
	debit_type: z.literal(['DIRECT_DEBIT', 'FASTER_DIRECT_DEBIT']).optional(),
	id: z.string(),
});
const inputCreateConversionBody1123 = z.strictObject({
	application_fee_options: z
		.array(inputApplicationFeeOptionsItem711)
		.optional(),
	buy_amount: z.string().optional(),
	buy_currency: z.string(),
	conversion_date: z.string().optional(),
	funding_source: inputFundingSource1122.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	quote_id: z.string().optional(),
	request_id: z.string(),
	sell_amount: z.string().optional(),
	sell_currency: z.string(),
});
const responseFunding1124 = z
	.object({
		debit_type: z.literal(['DIRECT_DEBIT', 'FASTER_DIRECT_DEBIT']).nullish(),
		failure_reason: z.string().nullish(),
		funding_source_id: z.string().nullish(),
		status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFundingSource1125 = z.object({
	debit_type: z.literal(['DIRECT_DEBIT', 'FASTER_DIRECT_DEBIT']).nullish(),
	id: z.string().min(1),
});
const responseRateDetailsItem1126 = z
	.object({
		buy_amount: z.number().nullish(),
		level: z.literal(['CLIENT', 'AWX', 'PLATFORM_CLIENT']).nullish(),
		rate: z.number().nullish(),
		sell_amount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateConversionResult1127 = z.object({
	application_fee_options: z
		.array(responseApplicationFeeOptionsItem723)
		.nullish(),
	application_fees: z.array(responseApplicationFeesItem724).nullish(),
	awx_rate: z.number(),
	buy_amount: z.number(),
	buy_currency: z.string(),
	client_rate: z.number(),
	conversion_date: z.string(),
	conversion_id: z.string(),
	created_at: z.string(),
	currency_pair: z.string(),
	dealt_currency: z.string(),
	funding: responseFunding1124.nullish(),
	funding_source: responseFundingSource1125.nullish(),
	mid_rate: z.number(),
	quote_id: z.string().nullish(),
	rate_details: z.array(responseRateDetailsItem1126).nullish(),
	request_id: z.string(),
	sell_amount: z.number(),
	sell_currency: z.string(),
	settlement_cutoff_at: z.string(),
	short_reference_id: z.string(),
	status: z.string(),
	updated_at: z.string(),
});
const args436 = z.strictObject({ body: inputCreateConversionBody1123 });
const args437 = z.strictObject({
	conversion_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListConversionResult1128 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateConversionResult1127).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args438 = z.strictObject({
	buy_currency: z.string().optional(),
	from_created_at: z.string().optional(),
	page_num: z.int().optional(),
	page_size: z.int().optional(),
	request_id: z.string().optional(),
	sell_currency: z.string().optional(),
	status: z.string().optional(),
	to_created_at: z.string().optional(),
});
const inputCreateConversionAmendmentBody1129 = z.strictObject({
	charge_currency: z.string().optional(),
	conversion_id: z.string(),
	metadata: z.record(z.string(), z.json()).optional(),
	request_id: z.string(),
	type: z.literal(['CANCEL']),
});
const responseChargesItem1130 = z
	.object({
		amount: z.number().nullish(),
		awx_rate: z.number().nullish(),
		client_rate: z.number().nullish(),
		currency: z.string().nullish(),
		currency_pair: z.string().nullish(),
		type: z.literal(['FEE', 'CREDIT']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCreateConversionAmendmentResult1131 = z
	.object({
		amendment_id: z.string().nullish(),
		charges: z.array(responseChargesItem1130).nullish(),
		conversion_id: z.string().nullish(),
		created_at: z.string().nullish(),
		request_id: z.string().nullish(),
		short_reference_id: z.string().nullish(),
		type: z.literal(['CANCEL']).nullish(),
		updated_at: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args439 = z.strictObject({
	body: inputCreateConversionAmendmentBody1129,
});
const args440 = z.strictObject({
	conversion_amendment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListConversionAmendmentsResult1132 = z
	.object({
		has_more: z.boolean().nullish(),
		items: z.array(responseCreateConversionAmendmentResult1131).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args441 = z.strictObject({ conversion_id: z.string() });
const responseConversionAmendmentsQuoteResult1133 = z
	.object({
		charges: z.array(responseChargesItem1130).nullish(),
		conversion_id: z.string().nullish(),
		request_id: z.string().nullish(),
		short_reference_id: z.string().nullish(),
		type: z.literal(['CANCEL']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const inputCreateQuoteBody1134 = z.strictObject({
	application_fee_options: z
		.array(inputApplicationFeeOptionsItem711)
		.optional(),
	buy_amount: z.number().optional(),
	buy_currency: z.string(),
	conversion_date: z.iso.date().optional(),
	sell_amount: z.number().optional(),
	sell_currency: z.string(),
	validity: responseValidity707,
});
const responseCreateQuoteResult1135 = z.object({
	application_fees: z.array(responseApplicationFeesItem724).nullish(),
	awx_rate: z.number(),
	buy_amount: z.number(),
	buy_currency: z.string(),
	client_rate: z.number(),
	conversion_date: z.string(),
	currency_pair: z.string(),
	dealt_currency: z.string(),
	mid_rate: z.number(),
	quote_id: z.string(),
	rate_details: z.array(responseRateDetailsItem1126),
	sell_amount: z.number(),
	sell_currency: z.string(),
	usage: z.literal(['SINGLE_USE', 'MULTI_USE']),
	valid_from_at: z.string(),
	valid_to_at: z.string(),
	validity: responseValidity707,
});
const args443 = z.strictObject({ body: inputCreateQuoteBody1134 });
const args444 = z.strictObject({
	quote_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseRetrieveCurrentResult1136 = z.object({
	buy_currency: z.string(),
	conversion_date: z.string(),
	created_at: z.string(),
	currency_pair: z.string(),
	dealt_currency: z.string(),
	rate: z.number(),
	rate_details: z.array(responseRateDetailsItem1126),
	sell_currency: z.string(),
});
const args445 = z.strictObject({
	buy_amount: z.number().optional(),
	buy_currency: z.string(),
	conversion_date: z.iso.date().optional(),
	sell_amount: z.number().optional(),
	sell_currency: z.string(),
});
const inputCreateWebhookBody1137 = z.strictObject({
	url: z.string(),
	version: z.string(),
	events: z.array(z.string()),
	request_id: z.string(),
});
const responseCreateWebhookResult1138 = z.object({
	id: z.string().min(1),
	version: z.string(),
	events: z.array(z.string()),
	created_at: z.string(),
	updated_at: z.string(),
	request_id: z.string(),
});
const createdWebhook = responseCreateWebhookResult1138.extend({
	secret: z.string().min(1).optional(),
});
const args446 = z.strictObject({ body: inputCreateWebhookBody1137 });
const responseListWebhooksResult1139 = z.object({
	items: z.array(responseCreateWebhookResult1138),
	page_before: z.string().nullish(),
	page_after: z.string().nullish(),
});
const args448 = z.strictObject({
	page_size: z.int().optional(),
	page: z.string().optional(),
});
const args449 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ url: z.string() }),
});
const operations: {
	'accountCapability.retrieveAccountCapability': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveAccountCapabilityResult2
		>
	>;
	'accountCapability.apply': ReturnType<
		typeof operation<typeof args1, typeof result1>
	>;
	'accountCapability.enable': ReturnType<
		typeof operation<
			typeof args2,
			typeof responseRetrieveAccountCapabilityResult2
		>
	>;
	'accountCapability.listFundingLimits': ReturnType<
		typeof operation<typeof args3, typeof responseListFundingLimitsResult13>
	>;
	'accountingFieldValues.createAccountingFieldValue': ReturnType<
		typeof operation<
			typeof args4,
			typeof responseCreateAccountingFieldValueResult15
		>
	>;
	'accountingFieldValues.retrieveAccountingFieldValue': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateAccountingFieldValueResult15
		>
	>;
	'accountingFieldValues.listAccountingFieldValues': ReturnType<
		typeof operation<
			typeof args6,
			typeof responseListAccountingFieldValuesResult16
		>
	>;
	'accountingFieldValues.updateAccountingFieldValue': ReturnType<
		typeof operation<
			typeof args7,
			typeof responseCreateAccountingFieldValueResult15
		>
	>;
	'accountingFields.createAccountingField': ReturnType<
		typeof operation<typeof args8, typeof responseCreateAccountingFieldResult20>
	>;
	'accountingFields.retrieveAccountingField': ReturnType<
		typeof operation<typeof args0, typeof responseCreateAccountingFieldResult20>
	>;
	'accountingFields.listAccountingFields': ReturnType<
		typeof operation<typeof args10, typeof responseListAccountingFieldsResult21>
	>;
	'accountingFields.updateAccountingField': ReturnType<
		typeof operation<
			typeof args11,
			typeof responseCreateAccountingFieldResult20
		>
	>;
	'generalLedgerAccounts.createGlaccount': ReturnType<
		typeof operation<typeof args12, typeof responseCreateGlaccountResult24>
	>;
	'generalLedgerAccounts.retrieveGlaccount': ReturnType<
		typeof operation<typeof args0, typeof responseCreateGlaccountResult24>
	>;
	'generalLedgerAccounts.listGlaccounts': ReturnType<
		typeof operation<typeof args14, typeof responseListGlaccountsResult25>
	>;
	'generalLedgerAccounts.updateGlaccount': ReturnType<
		typeof operation<typeof args15, typeof responseCreateGlaccountResult24>
	>;
	'taxCodes.createTaxCode': ReturnType<
		typeof operation<typeof args16, typeof responseCreateTaxCodeResult28>
	>;
	'taxCodes.retrieveTaxCode': ReturnType<
		typeof operation<typeof args0, typeof responseCreateTaxCodeResult28>
	>;
	'taxCodes.listTaxCodes': ReturnType<
		typeof operation<typeof args14, typeof responseListTaxCodesResult29>
	>;
	'taxCodes.updateTaxCode': ReturnType<
		typeof operation<typeof args19, typeof responseCreateTaxCodeResult28>
	>;
	'autoPayments.createAutoPayment': ReturnType<
		typeof operation<typeof args20, typeof responseCreateAutoPaymentResult40>
	>;
	'autoPayments.retrieveAutoPayment': ReturnType<
		typeof operation<typeof args0, typeof responseCreateAutoPaymentResult40>
	>;
	'autoPayments.listAutoPayments': ReturnType<
		typeof operation<typeof args22, typeof responseListAutoPaymentsResult41>
	>;
	'autoPayments.updateAutoPayment': ReturnType<
		typeof operation<typeof args23, typeof responseCreateAutoPaymentResult40>
	>;
	'autoPayments.enableAutoPayments': ReturnType<
		typeof operation<typeof args0, typeof result24>
	>;
	'autoPayments.disableAutoPayments': ReturnType<
		typeof operation<typeof args0, typeof result24>
	>;
	'autoPayments.listTask': ReturnType<
		typeof operation<typeof args22, typeof responseListTaskResult49>
	>;
	'billingCheckouts.createBillingCheckout': ReturnType<
		typeof operation<
			typeof args27,
			typeof responseCreateBillingCheckoutResult75
		>
	>;
	'billingCheckouts.retrieveBillingCheckout': ReturnType<
		typeof operation<typeof args0, typeof responseCreateBillingCheckoutResult75>
	>;
	'billingCheckouts.listBillingCheckouts': ReturnType<
		typeof operation<typeof args29, typeof responseListBillingCheckoutsResult76>
	>;
	'billingCheckouts.updateBillingCheckout': ReturnType<
		typeof operation<
			typeof args30,
			typeof responseCreateBillingCheckoutResult75
		>
	>;
	'billingCheckouts.billingCheckoutsCancel': ReturnType<
		typeof operation<typeof args0, typeof responseCreateBillingCheckoutResult75>
	>;
	'billingCustomers.createBillingCustomer': ReturnType<
		typeof operation<
			typeof args32,
			typeof responseCreateBillingCustomerResult81
		>
	>;
	'billingCustomers.retrieveBillingCustomer': ReturnType<
		typeof operation<typeof args0, typeof responseCreateBillingCustomerResult81>
	>;
	'billingCustomers.listBillingCustomerBankTransferInstructions': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseListBillingCustomerBankTransferInstructionsResult84
		>
	>;
	'billingCustomers.listBillingCustomers': ReturnType<
		typeof operation<typeof args35, typeof responseListBillingCustomersResult85>
	>;
	'billingCustomers.updateBillingCustomer': ReturnType<
		typeof operation<
			typeof args36,
			typeof responseCreateBillingCustomerResult81
		>
	>;
	'billingTransactions.retrieveBillingTransaction': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveBillingTransactionResult87
		>
	>;
	'billingTransactions.listBillingTransactions': ReturnType<
		typeof operation<
			typeof args38,
			typeof responseListBillingTransactionsResult88
		>
	>;
	'coupons.createCoupon': ReturnType<
		typeof operation<typeof args39, typeof responseCreateCouponResult90>
	>;
	'coupons.retrieveCoupon': ReturnType<
		typeof operation<typeof args0, typeof responseCreateCouponResult90>
	>;
	'coupons.listCoupons': ReturnType<
		typeof operation<typeof args41, typeof responseListCouponsResult91>
	>;
	'coupons.updateCoupon': ReturnType<
		typeof operation<typeof args42, typeof responseCreateCouponResult90>
	>;
	'creditBalances.retrieveCreditBalance': ReturnType<
		typeof operation<
			typeof args43,
			typeof responseRetrieveCreditBalanceResult94
		>
	>;
	'creditGrants.createCreditGrant': ReturnType<
		typeof operation<typeof args44, typeof responseCreateCreditGrantResult96>
	>;
	'creditGrants.retrieveCreditGrant': ReturnType<
		typeof operation<typeof args0, typeof responseCreateCreditGrantResult96>
	>;
	'creditGrants.listCreditGrants': ReturnType<
		typeof operation<typeof args46, typeof responseListCreditGrantsResult97>
	>;
	'creditGrants.creditGrantsCancel': ReturnType<
		typeof operation<typeof args47, typeof responseCreateCreditGrantResult96>
	>;
	'creditNotes.createCreditNote': ReturnType<
		typeof operation<typeof args48, typeof responseCreateCreditNoteResult101>
	>;
	'creditNotes.retrieveCreditNote': ReturnType<
		typeof operation<typeof args0, typeof responseCreateCreditNoteResult101>
	>;
	'creditNotes.listCreditNotes': ReturnType<
		typeof operation<typeof args50, typeof responseListCreditNotesResult102>
	>;
	'creditNotes.updateCreditNote': ReturnType<
		typeof operation<typeof args51, typeof responseCreateCreditNoteResult101>
	>;
	'creditNotes.creditNotesPreview': ReturnType<
		typeof operation<typeof args52, typeof responseCreditNotesPreviewResult108>
	>;
	'creditNotes.creditNotesFinalize': ReturnType<
		typeof operation<typeof args53, typeof responseCreateCreditNoteResult101>
	>;
	'creditNotes.deleteCreditNote': ReturnType<
		typeof operation<typeof args0, typeof result54>
	>;
	'creditNotes.creditNotesVoid': ReturnType<
		typeof operation<typeof args0, typeof responseCreateCreditNoteResult101>
	>;
	'creditNotes.creditNotesAddLineItems': ReturnType<
		typeof operation<typeof args56, typeof responseCreateCreditNoteResult101>
	>;
	'creditNotes.creditNotesRetrieveLineItem': ReturnType<
		typeof operation<
			typeof args57,
			typeof responseCreditNotesRetrieveLineItemResult112
		>
	>;
	'creditNotes.creditNotesListLineItems': ReturnType<
		typeof operation<
			typeof args58,
			typeof responseCreditNotesListLineItemsResult113
		>
	>;
	'creditNotes.creditNotesUpdateLineItems': ReturnType<
		typeof operation<typeof args59, typeof responseCreateCreditNoteResult101>
	>;
	'creditNotes.creditNotesDeleteLineItems': ReturnType<
		typeof operation<typeof args60, typeof responseCreateCreditNoteResult101>
	>;
	'creditTransactions.createCreditTransaction': ReturnType<
		typeof operation<
			typeof args61,
			typeof responseCreateCreditTransactionResult119
		>
	>;
	'creditTransactions.retrieveCreditTransaction': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateCreditTransactionResult119
		>
	>;
	'creditTransactions.listCreditTransactions': ReturnType<
		typeof operation<
			typeof args63,
			typeof responseListCreditTransactionsResult120
		>
	>;
	'creditUnits.createCreditUnit': ReturnType<
		typeof operation<typeof args64, typeof responseCreateCreditUnitResult122>
	>;
	'creditUnits.retrieveCreditUnit': ReturnType<
		typeof operation<typeof args0, typeof responseCreateCreditUnitResult122>
	>;
	'creditUnits.listCreditUnits': ReturnType<
		typeof operation<typeof args66, typeof responseListCreditUnitsResult123>
	>;
	'creditUnits.updateCreditUnit': ReturnType<
		typeof operation<typeof args67, typeof responseCreateCreditUnitResult122>
	>;
	'entitlements.createEntitlement': ReturnType<
		typeof operation<typeof args68, typeof responseCreateEntitlementResult132>
	>;
	'entitlements.retrieveEntitlement': ReturnType<
		typeof operation<typeof args0, typeof responseCreateEntitlementResult132>
	>;
	'entitlements.listEntitlements': ReturnType<
		typeof operation<typeof args70, typeof responseListEntitlementsResult133>
	>;
	'entitlements.updateEntitlement': ReturnType<
		typeof operation<typeof args71, typeof responseCreateEntitlementResult132>
	>;
	'invoices.createInvoice': ReturnType<
		typeof operation<typeof args72, typeof responseCreateInvoiceResult141>
	>;
	'invoices.retrieveInvoice': ReturnType<
		typeof operation<typeof args0, typeof responseCreateInvoiceResult141>
	>;
	'invoices.listInvoices': ReturnType<
		typeof operation<typeof args74, typeof responseListInvoicesResult142>
	>;
	'invoices.updateInvoice': ReturnType<
		typeof operation<typeof args75, typeof responseCreateInvoiceResult141>
	>;
	'invoices.invoicesPreview': ReturnType<
		typeof operation<typeof args76, typeof responseInvoicesPreviewResult151>
	>;
	'invoices.invoicesFinalize': ReturnType<
		typeof operation<typeof args0, typeof responseCreateInvoiceResult141>
	>;
	'invoices.markAsPaid': ReturnType<
		typeof operation<typeof args0, typeof responseCreateInvoiceResult141>
	>;
	'invoices.payInvoice': ReturnType<
		typeof operation<typeof args79, typeof responseCreateInvoiceResult141>
	>;
	'invoices.deleteInvoice': ReturnType<
		typeof operation<typeof args0, typeof result54>
	>;
	'invoices.invoicesVoid': ReturnType<
		typeof operation<typeof args0, typeof responseCreateInvoiceResult141>
	>;
	'invoices.invoicesAddLineItems': ReturnType<
		typeof operation<typeof args82, typeof responseCreateInvoiceResult141>
	>;
	'invoices.invoicesRetrieveLineItem': ReturnType<
		typeof operation<
			typeof args83,
			typeof responseInvoicesRetrieveLineItemResult158
		>
	>;
	'invoices.invoicesListLineItems': ReturnType<
		typeof operation<
			typeof args58,
			typeof responseInvoicesListLineItemsResult159
		>
	>;
	'invoices.invoicesUpdateLineItems': ReturnType<
		typeof operation<typeof args85, typeof responseCreateInvoiceResult141>
	>;
	'invoices.invoicesDeleteLineItems': ReturnType<
		typeof operation<typeof args60, typeof responseCreateInvoiceResult141>
	>;
	'invoices.retrieveLineItemGroups': ReturnType<
		typeof operation<
			typeof args87,
			typeof responseRetrieveLineItemGroupsResult162
		>
	>;
	'invoices.listLineItemGroups': ReturnType<
		typeof operation<typeof args58, typeof responseListLineItemGroupsResult163>
	>;
	'meters.createMeter': ReturnType<
		typeof operation<typeof args89, typeof responseCreateMeterResult165>
	>;
	'meters.retrieveMeter': ReturnType<
		typeof operation<typeof args0, typeof responseCreateMeterResult165>
	>;
	'meters.listMeters': ReturnType<
		typeof operation<typeof args91, typeof responseListMetersResult166>
	>;
	'meters.updateMeter': ReturnType<
		typeof operation<typeof args92, typeof responseCreateMeterResult165>
	>;
	'meters.restore': ReturnType<
		typeof operation<typeof args0, typeof responseCreateMeterResult165>
	>;
	'meters.archive': ReturnType<
		typeof operation<typeof args0, typeof responseCreateMeterResult165>
	>;
	'meters.listSummaries': ReturnType<
		typeof operation<typeof args95, typeof responseListSummariesResult169>
	>;
	'paymentSources.createPaymentSource': ReturnType<
		typeof operation<typeof args96, typeof responseCreatePaymentSourceResult171>
	>;
	'paymentSources.retrievePaymentSource': ReturnType<
		typeof operation<typeof args0, typeof responseCreatePaymentSourceResult171>
	>;
	'paymentSources.listPaymentSources': ReturnType<
		typeof operation<typeof args98, typeof responseListPaymentSourcesResult172>
	>;
	'prices.createPrice': ReturnType<
		typeof operation<typeof args99, typeof responsePrice149>
	>;
	'prices.retrievePrice': ReturnType<
		typeof operation<typeof args0, typeof responsePrice149>
	>;
	'prices.listPrices': ReturnType<
		typeof operation<typeof args101, typeof responseListPricesResult177>
	>;
	'prices.updatePrice': ReturnType<
		typeof operation<typeof args102, typeof responsePrice149>
	>;
	'products.createProduct': ReturnType<
		typeof operation<typeof args103, typeof responseProduct155>
	>;
	'products.retrieveProduct': ReturnType<
		typeof operation<typeof args0, typeof responseProduct155>
	>;
	'products.listProducts': ReturnType<
		typeof operation<typeof args105, typeof responseListProductsResult180>
	>;
	'products.updateProduct': ReturnType<
		typeof operation<typeof args106, typeof responseProduct155>
	>;
	'rateCards.createRateCard': ReturnType<
		typeof operation<typeof args107, typeof responseCreateRateCardResult185>
	>;
	'rateCards.retrieveRateCard': ReturnType<
		typeof operation<typeof args0, typeof responseCreateRateCardResult185>
	>;
	'rateCards.listRateCards': ReturnType<
		typeof operation<typeof args109, typeof responseListRateCardsResult186>
	>;
	'rateCards.updateRateCard': ReturnType<
		typeof operation<typeof args110, typeof responseCreateRateCardResult185>
	>;
	'rateCards.createRateCardVersion': ReturnType<
		typeof operation<
			typeof args111,
			typeof responseCreateRateCardVersionResult190
		>
	>;
	'rateCards.retrieveRateCardVersion': ReturnType<
		typeof operation<
			typeof args112,
			typeof responseCreateRateCardVersionResult190
		>
	>;
	'rateCards.listRateCardVersions': ReturnType<
		typeof operation<
			typeof args58,
			typeof responseListRateCardVersionsResult191
		>
	>;
	'rateCards.retrieveRateCardVersionItem': ReturnType<
		typeof operation<typeof args114, typeof responseRateCardItem157>
	>;
	'rateCards.listRateCardVersionItems': ReturnType<
		typeof operation<
			typeof args115,
			typeof responseListRateCardVersionItemsResult192
		>
	>;
	'subscriptions.createSubscription': ReturnType<
		typeof operation<typeof args116, typeof responseCreateSubscriptionResult197>
	>;
	'subscriptions.retrieveSubscription': ReturnType<
		typeof operation<typeof args0, typeof responseCreateSubscriptionResult197>
	>;
	'subscriptions.listSubscriptions': ReturnType<
		typeof operation<typeof args118, typeof responseListSubscriptionsResult198>
	>;
	'subscriptions.updateSubscription': ReturnType<
		typeof operation<typeof args119, typeof responseCreateSubscriptionResult197>
	>;
	'subscriptions.subscriptionsCancel': ReturnType<
		typeof operation<typeof args120, typeof responseCreateSubscriptionResult197>
	>;
	'subscriptions.retrieveItem': ReturnType<
		typeof operation<typeof args83, typeof responseRetrieveItemResult204>
	>;
	'subscriptions.subscriptionsListItems': ReturnType<
		typeof operation<
			typeof args58,
			typeof responseSubscriptionsListItemsResult205
		>
	>;
	'usageEvents.ingest': ReturnType<
		typeof operation<typeof args123, typeof responseIngestResult207>
	>;
	'balances.listCurrent': ReturnType<
		typeof operation<typeof args124, typeof result124>
	>;
	'balances.listHistory': ReturnType<
		typeof operation<typeof args125, typeof responseListHistoryResult210>
	>;
	'deposits.createDeposit': ReturnType<
		typeof operation<typeof args126, typeof responseCreateDepositResult219>
	>;
	'deposits.retrieveDeposit': ReturnType<
		typeof operation<typeof args0, typeof responseCreateDepositResult219>
	>;
	'deposits.listDeposits': ReturnType<
		typeof operation<typeof args22, typeof responseListDepositsResult220>
	>;
	'directDebits.retrieveDirectDebit': ReturnType<
		typeof operation<
			typeof args129,
			typeof responseRetrieveDirectDebitResult222
		>
	>;
	'directDebits.listDirectDebits': ReturnType<
		typeof operation<typeof args130, typeof responseListDirectDebitsResult223>
	>;
	'directDebits.directDebitsCancel': ReturnType<
		typeof operation<typeof args129, typeof result131>
	>;
	'financialReports.createFinancialReport': ReturnType<
		typeof operation<
			typeof args132,
			typeof responseCreateFinancialReportResult228
		>
	>;
	'financialReports.retrieveFinancialReport': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateFinancialReportResult228
		>
	>;
	'financialReports.listFinancialReports': ReturnType<
		typeof operation<
			typeof args134,
			typeof responseListFinancialReportsResult229
		>
	>;
	'financialTransactions.retrieveFinancialTransaction': ReturnType<
		typeof operation<
			typeof args135,
			typeof responseRetrieveFinancialTransactionResult230
		>
	>;
	'financialTransactions.listFinancialTransactions': ReturnType<
		typeof operation<
			typeof args136,
			typeof responseListFinancialTransactionsResult231
		>
	>;
	'globalAccounts.createGlobalAccount': ReturnType<
		typeof operation<
			typeof args137,
			typeof responseCreateGlobalAccountResult240
		>
	>;
	'globalAccounts.retrieveGlobalAccount': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveGlobalAccountResult241
		>
	>;
	'globalAccounts.listGlobalAccount': ReturnType<
		typeof operation<typeof args139, typeof responseListGlobalAccountResult242>
	>;
	'globalAccounts.updateGlobalAccount': ReturnType<
		typeof operation<
			typeof args140,
			typeof responseRetrieveGlobalAccountResult241
		>
	>;
	'globalAccounts.close': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveGlobalAccountResult241
		>
	>;
	'globalAccounts.aliasesCreate': ReturnType<
		typeof operation<typeof args142, typeof responseAliasesCreateResult248>
	>;
	'globalAccounts.retrieveAliases': ReturnType<
		typeof operation<typeof args143, typeof responseAliasesCreateResult248>
	>;
	'globalAccounts.listAliases': ReturnType<
		typeof operation<typeof args144, typeof responseListAliasesResult249>
	>;
	'globalAccounts.aliasesInitiatePort': ReturnType<
		typeof operation<typeof args143, typeof responseAliasesCreateResult248>
	>;
	'globalAccounts.aliasesSubmitVerificationCode': ReturnType<
		typeof operation<typeof args146, typeof responseAliasesCreateResult248>
	>;
	'globalAccounts.aliasesRequestNewVerificationCode': ReturnType<
		typeof operation<typeof args143, typeof responseAliasesCreateResult248>
	>;
	'globalAccounts.aliasesCancel': ReturnType<
		typeof operation<typeof args143, typeof responseAliasesCreateResult248>
	>;
	'globalAccounts.globalAccountRetrieveMandate': ReturnType<
		typeof operation<
			typeof args143,
			typeof responseGlobalAccountRetrieveMandateResult250
		>
	>;
	'globalAccounts.listMandates': ReturnType<
		typeof operation<typeof args150, typeof responseListMandatesResult251>
	>;
	'globalAccounts.mandatesCancel': ReturnType<
		typeof operation<typeof args143, typeof result131>
	>;
	'globalAccounts.globalAccountListTransactions': ReturnType<
		typeof operation<
			typeof args152,
			typeof responseGlobalAccountListTransactionsResult254
		>
	>;
	'linkedAccounts.createLinkedAccount': ReturnType<
		typeof operation<
			typeof args153,
			typeof responseCreateLinkedAccountResult287
		>
	>;
	'linkedAccounts.retrieveLinkedAccount': ReturnType<
		typeof operation<typeof args0, typeof responseCreateLinkedAccountResult287>
	>;
	'linkedAccounts.listLinkedAccounts': ReturnType<
		typeof operation<typeof args155, typeof responseListLinkedAccountsResult288>
	>;
	'linkedAccounts.auth': ReturnType<
		typeof operation<typeof args156, typeof responseAuthResult293>
	>;
	'linkedAccounts.linkedAccountsRefresh': ReturnType<
		typeof operation<typeof args157, typeof responseAuthResult293>
	>;
	'linkedAccounts.verifyMicrodeposits': ReturnType<
		typeof operation<
			typeof args158,
			typeof responseCreateLinkedAccountResult287
		>
	>;
	'linkedAccounts.listBalances': ReturnType<
		typeof operation<typeof args0, typeof responseListBalancesResult295>
	>;
	'linkedAccounts.linkedAccountsSuspend': ReturnType<
		typeof operation<typeof args0, typeof result131>
	>;
	'linkedAccounts.linkedAccountsConfirm': ReturnType<
		typeof operation<typeof args161, typeof result161>
	>;
	'linkedAccounts.completeAuth': ReturnType<
		typeof operation<typeof args162, typeof result131>
	>;
	'linkedAccounts.linkedAccountsRetrieveMandate': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseLinkedAccountsRetrieveMandateResult298
		>
	>;
	'linkedAccounts.updateMandate': ReturnType<
		typeof operation<
			typeof args164,
			typeof responseLinkedAccountsRetrieveMandateResult298
		>
	>;
	'settlements.retrieveSettlement': ReturnType<
		typeof operation<typeof args0, typeof responseRetrieveSettlementResult299>
	>;
	'settlements.listSettlement': ReturnType<
		typeof operation<typeof args166, typeof responseListSettlementResult300>
	>;
	'settlements.listReport': ReturnType<
		typeof operation<typeof args167, typeof responseListReportResult301>
	>;
	'cardProfiles.retrieveCardProfile': ReturnType<
		typeof operation<typeof args0, typeof responseRetrieveCardProfileResult303>
	>;
	'cardProfiles.listCardProfiles': ReturnType<
		typeof operation<typeof args169, typeof responseListCardProfilesResult304>
	>;
	'cardTransactionEvents.retrieveCardTransactionEvent': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveCardTransactionEventResult310
		>
	>;
	'cardTransactionEvents.listCardTransactionEvents': ReturnType<
		typeof operation<
			typeof args171,
			typeof responseListCardTransactionEventsResult312
		>
	>;
	'cardTransactionLifecycles.retrieveLifecycles': ReturnType<
		typeof operation<typeof args0, typeof responseRetrieveLifecyclesResult314>
	>;
	'cardTransactionLifecycles.listLifecycles': ReturnType<
		typeof operation<typeof args173, typeof responseListLifecyclesResult315>
	>;
	'cardTransactions.retrieveCardTransaction': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveCardTransactionResult316
		>
	>;
	'cardTransactions.listCardTransactions': ReturnType<
		typeof operation<
			typeof args175,
			typeof responseListCardTransactionsResult318
		>
	>;
	'cardholders.createCardholder': ReturnType<
		typeof operation<typeof args176, typeof responseCreateCardholderResult331>
	>;
	'cardholders.retrieveCardholder': ReturnType<
		typeof operation<typeof args0, typeof responseCreateCardholderResult331>
	>;
	'cardholders.listCardholders': ReturnType<
		typeof operation<typeof args178, typeof responseListCardholdersResult332>
	>;
	'cardholders.updateCardholder': ReturnType<
		typeof operation<typeof args179, typeof responseCreateCardholderResult331>
	>;
	'cardholders.deleteCardholder': ReturnType<
		typeof operation<typeof args0, typeof responseDeleteCardholderResult334>
	>;
	'cards.createCard': ReturnType<
		typeof operation<typeof args181, typeof responseCreateCardResult358>
	>;
	'cards.retrieveCard': ReturnType<
		typeof operation<typeof args0, typeof responseCreateCardResult358>
	>;
	'cards.listCards': ReturnType<
		typeof operation<typeof args183, typeof responseListCardsResult360>
	>;
	'cards.updateCard': ReturnType<
		typeof operation<typeof args184, typeof responseCreateCardResult358>
	>;
	'cards.listLimits': ReturnType<
		typeof operation<typeof args0, typeof responseListLimitsResult365>
	>;
	'config.listConfig': ReturnType<
		typeof operation<typeof args186, typeof responseListConfigResult372>
	>;
	'config.updateConfig': ReturnType<
		typeof operation<typeof args187, typeof responseListConfigResult372>
	>;
	'merchantBrands.retrieveMerchantBrand': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveMerchantBrandResult378
		>
	>;
	'merchantBrands.listMerchantBrands': ReturnType<
		typeof operation<typeof args189, typeof responseListMerchantBrandsResult379>
	>;
	'transactionDisputes.createTransactionDispute': ReturnType<
		typeof operation<
			typeof args190,
			typeof responseCreateTransactionDisputeResult387
		>
	>;
	'transactionDisputes.retrieveTransactionDispute': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateTransactionDisputeResult387
		>
	>;
	'transactionDisputes.listTransactionDisputes': ReturnType<
		typeof operation<
			typeof args192,
			typeof responseListTransactionDisputesResult388
		>
	>;
	'transactionDisputes.updateTransactionDispute': ReturnType<
		typeof operation<
			typeof args193,
			typeof responseCreateTransactionDisputeResult387
		>
	>;
	'transactionDisputes.transactionDisputesSubmit': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateTransactionDisputeResult387
		>
	>;
	'transactionDisputes.transactionDisputesCancel': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateTransactionDisputeResult387
		>
	>;
	'borrower.createBorrower': ReturnType<
		typeof operation<typeof args196, typeof responseCreateBorrowerResult397>
	>;
	'borrower.listBorrower': ReturnType<
		typeof operation<typeof args197, typeof responseListBorrowerResult398>
	>;
	'borrower.retrieveBorrower': ReturnType<
		typeof operation<typeof args198, typeof responseCreateBorrowerResult397>
	>;
	'borrower.updateBorrower': ReturnType<
		typeof operation<typeof args199, typeof responseCreateBorrowerResult397>
	>;
	'lender.retrieveLender': ReturnType<
		typeof operation<typeof args200, typeof responseRetrieveLenderResult403>
	>;
	'businesses.listBusinesses': ReturnType<
		typeof operation<typeof args201, typeof responseListBusinessesResult405>
	>;
	'businesses.retrieveBusiness': ReturnType<
		typeof operation<typeof args0, typeof responseItemsItem404>
	>;
	'userFieldValues.listUserFieldValues': ReturnType<
		typeof operation<
			typeof args203,
			typeof responseListUserFieldValuesResult407
		>
	>;
	'userFieldValues.retrieveUserFieldValue': ReturnType<
		typeof operation<typeof args0, typeof responseItemsItem406>
	>;
	'userFieldValues.deleteUserFieldValue': ReturnType<
		typeof operation<typeof args0, typeof result205>
	>;
	'userFieldValues.updateUserFieldValue': ReturnType<
		typeof operation<typeof args206, typeof responseItemsItem406>
	>;
	'userFieldValues.createUserFieldValue': ReturnType<
		typeof operation<typeof args207, typeof responseItemsItem406>
	>;
	'users.listUsers': ReturnType<
		typeof operation<typeof args208, typeof responseListUsersResult410>
	>;
	'users.retrieveUser': ReturnType<
		typeof operation<typeof args0, typeof responseItemsItem409>
	>;
	'users.cancelUserInvitation': ReturnType<
		typeof operation<typeof args0, typeof responseItemsItem409>
	>;
	'users.resendUserInvitation': ReturnType<
		typeof operation<typeof args0, typeof responseItemsItem409>
	>;
	'users.suspendUser': ReturnType<
		typeof operation<typeof args0, typeof responseItemsItem409>
	>;
	'users.unsuspendUser': ReturnType<
		typeof operation<typeof args0, typeof responseItemsItem409>
	>;
	'users.updateUser': ReturnType<
		typeof operation<typeof args214, typeof responseItemsItem409>
	>;
	'users.sendUserInvitation': ReturnType<
		typeof operation<typeof args215, typeof responseItemsItem409>
	>;
	'config.retrieveReservePlan': ReturnType<
		typeof operation<
			typeof args186,
			typeof responseRetrieveReservePlanResult416
		>
	>;
	'config.listPaymentMethodTypes': ReturnType<
		typeof operation<
			typeof args217,
			typeof responseListPaymentMethodTypesResult418
		>
	>;
	'config.listBanks': ReturnType<
		typeof operation<typeof args218, typeof responseListBanksResult421>
	>;
	'config.listApplepayRegisteredDomains': ReturnType<
		typeof operation<
			typeof args219,
			typeof responseListApplepayRegisteredDomainsResult422
		>
	>;
	'config.applepayRegisteredDomainsAddItems': ReturnType<
		typeof operation<
			typeof args220,
			typeof responseListApplepayRegisteredDomainsResult422
		>
	>;
	'config.applepayRegisteredDomainsRemoveItems': ReturnType<
		typeof operation<
			typeof args221,
			typeof responseListApplepayRegisteredDomainsResult422
		>
	>;
	'config.listConvertibleShopperCurrencies': ReturnType<
		typeof operation<
			typeof args186,
			typeof responseListApplepayRegisteredDomainsResult422
		>
	>;
	'conversionQuotes.createConversionQuote': ReturnType<
		typeof operation<
			typeof args223,
			typeof responseCreateConversionQuoteResult425
		>
	>;
	'conversionQuotes.retrieveConversionQuote': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateConversionQuoteResult425
		>
	>;
	'customerBalanceTransactions.retrieveCustomerBalanceTransaction': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveCustomerBalanceTransactionResult433
		>
	>;
	'customers.createCustomer': ReturnType<
		typeof operation<typeof args226, typeof responseCreateCustomerResult435>
	>;
	'customers.retrieveCustomer': ReturnType<
		typeof operation<typeof args0, typeof responseCreateCustomerResult435>
	>;
	'customers.listCustomers': ReturnType<
		typeof operation<typeof args228, typeof responseListCustomersResult436>
	>;
	'customers.updateCustomer': ReturnType<
		typeof operation<typeof args229, typeof responseCreateCustomerResult435>
	>;
	'customsDeclarations.createCustomsDeclaration': ReturnType<
		typeof operation<
			typeof args230,
			typeof responseCreateCustomsDeclarationResult444
		>
	>;
	'customsDeclarations.retrieveCustomsDeclaration': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateCustomsDeclarationResult444
		>
	>;
	'customsDeclarations.updateCustomsDeclaration': ReturnType<
		typeof operation<
			typeof args232,
			typeof responseCreateCustomsDeclarationResult444
		>
	>;
	'customsDeclarations.redeclare': ReturnType<
		typeof operation<
			typeof args233,
			typeof responseCreateCustomsDeclarationResult444
		>
	>;
	'fundsSplitReversals.createFundsSplitReversal': ReturnType<
		typeof operation<
			typeof args234,
			typeof responseCreateFundsSplitReversalResult447
		>
	>;
	'fundsSplitReversals.retrieveFundsSplitReversal': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateFundsSplitReversalResult447
		>
	>;
	'fundsSplitReversals.listFundsSplitReversals': ReturnType<
		typeof operation<
			typeof args236,
			typeof responseListFundsSplitReversalsResult448
		>
	>;
	'fundsSplits.createFundsSplit': ReturnType<
		typeof operation<typeof args237, typeof responseCreateFundsSplitResult450>
	>;
	'fundsSplits.retrieveFundsSplit': ReturnType<
		typeof operation<typeof args0, typeof responseCreateFundsSplitResult450>
	>;
	'fundsSplits.listFundsSplits': ReturnType<
		typeof operation<typeof args239, typeof responseListFundsSplitsResult451>
	>;
	'fundsSplits.fundsSplitsRelease': ReturnType<
		typeof operation<typeof args233, typeof responseCreateFundsSplitResult450>
	>;
	'paymentAttempts.retrievePaymentAttempt': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrievePaymentAttemptResult457
		>
	>;
	'paymentAttempts.listPaymentAttempts': ReturnType<
		typeof operation<
			typeof args242,
			typeof responseListPaymentAttemptsResult458
		>
	>;
	'paymentConsents.createPaymentConsent': ReturnType<
		typeof operation<
			typeof args243,
			typeof responseCreatePaymentConsentResult469
		>
	>;
	'paymentConsents.retrievePaymentConsent': ReturnType<
		typeof operation<typeof args0, typeof responseCreatePaymentConsentResult469>
	>;
	'paymentConsents.listPaymentConsents': ReturnType<
		typeof operation<
			typeof args245,
			typeof responseListPaymentConsentsResult470
		>
	>;
	'paymentConsents.updatePaymentConsent': ReturnType<
		typeof operation<
			typeof args246,
			typeof responseCreatePaymentConsentResult469
		>
	>;
	'paymentConsents.verify': ReturnType<
		typeof operation<
			typeof args247,
			typeof responseCreatePaymentConsentResult469
		>
	>;
	'paymentConsents.verifyContinue': ReturnType<
		typeof operation<
			typeof args248,
			typeof responseCreatePaymentConsentResult469
		>
	>;
	'paymentConsents.paymentConsentsDisable': ReturnType<
		typeof operation<
			typeof args233,
			typeof responseCreatePaymentConsentResult469
		>
	>;
	'paymentDisputes.retrievePaymentDispute': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrievePaymentDisputeResult521
		>
	>;
	'paymentDisputes.listPaymentDisputes': ReturnType<
		typeof operation<
			typeof args251,
			typeof responseListPaymentDisputesResult522
		>
	>;
	'paymentDisputes.updatePaymentDispute': ReturnType<
		typeof operation<
			typeof args252,
			typeof responseRetrievePaymentDisputeResult521
		>
	>;
	'paymentDisputes.accept': ReturnType<
		typeof operation<
			typeof args253,
			typeof responseRetrievePaymentDisputeResult521
		>
	>;
	'paymentDisputes.challenge': ReturnType<
		typeof operation<
			typeof args254,
			typeof responseRetrievePaymentDisputeResult521
		>
	>;
	'paymentDisputes.listRelatedPaymentIntents': ReturnType<
		typeof operation<
			typeof args255,
			typeof responseListRelatedPaymentIntentsResult538
		>
	>;
	'paymentIntents.createPaymentIntent': ReturnType<
		typeof operation<
			typeof args256,
			typeof responseCreatePaymentIntentResult628
		>
	>;
	'paymentIntents.retrievePaymentIntent': ReturnType<
		typeof operation<typeof args0, typeof responseCreatePaymentIntentResult628>
	>;
	'paymentIntents.listPaymentIntents': ReturnType<
		typeof operation<typeof args258, typeof responseListPaymentIntentsResult630>
	>;
	'paymentIntents.updatePaymentIntent': ReturnType<
		typeof operation<
			typeof args259,
			typeof responseCreatePaymentIntentResult628
		>
	>;
	'paymentIntents.paymentIntentsConfirm': ReturnType<
		typeof operation<
			typeof args260,
			typeof responseCreatePaymentIntentResult628
		>
	>;
	'paymentIntents.capture': ReturnType<
		typeof operation<
			typeof args261,
			typeof responseCreatePaymentIntentResult628
		>
	>;
	'paymentIntents.confirmContinue': ReturnType<
		typeof operation<
			typeof args262,
			typeof responseCreatePaymentIntentResult628
		>
	>;
	'paymentIntents.incrementAuthorization': ReturnType<
		typeof operation<
			typeof args263,
			typeof responseCreatePaymentIntentResult628
		>
	>;
	'paymentIntents.paymentIntentsCancel': ReturnType<
		typeof operation<
			typeof args264,
			typeof responseCreatePaymentIntentResult628
		>
	>;
	'paymentLinks.createPaymentLink': ReturnType<
		typeof operation<typeof args265, typeof responseCreatePaymentLinkResult674>
	>;
	'paymentLinks.retrievePaymentLink': ReturnType<
		typeof operation<typeof args0, typeof responseCreatePaymentLinkResult674>
	>;
	'paymentLinks.listPaymentLinks': ReturnType<
		typeof operation<typeof args267, typeof responseListPaymentLinksResult675>
	>;
	'paymentLinks.updatePaymentLink': ReturnType<
		typeof operation<typeof args268, typeof responseCreatePaymentLinkResult674>
	>;
	'paymentLinks.notifyShopper': ReturnType<
		typeof operation<typeof args269, typeof result24>
	>;
	'paymentLinks.paymentLinksActivate': ReturnType<
		typeof operation<typeof args0, typeof responseCreatePaymentLinkResult674>
	>;
	'paymentLinks.paymentLinksDeactivate': ReturnType<
		typeof operation<typeof args0, typeof responseCreatePaymentLinkResult674>
	>;
	'paymentMethods.createPaymentMethod': ReturnType<
		typeof operation<
			typeof args272,
			typeof responseCreatePaymentMethodResult688
		>
	>;
	'paymentMethods.retrievePaymentMethod': ReturnType<
		typeof operation<typeof args0, typeof responseCreatePaymentMethodResult688>
	>;
	'paymentMethods.listPaymentMethods': ReturnType<
		typeof operation<typeof args274, typeof responseListPaymentMethodsResult689>
	>;
	'paymentMethods.updatePaymentMethod': ReturnType<
		typeof operation<
			typeof args275,
			typeof responseCreatePaymentMethodResult688
		>
	>;
	'paymentMethods.paymentMethodsDisable': ReturnType<
		typeof operation<
			typeof args233,
			typeof responseCreatePaymentMethodResult688
		>
	>;
	'refunds.createRefund': ReturnType<
		typeof operation<typeof args277, typeof responseCreateRefundResult692>
	>;
	'refunds.retrieveRefund': ReturnType<
		typeof operation<typeof args0, typeof responseCreateRefundResult692>
	>;
	'refunds.listRefunds': ReturnType<
		typeof operation<typeof args279, typeof responseListRefundsResult693>
	>;
	'settlementRecords.listSettlementRecords': ReturnType<
		typeof operation<
			typeof args280,
			typeof responseListSettlementRecordsResult696
		>
	>;
	'terminals.createTerminal': ReturnType<
		typeof operation<typeof args281, typeof responseCreateTerminalResult698>
	>;
	'terminals.retrieveTerminal': ReturnType<
		typeof operation<typeof args0, typeof responseCreateTerminalResult698>
	>;
	'terminals.listTerminals': ReturnType<
		typeof operation<typeof args283, typeof responseListTerminalsResult699>
	>;
	'terminals.updateTerminal': ReturnType<
		typeof operation<typeof args284, typeof responseCreateTerminalResult698>
	>;
	'terminals.terminalsActivate': ReturnType<
		typeof operation<typeof args233, typeof responseCreateTerminalResult698>
	>;
	'terminals.processPaymentIntent': ReturnType<
		typeof operation<typeof args286, typeof responseCreateTerminalResult698>
	>;
	'terminals.terminalsDeactivate': ReturnType<
		typeof operation<typeof args233, typeof responseCreateTerminalResult698>
	>;
	'terminals.terminate': ReturnType<
		typeof operation<typeof args233, typeof responseCreateTerminalResult698>
	>;
	'terminals.cancelCurrentOperation': ReturnType<
		typeof operation<typeof args0, typeof responseCreateTerminalResult698>
	>;
	'batchTransfers.createBatchTransfer': ReturnType<
		typeof operation<
			typeof args290,
			typeof responseCreateBatchTransferResult709
		>
	>;
	'batchTransfers.retrieveBatchTransfer': ReturnType<
		typeof operation<typeof args0, typeof responseCreateBatchTransferResult709>
	>;
	'batchTransfers.listBatchTransfers': ReturnType<
		typeof operation<typeof args292, typeof responseListBatchTransfersResult710>
	>;
	'batchTransfers.addItems': ReturnType<
		typeof operation<
			typeof args293,
			typeof responseCreateBatchTransferResult709
		>
	>;
	'batchTransfers.batchTransfersQuote': ReturnType<
		typeof operation<
			typeof args294,
			typeof responseCreateBatchTransferResult709
		>
	>;
	'batchTransfers.batchTransfersSubmit': ReturnType<
		typeof operation<typeof args0, typeof responseCreateBatchTransferResult709>
	>;
	'batchTransfers.deleteBatchTransfer': ReturnType<
		typeof operation<typeof args0, typeof responseCreateBatchTransferResult709>
	>;
	'batchTransfers.deleteItems': ReturnType<
		typeof operation<
			typeof args297,
			typeof responseCreateBatchTransferResult709
		>
	>;
	'batchTransfers.batchTransfersListItems': ReturnType<
		typeof operation<
			typeof args255,
			typeof responseBatchTransfersListItemsResult728
		>
	>;
	'beneficiaries.createBeneficiary': ReturnType<
		typeof operation<typeof args299, typeof responseCreateBeneficiaryResult732>
	>;
	'beneficiaries.retrieveBeneficiary': ReturnType<
		typeof operation<typeof args0, typeof responseCreateBeneficiaryResult732>
	>;
	'beneficiaries.listBeneficiaries': ReturnType<
		typeof operation<typeof args301, typeof responseListBeneficiariesResult733>
	>;
	'beneficiaries.updateBeneficiary': ReturnType<
		typeof operation<typeof args302, typeof responseCreateBeneficiaryResult732>
	>;
	'beneficiaries.beneficiariesValidate': ReturnType<
		typeof operation<typeof args303, typeof result161>
	>;
	'beneficiaries.verifyAccount': ReturnType<
		typeof operation<typeof args304, typeof responseVerifyAccountResult739>
	>;
	'beneficiaries.deleteBeneficiary': ReturnType<
		typeof operation<typeof args0, typeof result131>
	>;
	'beneficiaries.generateApiSchemas': ReturnType<
		typeof operation<typeof args306, typeof responseGenerateApiSchemasResult753>
	>;
	'beneficiaries.generateFormSchemas': ReturnType<
		typeof operation<
			typeof args307,
			typeof responseGenerateFormSchemasResult765
		>
	>;
	'beneficiaries.beneficiariesSchema': ReturnType<
		typeof operation<
			typeof args308,
			typeof responseBeneficiariesSchemaResult775
		>
	>;
	'beneficiaries.listSupportedFinancialInstitutions': ReturnType<
		typeof operation<
			typeof args309,
			typeof responseListSupportedFinancialInstitutionsResult777
		>
	>;
	'beneficiaryTaxProfiles.createBeneficiaryTaxProfile': ReturnType<
		typeof operation<
			typeof args310,
			typeof responseCreateBeneficiaryTaxProfileResult813
		>
	>;
	'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfile': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateBeneficiaryTaxProfileResult813
		>
	>;
	'beneficiaryTaxProfiles.listBeneficiaryTaxProfiles': ReturnType<
		typeof operation<
			typeof args312,
			typeof responseListBeneficiaryTaxProfilesResult814
		>
	>;
	'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileVersion': ReturnType<
		typeof operation<
			typeof args112,
			typeof responseCreateBeneficiaryTaxProfileResult813
		>
	>;
	'beneficiaryTaxProfiles.listBeneficiaryTaxProfileVersions': ReturnType<
		typeof operation<
			typeof args314,
			typeof responseListBeneficiaryTaxProfilesResult814
		>
	>;
	'beneficiaryTaxProfiles.createBeneficiaryTaxProfileAmendment': ReturnType<
		typeof operation<
			typeof args315,
			typeof responseCreateBeneficiaryTaxProfileAmendmentResult816
		>
	>;
	'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileAmendment': ReturnType<
		typeof operation<
			typeof args316,
			typeof responseCreateBeneficiaryTaxProfileAmendmentResult816
		>
	>;
	'beneficiaryTaxStatements.retrieveBeneficiaryTaxStatement': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveBeneficiaryTaxStatementResult820
		>
	>;
	'beneficiaryTaxStatements.listBeneficiaryTaxStatements': ReturnType<
		typeof operation<
			typeof args318,
			typeof responseListBeneficiaryTaxStatementsResult821
		>
	>;
	'beneficiaryTaxStatements.submitTaxStatement': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveBeneficiaryTaxStatementResult820
		>
	>;
	'payers.createPayer': ReturnType<
		typeof operation<typeof args320, typeof responseCreatePayerResult823>
	>;
	'payers.retrievePayer': ReturnType<
		typeof operation<typeof args0, typeof responseCreatePayerResult823>
	>;
	'payers.listPayers': ReturnType<
		typeof operation<typeof args322, typeof responseListPayersResult824>
	>;
	'payers.updatePayer': ReturnType<
		typeof operation<typeof args323, typeof responseCreatePayerResult823>
	>;
	'payers.payersValidate': ReturnType<
		typeof operation<typeof args320, typeof result161>
	>;
	'payers.deletePayer': ReturnType<
		typeof operation<typeof args0, typeof result131>
	>;
	'payers.payersSchema': ReturnType<
		typeof operation<
			typeof args326,
			typeof responseBeneficiariesSchemaResult775
		>
	>;
	'transfers.createTransfer': ReturnType<
		typeof operation<typeof args327, typeof responseCreateTransferResult831>
	>;
	'transfers.retrieveTransfer': ReturnType<
		typeof operation<typeof args0, typeof responseCreateTransferResult831>
	>;
	'transfers.listTransfers': ReturnType<
		typeof operation<typeof args329, typeof responseListTransfersResult832>
	>;
	'transfers.confirmFunding': ReturnType<
		typeof operation<typeof args0, typeof responseCreateTransferResult831>
	>;
	'transfers.transfersValidate': ReturnType<
		typeof operation<typeof args331, typeof result161>
	>;
	'transfers.transfersCancel': ReturnType<
		typeof operation<typeof args0, typeof result161>
	>;
	'reconciliation.listReconciliationBalances': ReturnType<
		typeof operation<
			typeof args333,
			typeof responseListReconciliationBalancesResult835
		>
	>;
	'reconciliation.tcBalancesRequests': ReturnType<
		typeof operation<
			typeof args334,
			typeof responseListReconciliationBalancesResult835
		>
	>;
	'reconciliation.listReconciliationTransactions': ReturnType<
		typeof operation<
			typeof args335,
			typeof responseListReconciliationTransactionsResult837
		>
	>;
	'reconciliation.tcTransactionsRequests': ReturnType<
		typeof operation<
			typeof args334,
			typeof responseListReconciliationTransactionsResult837
		>
	>;
	'fraudFeedbackIssuing.issuingFraudFeedback': ReturnType<
		typeof operation<
			typeof args337,
			typeof responseIssuingFraudFeedbackResult839
		>
	>;
	'requestForInformationRfi.retrieveRequestForInformationRfi': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveRequestForInformationRfiResult851
		>
	>;
	'requestForInformationRfi.listRequestForInformationRfi': ReturnType<
		typeof operation<
			typeof args339,
			typeof responseListRequestForInformationRfiResult852
		>
	>;
	'requestForInformationRfi.respond': ReturnType<
		typeof operation<
			typeof args340,
			typeof responseRetrieveRequestForInformationRfiResult851
		>
	>;
	'riskReports.retrieveRiskReport': ReturnType<
		typeof operation<typeof args0, typeof responseRetrieveRiskReportResult859>
	>;
	'riskReports.generateRiskReport': ReturnType<
		typeof operation<typeof args342, typeof responseRetrieveRiskReportResult859>
	>;
	'sellers.createSeller': ReturnType<
		typeof operation<typeof args343, typeof responseCreateSellerResult862>
	>;
	'sellers.retrieveSeller': ReturnType<
		typeof operation<typeof args0, typeof responseRetrieveSellerResult864>
	>;
	'sellers.sellersDeactivate': ReturnType<
		typeof operation<typeof args0, typeof responseCreateSellerResult862>
	>;
	'watchlist.retrieveWatchlist': ReturnType<
		typeof operation<typeof args346, typeof responseRetrieveWatchlistResult865>
	>;
	'watchlist.listWatchlist': ReturnType<
		typeof operation<typeof args347, typeof responseListWatchlistResult866>
	>;
	'watchlist.updateWatchlist': ReturnType<
		typeof operation<typeof args348, typeof responseRetrieveWatchlistResult865>
	>;
	'watchlist.createWatchlist': ReturnType<
		typeof operation<typeof args349, typeof responseRetrieveWatchlistResult865>
	>;
	'accounts.createAccount': ReturnType<
		typeof operation<typeof args350, typeof responseCreateAccountResult975>
	>;
	'accounts.retrieveAccount': ReturnType<
		typeof operation<typeof args0, typeof responseCreateAccountResult975>
	>;
	'accounts.detail': ReturnType<
		typeof operation<typeof args186, typeof responseCreateAccountResult975>
	>;
	'accounts.listAccounts': ReturnType<
		typeof operation<typeof args353, typeof responseListAccountsResult989>
	>;
	'accounts.updateAccount': ReturnType<
		typeof operation<typeof args354, typeof responseCreateAccountResult975>
	>;
	'accounts.accountsSubmit': ReturnType<
		typeof operation<typeof args0, typeof responseCreateAccountResult975>
	>;
	'accounts.agreeTermsAndConditions': ReturnType<
		typeof operation<typeof args356, typeof responseCreateAccountResult975>
	>;
	'accounts.accountsSuspend': ReturnType<
		typeof operation<typeof args357, typeof result357>
	>;
	'accounts.reactivate': ReturnType<
		typeof operation<typeof args357, typeof result357>
	>;
	'accounts.createAmendment': ReturnType<
		typeof operation<typeof args359, typeof responseCreateAmendmentResult994>
	>;
	'accounts.retrieveAmendment': ReturnType<
		typeof operation<typeof args360, typeof responseCreateAmendmentResult994>
	>;
	'accounts.retrieveWalletInfo': ReturnType<
		typeof operation<typeof args186, typeof result361>
	>;
	'charges.createCharge': ReturnType<
		typeof operation<typeof args362, typeof responseCreateChargeResult996>
	>;
	'charges.retrieveCharge': ReturnType<
		typeof operation<typeof args0, typeof responseCreateChargeResult996>
	>;
	'charges.listCharges': ReturnType<
		typeof operation<typeof args364, typeof responseListChargesResult997>
	>;
	'connectedAccountTransfers.createConnectedAccountTransfer': ReturnType<
		typeof operation<
			typeof args365,
			typeof responseCreateConnectedAccountTransferResult1007
		>
	>;
	'connectedAccountTransfers.retrieveConnectedAccountTransfer': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateConnectedAccountTransferResult1007
		>
	>;
	'connectedAccountTransfers.listConnectedAccountTransfers': ReturnType<
		typeof operation<
			typeof args367,
			typeof responseListConnectedAccountTransfersResult1008
		>
	>;
	'hostedFlows.createHostedFlow': ReturnType<
		typeof operation<typeof args368, typeof responseCreateHostedFlowResult1010>
	>;
	'hostedFlows.retrieveHostedFlow': ReturnType<
		typeof operation<typeof args0, typeof responseCreateHostedFlowResult1010>
	>;
	'hostedFlows.hostedFlowsAuthorize': ReturnType<
		typeof operation<
			typeof args370,
			typeof responseHostedFlowsAuthorizeResult1011
		>
	>;
	'invitationLinks.createInvitationLink': ReturnType<
		typeof operation<
			typeof args371,
			typeof responseCreateInvitationLinkResult1018
		>
	>;
	'invitationLinks.retrieveInvitationLink': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreateInvitationLinkResult1018
		>
	>;
	'offboardings.createOffboarding': ReturnType<
		typeof operation<typeof args373, typeof responseCreateOffboardingResult1020>
	>;
	'offboardings.retrieveOffboarding': ReturnType<
		typeof operation<typeof args374, typeof responseCreateOffboardingResult1020>
	>;
	'offboardings.listOffboarding': ReturnType<
		typeof operation<typeof args375, typeof responseListOffboardingResult1021>
	>;
	'platformLiquidityPrograms.retrievePlatformLiquidityProgram': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrievePlatformLiquidityProgramResult1024
		>
	>;
	'platformLiquidityPrograms.deposit': ReturnType<
		typeof operation<
			typeof args377,
			typeof responseRetrievePlatformLiquidityProgramResult1024
		>
	>;
	'platformLiquidityPrograms.withdraw': ReturnType<
		typeof operation<
			typeof args377,
			typeof responseRetrievePlatformLiquidityProgramResult1024
		>
	>;
	'platformLiquidityPrograms.createProgramSpendingAccount': ReturnType<
		typeof operation<
			typeof args379,
			typeof responseCreateProgramSpendingAccountResult1026
		>
	>;
	'platformLiquidityPrograms.retrieveProgramSpendingAccounts': ReturnType<
		typeof operation<
			typeof args380,
			typeof responseRetrieveProgramSpendingAccountsResult1028
		>
	>;
	'platformLiquidityPrograms.listProgramSpendingAccounts': ReturnType<
		typeof operation<
			typeof args381,
			typeof responseListProgramSpendingAccountsResult1029
		>
	>;
	'platformLiquidityPrograms.programSpendingAccountsAdjustLimits': ReturnType<
		typeof operation<
			typeof args382,
			typeof responseRetrieveProgramSpendingAccountsResult1028
		>
	>;
	'platformLiquidityPrograms.platformLiquidityProgramsListTransactions': ReturnType<
		typeof operation<
			typeof args383,
			typeof responsePlatformLiquidityProgramsListTransactionsResult1033
		>
	>;
	'platformReports.createPlatformReport': ReturnType<
		typeof operation<typeof args384, typeof result384>
	>;
	'platformReports.retrievePlatformReport': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrievePlatformReportResult1036
		>
	>;
	'pspSettlementDeposits.listPspSettlementDeposits': ReturnType<
		typeof operation<
			typeof args386,
			typeof responseListPspSettlementDepositsResult1040
		>
	>;
	'pspSettlementIntents.createPspSettlementIntent': ReturnType<
		typeof operation<
			typeof args387,
			typeof responseCreatePspSettlementIntentResult1043
		>
	>;
	'pspSettlementIntents.retrievePspSettlementIntent': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreatePspSettlementIntentResult1043
		>
	>;
	'pspSettlementIntents.listPspSettlementIntents': ReturnType<
		typeof operation<
			typeof args389,
			typeof responseListPspSettlementIntentsResult1044
		>
	>;
	'pspSettlementIntents.updatePspSettlementIntent': ReturnType<
		typeof operation<
			typeof args390,
			typeof responseCreatePspSettlementIntentResult1043
		>
	>;
	'pspSettlementIntents.pspSettlementIntentsSubmit': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreatePspSettlementIntentResult1043
		>
	>;
	'pspSettlementIntents.pspSettlementIntentsCancel': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseCreatePspSettlementIntentResult1043
		>
	>;
	'pspSettlementSplits.retrievePspSettlementSplit': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrievePspSettlementSplitResult1046
		>
	>;
	'pspSettlementSplits.listPspSettlementSplits': ReturnType<
		typeof operation<
			typeof args394,
			typeof responseListPspSettlementSplitsResult1047
		>
	>;
	'pspSettlementSplits.splitPspSettlementIntent': ReturnType<
		typeof operation<
			typeof args395,
			typeof responseSplitPspSettlementIntentResult1050
		>
	>;
	'pspSettlementSplits.pspSettlementSplitsRelease': ReturnType<
		typeof operation<
			typeof args396,
			typeof responseRetrievePspSettlementSplitResult1046
		>
	>;
	'pspSettlementSplits.pspSettlementSplitsCancel': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrievePspSettlementSplitResult1046
		>
	>;
	'scaleSettlements.settlementReportsPrepare': ReturnType<
		typeof operation<
			typeof args398,
			typeof responseSettlementReportsPrepareResult1051
		>
	>;
	'activityLog.listSecurityAuditLogs': ReturnType<
		typeof operation<
			typeof args399,
			typeof responseListSecurityAuditLogsResult1054
		>
	>;
	'bills.createBill': ReturnType<
		typeof operation<typeof args400, typeof responseCreateBillResult1065>
	>;
	'bills.retrieveBill': ReturnType<
		typeof operation<typeof args0, typeof responseCreateBillResult1065>
	>;
	'bills.listBills': ReturnType<
		typeof operation<typeof args402, typeof responseListBillsResult1066>
	>;
	'bills.markBillAsPaid': ReturnType<
		typeof operation<typeof args0, typeof responseCreateBillResult1065>
	>;
	'bills.syncBills': ReturnType<
		typeof operation<typeof args404, typeof responseCreateBillResult1065>
	>;
	'expenses.addExpenseLineItems': ReturnType<
		typeof operation<
			typeof args405,
			typeof responseAddExpenseLineItemsResult1075
		>
	>;
	'expenses.deleteExpenseLineItems': ReturnType<
		typeof operation<
			typeof args406,
			typeof responseAddExpenseLineItemsResult1075
		>
	>;
	'expenses.updateExpense': ReturnType<
		typeof operation<
			typeof args407,
			typeof responseAddExpenseLineItemsResult1075
		>
	>;
	'expenses.updateExpenseLineItems': ReturnType<
		typeof operation<
			typeof args408,
			typeof responseAddExpenseLineItemsResult1075
		>
	>;
	'expenses.retrieveExpense': ReturnType<
		typeof operation<typeof args0, typeof responseAddExpenseLineItemsResult1075>
	>;
	'expenses.listExpenses': ReturnType<
		typeof operation<typeof args410, typeof responseListExpensesResult1083>
	>;
	'expenses.syncExpenses': ReturnType<
		typeof operation<
			typeof args411,
			typeof responseAddExpenseLineItemsResult1075
		>
	>;
	'purchaseOrders.createPurchaseOrder': ReturnType<
		typeof operation<
			typeof args412,
			typeof responseCreatePurchaseOrderResult1095
		>
	>;
	'purchaseOrders.retrievePurchaseOrder': ReturnType<
		typeof operation<typeof args0, typeof responseCreatePurchaseOrderResult1095>
	>;
	'purchaseOrders.listPurchaseOrders': ReturnType<
		typeof operation<
			typeof args414,
			typeof responseListPurchaseOrdersResult1096
		>
	>;
	'purchaseOrders.syncPurchaseOrders': ReturnType<
		typeof operation<
			typeof args404,
			typeof responseCreatePurchaseOrderResult1095
		>
	>;
	'reimbursements.retrieveReimbursement': ReturnType<
		typeof operation<
			typeof args416,
			typeof responseRetrieveReimbursementResult1098
		>
	>;
	'reimbursements.retrieveReimbursementReports': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveReimbursementReportsResult1100
		>
	>;
	'reimbursements.retrieveTransfers': ReturnType<
		typeof operation<typeof args418, typeof responseRetrieveTransfersResult1101>
	>;
	'reimbursements.listReimbursements': ReturnType<
		typeof operation<
			typeof args419,
			typeof responseListReimbursementsResult1102
		>
	>;
	'reimbursements.listReimbursementReports': ReturnType<
		typeof operation<
			typeof args420,
			typeof responseListReimbursementReportsResult1103
		>
	>;
	'reimbursements.spendReimbursementReportsSync': ReturnType<
		typeof operation<
			typeof args421,
			typeof responseRetrieveReimbursementReportsResult1100
		>
	>;
	'reimbursements.spendReimbursementReportsTransfersSync': ReturnType<
		typeof operation<typeof args422, typeof responseRetrieveTransfersResult1101>
	>;
	'reimbursements.spendReimbursementReportsMarkAsPaid': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveReimbursementReportsResult1100
		>
	>;
	'vendors.createVendor': ReturnType<
		typeof operation<typeof args424, typeof responseCreateVendorResult1108>
	>;
	'vendors.retrieveVendor': ReturnType<
		typeof operation<typeof args0, typeof responseCreateVendorResult1108>
	>;
	'vendors.listVendors': ReturnType<
		typeof operation<typeof args426, typeof responseListVendorsResult1109>
	>;
	'vendors.syncVendors': ReturnType<
		typeof operation<typeof args404, typeof responseCreateVendorResult1108>
	>;
	'connectedStores.retrieveConnectedStore': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseRetrieveConnectedStoreResult1110
		>
	>;
	'connectedStores.listConnectedStores': ReturnType<
		typeof operation<
			typeof args22,
			typeof responseListConnectedStoresResult1111
		>
	>;
	'referenceData.listIndustryCategories': ReturnType<
		typeof operation<typeof args186, typeof result430>
	>;
	'referenceData.listInvalidConversionDates': ReturnType<
		typeof operation<
			typeof args431,
			typeof responseListInvalidConversionDatesResult1117
		>
	>;
	'referenceData.listSupportedCurrencies': ReturnType<
		typeof operation<typeof args186, typeof result432>
	>;
	'referenceData.retrieveExpiringQuota': ReturnType<
		typeof operation<
			typeof args433,
			typeof responseRetrieveExpiringQuotaResult1119
		>
	>;
	'referenceData.retrieveQuota': ReturnType<
		typeof operation<typeof args433, typeof responseRetrieveQuotaResult1120>
	>;
	'referenceData.uploadOrderItems': ReturnType<
		typeof operation<typeof args435, typeof result161>
	>;
	'conversion.createConversion': ReturnType<
		typeof operation<typeof args436, typeof responseCreateConversionResult1127>
	>;
	'conversion.retrieveConversion': ReturnType<
		typeof operation<typeof args437, typeof responseCreateConversionResult1127>
	>;
	'conversion.listConversion': ReturnType<
		typeof operation<typeof args438, typeof responseListConversionResult1128>
	>;
	'conversionAmendments.createConversionAmendment': ReturnType<
		typeof operation<
			typeof args439,
			typeof responseCreateConversionAmendmentResult1131
		>
	>;
	'conversionAmendments.retrieveConversionAmendment': ReturnType<
		typeof operation<
			typeof args440,
			typeof responseCreateConversionAmendmentResult1131
		>
	>;
	'conversionAmendments.listConversionAmendments': ReturnType<
		typeof operation<
			typeof args441,
			typeof responseListConversionAmendmentsResult1132
		>
	>;
	'conversionAmendments.conversionAmendmentsQuote': ReturnType<
		typeof operation<
			typeof args439,
			typeof responseConversionAmendmentsQuoteResult1133
		>
	>;
	'quotes.createQuote': ReturnType<
		typeof operation<typeof args443, typeof responseCreateQuoteResult1135>
	>;
	'quotes.retrieveQuote': ReturnType<
		typeof operation<typeof args444, typeof responseCreateQuoteResult1135>
	>;
	'rates.retrieveCurrent': ReturnType<
		typeof operation<typeof args445, typeof responseRetrieveCurrentResult1136>
	>;
	'webhooks.createWebhook': ReturnType<
		typeof operation<typeof args446, typeof createdWebhook>
	>;
	'webhooks.retrieveWebhook': ReturnType<
		typeof operation<typeof args0, typeof responseCreateWebhookResult1138>
	>;
	'webhooks.listWebhooks': ReturnType<
		typeof operation<typeof args448, typeof responseListWebhooksResult1139>
	>;
	'webhooks.updateWebhook': ReturnType<
		typeof operation<typeof args449, typeof responseCreateWebhookResult1138>
	>;
	'webhooks.deleteWebhook': ReturnType<
		typeof operation<typeof args0, typeof result205>
	>;
} = {
	'accountCapability.retrieveAccountCapability': operation(
		'accountCapability.retrieveAccountCapability',
		'read',
		'Retrieve an Account Capability',
		args0,
		responseRetrieveAccountCapabilityResult2,
		{
			path: '/api/v1/account_capabilities/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'accountCapability.apply': operation(
		'accountCapability.apply',
		'destructive',
		'Apply for Account Capabilities',
		args1,
		result1,
		{ path: '/api/v1/account_capabilities/apply', method: 'POST', fields: {} },
	),
	'accountCapability.enable': operation(
		'accountCapability.enable',
		'destructive',
		'Enable an Account Capability',
		args2,
		responseRetrieveAccountCapabilityResult2,
		{
			path: '/api/v1/account_capabilities/{id}/enable',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'accountCapability.listFundingLimits': operation(
		'accountCapability.listFundingLimits',
		'read',
		'List all Funding Limits',
		args3,
		responseListFundingLimitsResult13,
		{
			path: '/api/v1/account_capabilities/funding_limits',
			method: 'GET',
			fields: {
				ccy: ['query', 'ccy'],
				effective_at: ['query', 'effective_at'],
				mandate_type: ['query', 'mandate_type'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'accountingFieldValues.createAccountingFieldValue': operation(
		'accountingFieldValues.createAccountingFieldValue',
		'write',
		'Create an Accounting Field Value',
		args4,
		responseCreateAccountingFieldValueResult15,
		{
			path: '/api/v1/accounting/accounting_field_values/create',
			method: 'POST',
			fields: {},
		},
	),
	'accountingFieldValues.retrieveAccountingFieldValue': operation(
		'accountingFieldValues.retrieveAccountingFieldValue',
		'read',
		'Retrieve an Accounting Field Value',
		args0,
		responseCreateAccountingFieldValueResult15,
		{
			path: '/api/v1/accounting/accounting_field_values/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'accountingFieldValues.listAccountingFieldValues': operation(
		'accountingFieldValues.listAccountingFieldValues',
		'read',
		'List all Accounting Field Values',
		args6,
		responseListAccountingFieldValuesResult16,
		{
			path: '/api/v1/accounting/accounting_field_values',
			method: 'GET',
			fields: {
				accounting_field_id: ['query', 'accounting_field_id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				external_id: ['query', 'external_id'],
				legal_entity_id: ['query', 'legal_entity_id'],
			},
		},
	),
	'accountingFieldValues.updateAccountingFieldValue': operation(
		'accountingFieldValues.updateAccountingFieldValue',
		'write',
		'Update an Accounting Field Value',
		args7,
		responseCreateAccountingFieldValueResult15,
		{
			path: '/api/v1/accounting/accounting_field_values/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'accountingFields.createAccountingField': operation(
		'accountingFields.createAccountingField',
		'write',
		'Create an Accounting Field',
		args8,
		responseCreateAccountingFieldResult20,
		{
			path: '/api/v1/accounting/accounting_fields/create',
			method: 'POST',
			fields: {},
		},
	),
	'accountingFields.retrieveAccountingField': operation(
		'accountingFields.retrieveAccountingField',
		'read',
		'Retrieve an Accounting Field',
		args0,
		responseCreateAccountingFieldResult20,
		{
			path: '/api/v1/accounting/accounting_fields/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'accountingFields.listAccountingFields': operation(
		'accountingFields.listAccountingFields',
		'read',
		'List all Accounting Fields',
		args10,
		responseListAccountingFieldsResult21,
		{
			path: '/api/v1/accounting/accounting_fields',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
			},
		},
	),
	'accountingFields.updateAccountingField': operation(
		'accountingFields.updateAccountingField',
		'destructive',
		'Update an Accounting Field',
		args11,
		responseCreateAccountingFieldResult20,
		{
			path: '/api/v1/accounting/accounting_fields/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'generalLedgerAccounts.createGlaccount': operation(
		'generalLedgerAccounts.createGlaccount',
		'destructive',
		'Create a General Ledger Account',
		args12,
		responseCreateGlaccountResult24,
		{
			path: '/api/v1/accounting/gl_accounts/create',
			method: 'POST',
			fields: {},
		},
	),
	'generalLedgerAccounts.retrieveGlaccount': operation(
		'generalLedgerAccounts.retrieveGlaccount',
		'read',
		'Retrieve a General Ledger Account',
		args0,
		responseCreateGlaccountResult24,
		{
			path: '/api/v1/accounting/gl_accounts/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'generalLedgerAccounts.listGlaccounts': operation(
		'generalLedgerAccounts.listGlaccounts',
		'read',
		'List all General Ledger Accounts',
		args14,
		responseListGlaccountsResult25,
		{
			path: '/api/v1/accounting/gl_accounts',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				external_id: ['query', 'external_id'],
				legal_entity_id: ['query', 'legal_entity_id'],
			},
		},
	),
	'generalLedgerAccounts.updateGlaccount': operation(
		'generalLedgerAccounts.updateGlaccount',
		'destructive',
		'Update a General Ledger Account',
		args15,
		responseCreateGlaccountResult24,
		{
			path: '/api/v1/accounting/gl_accounts/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'taxCodes.createTaxCode': operation(
		'taxCodes.createTaxCode',
		'destructive',
		'Create a Tax Code',
		args16,
		responseCreateTaxCodeResult28,
		{ path: '/api/v1/accounting/tax_codes/create', method: 'POST', fields: {} },
	),
	'taxCodes.retrieveTaxCode': operation(
		'taxCodes.retrieveTaxCode',
		'read',
		'Retrieve a Tax Code',
		args0,
		responseCreateTaxCodeResult28,
		{
			path: '/api/v1/accounting/tax_codes/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'taxCodes.listTaxCodes': operation(
		'taxCodes.listTaxCodes',
		'read',
		'List all Tax Codes',
		args14,
		responseListTaxCodesResult29,
		{
			path: '/api/v1/accounting/tax_codes',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				external_id: ['query', 'external_id'],
				legal_entity_id: ['query', 'legal_entity_id'],
			},
		},
	),
	'taxCodes.updateTaxCode': operation(
		'taxCodes.updateTaxCode',
		'destructive',
		'Update a Tax Code',
		args19,
		responseCreateTaxCodeResult28,
		{
			path: '/api/v1/accounting/tax_codes/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'autoPayments.createAutoPayment': operation(
		'autoPayments.createAutoPayment',
		'destructive',
		'Create an Auto Payment',
		args20,
		responseCreateAutoPaymentResult40,
		{ path: '/api/v1/auto_payments/create', method: 'POST', fields: {} },
	),
	'autoPayments.retrieveAutoPayment': operation(
		'autoPayments.retrieveAutoPayment',
		'read',
		'Retrieve an Auto Payment',
		args0,
		responseCreateAutoPaymentResult40,
		{
			path: '/api/v1/auto_payments/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'autoPayments.listAutoPayments': operation(
		'autoPayments.listAutoPayments',
		'read',
		'List all Auto Payments',
		args22,
		responseListAutoPaymentsResult41,
		{
			path: '/api/v1/auto_payments',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'autoPayments.updateAutoPayment': operation(
		'autoPayments.updateAutoPayment',
		'destructive',
		'Update an Auto Payment',
		args23,
		responseCreateAutoPaymentResult40,
		{
			path: '/api/v1/auto_payments/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'autoPayments.enableAutoPayments': operation(
		'autoPayments.enableAutoPayments',
		'destructive',
		'Enable an Auto Payment',
		args0,
		result24,
		{
			path: '/api/v1/auto_payments/{id}/enable',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'autoPayments.disableAutoPayments': operation(
		'autoPayments.disableAutoPayments',
		'destructive',
		'Disable an Auto Payment',
		args0,
		result24,
		{
			path: '/api/v1/auto_payments/{id}/disable',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'autoPayments.listTask': operation(
		'autoPayments.listTask',
		'read',
		'List all Auto Payment Tasks',
		args22,
		responseListTaskResult49,
		{
			path: '/api/v1/auto_payments/task',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'billingCheckouts.createBillingCheckout': operation(
		'billingCheckouts.createBillingCheckout',
		'destructive',
		'Create a Billing Checkout',
		args27,
		responseCreateBillingCheckoutResult75,
		{
			path: '/api/v1/billing/billing_checkouts/create',
			method: 'POST',
			fields: {},
		},
	),
	'billingCheckouts.retrieveBillingCheckout': operation(
		'billingCheckouts.retrieveBillingCheckout',
		'read',
		'Retrieve a Billing Checkout',
		args0,
		responseCreateBillingCheckoutResult75,
		{
			path: '/api/v1/billing/billing_checkouts/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'billingCheckouts.listBillingCheckouts': operation(
		'billingCheckouts.listBillingCheckouts',
		'read',
		'List all Billing Checkouts',
		args29,
		responseListBillingCheckoutsResult76,
		{
			path: '/api/v1/billing/billing_checkouts',
			method: 'GET',
			fields: {
				subscription_id: ['query', 'subscription_id'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				status: ['query', 'status'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'billingCheckouts.updateBillingCheckout': operation(
		'billingCheckouts.updateBillingCheckout',
		'destructive',
		'Update a Billing Checkout',
		args30,
		responseCreateBillingCheckoutResult75,
		{
			path: '/api/v1/billing/billing_checkouts/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'billingCheckouts.billingCheckoutsCancel': operation(
		'billingCheckouts.billingCheckoutsCancel',
		'destructive',
		'Cancel a Billing Checkout',
		args0,
		responseCreateBillingCheckoutResult75,
		{
			path: '/api/v1/billing/billing_checkouts/{id}/cancel',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'billingCustomers.createBillingCustomer': operation(
		'billingCustomers.createBillingCustomer',
		'write',
		'Create a Billing Customer',
		args32,
		responseCreateBillingCustomerResult81,
		{
			path: '/api/v1/billing/billing_customers/create',
			method: 'POST',
			fields: {},
		},
	),
	'billingCustomers.retrieveBillingCustomer': operation(
		'billingCustomers.retrieveBillingCustomer',
		'read',
		'Retrieve a Billing Customer',
		args0,
		responseCreateBillingCustomerResult81,
		{
			path: '/api/v1/billing/billing_customers/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'billingCustomers.listBillingCustomerBankTransferInstructions': operation(
		'billingCustomers.listBillingCustomerBankTransferInstructions',
		'read',
		'Retrieve Bank Transfer Instructions of a Billing Customer',
		args0,
		responseListBillingCustomerBankTransferInstructionsResult84,
		{
			path: '/api/v1/billing/billing_customers/{id}/bank_transfer_instructions',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'billingCustomers.listBillingCustomers': operation(
		'billingCustomers.listBillingCustomers',
		'read',
		'List all Billing Customers',
		args35,
		responseListBillingCustomersResult85,
		{
			path: '/api/v1/billing/billing_customers',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				email: ['query', 'email'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'billingCustomers.updateBillingCustomer': operation(
		'billingCustomers.updateBillingCustomer',
		'destructive',
		'Update a Billing Customer',
		args36,
		responseCreateBillingCustomerResult81,
		{
			path: '/api/v1/billing/billing_customers/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'billingTransactions.retrieveBillingTransaction': operation(
		'billingTransactions.retrieveBillingTransaction',
		'read',
		'Retrieve a Billing Transaction',
		args0,
		responseRetrieveBillingTransactionResult87,
		{
			path: '/api/v1/billing/billing_transactions/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'billingTransactions.listBillingTransactions': operation(
		'billingTransactions.listBillingTransactions',
		'read',
		'List all Billing Transactions',
		args38,
		responseListBillingTransactionsResult88,
		{
			path: '/api/v1/billing/billing_transactions',
			method: 'GET',
			fields: {
				invoice_id: ['query', 'invoice_id'],
				credit_note_id: ['query', 'credit_note_id'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'coupons.createCoupon': operation(
		'coupons.createCoupon',
		'destructive',
		'Create a Coupon',
		args39,
		responseCreateCouponResult90,
		{ path: '/api/v1/billing/coupons/create', method: 'POST', fields: {} },
	),
	'coupons.retrieveCoupon': operation(
		'coupons.retrieveCoupon',
		'read',
		'Retrieve a Coupon',
		args0,
		responseCreateCouponResult90,
		{
			path: '/api/v1/billing/coupons/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'coupons.listCoupons': operation(
		'coupons.listCoupons',
		'read',
		'List all Coupons',
		args41,
		responseListCouponsResult91,
		{
			path: '/api/v1/billing/coupons',
			method: 'GET',
			fields: {
				discount_model: ['query', 'discount_model'],
				active: ['query', 'active'],
				duration_type: ['query', 'duration_type'],
				from_expires_at: ['query', 'from_expires_at'],
				to_expires_at: ['query', 'to_expires_at'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'coupons.updateCoupon': operation(
		'coupons.updateCoupon',
		'destructive',
		'Update a Coupon',
		args42,
		responseCreateCouponResult90,
		{
			path: '/api/v1/billing/coupons/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditBalances.retrieveCreditBalance': operation(
		'creditBalances.retrieveCreditBalance',
		'read',
		'Retrieve a Credit Balance',
		args43,
		responseRetrieveCreditBalanceResult94,
		{
			path: '/api/v1/billing/credit_balances',
			method: 'GET',
			fields: {
				billing_customer_id: ['query', 'billing_customer_id'],
				credit_unit_id: ['query', 'credit_unit_id'],
				'applicable_to.subscription.included_ids': [
					'query',
					'applicable_to.subscription.included_ids',
				],
				credit_grant_type: ['query', 'credit_grant_type'],
			},
		},
	),
	'creditGrants.createCreditGrant': operation(
		'creditGrants.createCreditGrant',
		'destructive',
		'Create a Promotional Credit Grant',
		args44,
		responseCreateCreditGrantResult96,
		{
			path: '/api/v1/billing/credit_grants/create',
			method: 'POST',
			fields: {},
		},
	),
	'creditGrants.retrieveCreditGrant': operation(
		'creditGrants.retrieveCreditGrant',
		'read',
		'Retrieve a Credit Grant',
		args0,
		responseCreateCreditGrantResult96,
		{
			path: '/api/v1/billing/credit_grants/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditGrants.listCreditGrants': operation(
		'creditGrants.listCreditGrants',
		'read',
		'List all Credit Grants',
		args46,
		responseListCreditGrantsResult97,
		{
			path: '/api/v1/billing/credit_grants',
			method: 'GET',
			fields: {
				billing_customer_id: ['query', 'billing_customer_id'],
				subscription_id: ['query', 'subscription_id'],
				type: ['query', 'type'],
				credit_unit_id: ['query', 'credit_unit_id'],
				entitlement_id: ['query', 'entitlement_id'],
				status: ['query', 'status'],
				from_starts_at: ['query', 'from_starts_at'],
				to_starts_at: ['query', 'to_starts_at'],
				from_expires_at: ['query', 'from_expires_at'],
				to_expires_at: ['query', 'to_expires_at'],
				page_size: ['query', 'page_size'],
				page_after: ['query', 'page_after'],
				page_before: ['query', 'page_before'],
			},
		},
	),
	'creditGrants.creditGrantsCancel': operation(
		'creditGrants.creditGrantsCancel',
		'destructive',
		'Cancel a Credit Grant',
		args47,
		responseCreateCreditGrantResult96,
		{
			path: '/api/v1/billing/credit_grants/{id}/cancel',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditNotes.createCreditNote': operation(
		'creditNotes.createCreditNote',
		'destructive',
		'Create a Credit Note',
		args48,
		responseCreateCreditNoteResult101,
		{ path: '/api/v1/billing/credit_notes/create', method: 'POST', fields: {} },
	),
	'creditNotes.retrieveCreditNote': operation(
		'creditNotes.retrieveCreditNote',
		'read',
		'Retrieve a Credit Note',
		args0,
		responseCreateCreditNoteResult101,
		{
			path: '/api/v1/billing/credit_notes/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditNotes.listCreditNotes': operation(
		'creditNotes.listCreditNotes',
		'read',
		'List all Credit Notes',
		args50,
		responseListCreditNotesResult102,
		{
			path: '/api/v1/billing/credit_notes',
			method: 'GET',
			fields: {
				invoice_id: ['query', 'invoice_id'],
				billing_customer_id: ['query', 'billing_customer_id'],
				type: ['query', 'type'],
				status: ['query', 'status'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'creditNotes.updateCreditNote': operation(
		'creditNotes.updateCreditNote',
		'destructive',
		'Update a Credit Note',
		args51,
		responseCreateCreditNoteResult101,
		{
			path: '/api/v1/billing/credit_notes/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditNotes.creditNotesPreview': operation(
		'creditNotes.creditNotesPreview',
		'destructive',
		'Preview a Credit Note',
		args52,
		responseCreditNotesPreviewResult108,
		{
			path: '/api/v1/billing/credit_notes/preview',
			method: 'POST',
			fields: {},
		},
	),
	'creditNotes.creditNotesFinalize': operation(
		'creditNotes.creditNotesFinalize',
		'destructive',
		'Finalize a Credit Note',
		args53,
		responseCreateCreditNoteResult101,
		{
			path: '/api/v1/billing/credit_notes/{id}/finalize',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditNotes.deleteCreditNote': operation(
		'creditNotes.deleteCreditNote',
		'destructive',
		'Delete a Credit Note',
		args0,
		result54,
		{
			path: '/api/v1/billing/credit_notes/{id}/delete',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditNotes.creditNotesVoid': operation(
		'creditNotes.creditNotesVoid',
		'destructive',
		'Void a Credit Note',
		args0,
		responseCreateCreditNoteResult101,
		{
			path: '/api/v1/billing/credit_notes/{id}/void',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditNotes.creditNotesAddLineItems': operation(
		'creditNotes.creditNotesAddLineItems',
		'destructive',
		'Create Credit Note Line Items and Add Them to a Credit Note',
		args56,
		responseCreateCreditNoteResult101,
		{
			path: '/api/v1/billing/credit_notes/{id}/add_line_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditNotes.creditNotesRetrieveLineItem': operation(
		'creditNotes.creditNotesRetrieveLineItem',
		'read',
		'Retrieve a Credit Note Line Item',
		args57,
		responseCreditNotesRetrieveLineItemResult112,
		{
			path: '/api/v1/billing/credit_notes/{id}/line_items/{line_item_id}',
			method: 'GET',
			fields: { id: ['path', 'id'], line_item_id: ['path', 'line_item_id'] },
		},
	),
	'creditNotes.creditNotesListLineItems': operation(
		'creditNotes.creditNotesListLineItems',
		'read',
		'List all Credit Note Line Items',
		args58,
		responseCreditNotesListLineItemsResult113,
		{
			path: '/api/v1/billing/credit_notes/{id}/line_items',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'creditNotes.creditNotesUpdateLineItems': operation(
		'creditNotes.creditNotesUpdateLineItems',
		'destructive',
		'Update Credit Note Line Items in a Credit Note',
		args59,
		responseCreateCreditNoteResult101,
		{
			path: '/api/v1/billing/credit_notes/{id}/update_line_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditNotes.creditNotesDeleteLineItems': operation(
		'creditNotes.creditNotesDeleteLineItems',
		'destructive',
		'Delete Credit Note Line Items From a Credit Note',
		args60,
		responseCreateCreditNoteResult101,
		{
			path: '/api/v1/billing/credit_notes/{id}/delete_line_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditTransactions.createCreditTransaction': operation(
		'creditTransactions.createCreditTransaction',
		'destructive',
		'Create a Manual Balance Decrease',
		args61,
		responseCreateCreditTransactionResult119,
		{
			path: '/api/v1/billing/credit_transactions/create',
			method: 'POST',
			fields: {},
		},
	),
	'creditTransactions.retrieveCreditTransaction': operation(
		'creditTransactions.retrieveCreditTransaction',
		'read',
		'Retrieve a Credit Transaction',
		args0,
		responseCreateCreditTransactionResult119,
		{
			path: '/api/v1/billing/credit_transactions/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditTransactions.listCreditTransactions': operation(
		'creditTransactions.listCreditTransactions',
		'read',
		'List all Credit Transactions',
		args63,
		responseListCreditTransactionsResult120,
		{
			path: '/api/v1/billing/credit_transactions',
			method: 'GET',
			fields: {
				credit_grant_id: ['query', 'credit_grant_id'],
				type: ['query', 'type'],
				credit_unit_id: ['query', 'credit_unit_id'],
				status: ['query', 'status'],
				from_confirmed_at: ['query', 'from_confirmed_at'],
				to_confirmed_at: ['query', 'to_confirmed_at'],
				page_size: ['query', 'page_size'],
				page_after: ['query', 'page_after'],
				page_before: ['query', 'page_before'],
			},
		},
	),
	'creditUnits.createCreditUnit': operation(
		'creditUnits.createCreditUnit',
		'destructive',
		'Create a Credit Unit',
		args64,
		responseCreateCreditUnitResult122,
		{ path: '/api/v1/billing/credit_units/create', method: 'POST', fields: {} },
	),
	'creditUnits.retrieveCreditUnit': operation(
		'creditUnits.retrieveCreditUnit',
		'read',
		'Retrieve a Credit Unit',
		args0,
		responseCreateCreditUnitResult122,
		{
			path: '/api/v1/billing/credit_units/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'creditUnits.listCreditUnits': operation(
		'creditUnits.listCreditUnits',
		'read',
		'List all Credit Units',
		args66,
		responseListCreditUnitsResult123,
		{
			path: '/api/v1/billing/credit_units',
			method: 'GET',
			fields: {
				name: ['query', 'name'],
				active: ['query', 'active'],
				page_size: ['query', 'page_size'],
				page_after: ['query', 'page_after'],
				page_before: ['query', 'page_before'],
			},
		},
	),
	'creditUnits.updateCreditUnit': operation(
		'creditUnits.updateCreditUnit',
		'destructive',
		'Update a Credit Unit',
		args67,
		responseCreateCreditUnitResult122,
		{
			path: '/api/v1/billing/credit_units/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'entitlements.createEntitlement': operation(
		'entitlements.createEntitlement',
		'destructive',
		'Create an Entitlement',
		args68,
		responseCreateEntitlementResult132,
		{ path: '/api/v1/billing/entitlements/create', method: 'POST', fields: {} },
	),
	'entitlements.retrieveEntitlement': operation(
		'entitlements.retrieveEntitlement',
		'read',
		'Retrieve an Entitlement',
		args0,
		responseCreateEntitlementResult132,
		{
			path: '/api/v1/billing/entitlements/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'entitlements.listEntitlements': operation(
		'entitlements.listEntitlements',
		'read',
		'List all Entitlements',
		args70,
		responseListEntitlementsResult133,
		{
			path: '/api/v1/billing/entitlements',
			method: 'GET',
			fields: {
				name: ['query', 'name'],
				active: ['query', 'active'],
				credit_unit_id: ['query', 'credit_unit_id'],
				type: ['query', 'type'],
				page_size: ['query', 'page_size'],
				page_after: ['query', 'page_after'],
				page_before: ['query', 'page_before'],
			},
		},
	),
	'entitlements.updateEntitlement': operation(
		'entitlements.updateEntitlement',
		'destructive',
		'Update an Entitlement',
		args71,
		responseCreateEntitlementResult132,
		{
			path: '/api/v1/billing/entitlements/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.createInvoice': operation(
		'invoices.createInvoice',
		'destructive',
		'Create an Invoice',
		args72,
		responseCreateInvoiceResult141,
		{ path: '/api/v1/billing/invoices/create', method: 'POST', fields: {} },
	),
	'invoices.retrieveInvoice': operation(
		'invoices.retrieveInvoice',
		'read',
		'Retrieve an Invoice',
		args0,
		responseCreateInvoiceResult141,
		{
			path: '/api/v1/billing/invoices/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.listInvoices': operation(
		'invoices.listInvoices',
		'read',
		'List all Invoices',
		args74,
		responseListInvoicesResult142,
		{
			path: '/api/v1/billing/invoices',
			method: 'GET',
			fields: {
				billing_customer_id: ['query', 'billing_customer_id'],
				subscription_id: ['query', 'subscription_id'],
				status: ['query', 'status'],
				payment_status: ['query', 'payment_status'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'invoices.updateInvoice': operation(
		'invoices.updateInvoice',
		'destructive',
		'Update an Invoice',
		args75,
		responseCreateInvoiceResult141,
		{
			path: '/api/v1/billing/invoices/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.invoicesPreview': operation(
		'invoices.invoicesPreview',
		'destructive',
		'Preview an Invoice',
		args76,
		responseInvoicesPreviewResult151,
		{ path: '/api/v1/billing/invoices/preview', method: 'POST', fields: {} },
	),
	'invoices.invoicesFinalize': operation(
		'invoices.invoicesFinalize',
		'destructive',
		'Finalize an Invoice',
		args0,
		responseCreateInvoiceResult141,
		{
			path: '/api/v1/billing/invoices/{id}/finalize',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.markAsPaid': operation(
		'invoices.markAsPaid',
		'destructive',
		'Mark an Invoice As Paid',
		args0,
		responseCreateInvoiceResult141,
		{
			path: '/api/v1/billing/invoices/{id}/mark_as_paid',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.payInvoice': operation(
		'invoices.payInvoice',
		'destructive',
		'Pay an Invoice',
		args79,
		responseCreateInvoiceResult141,
		{
			path: '/api/v1/billing/invoices/{id}/pay',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.deleteInvoice': operation(
		'invoices.deleteInvoice',
		'destructive',
		'Delete a Draft Invoice',
		args0,
		result54,
		{
			path: '/api/v1/billing/invoices/{id}/delete',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.invoicesVoid': operation(
		'invoices.invoicesVoid',
		'destructive',
		'Void an Invoice',
		args0,
		responseCreateInvoiceResult141,
		{
			path: '/api/v1/billing/invoices/{id}/void',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.invoicesAddLineItems': operation(
		'invoices.invoicesAddLineItems',
		'destructive',
		'Create Invoice Line Items and Add Them to an Invoice',
		args82,
		responseCreateInvoiceResult141,
		{
			path: '/api/v1/billing/invoices/{id}/add_line_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.invoicesRetrieveLineItem': operation(
		'invoices.invoicesRetrieveLineItem',
		'read',
		'Retrieve an Invoice Line Item',
		args83,
		responseInvoicesRetrieveLineItemResult158,
		{
			path: '/api/v1/billing/invoices/{id}/line_items/{item_id}',
			method: 'GET',
			fields: { id: ['path', 'id'], item_id: ['path', 'item_id'] },
		},
	),
	'invoices.invoicesListLineItems': operation(
		'invoices.invoicesListLineItems',
		'read',
		'List all Invoice Line Items',
		args58,
		responseInvoicesListLineItemsResult159,
		{
			path: '/api/v1/billing/invoices/{id}/line_items',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'invoices.invoicesUpdateLineItems': operation(
		'invoices.invoicesUpdateLineItems',
		'destructive',
		'Update Invoice Line Items in an Invoice',
		args85,
		responseCreateInvoiceResult141,
		{
			path: '/api/v1/billing/invoices/{id}/update_line_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.invoicesDeleteLineItems': operation(
		'invoices.invoicesDeleteLineItems',
		'destructive',
		'Delete Invoice Line Items Within an Invoice',
		args60,
		responseCreateInvoiceResult141,
		{
			path: '/api/v1/billing/invoices/{id}/delete_line_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invoices.retrieveLineItemGroups': operation(
		'invoices.retrieveLineItemGroups',
		'read',
		'Retrieve an Invoice Line Item Group',
		args87,
		responseRetrieveLineItemGroupsResult162,
		{
			path: '/api/v1/billing/invoices/{id}/line_item_groups/{group_id}',
			method: 'GET',
			fields: { id: ['path', 'id'], group_id: ['path', 'group_id'] },
		},
	),
	'invoices.listLineItemGroups': operation(
		'invoices.listLineItemGroups',
		'read',
		'List all Invoice Line Item Groups',
		args58,
		responseListLineItemGroupsResult163,
		{
			path: '/api/v1/billing/invoices/{id}/line_item_groups',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'meters.createMeter': operation(
		'meters.createMeter',
		'destructive',
		'Create a Meter',
		args89,
		responseCreateMeterResult165,
		{ path: '/api/v1/billing/meters/create', method: 'POST', fields: {} },
	),
	'meters.retrieveMeter': operation(
		'meters.retrieveMeter',
		'read',
		'Retrieve a Meter',
		args0,
		responseCreateMeterResult165,
		{
			path: '/api/v1/billing/meters/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'meters.listMeters': operation(
		'meters.listMeters',
		'read',
		'List all Meters',
		args91,
		responseListMetersResult166,
		{
			path: '/api/v1/billing/meters',
			method: 'GET',
			fields: {
				archived: ['query', 'archived'],
				event_name: ['query', 'event_name'],
				aggregation_method: ['query', 'aggregation_method'],
				aggregation_property: ['query', 'aggregation_property'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'meters.updateMeter': operation(
		'meters.updateMeter',
		'destructive',
		'Update a Meter',
		args92,
		responseCreateMeterResult165,
		{
			path: '/api/v1/billing/meters/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'meters.restore': operation(
		'meters.restore',
		'destructive',
		'Restore a Meter',
		args0,
		responseCreateMeterResult165,
		{
			path: '/api/v1/billing/meters/{id}/restore',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'meters.archive': operation(
		'meters.archive',
		'destructive',
		'Archive a Meter',
		args0,
		responseCreateMeterResult165,
		{
			path: '/api/v1/billing/meters/{id}/archive',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'meters.listSummaries': operation(
		'meters.listSummaries',
		'read',
		'Retrieve Summaries of a Meter',
		args95,
		responseListSummariesResult169,
		{
			path: '/api/v1/billing/meters/{id}/summaries',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				billing_customer_id: ['query', 'billing_customer_id'],
				from_happened_at: ['query', 'from_happened_at'],
				to_happened_at: ['query', 'to_happened_at'],
				grouped_by: ['query', 'grouped_by'],
				grouped_by_dimensions: ['query', 'grouped_by_dimensions'],
				dimension_filters: ['query', 'dimension_filters'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'paymentSources.createPaymentSource': operation(
		'paymentSources.createPaymentSource',
		'destructive',
		'Create a Payment Source',
		args96,
		responseCreatePaymentSourceResult171,
		{
			path: '/api/v1/billing/payment_sources/create',
			method: 'POST',
			fields: {},
		},
	),
	'paymentSources.retrievePaymentSource': operation(
		'paymentSources.retrievePaymentSource',
		'read',
		'Retrieve a Payment Source',
		args0,
		responseCreatePaymentSourceResult171,
		{
			path: '/api/v1/billing/payment_sources/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentSources.listPaymentSources': operation(
		'paymentSources.listPaymentSources',
		'read',
		'List all Payment Sources',
		args98,
		responseListPaymentSourcesResult172,
		{
			path: '/api/v1/billing/payment_sources',
			method: 'GET',
			fields: {
				billing_customer_id: ['query', 'billing_customer_id'],
				linked_payment_account_id: ['query', 'linked_payment_account_id'],
				external_id: ['query', 'external_id'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'prices.createPrice': operation(
		'prices.createPrice',
		'write',
		'Create a Price',
		args99,
		responsePrice149,
		{ path: '/api/v1/billing/prices/create', method: 'POST', fields: {} },
	),
	'prices.retrievePrice': operation(
		'prices.retrievePrice',
		'read',
		'Retrieve a Price',
		args0,
		responsePrice149,
		{
			path: '/api/v1/billing/prices/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'prices.listPrices': operation(
		'prices.listPrices',
		'read',
		'List all Prices',
		args101,
		responseListPricesResult177,
		{
			path: '/api/v1/billing/prices',
			method: 'GET',
			fields: {
				product_id: ['query', 'product_id'],
				active: ['query', 'active'],
				currency: ['query', 'currency'],
				recurring_period: ['query', 'recurring_period'],
				recurring_period_unit: ['query', 'recurring_period_unit'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'prices.updatePrice': operation(
		'prices.updatePrice',
		'destructive',
		'Update a Price',
		args102,
		responsePrice149,
		{
			path: '/api/v1/billing/prices/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'products.createProduct': operation(
		'products.createProduct',
		'write',
		'Create a Product',
		args103,
		responseProduct155,
		{ path: '/api/v1/billing/products/create', method: 'POST', fields: {} },
	),
	'products.retrieveProduct': operation(
		'products.retrieveProduct',
		'read',
		'Retrieve a Product',
		args0,
		responseProduct155,
		{
			path: '/api/v1/billing/products/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'products.listProducts': operation(
		'products.listProducts',
		'read',
		'List all Products',
		args105,
		responseListProductsResult180,
		{
			path: '/api/v1/billing/products',
			method: 'GET',
			fields: {
				active: ['query', 'active'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'products.updateProduct': operation(
		'products.updateProduct',
		'destructive',
		'Update a Product',
		args106,
		responseProduct155,
		{
			path: '/api/v1/billing/products/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'rateCards.createRateCard': operation(
		'rateCards.createRateCard',
		'write',
		'Create a Rate Card',
		args107,
		responseCreateRateCardResult185,
		{ path: '/api/v1/billing/rate_cards/create', method: 'POST', fields: {} },
	),
	'rateCards.retrieveRateCard': operation(
		'rateCards.retrieveRateCard',
		'read',
		'Retrieve a Rate Card',
		args0,
		responseCreateRateCardResult185,
		{
			path: '/api/v1/billing/rate_cards/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'rateCards.listRateCards': operation(
		'rateCards.listRateCards',
		'read',
		'List all Rate Cards',
		args109,
		responseListRateCardsResult186,
		{
			path: '/api/v1/billing/rate_cards',
			method: 'GET',
			fields: {
				active: ['query', 'active'],
				currency: ['query', 'currency'],
				product_id: ['query', 'product_id'],
				meter_id: ['query', 'meter_id'],
				recurring_period: ['query', 'recurring_period'],
				recurring_period_unit: ['query', 'recurring_period_unit'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'rateCards.updateRateCard': operation(
		'rateCards.updateRateCard',
		'destructive',
		'Update a Rate Card',
		args110,
		responseCreateRateCardResult185,
		{
			path: '/api/v1/billing/rate_cards/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'rateCards.createRateCardVersion': operation(
		'rateCards.createRateCardVersion',
		'destructive',
		'Create a Rate Card Version',
		args111,
		responseCreateRateCardVersionResult190,
		{
			path: '/api/v1/billing/rate_cards/{id}/versions/create',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'rateCards.retrieveRateCardVersion': operation(
		'rateCards.retrieveRateCardVersion',
		'read',
		'Retrieve a Rate Card Version',
		args112,
		responseCreateRateCardVersionResult190,
		{
			path: '/api/v1/billing/rate_cards/{id}/versions/{version}',
			method: 'GET',
			fields: { id: ['path', 'id'], version: ['path', 'version'] },
		},
	),
	'rateCards.listRateCardVersions': operation(
		'rateCards.listRateCardVersions',
		'read',
		'List all Rate Card Versions',
		args58,
		responseListRateCardVersionsResult191,
		{
			path: '/api/v1/billing/rate_cards/{id}/versions',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'rateCards.retrieveRateCardVersionItem': operation(
		'rateCards.retrieveRateCardVersionItem',
		'read',
		'Retrieve a Rate Card Item',
		args114,
		responseRateCardItem157,
		{
			path: '/api/v1/billing/rate_cards/{id}/versions/{version}/items/{item_id}',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				version: ['path', 'version'],
				item_id: ['path', 'item_id'],
			},
		},
	),
	'rateCards.listRateCardVersionItems': operation(
		'rateCards.listRateCardVersionItems',
		'read',
		'List all Rate Card Items',
		args115,
		responseListRateCardVersionItemsResult192,
		{
			path: '/api/v1/billing/rate_cards/{id}/versions/{version}/items',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				version: ['path', 'version'],
				dimension_filters: ['query', 'dimension_filters'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'subscriptions.createSubscription': operation(
		'subscriptions.createSubscription',
		'destructive',
		'Create a Subscription',
		args116,
		responseCreateSubscriptionResult197,
		{
			path: '/api/v1/billing/subscriptions/create',
			method: 'POST',
			fields: {},
		},
	),
	'subscriptions.retrieveSubscription': operation(
		'subscriptions.retrieveSubscription',
		'read',
		'Retrieve a Subscription',
		args0,
		responseCreateSubscriptionResult197,
		{
			path: '/api/v1/billing/subscriptions/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'subscriptions.listSubscriptions': operation(
		'subscriptions.listSubscriptions',
		'read',
		'List all Subscriptions',
		args118,
		responseListSubscriptionsResult198,
		{
			path: '/api/v1/billing/subscriptions',
			method: 'GET',
			fields: {
				billing_customer_id: ['query', 'billing_customer_id'],
				status: ['query', 'status'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				recurring_period: ['query', 'recurring_period'],
				recurring_period_unit: ['query', 'recurring_period_unit'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'subscriptions.updateSubscription': operation(
		'subscriptions.updateSubscription',
		'destructive',
		'Update a Subscription',
		args119,
		responseCreateSubscriptionResult197,
		{
			path: '/api/v1/billing/subscriptions/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'subscriptions.subscriptionsCancel': operation(
		'subscriptions.subscriptionsCancel',
		'destructive',
		'Cancel a Subscription',
		args120,
		responseCreateSubscriptionResult197,
		{
			path: '/api/v1/billing/subscriptions/{id}/cancel',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'subscriptions.retrieveItem': operation(
		'subscriptions.retrieveItem',
		'read',
		'Retrieve a Subscription Item',
		args83,
		responseRetrieveItemResult204,
		{
			path: '/api/v1/billing/subscriptions/{id}/items/{item_id}',
			method: 'GET',
			fields: { id: ['path', 'id'], item_id: ['path', 'item_id'] },
		},
	),
	'subscriptions.subscriptionsListItems': operation(
		'subscriptions.subscriptionsListItems',
		'read',
		'List all Subscription Items',
		args58,
		responseSubscriptionsListItemsResult205,
		{
			path: '/api/v1/billing/subscriptions/{id}/items',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'usageEvents.ingest': operation(
		'usageEvents.ingest',
		'destructive',
		'Ingest a Usage Event',
		args123,
		responseIngestResult207,
		{ path: '/api/v1/billing/usage_events/ingest', method: 'POST', fields: {} },
	),
	'balances.listCurrent': operation(
		'balances.listCurrent',
		'read',
		'List all Current Balances',
		args124,
		result124,
		{
			path: '/api/v1/balances/current',
			method: 'GET',
			fields: {
				account_type: ['query', 'account_type'],
				'x-on-behalf-of': ['header', 'x-on-behalf-of'],
			},
		},
	),
	'balances.listHistory': operation(
		'balances.listHistory',
		'read',
		'Retrieve the Balance History',
		args125,
		responseListHistoryResult210,
		{
			path: '/api/v1/balances/history',
			method: 'GET',
			fields: {
				account_type: ['query', 'account_type'],
				currency: ['query', 'currency'],
				from_post_at: ['query', 'from_post_at'],
				page: ['query', 'page'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				request_id: ['query', 'request_id'],
				to_post_at: ['query', 'to_post_at'],
				'x-on-behalf-of': ['header', 'x-on-behalf-of'],
			},
		},
	),
	'deposits.createDeposit': operation(
		'deposits.createDeposit',
		'destructive',
		'Create a Deposit Via Direct Debit',
		args126,
		responseCreateDepositResult219,
		{ path: '/api/v1/deposits/create', method: 'POST', fields: {} },
	),
	'deposits.retrieveDeposit': operation(
		'deposits.retrieveDeposit',
		'read',
		'Retrieve a Deposit',
		args0,
		responseCreateDepositResult219,
		{
			path: '/api/v1/deposits/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'deposits.listDeposits': operation(
		'deposits.listDeposits',
		'read',
		'List all Deposits',
		args22,
		responseListDepositsResult220,
		{
			path: '/api/v1/deposits',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'directDebits.retrieveDirectDebit': operation(
		'directDebits.retrieveDirectDebit',
		'read',
		'Retrieve a Direct Debit',
		args129,
		responseRetrieveDirectDebitResult222,
		{
			path: '/api/v1/direct_debits/{transaction_id}',
			method: 'GET',
			fields: { transaction_id: ['path', 'transaction_id'] },
		},
	),
	'directDebits.listDirectDebits': operation(
		'directDebits.listDirectDebits',
		'read',
		'List all Direct Debits',
		args130,
		responseListDirectDebitsResult223,
		{
			path: '/api/v1/direct_debits',
			method: 'GET',
			fields: {
				from_created_date: ['query', 'from_created_date'],
				to_created_date: ['query', 'to_created_date'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'directDebits.directDebitsCancel': operation(
		'directDebits.directDebitsCancel',
		'destructive',
		'Cancel a Direct Debit',
		args129,
		result131,
		{
			path: '/api/v1/direct_debits/{transaction_id}/cancel',
			method: 'POST',
			fields: { transaction_id: ['path', 'transaction_id'] },
		},
	),
	'financialReports.createFinancialReport': operation(
		'financialReports.createFinancialReport',
		'destructive',
		'Create a Financial Report',
		args132,
		responseCreateFinancialReportResult228,
		{
			path: '/api/v1/finance/financial_reports/create',
			method: 'POST',
			fields: {},
		},
	),
	'financialReports.retrieveFinancialReport': operation(
		'financialReports.retrieveFinancialReport',
		'read',
		'Retrieve a Financial Report',
		args0,
		responseCreateFinancialReportResult228,
		{
			path: '/api/v1/finance/financial_reports/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'financialReports.listFinancialReports': operation(
		'financialReports.listFinancialReports',
		'read',
		'List all Financial Reports',
		args134,
		responseListFinancialReportsResult229,
		{
			path: '/api/v1/finance/financial_reports',
			method: 'GET',
			fields: {
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'financialTransactions.retrieveFinancialTransaction': operation(
		'financialTransactions.retrieveFinancialTransaction',
		'read',
		'Retrieve a Financial Transaction',
		args135,
		responseRetrieveFinancialTransactionResult230,
		{
			path: '/api/v1/financial_transactions/{id}',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				'x-on-behalf-of': ['header', 'x-on-behalf-of'],
			},
		},
	),
	'financialTransactions.listFinancialTransactions': operation(
		'financialTransactions.listFinancialTransactions',
		'read',
		'List all Financial Transactions',
		args136,
		responseListFinancialTransactionsResult231,
		{
			path: '/api/v1/financial_transactions',
			method: 'GET',
			fields: {
				batch_id: ['query', 'batch_id'],
				currency: ['query', 'currency'],
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				source_id: ['query', 'source_id'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
				'x-on-behalf-of': ['header', 'x-on-behalf-of'],
			},
		},
	),
	'globalAccounts.createGlobalAccount': operation(
		'globalAccounts.createGlobalAccount',
		'destructive',
		'Create a Global Account',
		args137,
		responseCreateGlobalAccountResult240,
		{ path: '/api/v1/global_accounts/create', method: 'POST', fields: {} },
	),
	'globalAccounts.retrieveGlobalAccount': operation(
		'globalAccounts.retrieveGlobalAccount',
		'read',
		'Retrieve a Global Account',
		args0,
		responseRetrieveGlobalAccountResult241,
		{
			path: '/api/v1/global_accounts/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'globalAccounts.listGlobalAccount': operation(
		'globalAccounts.listGlobalAccount',
		'read',
		'List all Global Accounts',
		args139,
		responseListGlobalAccountResult242,
		{
			path: '/api/v1/global_accounts',
			method: 'GET',
			fields: {
				country_code: ['query', 'country_code'],
				from_created_at: ['query', 'from_created_at'],
				nick_name: ['query', 'nick_name'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				'required_features.currency': ['query', 'required_features.currency'],
				status: ['query', 'status'],
				'supported_features.currency': ['query', 'supported_features.currency'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'globalAccounts.updateGlobalAccount': operation(
		'globalAccounts.updateGlobalAccount',
		'destructive',
		'Update an Existing Global Account',
		args140,
		responseRetrieveGlobalAccountResult241,
		{
			path: '/api/v1/global_accounts/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'globalAccounts.close': operation(
		'globalAccounts.close',
		'destructive',
		'Close a Global Account',
		args0,
		responseRetrieveGlobalAccountResult241,
		{
			path: '/api/v1/global_accounts/{id}/close',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'globalAccounts.aliasesCreate': operation(
		'globalAccounts.aliasesCreate',
		'destructive',
		'Create an Alias for a Global Account',
		args142,
		responseAliasesCreateResult248,
		{
			path: '/api/v1/global_accounts/{global_account_id}/aliases/create',
			method: 'POST',
			fields: { global_account_id: ['path', 'global_account_id'] },
		},
	),
	'globalAccounts.retrieveAliases': operation(
		'globalAccounts.retrieveAliases',
		'read',
		'Retrieve an Alias',
		args143,
		responseAliasesCreateResult248,
		{
			path: '/api/v1/global_accounts/{global_account_id}/aliases/{id}',
			method: 'GET',
			fields: {
				global_account_id: ['path', 'global_account_id'],
				id: ['path', 'id'],
			},
		},
	),
	'globalAccounts.listAliases': operation(
		'globalAccounts.listAliases',
		'read',
		'List all Aliases',
		args144,
		responseListAliasesResult249,
		{
			path: '/api/v1/global_accounts/{global_account_id}/aliases',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				global_account_id: ['path', 'global_account_id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'globalAccounts.aliasesInitiatePort': operation(
		'globalAccounts.aliasesInitiatePort',
		'destructive',
		'Initiate an Alias Port for a Global Account',
		args143,
		responseAliasesCreateResult248,
		{
			path: '/api/v1/global_accounts/{global_account_id}/aliases/{id}/initiate_port',
			method: 'POST',
			fields: {
				global_account_id: ['path', 'global_account_id'],
				id: ['path', 'id'],
			},
		},
	),
	'globalAccounts.aliasesSubmitVerificationCode': operation(
		'globalAccounts.aliasesSubmitVerificationCode',
		'destructive',
		'Submit Alias Verification Code',
		args146,
		responseAliasesCreateResult248,
		{
			path: '/api/v1/global_accounts/{global_account_id}/aliases/{id}/submit_verification_code',
			method: 'POST',
			fields: {
				global_account_id: ['path', 'global_account_id'],
				id: ['path', 'id'],
			},
		},
	),
	'globalAccounts.aliasesRequestNewVerificationCode': operation(
		'globalAccounts.aliasesRequestNewVerificationCode',
		'destructive',
		'Request New Alias Verification Code',
		args143,
		responseAliasesCreateResult248,
		{
			path: '/api/v1/global_accounts/{global_account_id}/aliases/{id}/request_new_verification_code',
			method: 'POST',
			fields: {
				global_account_id: ['path', 'global_account_id'],
				id: ['path', 'id'],
			},
		},
	),
	'globalAccounts.aliasesCancel': operation(
		'globalAccounts.aliasesCancel',
		'destructive',
		'Cancel an Alias for a Global Account',
		args143,
		responseAliasesCreateResult248,
		{
			path: '/api/v1/global_accounts/{global_account_id}/aliases/{id}/cancel',
			method: 'POST',
			fields: {
				global_account_id: ['path', 'global_account_id'],
				id: ['path', 'id'],
			},
		},
	),
	'globalAccounts.globalAccountRetrieveMandate': operation(
		'globalAccounts.globalAccountRetrieveMandate',
		'read',
		'Retrieve a Direct Debit Payout Mandate',
		args143,
		responseGlobalAccountRetrieveMandateResult250,
		{
			path: '/api/v1/global_accounts/{global_account_id}/mandates/{id}',
			method: 'GET',
			fields: {
				global_account_id: ['path', 'global_account_id'],
				id: ['path', 'id'],
			},
		},
	),
	'globalAccounts.listMandates': operation(
		'globalAccounts.listMandates',
		'read',
		'List all Direct Debit Payout Mandates',
		args150,
		responseListMandatesResult251,
		{
			path: '/api/v1/global_accounts/{global_account_id}/mandates',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				global_account_id: ['path', 'global_account_id'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'globalAccounts.mandatesCancel': operation(
		'globalAccounts.mandatesCancel',
		'destructive',
		'Cancel a Direct Debit Payout Mandate',
		args143,
		result131,
		{
			path: '/api/v1/global_accounts/{global_account_id}/mandates/{id}/cancel',
			method: 'POST',
			fields: {
				global_account_id: ['path', 'global_account_id'],
				id: ['path', 'id'],
			},
		},
	),
	'globalAccounts.globalAccountListTransactions': operation(
		'globalAccounts.globalAccountListTransactions',
		'read',
		'List all Global Account Transactions',
		args152,
		responseGlobalAccountListTransactionsResult254,
		{
			path: '/api/v1/global_accounts/{id}/transactions',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				id: ['path', 'id'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'linkedAccounts.createLinkedAccount': operation(
		'linkedAccounts.createLinkedAccount',
		'destructive',
		'Create a Linked Account',
		args153,
		responseCreateLinkedAccountResult287,
		{ path: '/api/v1/linked_accounts/create', method: 'POST', fields: {} },
	),
	'linkedAccounts.retrieveLinkedAccount': operation(
		'linkedAccounts.retrieveLinkedAccount',
		'read',
		'Retrieve a Linked Account',
		args0,
		responseCreateLinkedAccountResult287,
		{
			path: '/api/v1/linked_accounts/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'linkedAccounts.listLinkedAccounts': operation(
		'linkedAccounts.listLinkedAccounts',
		'read',
		'List all Linked Accounts',
		args155,
		responseListLinkedAccountsResult288,
		{
			path: '/api/v1/linked_accounts',
			method: 'GET',
			fields: {
				country_code: ['query', 'country_code'],
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'linkedAccounts.auth': operation(
		'linkedAccounts.auth',
		'destructive',
		'Generate a Linked Account Authentication',
		args156,
		responseAuthResult293,
		{ path: '/api/v1/linked_accounts/auth', method: 'POST', fields: {} },
	),
	'linkedAccounts.linkedAccountsRefresh': operation(
		'linkedAccounts.linkedAccountsRefresh',
		'destructive',
		'Refresh a Linked Account Authentication',
		args157,
		responseAuthResult293,
		{
			path: '/api/v1/linked_accounts/{id}/auth',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'linkedAccounts.verifyMicrodeposits': operation(
		'linkedAccounts.verifyMicrodeposits',
		'destructive',
		'Verify Linked Account with Micro-deposits',
		args158,
		responseCreateLinkedAccountResult287,
		{
			path: '/api/v1/linked_accounts/{id}/verify_microdeposits',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'linkedAccounts.listBalances': operation(
		'linkedAccounts.listBalances',
		'read',
		'Check Available Balances',
		args0,
		responseListBalancesResult295,
		{
			path: '/api/v1/linked_accounts/{id}/balances',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'linkedAccounts.linkedAccountsSuspend': operation(
		'linkedAccounts.linkedAccountsSuspend',
		'destructive',
		'Suspend a Linked Account',
		args0,
		result131,
		{
			path: '/api/v1/linked_accounts/{id}/suspend',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'linkedAccounts.linkedAccountsConfirm': operation(
		'linkedAccounts.linkedAccountsConfirm',
		'destructive',
		'Confirm a Linked Account Among Candidate Accounts',
		args161,
		result161,
		{
			path: '/api/v1/linked_accounts/{id}/confirm',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'linkedAccounts.completeAuth': operation(
		'linkedAccounts.completeAuth',
		'destructive',
		'Complete the Authentication Refresh',
		args162,
		result131,
		{
			path: '/api/v1/linked_accounts/{id}/complete_auth',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'linkedAccounts.linkedAccountsRetrieveMandate': operation(
		'linkedAccounts.linkedAccountsRetrieveMandate',
		'read',
		'Retrieve a Direct Debit Deposit Mandate',
		args0,
		responseLinkedAccountsRetrieveMandateResult298,
		{
			path: '/api/v1/linked_accounts/{id}/mandate',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'linkedAccounts.updateMandate': operation(
		'linkedAccounts.updateMandate',
		'destructive',
		'Update a Direct Debit Deposit Mandate',
		args164,
		responseLinkedAccountsRetrieveMandateResult298,
		{
			path: '/api/v1/linked_accounts/{id}/mandate',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'settlements.retrieveSettlement': operation(
		'settlements.retrieveSettlement',
		'read',
		'Retrieve a Settlement',
		args0,
		responseRetrieveSettlementResult299,
		{
			path: '/api/v1/pa/financial/settlements/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'settlements.listSettlement': operation(
		'settlements.listSettlement',
		'read',
		'List all Settlements',
		args166,
		responseListSettlementResult300,
		{
			path: '/api/v1/pa/financial/settlements',
			method: 'GET',
			fields: {
				currency: ['query', 'currency'],
				from_settled_at: ['query', 'from_settled_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				to_settled_at: ['query', 'to_settled_at'],
			},
		},
	),
	'settlements.listReport': operation(
		'settlements.listReport',
		'read',
		'Retrieve a Settlement Report',
		args167,
		responseListReportResult301,
		{
			path: '/api/v1/pa/financial/settlements/{id}/report',
			method: 'GET',
			fields: { file_format: ['query', 'file_format'], id: ['path', 'id'] },
		},
	),
	'cardProfiles.retrieveCardProfile': operation(
		'cardProfiles.retrieveCardProfile',
		'read',
		'Retrieve a Card Profile',
		args0,
		responseRetrieveCardProfileResult303,
		{
			path: '/api/v1/issuing/card_profiles/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'cardProfiles.listCardProfiles': operation(
		'cardProfiles.listCardProfiles',
		'read',
		'List all Card Profiles',
		args169,
		responseListCardProfilesResult304,
		{
			path: '/api/v1/issuing/card_profiles',
			method: 'GET',
			fields: { page: ['query', 'page'], page_size: ['query', 'page_size'] },
		},
	),
	'cardTransactionEvents.retrieveCardTransactionEvent': operation(
		'cardTransactionEvents.retrieveCardTransactionEvent',
		'read',
		'Retrieve a Card Transaction Event',
		args0,
		responseRetrieveCardTransactionEventResult310,
		{
			path: '/api/v1/issuing/card_transaction_events/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'cardTransactionEvents.listCardTransactionEvents': operation(
		'cardTransactionEvents.listCardTransactionEvents',
		'read',
		'List all Card Transaction Events',
		args171,
		responseListCardTransactionEventsResult312,
		{
			path: '/api/v1/issuing/card_transaction_events',
			method: 'GET',
			fields: {
				billing_currency: ['query', 'billing_currency'],
				card_id: ['query', 'card_id'],
				card_transaction_id: ['query', 'card_transaction_id'],
				from_created_at: ['query', 'from_created_at'],
				lifecycle_id: ['query', 'lifecycle_id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
				type: ['query', 'type'],
			},
		},
	),
	'cardTransactionLifecycles.retrieveLifecycles': operation(
		'cardTransactionLifecycles.retrieveLifecycles',
		'read',
		'Retrieve a Card Transaction Lifecycle',
		args0,
		responseRetrieveLifecyclesResult314,
		{
			path: '/api/v1/issuing/lifecycles/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'cardTransactionLifecycles.listLifecycles': operation(
		'cardTransactionLifecycles.listLifecycles',
		'read',
		'List all Card Transaction Lifecycles',
		args173,
		responseListLifecyclesResult315,
		{
			path: '/api/v1/issuing/lifecycles',
			method: 'GET',
			fields: {
				card_id: ['query', 'card_id'],
				from_created_at: ['query', 'from_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'cardTransactions.retrieveCardTransaction': operation(
		'cardTransactions.retrieveCardTransaction',
		'read',
		'Retrieve a Card Transaction',
		args0,
		responseRetrieveCardTransactionResult316,
		{
			path: '/api/v1/issuing/card_transactions/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'cardTransactions.listCardTransactions': operation(
		'cardTransactions.listCardTransactions',
		'read',
		'List all Card Transactions',
		args175,
		responseListCardTransactionsResult318,
		{
			path: '/api/v1/issuing/card_transactions',
			method: 'GET',
			fields: {
				billing_currency: ['query', 'billing_currency'],
				card_id: ['query', 'card_id'],
				from_created_at: ['query', 'from_created_at'],
				lifecycle_id: ['query', 'lifecycle_id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'cardholders.createCardholder': operation(
		'cardholders.createCardholder',
		'destructive',
		'Create a Cardholder',
		args176,
		responseCreateCardholderResult331,
		{ path: '/api/v1/issuing/cardholders/create', method: 'POST', fields: {} },
	),
	'cardholders.retrieveCardholder': operation(
		'cardholders.retrieveCardholder',
		'read',
		'Retrieve the Cardholder Details',
		args0,
		responseCreateCardholderResult331,
		{
			path: '/api/v1/issuing/cardholders/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'cardholders.listCardholders': operation(
		'cardholders.listCardholders',
		'read',
		'List all Cardholders',
		args178,
		responseListCardholdersResult332,
		{
			path: '/api/v1/issuing/cardholders',
			method: 'GET',
			fields: {
				cardholder_status: ['query', 'cardholder_status'],
				email: ['query', 'email'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'cardholders.updateCardholder': operation(
		'cardholders.updateCardholder',
		'destructive',
		'Update a Cardholder',
		args179,
		responseCreateCardholderResult331,
		{
			path: '/api/v1/issuing/cardholders/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'cardholders.deleteCardholder': operation(
		'cardholders.deleteCardholder',
		'destructive',
		'Delete a Cardholder',
		args0,
		responseDeleteCardholderResult334,
		{
			path: '/api/v1/issuing/cardholders/{id}/delete',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'cards.createCard': operation(
		'cards.createCard',
		'destructive',
		'Create a Card',
		args181,
		responseCreateCardResult358,
		{ path: '/api/v1/issuing/cards/create', method: 'POST', fields: {} },
	),
	'cards.retrieveCard': operation(
		'cards.retrieveCard',
		'read',
		'Retrieve a Card',
		args0,
		responseCreateCardResult358,
		{
			path: '/api/v1/issuing/cards/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'cards.listCards': operation(
		'cards.listCards',
		'read',
		'List all Cards',
		args183,
		responseListCardsResult360,
		{
			path: '/api/v1/issuing/cards',
			method: 'GET',
			fields: {
				card_status: ['query', 'card_status'],
				cardholder_id: ['query', 'cardholder_id'],
				from_created_at: ['query', 'from_created_at'],
				from_updated_at: ['query', 'from_updated_at'],
				nick_name: ['query', 'nick_name'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
				to_updated_at: ['query', 'to_updated_at'],
			},
		},
	),
	'cards.updateCard': operation(
		'cards.updateCard',
		'destructive',
		'Update a Card',
		args184,
		responseCreateCardResult358,
		{
			path: '/api/v1/issuing/cards/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'cards.listLimits': operation(
		'cards.listLimits',
		'read',
		'Retrieve Card Remaining Limits',
		args0,
		responseListLimitsResult365,
		{
			path: '/api/v1/issuing/cards/{id}/limits',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'config.listConfig': operation(
		'config.listConfig',
		'read',
		'Retrieve the Issuing Config',
		args186,
		responseListConfigResult372,
		{ path: '/api/v1/issuing/config', method: 'GET', fields: {} },
	),
	'config.updateConfig': operation(
		'config.updateConfig',
		'destructive',
		'Update the Issuing Config',
		args187,
		responseListConfigResult372,
		{ path: '/api/v1/issuing/config/update', method: 'POST', fields: {} },
	),
	'merchantBrands.retrieveMerchantBrand': operation(
		'merchantBrands.retrieveMerchantBrand',
		'read',
		'Retrieve a Merchant Brand',
		args0,
		responseRetrieveMerchantBrandResult378,
		{
			path: '/api/v1/issuing/merchant_brands/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'merchantBrands.listMerchantBrands': operation(
		'merchantBrands.listMerchantBrands',
		'read',
		'List all Merchant Brands',
		args189,
		responseListMerchantBrandsResult379,
		{
			path: '/api/v1/issuing/merchant_brands',
			method: 'GET',
			fields: {
				name: ['query', 'name'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'transactionDisputes.createTransactionDispute': operation(
		'transactionDisputes.createTransactionDispute',
		'destructive',
		'Create a Transaction Dispute',
		args190,
		responseCreateTransactionDisputeResult387,
		{
			path: '/api/v1/issuing/transaction_disputes/create',
			method: 'POST',
			fields: {},
		},
	),
	'transactionDisputes.retrieveTransactionDispute': operation(
		'transactionDisputes.retrieveTransactionDispute',
		'read',
		'Retrieve a Transaction Dispute',
		args0,
		responseCreateTransactionDisputeResult387,
		{
			path: '/api/v1/issuing/transaction_disputes/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'transactionDisputes.listTransactionDisputes': operation(
		'transactionDisputes.listTransactionDisputes',
		'read',
		'List all Transaction Disputes',
		args192,
		responseListTransactionDisputesResult388,
		{
			path: '/api/v1/issuing/transaction_disputes',
			method: 'GET',
			fields: {
				card_transaction_event_id: ['query', 'card_transaction_event_id'],
				card_transaction_id: ['query', 'card_transaction_id'],
				detailed_status: ['query', 'detailed_status'],
				from_created_at: ['query', 'from_created_at'],
				from_updated_at: ['query', 'from_updated_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				reason: ['query', 'reason'],
				reference: ['query', 'reference'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
				to_updated_at: ['query', 'to_updated_at'],
				updated_by: ['query', 'updated_by'],
			},
		},
	),
	'transactionDisputes.updateTransactionDispute': operation(
		'transactionDisputes.updateTransactionDispute',
		'destructive',
		'Update a Transaction Dispute',
		args193,
		responseCreateTransactionDisputeResult387,
		{
			path: '/api/v1/issuing/transaction_disputes/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'transactionDisputes.transactionDisputesSubmit': operation(
		'transactionDisputes.transactionDisputesSubmit',
		'destructive',
		'Submit a Transaction Dispute',
		args0,
		responseCreateTransactionDisputeResult387,
		{
			path: '/api/v1/issuing/transaction_disputes/{id}/submit',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'transactionDisputes.transactionDisputesCancel': operation(
		'transactionDisputes.transactionDisputesCancel',
		'destructive',
		'Cancel a Transaction Dispute',
		args0,
		responseCreateTransactionDisputeResult387,
		{
			path: '/api/v1/issuing/transaction_disputes/{id}/cancel',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'borrower.createBorrower': operation(
		'borrower.createBorrower',
		'destructive',
		'Create a Borrower',
		args196,
		responseCreateBorrowerResult397,
		{
			path: '/api/v1/lending/lenders/{lender_id}/borrowers/create',
			method: 'POST',
			fields: { lender_id: ['path', 'lender_id'] },
		},
	),
	'borrower.listBorrower': operation(
		'borrower.listBorrower',
		'read',
		'List all Borrowers for This Lender',
		args197,
		responseListBorrowerResult398,
		{
			path: '/api/v1/lending/lenders/{lender_id}/borrowers',
			method: 'GET',
			fields: {
				activation_statuses: ['query', 'activation_statuses'],
				borrower_account_ids: ['query', 'borrower_account_ids'],
				lender_id: ['path', 'lender_id'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'borrower.retrieveBorrower': operation(
		'borrower.retrieveBorrower',
		'read',
		'List all Borrower Details',
		args198,
		responseCreateBorrowerResult397,
		{
			path: '/api/v1/lending/lenders/{lender_id}/borrowers/{borrower_id}',
			method: 'GET',
			fields: {
				borrower_id: ['path', 'borrower_id'],
				lender_id: ['path', 'lender_id'],
			},
		},
	),
	'borrower.updateBorrower': operation(
		'borrower.updateBorrower',
		'destructive',
		'Update Borrower Settings',
		args199,
		responseCreateBorrowerResult397,
		{
			path: '/api/v1/lending/lenders/{lender_id}/borrowers/{borrower_id}/update',
			method: 'POST',
			fields: {
				borrower_id: ['path', 'borrower_id'],
				lender_id: ['path', 'lender_id'],
			},
		},
	),
	'lender.retrieveLender': operation(
		'lender.retrieveLender',
		'read',
		'List all Lender Details',
		args200,
		responseRetrieveLenderResult403,
		{
			path: '/api/v1/lending/lenders/{lender_id}',
			method: 'GET',
			fields: { lender_id: ['path', 'lender_id'] },
		},
	),
	'businesses.listBusinesses': operation(
		'businesses.listBusinesses',
		'read',
		'List businesses',
		args201,
		responseListBusinessesResult405,
		{
			path: '/api/v1/organization/businesses',
			method: 'GET',
			fields: { page: ['query', 'page'], page_size: ['query', 'page_size'] },
		},
	),
	'businesses.retrieveBusiness': operation(
		'businesses.retrieveBusiness',
		'read',
		'Get business',
		args0,
		responseItemsItem404,
		{
			path: '/api/v1/organization/businesses/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'userFieldValues.listUserFieldValues': operation(
		'userFieldValues.listUserFieldValues',
		'read',
		'List user field values',
		args203,
		responseListUserFieldValuesResult407,
		{
			path: '/api/v1/organization/user_field_values',
			method: 'GET',
			fields: {
				field_key: ['query', 'field_key'],
				value: ['query', 'value'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'userFieldValues.retrieveUserFieldValue': operation(
		'userFieldValues.retrieveUserFieldValue',
		'read',
		'Get user field value',
		args0,
		responseItemsItem406,
		{
			path: '/api/v1/organization/user_field_values/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'userFieldValues.deleteUserFieldValue': operation(
		'userFieldValues.deleteUserFieldValue',
		'destructive',
		'Delete user field value',
		args0,
		result205,
		{
			path: '/api/v1/organization/user_field_values/{id}/delete',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'userFieldValues.updateUserFieldValue': operation(
		'userFieldValues.updateUserFieldValue',
		'destructive',
		'Update user field value',
		args206,
		responseItemsItem406,
		{
			path: '/api/v1/organization/user_field_values/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'userFieldValues.createUserFieldValue': operation(
		'userFieldValues.createUserFieldValue',
		'destructive',
		'Create user field value',
		args207,
		responseItemsItem406,
		{
			path: '/api/v1/organization/user_field_values/create',
			method: 'POST',
			fields: {},
		},
	),
	'users.listUsers': operation(
		'users.listUsers',
		'read',
		'List users',
		args208,
		responseListUsersResult410,
		{
			path: '/api/v1/organization/users',
			method: 'GET',
			fields: {
				status: ['query', 'status'],
				business_id: ['query', 'business_id'],
				profile: ['query', 'profile'],
				user_fields: ['query', 'user_fields'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'users.retrieveUser': operation(
		'users.retrieveUser',
		'read',
		'Get user',
		args0,
		responseItemsItem409,
		{
			path: '/api/v1/organization/users/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'users.cancelUserInvitation': operation(
		'users.cancelUserInvitation',
		'destructive',
		'Cancel invitation',
		args0,
		responseItemsItem409,
		{
			path: '/api/v1/organization/users/{id}/cancel_invitation',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'users.resendUserInvitation': operation(
		'users.resendUserInvitation',
		'destructive',
		'Re-send invitation',
		args0,
		responseItemsItem409,
		{
			path: '/api/v1/organization/users/{id}/resend_invitation',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'users.suspendUser': operation(
		'users.suspendUser',
		'destructive',
		'Suspend user',
		args0,
		responseItemsItem409,
		{
			path: '/api/v1/organization/users/{id}/suspend',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'users.unsuspendUser': operation(
		'users.unsuspendUser',
		'destructive',
		'Unsuspend user',
		args0,
		responseItemsItem409,
		{
			path: '/api/v1/organization/users/{id}/unsuspend',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'users.updateUser': operation(
		'users.updateUser',
		'destructive',
		'Update user',
		args214,
		responseItemsItem409,
		{
			path: '/api/v1/organization/users/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'users.sendUserInvitation': operation(
		'users.sendUserInvitation',
		'destructive',
		'Send invitation',
		args215,
		responseItemsItem409,
		{
			path: '/api/v1/organization/users/send_invitation',
			method: 'POST',
			fields: {},
		},
	),
	'config.retrieveReservePlan': operation(
		'config.retrieveReservePlan',
		'read',
		'Retrieve the Current Reserve Plan',
		args186,
		responseRetrieveReservePlanResult416,
		{ path: '/api/v1/pa/config/reserve_plan', method: 'GET', fields: {} },
	),
	'config.listPaymentMethodTypes': operation(
		'config.listPaymentMethodTypes',
		'read',
		'List all Available Payment Method Types',
		args217,
		responseListPaymentMethodTypesResult418,
		{
			path: '/api/v1/pa/config/payment_method_types',
			method: 'GET',
			fields: {
				active: ['query', 'active'],
				country_code: ['query', 'country_code'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				transaction_currency: ['query', 'transaction_currency'],
				transaction_mode: ['query', 'transaction_mode'],
			},
		},
	),
	'config.listBanks': operation(
		'config.listBanks',
		'read',
		'List all Available Bank Names',
		args218,
		responseListBanksResult421,
		{
			path: '/api/v1/pa/config/banks',
			method: 'GET',
			fields: {
				country_code: ['query', 'country_code'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				payment_method_type: ['query', 'payment_method_type'],
			},
		},
	),
	'config.listApplepayRegisteredDomains': operation(
		'config.listApplepayRegisteredDomains',
		'read',
		'List all Apple Pay Domains',
		args219,
		responseListApplepayRegisteredDomainsResult422,
		{
			path: '/api/v1/pa/config/applepay/registered_domains',
			method: 'GET',
			fields: { 'x-on-behalf-of': ['header', 'x-on-behalf-of'] },
		},
	),
	'config.applepayRegisteredDomainsAddItems': operation(
		'config.applepayRegisteredDomainsAddItems',
		'destructive',
		'Add Apple Pay Domains',
		args220,
		responseListApplepayRegisteredDomainsResult422,
		{
			path: '/api/v1/pa/config/applepay/registered_domains/add_items',
			method: 'POST',
			fields: { 'x-on-behalf-of': ['header', 'x-on-behalf-of'] },
		},
	),
	'config.applepayRegisteredDomainsRemoveItems': operation(
		'config.applepayRegisteredDomainsRemoveItems',
		'destructive',
		'Remove Apple Pay Domains',
		args221,
		responseListApplepayRegisteredDomainsResult422,
		{
			path: '/api/v1/pa/config/applepay/registered_domains/remove_items',
			method: 'POST',
			fields: { 'x-on-behalf-of': ['header', 'x-on-behalf-of'] },
		},
	),
	'config.listConvertibleShopperCurrencies': operation(
		'config.listConvertibleShopperCurrencies',
		'read',
		'List all Convertible Shopper Currencies',
		args186,
		responseListApplepayRegisteredDomainsResult422,
		{
			path: '/api/v1/pa/config/convertible_shopper_currencies',
			method: 'GET',
			fields: {},
		},
	),
	'conversionQuotes.createConversionQuote': operation(
		'conversionQuotes.createConversionQuote',
		'destructive',
		'Create a Conversion Quote',
		args223,
		responseCreateConversionQuoteResult425,
		{ path: '/api/v1/pa/conversion_quotes/create', method: 'POST', fields: {} },
	),
	'conversionQuotes.retrieveConversionQuote': operation(
		'conversionQuotes.retrieveConversionQuote',
		'read',
		'Retrieve a Conversion Quote',
		args0,
		responseCreateConversionQuoteResult425,
		{
			path: '/api/v1/pa/conversion_quotes/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'customerBalanceTransactions.retrieveCustomerBalanceTransaction': operation(
		'customerBalanceTransactions.retrieveCustomerBalanceTransaction',
		'read',
		'Retrieve a Customer Balance Transaction',
		args0,
		responseRetrieveCustomerBalanceTransactionResult433,
		{
			path: '/api/v1/pa/customer_balance_transactions/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'customers.createCustomer': operation(
		'customers.createCustomer',
		'write',
		'Create a Customer',
		args226,
		responseCreateCustomerResult435,
		{ path: '/api/v1/pa/customers/create', method: 'POST', fields: {} },
	),
	'customers.retrieveCustomer': operation(
		'customers.retrieveCustomer',
		'read',
		'Retrieve a Customer',
		args0,
		responseCreateCustomerResult435,
		{
			path: '/api/v1/pa/customers/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'customers.listCustomers': operation(
		'customers.listCustomers',
		'read',
		'List all Customers',
		args228,
		responseListCustomersResult436,
		{
			path: '/api/v1/pa/customers',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				merchant_customer_id: ['query', 'merchant_customer_id'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'customers.updateCustomer': operation(
		'customers.updateCustomer',
		'write',
		'Update a Customer',
		args229,
		responseCreateCustomerResult435,
		{
			path: '/api/v1/pa/customers/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'customsDeclarations.createCustomsDeclaration': operation(
		'customsDeclarations.createCustomsDeclaration',
		'destructive',
		'Create a Customs Declaration',
		args230,
		responseCreateCustomsDeclarationResult444,
		{
			path: '/api/v1/pa/customs_declarations/create',
			method: 'POST',
			fields: {},
		},
	),
	'customsDeclarations.retrieveCustomsDeclaration': operation(
		'customsDeclarations.retrieveCustomsDeclaration',
		'read',
		'Retrieve a Customs Declaration',
		args0,
		responseCreateCustomsDeclarationResult444,
		{
			path: '/api/v1/pa/customs_declarations/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'customsDeclarations.updateCustomsDeclaration': operation(
		'customsDeclarations.updateCustomsDeclaration',
		'destructive',
		'Update a Customs Declaration',
		args232,
		responseCreateCustomsDeclarationResult444,
		{
			path: '/api/v1/pa/customs_declarations/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'customsDeclarations.redeclare': operation(
		'customsDeclarations.redeclare',
		'destructive',
		'Redeclare a Customs Declaration',
		args233,
		responseCreateCustomsDeclarationResult444,
		{
			path: '/api/v1/pa/customs_declarations/{id}/redeclare',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'fundsSplitReversals.createFundsSplitReversal': operation(
		'fundsSplitReversals.createFundsSplitReversal',
		'destructive',
		'Create a Funds Split Reversal',
		args234,
		responseCreateFundsSplitReversalResult447,
		{
			path: '/api/v1/pa/funds_split_reversals/create',
			method: 'POST',
			fields: { 'x-on-behalf-of': ['header', 'x-on-behalf-of'] },
		},
	),
	'fundsSplitReversals.retrieveFundsSplitReversal': operation(
		'fundsSplitReversals.retrieveFundsSplitReversal',
		'read',
		'Retrieve a Funds Split Reversal',
		args0,
		responseCreateFundsSplitReversalResult447,
		{
			path: '/api/v1/pa/funds_split_reversals/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'fundsSplitReversals.listFundsSplitReversals': operation(
		'fundsSplitReversals.listFundsSplitReversals',
		'read',
		'List all Funds Split Reversals',
		args236,
		responseListFundsSplitReversalsResult448,
		{
			path: '/api/v1/pa/funds_split_reversals',
			method: 'GET',
			fields: {
				funds_split_id: ['query', 'funds_split_id'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'fundsSplits.createFundsSplit': operation(
		'fundsSplits.createFundsSplit',
		'destructive',
		'Create a Funds Split',
		args237,
		responseCreateFundsSplitResult450,
		{
			path: '/api/v1/pa/funds_splits/create',
			method: 'POST',
			fields: { 'x-on-behalf-of': ['header', 'x-on-behalf-of'] },
		},
	),
	'fundsSplits.retrieveFundsSplit': operation(
		'fundsSplits.retrieveFundsSplit',
		'read',
		'Retrieve a Funds Split',
		args0,
		responseCreateFundsSplitResult450,
		{
			path: '/api/v1/pa/funds_splits/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'fundsSplits.listFundsSplits': operation(
		'fundsSplits.listFundsSplits',
		'read',
		'List all Funds Splits',
		args239,
		responseListFundsSplitsResult451,
		{
			path: '/api/v1/pa/funds_splits',
			method: 'GET',
			fields: {
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				source_id: ['query', 'source_id'],
				source_type: ['query', 'source_type'],
			},
		},
	),
	'fundsSplits.fundsSplitsRelease': operation(
		'fundsSplits.fundsSplitsRelease',
		'destructive',
		'Release a Funds Split',
		args233,
		responseCreateFundsSplitResult450,
		{
			path: '/api/v1/pa/funds_splits/{id}/release',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentAttempts.retrievePaymentAttempt': operation(
		'paymentAttempts.retrievePaymentAttempt',
		'read',
		'Retrieve a Payment Attempt',
		args0,
		responseRetrievePaymentAttemptResult457,
		{
			path: '/api/v1/pa/payment_attempts/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentAttempts.listPaymentAttempts': operation(
		'paymentAttempts.listPaymentAttempts',
		'read',
		'List all Payment Attempts',
		args242,
		responseListPaymentAttemptsResult458,
		{
			path: '/api/v1/pa/payment_attempts',
			method: 'GET',
			fields: {
				currency: ['query', 'currency'],
				from_created_at: ['query', 'from_created_at'],
				page: ['query', 'page'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				payment_intent_id: ['query', 'payment_intent_id'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'paymentConsents.createPaymentConsent': operation(
		'paymentConsents.createPaymentConsent',
		'destructive',
		'Create a Payment Consent',
		args243,
		responseCreatePaymentConsentResult469,
		{ path: '/api/v1/pa/payment_consents/create', method: 'POST', fields: {} },
	),
	'paymentConsents.retrievePaymentConsent': operation(
		'paymentConsents.retrievePaymentConsent',
		'read',
		'Retrieve a Payment Consent',
		args0,
		responseCreatePaymentConsentResult469,
		{
			path: '/api/v1/pa/payment_consents/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentConsents.listPaymentConsents': operation(
		'paymentConsents.listPaymentConsents',
		'read',
		'List all Payment Consents',
		args245,
		responseListPaymentConsentsResult470,
		{
			path: '/api/v1/pa/payment_consents',
			method: 'GET',
			fields: {
				customer_id: ['query', 'customer_id'],
				from_created_at: ['query', 'from_created_at'],
				merchant_trigger_reason: ['query', 'merchant_trigger_reason'],
				next_triggered_by: ['query', 'next_triggered_by'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				payment_method_id: ['query', 'payment_method_id'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'paymentConsents.updatePaymentConsent': operation(
		'paymentConsents.updatePaymentConsent',
		'destructive',
		'Update a Payment Consent',
		args246,
		responseCreatePaymentConsentResult469,
		{
			path: '/api/v1/pa/payment_consents/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentConsents.verify': operation(
		'paymentConsents.verify',
		'destructive',
		'Verify a Payment Consent',
		args247,
		responseCreatePaymentConsentResult469,
		{
			path: '/api/v1/pa/payment_consents/{id}/verify',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentConsents.verifyContinue': operation(
		'paymentConsents.verifyContinue',
		'destructive',
		'Continue To Verify a Payment Consent',
		args248,
		responseCreatePaymentConsentResult469,
		{
			path: '/api/v1/pa/payment_consents/{id}/verify_continue',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentConsents.paymentConsentsDisable': operation(
		'paymentConsents.paymentConsentsDisable',
		'destructive',
		'Disable a Payment Consent',
		args233,
		responseCreatePaymentConsentResult469,
		{
			path: '/api/v1/pa/payment_consents/{id}/disable',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentDisputes.retrievePaymentDispute': operation(
		'paymentDisputes.retrievePaymentDispute',
		'read',
		'Retrieve a Payment Dispute',
		args0,
		responseRetrievePaymentDisputeResult521,
		{
			path: '/api/v1/pa/payment_disputes/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentDisputes.listPaymentDisputes': operation(
		'paymentDisputes.listPaymentDisputes',
		'read',
		'List all Payment Disputes',
		args251,
		responseListPaymentDisputesResult522,
		{
			path: '/api/v1/pa/payment_disputes',
			method: 'GET',
			fields: {
				connected_account_id: ['query', 'connected_account_id'],
				customer_id: ['query', 'customer_id'],
				customer_name: ['query', 'customer_name'],
				from_created_at: ['query', 'from_created_at'],
				from_due_at: ['query', 'from_due_at'],
				from_updated_at: ['query', 'from_updated_at'],
				merchant_order_id: ['query', 'merchant_order_id'],
				page: ['query', 'page'],
				payment_intent_id: ['query', 'payment_intent_id'],
				payment_method_type: ['query', 'payment_method_type'],
				reason_code: ['query', 'reason_code'],
				size: ['query', 'size'],
				stage: ['query', 'stage'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
				to_due_at: ['query', 'to_due_at'],
				to_updated_at: ['query', 'to_updated_at'],
				transaction_type: ['query', 'transaction_type'],
			},
		},
	),
	'paymentDisputes.updatePaymentDispute': operation(
		'paymentDisputes.updatePaymentDispute',
		'destructive',
		'Update a Payment Dispute',
		args252,
		responseRetrievePaymentDisputeResult521,
		{
			path: '/api/v1/pa/payment_disputes/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentDisputes.accept': operation(
		'paymentDisputes.accept',
		'destructive',
		'Accept a Payment Dispute',
		args253,
		responseRetrievePaymentDisputeResult521,
		{
			path: '/api/v1/pa/payment_disputes/{id}/accept',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentDisputes.challenge': operation(
		'paymentDisputes.challenge',
		'destructive',
		'Challenge a Payment Dispute',
		args254,
		responseRetrievePaymentDisputeResult521,
		{
			path: '/api/v1/pa/payment_disputes/{id}/challenge',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentDisputes.listRelatedPaymentIntents': operation(
		'paymentDisputes.listRelatedPaymentIntents',
		'read',
		'List all Related Payment Intents',
		args255,
		responseListRelatedPaymentIntentsResult538,
		{
			path: '/api/v1/pa/payment_disputes/{id}/related_payment_intents',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'paymentIntents.createPaymentIntent': operation(
		'paymentIntents.createPaymentIntent',
		'destructive',
		'Create a Payment Intent',
		args256,
		responseCreatePaymentIntentResult628,
		{ path: '/api/v1/pa/payment_intents/create', method: 'POST', fields: {} },
	),
	'paymentIntents.retrievePaymentIntent': operation(
		'paymentIntents.retrievePaymentIntent',
		'read',
		'Retrieve a Payment Intent',
		args0,
		responseCreatePaymentIntentResult628,
		{
			path: '/api/v1/pa/payment_intents/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentIntents.listPaymentIntents': operation(
		'paymentIntents.listPaymentIntents',
		'read',
		'List all Payment Intents',
		args258,
		responseListPaymentIntentsResult630,
		{
			path: '/api/v1/pa/payment_intents',
			method: 'GET',
			fields: {
				connected_account_id: ['query', 'connected_account_id'],
				currency: ['query', 'currency'],
				from_created_at: ['query', 'from_created_at'],
				merchant_order_id: ['query', 'merchant_order_id'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				payment_consent_id: ['query', 'payment_consent_id'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'paymentIntents.updatePaymentIntent': operation(
		'paymentIntents.updatePaymentIntent',
		'destructive',
		'Update a Payment Intent',
		args259,
		responseCreatePaymentIntentResult628,
		{
			path: '/api/v1/pa/payment_intents/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentIntents.paymentIntentsConfirm': operation(
		'paymentIntents.paymentIntentsConfirm',
		'destructive',
		'Confirm a Payment Intent',
		args260,
		responseCreatePaymentIntentResult628,
		{
			path: '/api/v1/pa/payment_intents/{id}/confirm',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentIntents.capture': operation(
		'paymentIntents.capture',
		'destructive',
		'Capture a Payment Intent',
		args261,
		responseCreatePaymentIntentResult628,
		{
			path: '/api/v1/pa/payment_intents/{id}/capture',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentIntents.confirmContinue': operation(
		'paymentIntents.confirmContinue',
		'destructive',
		'Continue To Confirm a Payment Intent',
		args262,
		responseCreatePaymentIntentResult628,
		{
			path: '/api/v1/pa/payment_intents/{id}/confirm_continue',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentIntents.incrementAuthorization': operation(
		'paymentIntents.incrementAuthorization',
		'destructive',
		'Increment Authorization for a Payment Intent',
		args263,
		responseCreatePaymentIntentResult628,
		{
			path: '/api/v1/pa/payment_intents/{id}/increment_authorization',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentIntents.paymentIntentsCancel': operation(
		'paymentIntents.paymentIntentsCancel',
		'destructive',
		'Cancel a Payment Intent',
		args264,
		responseCreatePaymentIntentResult628,
		{
			path: '/api/v1/pa/payment_intents/{id}/cancel',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentLinks.createPaymentLink': operation(
		'paymentLinks.createPaymentLink',
		'destructive',
		'Create a Payment Link',
		args265,
		responseCreatePaymentLinkResult674,
		{ path: '/api/v1/pa/payment_links/create', method: 'POST', fields: {} },
	),
	'paymentLinks.retrievePaymentLink': operation(
		'paymentLinks.retrievePaymentLink',
		'read',
		'Retrieve a Payment Link',
		args0,
		responseCreatePaymentLinkResult674,
		{
			path: '/api/v1/pa/payment_links/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentLinks.listPaymentLinks': operation(
		'paymentLinks.listPaymentLinks',
		'read',
		'List all Payment Links',
		args267,
		responseListPaymentLinksResult675,
		{
			path: '/api/v1/pa/payment_links',
			method: 'GET',
			fields: {
				active: ['query', 'active'],
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				reusable: ['query', 'reusable'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'paymentLinks.updatePaymentLink': operation(
		'paymentLinks.updatePaymentLink',
		'destructive',
		'Update a Payment Link',
		args268,
		responseCreatePaymentLinkResult674,
		{
			path: '/api/v1/pa/payment_links/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentLinks.notifyShopper': operation(
		'paymentLinks.notifyShopper',
		'destructive',
		'Send a Payment Link',
		args269,
		result24,
		{
			path: '/api/v1/pa/payment_links/{id}/notify_shopper',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentLinks.paymentLinksActivate': operation(
		'paymentLinks.paymentLinksActivate',
		'destructive',
		'Activate a Payment Link',
		args0,
		responseCreatePaymentLinkResult674,
		{
			path: '/api/v1/pa/payment_links/{id}/activate',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentLinks.paymentLinksDeactivate': operation(
		'paymentLinks.paymentLinksDeactivate',
		'destructive',
		'Deactivate a Payment Link',
		args0,
		responseCreatePaymentLinkResult674,
		{
			path: '/api/v1/pa/payment_links/{id}/deactivate',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentMethods.createPaymentMethod': operation(
		'paymentMethods.createPaymentMethod',
		'destructive',
		'Create a Payment Method',
		args272,
		responseCreatePaymentMethodResult688,
		{ path: '/api/v1/pa/payment_methods/create', method: 'POST', fields: {} },
	),
	'paymentMethods.retrievePaymentMethod': operation(
		'paymentMethods.retrievePaymentMethod',
		'read',
		'Retrieve a Payment Method',
		args0,
		responseCreatePaymentMethodResult688,
		{
			path: '/api/v1/pa/payment_methods/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentMethods.listPaymentMethods': operation(
		'paymentMethods.listPaymentMethods',
		'read',
		'List all Payment Methods',
		args274,
		responseListPaymentMethodsResult689,
		{
			path: '/api/v1/pa/payment_methods',
			method: 'GET',
			fields: {
				customer_id: ['query', 'customer_id'],
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
				type: ['query', 'type'],
			},
		},
	),
	'paymentMethods.updatePaymentMethod': operation(
		'paymentMethods.updatePaymentMethod',
		'destructive',
		'Update a Payment Method',
		args275,
		responseCreatePaymentMethodResult688,
		{
			path: '/api/v1/pa/payment_methods/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'paymentMethods.paymentMethodsDisable': operation(
		'paymentMethods.paymentMethodsDisable',
		'destructive',
		'Disable a Payment Method',
		args233,
		responseCreatePaymentMethodResult688,
		{
			path: '/api/v1/pa/payment_methods/{id}/disable',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'refunds.createRefund': operation(
		'refunds.createRefund',
		'destructive',
		'Create a Refund',
		args277,
		responseCreateRefundResult692,
		{ path: '/api/v1/pa/refunds/create', method: 'POST', fields: {} },
	),
	'refunds.retrieveRefund': operation(
		'refunds.retrieveRefund',
		'read',
		'Retrieve a Refund',
		args0,
		responseCreateRefundResult692,
		{
			path: '/api/v1/pa/refunds/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'refunds.listRefunds': operation(
		'refunds.listRefunds',
		'read',
		'List all Refunds',
		args279,
		responseListRefundsResult693,
		{
			path: '/api/v1/pa/refunds',
			method: 'GET',
			fields: {
				connected_account_id: ['query', 'connected_account_id'],
				currency: ['query', 'currency'],
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				payment_attempt_id: ['query', 'payment_attempt_id'],
				payment_intent_id: ['query', 'payment_intent_id'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'settlementRecords.listSettlementRecords': operation(
		'settlementRecords.listSettlementRecords',
		'read',
		'List all Settlement Records',
		args280,
		responseListSettlementRecordsResult696,
		{
			path: '/api/v1/pa/settlement_records',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				payment_intent_id: ['query', 'payment_intent_id'],
				settlement_id: ['query', 'settlement_id'],
			},
		},
	),
	'terminals.createTerminal': operation(
		'terminals.createTerminal',
		'destructive',
		'Create a Terminal',
		args281,
		responseCreateTerminalResult698,
		{ path: '/api/v1/pa/pos/terminals/create', method: 'POST', fields: {} },
	),
	'terminals.retrieveTerminal': operation(
		'terminals.retrieveTerminal',
		'read',
		'Retrieve a Terminal',
		args0,
		responseCreateTerminalResult698,
		{
			path: '/api/v1/pa/pos/terminals/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'terminals.listTerminals': operation(
		'terminals.listTerminals',
		'read',
		'List all Terminals',
		args283,
		responseListTerminalsResult699,
		{
			path: '/api/v1/pa/pos/terminals',
			method: 'GET',
			fields: {
				connected_account_id: ['query', 'connected_account_id'],
				device_model: ['query', 'device_model'],
				nickname: ['query', 'nickname'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				serial_number: ['query', 'serial_number'],
				status: ['query', 'status'],
			},
		},
	),
	'terminals.updateTerminal': operation(
		'terminals.updateTerminal',
		'destructive',
		'Update a Terminal',
		args284,
		responseCreateTerminalResult698,
		{
			path: '/api/v1/pa/pos/terminals/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'terminals.terminalsActivate': operation(
		'terminals.terminalsActivate',
		'destructive',
		'Activate a Terminal',
		args233,
		responseCreateTerminalResult698,
		{
			path: '/api/v1/pa/pos/terminals/{id}/activate',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'terminals.processPaymentIntent': operation(
		'terminals.processPaymentIntent',
		'destructive',
		'Process a Payment Intent in a Terminal',
		args286,
		responseCreateTerminalResult698,
		{
			path: '/api/v1/pa/pos/terminals/{id}/process_payment_intent',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'terminals.terminalsDeactivate': operation(
		'terminals.terminalsDeactivate',
		'destructive',
		'Deactivate a Terminal',
		args233,
		responseCreateTerminalResult698,
		{
			path: '/api/v1/pa/pos/terminals/{id}/deactivate',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'terminals.terminate': operation(
		'terminals.terminate',
		'destructive',
		'Terminate a Terminal',
		args233,
		responseCreateTerminalResult698,
		{
			path: '/api/v1/pa/pos/terminals/{id}/terminate',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'terminals.cancelCurrentOperation': operation(
		'terminals.cancelCurrentOperation',
		'destructive',
		'Cancel Current Operation on a Terminal',
		args0,
		responseCreateTerminalResult698,
		{
			path: '/api/v1/pa/pos/terminals/{id}/cancel_current_operation',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'batchTransfers.createBatchTransfer': operation(
		'batchTransfers.createBatchTransfer',
		'destructive',
		'Create a Batch Transfer',
		args290,
		responseCreateBatchTransferResult709,
		{ path: '/api/v1/batch_transfers/create', method: 'POST', fields: {} },
	),
	'batchTransfers.retrieveBatchTransfer': operation(
		'batchTransfers.retrieveBatchTransfer',
		'read',
		'Retrieve a Batch Transfer',
		args0,
		responseCreateBatchTransferResult709,
		{
			path: '/api/v1/batch_transfers/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'batchTransfers.listBatchTransfers': operation(
		'batchTransfers.listBatchTransfers',
		'read',
		'List all Batch Transfers',
		args292,
		responseListBatchTransfersResult710,
		{
			path: '/api/v1/batch_transfers',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				request_id: ['query', 'request_id'],
				short_reference_id: ['query', 'short_reference_id'],
				status: ['query', 'status'],
			},
		},
	),
	'batchTransfers.addItems': operation(
		'batchTransfers.addItems',
		'destructive',
		'Add Items To a Batch',
		args293,
		responseCreateBatchTransferResult709,
		{
			path: '/api/v1/batch_transfers/{id}/add_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'batchTransfers.batchTransfersQuote': operation(
		'batchTransfers.batchTransfersQuote',
		'destructive',
		'Quote a Batch Transfer',
		args294,
		responseCreateBatchTransferResult709,
		{
			path: '/api/v1/batch_transfers/{id}/quote',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'batchTransfers.batchTransfersSubmit': operation(
		'batchTransfers.batchTransfersSubmit',
		'destructive',
		'Submit a Batch Transfer',
		args0,
		responseCreateBatchTransferResult709,
		{
			path: '/api/v1/batch_transfers/{id}/submit',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'batchTransfers.deleteBatchTransfer': operation(
		'batchTransfers.deleteBatchTransfer',
		'destructive',
		'Delete a Batch Transfer',
		args0,
		responseCreateBatchTransferResult709,
		{
			path: '/api/v1/batch_transfers/{id}/delete',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'batchTransfers.deleteItems': operation(
		'batchTransfers.deleteItems',
		'destructive',
		'Delete Items Within a Batch',
		args297,
		responseCreateBatchTransferResult709,
		{
			path: '/api/v1/batch_transfers/{id}/delete_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'batchTransfers.batchTransfersListItems': operation(
		'batchTransfers.batchTransfersListItems',
		'read',
		'List all Items Within a Batch',
		args255,
		responseBatchTransfersListItemsResult728,
		{
			path: '/api/v1/batch_transfers/{id}/items',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'beneficiaries.createBeneficiary': operation(
		'beneficiaries.createBeneficiary',
		'write',
		'Create a Beneficiary',
		args299,
		responseCreateBeneficiaryResult732,
		{ path: '/api/v1/beneficiaries/create', method: 'POST', fields: {} },
	),
	'beneficiaries.retrieveBeneficiary': operation(
		'beneficiaries.retrieveBeneficiary',
		'read',
		'Retrieve a Beneficiary',
		args0,
		responseCreateBeneficiaryResult732,
		{
			path: '/api/v1/beneficiaries/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'beneficiaries.listBeneficiaries': operation(
		'beneficiaries.listBeneficiaries',
		'read',
		'List all Beneficiaries',
		args301,
		responseListBeneficiariesResult733,
		{
			path: '/api/v1/beneficiaries',
			method: 'GET',
			fields: {
				bank_account_number: ['query', 'bank_account_number'],
				company_name: ['query', 'company_name'],
				entity_type: ['query', 'entity_type'],
				from_date: ['query', 'from_date'],
				name: ['query', 'name'],
				nick_name: ['query', 'nick_name'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				sca_exemptible: ['query', 'sca_exemptible'],
				to_date: ['query', 'to_date'],
				type: ['query', 'type'],
			},
		},
	),
	'beneficiaries.updateBeneficiary': operation(
		'beneficiaries.updateBeneficiary',
		'write',
		'Update an Existing Beneficiary',
		args302,
		responseCreateBeneficiaryResult732,
		{
			path: '/api/v1/beneficiaries/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'beneficiaries.beneficiariesValidate': operation(
		'beneficiaries.beneficiariesValidate',
		'destructive',
		'Validate a Beneficiary',
		args303,
		result161,
		{ path: '/api/v1/beneficiaries/validate', method: 'POST', fields: {} },
	),
	'beneficiaries.verifyAccount': operation(
		'beneficiaries.verifyAccount',
		'destructive',
		'Verify a Beneficiary Account',
		args304,
		responseVerifyAccountResult739,
		{
			path: '/api/v1/beneficiaries/verify_account',
			method: 'POST',
			fields: {},
		},
	),
	'beneficiaries.deleteBeneficiary': operation(
		'beneficiaries.deleteBeneficiary',
		'destructive',
		'Delete an Existing Beneficiary',
		args0,
		result131,
		{
			path: '/api/v1/beneficiaries/{id}/delete',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'beneficiaries.generateApiSchemas': operation(
		'beneficiaries.generateApiSchemas',
		'destructive',
		'Retrieve the API Schema',
		args306,
		responseGenerateApiSchemasResult753,
		{
			path: '/api/v1/beneficiary_api_schemas/generate',
			method: 'POST',
			fields: {},
		},
	),
	'beneficiaries.generateFormSchemas': operation(
		'beneficiaries.generateFormSchemas',
		'destructive',
		'Retrieve the Form Schema',
		args307,
		responseGenerateFormSchemasResult765,
		{
			path: '/api/v1/beneficiary_form_schemas/generate',
			method: 'POST',
			fields: {},
		},
	),
	'beneficiaries.beneficiariesSchema': operation(
		'beneficiaries.beneficiariesSchema',
		'destructive',
		'Retrieve the Beneficiary Schema',
		args308,
		responseBeneficiariesSchemaResult775,
		{ path: '/api/v1/beneficiaries/schema', method: 'POST', fields: {} },
	),
	'beneficiaries.listSupportedFinancialInstitutions': operation(
		'beneficiaries.listSupportedFinancialInstitutions',
		'read',
		'List all Supported Financial Institutions',
		args309,
		responseListSupportedFinancialInstitutionsResult777,
		{
			path: '/api/v1/beneficiary_form_schemas/supported_financial_institutions',
			method: 'GET',
			fields: {
				account_currency: ['query', 'account_currency'],
				bank_country_code: ['query', 'bank_country_code'],
				bank_identifier: ['query', 'bank_identifier'],
				entity_type: ['query', 'entity_type'],
				keyword: ['query', 'keyword'],
				local_clearing_system: ['query', 'local_clearing_system'],
				transfer_method: ['query', 'transfer_method'],
			},
		},
	),
	'beneficiaryTaxProfiles.createBeneficiaryTaxProfile': operation(
		'beneficiaryTaxProfiles.createBeneficiaryTaxProfile',
		'destructive',
		'Create a Beneficiary Tax Profile',
		args310,
		responseCreateBeneficiaryTaxProfileResult813,
		{
			path: '/api/v1/beneficiary_tax_profiles/create',
			method: 'POST',
			fields: {},
		},
	),
	'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfile': operation(
		'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfile',
		'read',
		'Retrieve a Beneficiary Tax Profile',
		args0,
		responseCreateBeneficiaryTaxProfileResult813,
		{
			path: '/api/v1/beneficiary_tax_profiles/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'beneficiaryTaxProfiles.listBeneficiaryTaxProfiles': operation(
		'beneficiaryTaxProfiles.listBeneficiaryTaxProfiles',
		'read',
		'List all Beneficiary Tax Profiles',
		args312,
		responseListBeneficiaryTaxProfilesResult814,
		{
			path: '/api/v1/beneficiary_tax_profiles',
			method: 'GET',
			fields: {
				external_id: ['query', 'external_id'],
				status: ['query', 'status'],
				type: ['query', 'type'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileVersion': operation(
		'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileVersion',
		'read',
		'Retrieve a Beneficiary Tax Profile Version',
		args112,
		responseCreateBeneficiaryTaxProfileResult813,
		{
			path: '/api/v1/beneficiary_tax_profiles/{id}/versions/{version}',
			method: 'GET',
			fields: { id: ['path', 'id'], version: ['path', 'version'] },
		},
	),
	'beneficiaryTaxProfiles.listBeneficiaryTaxProfileVersions': operation(
		'beneficiaryTaxProfiles.listBeneficiaryTaxProfileVersions',
		'read',
		'List All Versions of a Beneficiary Tax Profile',
		args314,
		responseListBeneficiaryTaxProfilesResult814,
		{
			path: '/api/v1/beneficiary_tax_profiles/{id}/versions',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				type: ['query', 'type'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'beneficiaryTaxProfiles.createBeneficiaryTaxProfileAmendment': operation(
		'beneficiaryTaxProfiles.createBeneficiaryTaxProfileAmendment',
		'destructive',
		'Create a Beneficiary Tax Profile Amendment',
		args315,
		responseCreateBeneficiaryTaxProfileAmendmentResult816,
		{
			path: '/api/v1/beneficiary_tax_profiles/{id}/amendments/create',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileAmendment': operation(
		'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileAmendment',
		'read',
		'Retrieve a Beneficiary Tax Profile Amendment',
		args316,
		responseCreateBeneficiaryTaxProfileAmendmentResult816,
		{
			path: '/api/v1/beneficiary_tax_profiles/{id}/amendments/{amendment_id}',
			method: 'GET',
			fields: { id: ['path', 'id'], amendment_id: ['path', 'amendment_id'] },
		},
	),
	'beneficiaryTaxStatements.retrieveBeneficiaryTaxStatement': operation(
		'beneficiaryTaxStatements.retrieveBeneficiaryTaxStatement',
		'read',
		'Retrieve a Beneficiary Tax Statement',
		args0,
		responseRetrieveBeneficiaryTaxStatementResult820,
		{
			path: '/api/v1/beneficiary_tax_statements/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'beneficiaryTaxStatements.listBeneficiaryTaxStatements': operation(
		'beneficiaryTaxStatements.listBeneficiaryTaxStatements',
		'read',
		'List all Beneficiary Tax Statements',
		args318,
		responseListBeneficiaryTaxStatementsResult821,
		{
			path: '/api/v1/beneficiary_tax_statements',
			method: 'GET',
			fields: {
				external_id: ['query', 'external_id'],
				status: ['query', 'status'],
				tax_year: ['query', 'tax_year'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'beneficiaryTaxStatements.submitTaxStatement': operation(
		'beneficiaryTaxStatements.submitTaxStatement',
		'destructive',
		'Submit a Beneficiary Tax Statement',
		args0,
		responseRetrieveBeneficiaryTaxStatementResult820,
		{
			path: '/api/v1/beneficiary_tax_statements/{id}/submit',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'payers.createPayer': operation(
		'payers.createPayer',
		'destructive',
		'Create a Payer',
		args320,
		responseCreatePayerResult823,
		{ path: '/api/v1/payers/create', method: 'POST', fields: {} },
	),
	'payers.retrievePayer': operation(
		'payers.retrievePayer',
		'read',
		'Retrieve a Payer',
		args0,
		responseCreatePayerResult823,
		{
			path: '/api/v1/payers/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'payers.listPayers': operation(
		'payers.listPayers',
		'read',
		'List all Payers',
		args322,
		responseListPayersResult824,
		{
			path: '/api/v1/payers',
			method: 'GET',
			fields: {
				entity_type: ['query', 'entity_type'],
				from_date: ['query', 'from_date'],
				name: ['query', 'name'],
				nick_name: ['query', 'nick_name'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_date: ['query', 'to_date'],
			},
		},
	),
	'payers.updatePayer': operation(
		'payers.updatePayer',
		'destructive',
		'Update an Existing Payer',
		args323,
		responseCreatePayerResult823,
		{
			path: '/api/v1/payers/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'payers.payersValidate': operation(
		'payers.payersValidate',
		'destructive',
		'Validate a Payer',
		args320,
		result161,
		{ path: '/api/v1/payers/validate', method: 'POST', fields: {} },
	),
	'payers.deletePayer': operation(
		'payers.deletePayer',
		'destructive',
		'Delete an Existing Payer',
		args0,
		result131,
		{
			path: '/api/v1/payers/{id}/delete',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'payers.payersSchema': operation(
		'payers.payersSchema',
		'destructive',
		'Retrieve the Payer Schema',
		args326,
		responseBeneficiariesSchemaResult775,
		{ path: '/api/v1/payers/schema', method: 'POST', fields: {} },
	),
	'transfers.createTransfer': operation(
		'transfers.createTransfer',
		'destructive',
		'Create a Transfer',
		args327,
		responseCreateTransferResult831,
		{ path: '/api/v1/transfers/create', method: 'POST', fields: {} },
	),
	'transfers.retrieveTransfer': operation(
		'transfers.retrieveTransfer',
		'read',
		'Retrieve a Transfer',
		args0,
		responseCreateTransferResult831,
		{
			path: '/api/v1/transfers/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'transfers.listTransfers': operation(
		'transfers.listTransfers',
		'read',
		'List all Transfers',
		args329,
		responseListTransfersResult832,
		{
			path: '/api/v1/transfers',
			method: 'GET',
			fields: {
				batch_transfer_id: ['query', 'batch_transfer_id'],
				beneficiary_id: ['query', 'beneficiary_id'],
				from_created_at: ['query', 'from_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				request_id: ['query', 'request_id'],
				short_reference_id: ['query', 'short_reference_id'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
				transfer_currency: ['query', 'transfer_currency'],
			},
		},
	),
	'transfers.confirmFunding': operation(
		'transfers.confirmFunding',
		'destructive',
		'Confirm Funding for a Transfer',
		args0,
		responseCreateTransferResult831,
		{
			path: '/api/v1/transfers/{id}/confirm_funding',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'transfers.transfersValidate': operation(
		'transfers.transfersValidate',
		'destructive',
		'Validate a Transfer',
		args331,
		result161,
		{ path: '/api/v1/transfers/validate', method: 'POST', fields: {} },
	),
	'transfers.transfersCancel': operation(
		'transfers.transfersCancel',
		'destructive',
		'Cancel a Transfer',
		args0,
		result161,
		{
			path: '/api/v1/transfers/{id}/cancel',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'reconciliation.listReconciliationBalances': operation(
		'reconciliation.listReconciliationBalances',
		'read',
		'List all Balances',
		args333,
		responseListReconciliationBalancesResult835,
		{
			path: '/api/v1/tc/balances',
			method: 'GET',
			fields: {
				client_request_id: ['query', 'client_request_id'],
				currency: ['query', 'currency'],
				from_posted_at: ['query', 'from_posted_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_posted_at: ['query', 'to_posted_at'],
				type: ['query', 'type'],
			},
		},
	),
	'reconciliation.tcBalancesRequests': operation(
		'reconciliation.tcBalancesRequests',
		'destructive',
		'Retrieve the Balances in Batch',
		args334,
		responseListReconciliationBalancesResult835,
		{
			path: '/api/v1/tc/balances/requests',
			method: 'POST',
			fields: { not_found_as_error: ['query', 'not_found_as_error'] },
		},
	),
	'reconciliation.listReconciliationTransactions': operation(
		'reconciliation.listReconciliationTransactions',
		'read',
		'List all Transactions',
		args335,
		responseListReconciliationTransactionsResult837,
		{
			path: '/api/v1/tc/transactions',
			method: 'GET',
			fields: {
				client_request_id: ['query', 'client_request_id'],
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
				type: ['query', 'type'],
			},
		},
	),
	'reconciliation.tcTransactionsRequests': operation(
		'reconciliation.tcTransactionsRequests',
		'destructive',
		'Retrieve the Transactions in Batch',
		args334,
		responseListReconciliationTransactionsResult837,
		{
			path: '/api/v1/tc/transactions/requests',
			method: 'POST',
			fields: { not_found_as_error: ['query', 'not_found_as_error'] },
		},
	),
	'fraudFeedbackIssuing.issuingFraudFeedback': operation(
		'fraudFeedbackIssuing.issuingFraudFeedback',
		'destructive',
		'Fraud Feedback (Issuing)',
		args337,
		responseIssuingFraudFeedbackResult839,
		{ path: '/api/v1/risk/issuing/fraud_feedback', method: 'POST', fields: {} },
	),
	'requestForInformationRfi.retrieveRequestForInformationRfi': operation(
		'requestForInformationRfi.retrieveRequestForInformationRfi',
		'read',
		'Retrieve an RFI',
		args0,
		responseRetrieveRequestForInformationRfiResult851,
		{
			path: '/api/v1/rfis/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'requestForInformationRfi.listRequestForInformationRfi': operation(
		'requestForInformationRfi.listRequestForInformationRfi',
		'read',
		'List all RFIs',
		args339,
		responseListRequestForInformationRfiResult852,
		{
			path: '/api/v1/rfis',
			method: 'GET',
			fields: {
				end_created_at: ['query', 'end_created_at'],
				from_created_at: ['query', 'from_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				statuses: ['query', 'statuses'],
				types: ['query', 'types'],
			},
		},
	),
	'requestForInformationRfi.respond': operation(
		'requestForInformationRfi.respond',
		'destructive',
		'Respond to an RFI',
		args340,
		responseRetrieveRequestForInformationRfiResult851,
		{
			path: '/api/v1/rfis/{id}/respond',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'riskReports.retrieveRiskReport': operation(
		'riskReports.retrieveRiskReport',
		'read',
		'Retrieve a risk report',
		args0,
		responseRetrieveRiskReportResult859,
		{
			path: '/api/v1/risk/risk_reports/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'riskReports.generateRiskReport': operation(
		'riskReports.generateRiskReport',
		'destructive',
		'Generate a risk report',
		args342,
		responseRetrieveRiskReportResult859,
		{ path: '/api/v1/risk/risk_reports/generate', method: 'POST', fields: {} },
	),
	'sellers.createSeller': operation(
		'sellers.createSeller',
		'destructive',
		'Create a Seller',
		args343,
		responseCreateSellerResult862,
		{ path: '/api/v1/sellers/create', method: 'POST', fields: {} },
	),
	'sellers.retrieveSeller': operation(
		'sellers.retrieveSeller',
		'read',
		'Retrieve a Seller',
		args0,
		responseRetrieveSellerResult864,
		{
			path: '/api/v1/sellers/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'sellers.sellersDeactivate': operation(
		'sellers.sellersDeactivate',
		'destructive',
		'Deactivate a Seller',
		args0,
		responseCreateSellerResult862,
		{
			path: '/api/v1/sellers/{id}/deactivate',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'watchlist.retrieveWatchlist': operation(
		'watchlist.retrieveWatchlist',
		'read',
		'Retrieve an Item',
		args346,
		responseRetrieveWatchlistResult865,
		{
			path: '/api/v1/risk/watchlist/{item_id}',
			method: 'GET',
			fields: { item_id: ['path', 'item_id'] },
		},
	),
	'watchlist.listWatchlist': operation(
		'watchlist.listWatchlist',
		'read',
		'List all Items',
		args347,
		responseListWatchlistResult866,
		{
			path: '/api/v1/risk/watchlist',
			method: 'GET',
			fields: {
				action: ['query', 'action'],
				from_created_at: ['query', 'from_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
				type: ['query', 'type'],
				value: ['query', 'value'],
			},
		},
	),
	'watchlist.updateWatchlist': operation(
		'watchlist.updateWatchlist',
		'destructive',
		'Update an Item',
		args348,
		responseRetrieveWatchlistResult865,
		{
			path: '/api/v1/risk/watchlist/{item_id}/update',
			method: 'POST',
			fields: { item_id: ['path', 'item_id'] },
		},
	),
	'watchlist.createWatchlist': operation(
		'watchlist.createWatchlist',
		'destructive',
		'Add an Item to the Watchlist',
		args349,
		responseRetrieveWatchlistResult865,
		{ path: '/api/v1/risk/watchlist/create', method: 'POST', fields: {} },
	),
	'accounts.createAccount': operation(
		'accounts.createAccount',
		'destructive',
		'Create an Account',
		args350,
		responseCreateAccountResult975,
		{ path: '/api/v1/accounts/create', method: 'POST', fields: {} },
	),
	'accounts.retrieveAccount': operation(
		'accounts.retrieveAccount',
		'read',
		'Retrieve an Account',
		args0,
		responseCreateAccountResult975,
		{
			path: '/api/v1/accounts/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'accounts.detail': operation(
		'accounts.detail',
		'read',
		'Retrieve Account Details',
		args186,
		responseCreateAccountResult975,
		{ path: '/api/v1/account', method: 'GET', fields: {} },
	),
	'accounts.listAccounts': operation(
		'accounts.listAccounts',
		'read',
		'List all Connected Accounts',
		args353,
		responseListAccountsResult989,
		{
			path: '/api/v1/accounts',
			method: 'GET',
			fields: {
				account_status: ['query', 'account_status'],
				from_created_at: ['query', 'from_created_at'],
				identifier: ['query', 'identifier'],
				metadata: ['query', 'metadata'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'accounts.updateAccount': operation(
		'accounts.updateAccount',
		'destructive',
		'Update a Connected Account',
		args354,
		responseCreateAccountResult975,
		{
			path: '/api/v1/accounts/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'accounts.accountsSubmit': operation(
		'accounts.accountsSubmit',
		'destructive',
		'Submit an Account for Activation',
		args0,
		responseCreateAccountResult975,
		{
			path: '/api/v1/accounts/{id}/submit',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'accounts.agreeTermsAndConditions': operation(
		'accounts.agreeTermsAndConditions',
		'destructive',
		'Agree To Terms and Conditions',
		args356,
		responseCreateAccountResult975,
		{
			path: '/api/v1/accounts/{id}/terms_and_conditions/agree',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'accounts.accountsSuspend': operation(
		'accounts.accountsSuspend',
		'destructive',
		'Suspend an Account',
		args357,
		result357,
		{
			path: '/api/v1/accounts/{id}/suspend',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'accounts.reactivate': operation(
		'accounts.reactivate',
		'destructive',
		'Reactivate an Account',
		args357,
		result357,
		{
			path: '/api/v1/accounts/{id}/reactivate',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'accounts.createAmendment': operation(
		'accounts.createAmendment',
		'destructive',
		'Create an Account Amendment',
		args359,
		responseCreateAmendmentResult994,
		{ path: '/api/v1/account/amendments/create', method: 'POST', fields: {} },
	),
	'accounts.retrieveAmendment': operation(
		'accounts.retrieveAmendment',
		'read',
		'Retrieve an Account Amendment',
		args360,
		responseCreateAmendmentResult994,
		{
			path: '/api/v1/account/amendments/{amendment_id}',
			method: 'GET',
			fields: { amendment_id: ['path', 'amendment_id'] },
		},
	),
	'accounts.retrieveWalletInfo': operation(
		'accounts.retrieveWalletInfo',
		'read',
		'Retrieve Account Wallet Information',
		args186,
		result361,
		{ path: '/api/v1/account/wallet_info', method: 'GET', fields: {} },
	),
	'charges.createCharge': operation(
		'charges.createCharge',
		'destructive',
		'Create a Charge',
		args362,
		responseCreateChargeResult996,
		{ path: '/api/v1/charges/create', method: 'POST', fields: {} },
	),
	'charges.retrieveCharge': operation(
		'charges.retrieveCharge',
		'read',
		'Retrieve a Charge',
		args0,
		responseCreateChargeResult996,
		{
			path: '/api/v1/charges/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'charges.listCharges': operation(
		'charges.listCharges',
		'read',
		'List all Charges',
		args364,
		responseListChargesResult997,
		{
			path: '/api/v1/charges',
			method: 'GET',
			fields: {
				currency: ['query', 'currency'],
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				request_id: ['query', 'request_id'],
				source: ['query', 'source'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'connectedAccountTransfers.createConnectedAccountTransfer': operation(
		'connectedAccountTransfers.createConnectedAccountTransfer',
		'destructive',
		'Create a Connected Account Transfer',
		args365,
		responseCreateConnectedAccountTransferResult1007,
		{
			path: '/api/v1/connected_account_transfers/create',
			method: 'POST',
			fields: {},
		},
	),
	'connectedAccountTransfers.retrieveConnectedAccountTransfer': operation(
		'connectedAccountTransfers.retrieveConnectedAccountTransfer',
		'read',
		'Retrieve a Connected Account Transfer',
		args0,
		responseCreateConnectedAccountTransferResult1007,
		{
			path: '/api/v1/connected_account_transfers/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'connectedAccountTransfers.listConnectedAccountTransfers': operation(
		'connectedAccountTransfers.listConnectedAccountTransfers',
		'read',
		'List all Connected Account Transfers',
		args367,
		responseListConnectedAccountTransfersResult1008,
		{
			path: '/api/v1/connected_account_transfers',
			method: 'GET',
			fields: {
				currency: ['query', 'currency'],
				destination: ['query', 'destination'],
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				request_id: ['query', 'request_id'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'hostedFlows.createHostedFlow': operation(
		'hostedFlows.createHostedFlow',
		'destructive',
		'Create a Flow',
		args368,
		responseCreateHostedFlowResult1010,
		{ path: '/api/v1/hosted_flows/create', method: 'POST', fields: {} },
	),
	'hostedFlows.retrieveHostedFlow': operation(
		'hostedFlows.retrieveHostedFlow',
		'read',
		'Retrieve a Flow',
		args0,
		responseCreateHostedFlowResult1010,
		{
			path: '/api/v1/hosted_flows/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'hostedFlows.hostedFlowsAuthorize': operation(
		'hostedFlows.hostedFlowsAuthorize',
		'destructive',
		'Authorize a Flow',
		args370,
		responseHostedFlowsAuthorizeResult1011,
		{
			path: '/api/v1/hosted_flows/{id}/authorize',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'invitationLinks.createInvitationLink': operation(
		'invitationLinks.createInvitationLink',
		'destructive',
		'Create an Account Invitation Link',
		args371,
		responseCreateInvitationLinkResult1018,
		{
			path: '/api/v1/accounts/invitation_links/create',
			method: 'POST',
			fields: {},
		},
	),
	'invitationLinks.retrieveInvitationLink': operation(
		'invitationLinks.retrieveInvitationLink',
		'read',
		'Retrieve an Account Invitation Link',
		args0,
		responseCreateInvitationLinkResult1018,
		{
			path: '/api/v1/accounts/invitation_links/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'offboardings.createOffboarding': operation(
		'offboardings.createOffboarding',
		'destructive',
		'Create an Offboarding',
		args373,
		responseCreateOffboardingResult1020,
		{
			path: '/api/v1/accounts/{account_id}/offboardings/create',
			method: 'POST',
			fields: { account_id: ['path', 'account_id'] },
		},
	),
	'offboardings.retrieveOffboarding': operation(
		'offboardings.retrieveOffboarding',
		'read',
		'Retrieve an Offboarding',
		args374,
		responseCreateOffboardingResult1020,
		{
			path: '/api/v1/accounts/{account_id}/offboardings/{id}',
			method: 'GET',
			fields: { account_id: ['path', 'account_id'], id: ['path', 'id'] },
		},
	),
	'offboardings.listOffboarding': operation(
		'offboardings.listOffboarding',
		'read',
		'List all Offboardings',
		args375,
		responseListOffboardingResult1021,
		{
			path: '/api/v1/accounts/{account_id}/offboardings',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				from_created_at: ['query', 'from_created_at'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'platformLiquidityPrograms.retrievePlatformLiquidityProgram': operation(
		'platformLiquidityPrograms.retrievePlatformLiquidityProgram',
		'read',
		'Retrieve a Program',
		args0,
		responseRetrievePlatformLiquidityProgramResult1024,
		{
			path: '/api/v1/platform_liquidity_programs/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'platformLiquidityPrograms.deposit': operation(
		'platformLiquidityPrograms.deposit',
		'destructive',
		'Deposit Funds Into a Program',
		args377,
		responseRetrievePlatformLiquidityProgramResult1024,
		{
			path: '/api/v1/platform_liquidity_programs/{id}/deposit',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'platformLiquidityPrograms.withdraw': operation(
		'platformLiquidityPrograms.withdraw',
		'destructive',
		'Withdraw Funds From a Program',
		args377,
		responseRetrievePlatformLiquidityProgramResult1024,
		{
			path: '/api/v1/platform_liquidity_programs/{id}/withdraw',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'platformLiquidityPrograms.createProgramSpendingAccount': operation(
		'platformLiquidityPrograms.createProgramSpendingAccount',
		'destructive',
		'Create a Program Spending Account',
		args379,
		responseCreateProgramSpendingAccountResult1026,
		{
			path: '/api/v1/platform_liquidity_programs/{id}/program_spending_accounts/create',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'platformLiquidityPrograms.retrieveProgramSpendingAccounts': operation(
		'platformLiquidityPrograms.retrieveProgramSpendingAccounts',
		'read',
		'Retrieve a Program Spending Account',
		args380,
		responseRetrieveProgramSpendingAccountsResult1028,
		{
			path: '/api/v1/platform_liquidity_programs/{id}/program_spending_accounts/{spending_account_id}',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				spending_account_id: ['path', 'spending_account_id'],
			},
		},
	),
	'platformLiquidityPrograms.listProgramSpendingAccounts': operation(
		'platformLiquidityPrograms.listProgramSpendingAccounts',
		'read',
		'List all Program Spending Accounts',
		args381,
		responseListProgramSpendingAccountsResult1029,
		{
			path: '/api/v1/platform_liquidity_programs/{id}/program_spending_accounts',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'platformLiquidityPrograms.programSpendingAccountsAdjustLimits': operation(
		'platformLiquidityPrograms.programSpendingAccountsAdjustLimits',
		'destructive',
		'Adjust Program Spending Account Limits',
		args382,
		responseRetrieveProgramSpendingAccountsResult1028,
		{
			path: '/api/v1/platform_liquidity_programs/{id}/program_spending_accounts/{spending_account_id}/adjust_limits',
			method: 'POST',
			fields: {
				id: ['path', 'id'],
				spending_account_id: ['path', 'spending_account_id'],
			},
		},
	),
	'platformLiquidityPrograms.platformLiquidityProgramsListTransactions':
		operation(
			'platformLiquidityPrograms.platformLiquidityProgramsListTransactions',
			'read',
			'List all Program Transactions',
			args383,
			responsePlatformLiquidityProgramsListTransactionsResult1033,
			{
				path: '/api/v1/platform_liquidity_programs/{id}/transactions',
				method: 'GET',
				fields: {
					connected_account_id: ['query', 'connected_account_id'],
					currency: ['query', 'currency'],
					from_post_at: ['query', 'from_post_at'],
					id: ['path', 'id'],
					page: ['query', 'page'],
					page_size: ['query', 'page_size'],
					to_post_at: ['query', 'to_post_at'],
				},
			},
		),
	'platformReports.createPlatformReport': operation(
		'platformReports.createPlatformReport',
		'destructive',
		'Create a Platform Report',
		args384,
		result384,
		{ path: '/api/v1/platform_reports/create', method: 'POST', fields: {} },
	),
	'platformReports.retrievePlatformReport': operation(
		'platformReports.retrievePlatformReport',
		'read',
		'Retrieve a Platform Report',
		args0,
		responseRetrievePlatformReportResult1036,
		{
			path: '/api/v1/platform_reports/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'pspSettlementDeposits.listPspSettlementDeposits': operation(
		'pspSettlementDeposits.listPspSettlementDeposits',
		'read',
		'List all PSP Settlement Deposits',
		args386,
		responseListPspSettlementDepositsResult1040,
		{
			path: '/api/v1/psp_settlement_deposits',
			method: 'GET',
			fields: {
				deposit_id: ['query', 'deposit_id'],
				from_deposited_at: ['query', 'from_deposited_at'],
				global_account_id: ['query', 'global_account_id'],
				holding_account_id: ['query', 'holding_account_id'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				status: ['query', 'status'],
				to_deposited_at: ['query', 'to_deposited_at'],
			},
		},
	),
	'pspSettlementIntents.createPspSettlementIntent': operation(
		'pspSettlementIntents.createPspSettlementIntent',
		'destructive',
		'Create a PSP Settlement Intent',
		args387,
		responseCreatePspSettlementIntentResult1043,
		{
			path: '/api/v1/psp_settlement_intents/create',
			method: 'POST',
			fields: {},
		},
	),
	'pspSettlementIntents.retrievePspSettlementIntent': operation(
		'pspSettlementIntents.retrievePspSettlementIntent',
		'read',
		'Retrieve a PSP Settlement Intent',
		args0,
		responseCreatePspSettlementIntentResult1043,
		{
			path: '/api/v1/psp_settlement_intents/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'pspSettlementIntents.listPspSettlementIntents': operation(
		'pspSettlementIntents.listPspSettlementIntents',
		'read',
		'List all PSP Settlement Intents',
		args389,
		responseListPspSettlementIntentsResult1044,
		{
			path: '/api/v1/psp_settlement_intents',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				global_account_id: ['query', 'global_account_id'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				settlement_reference: ['query', 'settlement_reference'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'pspSettlementIntents.updatePspSettlementIntent': operation(
		'pspSettlementIntents.updatePspSettlementIntent',
		'destructive',
		'Update a PSP Settlement Intent',
		args390,
		responseCreatePspSettlementIntentResult1043,
		{
			path: '/api/v1/psp_settlement_intents/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'pspSettlementIntents.pspSettlementIntentsSubmit': operation(
		'pspSettlementIntents.pspSettlementIntentsSubmit',
		'destructive',
		'Submit a PSP Settlement Intent',
		args0,
		responseCreatePspSettlementIntentResult1043,
		{
			path: '/api/v1/psp_settlement_intents/{id}/submit',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'pspSettlementIntents.pspSettlementIntentsCancel': operation(
		'pspSettlementIntents.pspSettlementIntentsCancel',
		'destructive',
		'Cancel a PSP Settlement Intent',
		args0,
		responseCreatePspSettlementIntentResult1043,
		{
			path: '/api/v1/psp_settlement_intents/{id}/cancel',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'pspSettlementSplits.retrievePspSettlementSplit': operation(
		'pspSettlementSplits.retrievePspSettlementSplit',
		'read',
		'Retrieve a PSP Settlement Split',
		args0,
		responseRetrievePspSettlementSplitResult1046,
		{
			path: '/api/v1/psp_settlement_splits/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'pspSettlementSplits.listPspSettlementSplits': operation(
		'pspSettlementSplits.listPspSettlementSplits',
		'read',
		'List all PSP Settlement Splits',
		args394,
		responseListPspSettlementSplitsResult1047,
		{
			path: '/api/v1/psp_settlement_splits',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				global_account_id: ['query', 'global_account_id'],
				holding_account_id: ['query', 'holding_account_id'],
				identifier: ['query', 'identifier'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				psp_settlement_intent_id: ['query', 'psp_settlement_intent_id'],
				settlement_type: ['query', 'settlement_type'],
				status: ['query', 'status'],
				target_account_id: ['query', 'target_account_id'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'pspSettlementSplits.splitPspSettlementIntent': operation(
		'pspSettlementSplits.splitPspSettlementIntent',
		'destructive',
		'Split a PSP Settlement Intent',
		args395,
		responseSplitPspSettlementIntentResult1050,
		{
			path: '/api/v1/psp_settlement_intents/{psp_settlement_intent_id}/split',
			method: 'POST',
			fields: {
				psp_settlement_intent_id: ['path', 'psp_settlement_intent_id'],
			},
		},
	),
	'pspSettlementSplits.pspSettlementSplitsRelease': operation(
		'pspSettlementSplits.pspSettlementSplitsRelease',
		'destructive',
		'Release a PSP Settlement Split',
		args396,
		responseRetrievePspSettlementSplitResult1046,
		{
			path: '/api/v1/psp_settlement_splits/{id}/release',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'pspSettlementSplits.pspSettlementSplitsCancel': operation(
		'pspSettlementSplits.pspSettlementSplitsCancel',
		'destructive',
		'Cancel a PSP Settlement Split',
		args0,
		responseRetrievePspSettlementSplitResult1046,
		{
			path: '/api/v1/psp_settlement_splits/{id}/cancel',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'scaleSettlements.settlementReportsPrepare': operation(
		'scaleSettlements.settlementReportsPrepare',
		'destructive',
		'Create a Batch Report',
		args398,
		responseSettlementReportsPrepareResult1051,
		{ path: '/api/v1/settlement_reports/prepare', method: 'POST', fields: {} },
	),
	'activityLog.listSecurityAuditLogs': operation(
		'activityLog.listSecurityAuditLogs',
		'read',
		'Security Audit Logs',
		args399,
		responseListSecurityAuditLogsResult1054,
		{
			path: '/api/v1/audit_log/security_audit_logs',
			method: 'GET',
			fields: {
				end_event_time: ['query', 'end_event_time'],
				from_event_time: ['query', 'from_event_time'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'bills.createBill': operation(
		'bills.createBill',
		'destructive',
		'Create a Bill',
		args400,
		responseCreateBillResult1065,
		{ path: '/api/v1/spend/bills/create', method: 'POST', fields: {} },
	),
	'bills.retrieveBill': operation(
		'bills.retrieveBill',
		'read',
		'Retrieve a Bill',
		args0,
		responseCreateBillResult1065,
		{
			path: '/api/v1/spend/bills/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'bills.listBills': operation(
		'bills.listBills',
		'read',
		'List all Bills',
		args402,
		responseListBillsResult1066,
		{
			path: '/api/v1/spend/bills',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				from_updated_at: ['query', 'from_updated_at'],
				to_updated_at: ['query', 'to_updated_at'],
				status: ['query', 'status'],
				sync_status: ['query', 'sync_status'],
				legal_entity_id: ['query', 'legal_entity_id'],
				purchase_order_id: ['query', 'purchase_order_id'],
			},
		},
	),
	'bills.markBillAsPaid': operation(
		'bills.markBillAsPaid',
		'destructive',
		'Mark Bill As Paid',
		args0,
		responseCreateBillResult1065,
		{
			path: '/api/v1/spend/bills/{id}/mark_as_paid',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'bills.syncBills': operation(
		'bills.syncBills',
		'destructive',
		'Update Bill Sync Status',
		args404,
		responseCreateBillResult1065,
		{
			path: '/api/v1/spend/bills/{id}/sync',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'expenses.addExpenseLineItems': operation(
		'expenses.addExpenseLineItems',
		'destructive',
		'Add Expense Line Items',
		args405,
		responseAddExpenseLineItemsResult1075,
		{
			path: '/api/v1/spend/expenses/{id}/add_line_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'expenses.deleteExpenseLineItems': operation(
		'expenses.deleteExpenseLineItems',
		'destructive',
		'Delete Expense Line Items',
		args406,
		responseAddExpenseLineItemsResult1075,
		{
			path: '/api/v1/spend/expenses/{id}/delete_line_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'expenses.updateExpense': operation(
		'expenses.updateExpense',
		'destructive',
		'Update an Expense',
		args407,
		responseAddExpenseLineItemsResult1075,
		{
			path: '/api/v1/spend/expenses/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'expenses.updateExpenseLineItems': operation(
		'expenses.updateExpenseLineItems',
		'destructive',
		'Update Expense Line Items',
		args408,
		responseAddExpenseLineItemsResult1075,
		{
			path: '/api/v1/spend/expenses/{id}/update_line_items',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'expenses.retrieveExpense': operation(
		'expenses.retrieveExpense',
		'read',
		'Retrieve an Expense',
		args0,
		responseAddExpenseLineItemsResult1075,
		{
			path: '/api/v1/spend/expenses/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'expenses.listExpenses': operation(
		'expenses.listExpenses',
		'read',
		'List all Expenses',
		args410,
		responseListExpensesResult1083,
		{
			path: '/api/v1/spend/expenses',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				status: ['query', 'status'],
				card_transaction: ['query', 'card_transaction'],
				card_type: ['query', 'card_type'],
				sync_status: ['query', 'sync_status'],
				legal_entity_id: ['query', 'legal_entity_id'],
			},
		},
	),
	'expenses.syncExpenses': operation(
		'expenses.syncExpenses',
		'destructive',
		'Update Expense Sync Status',
		args411,
		responseAddExpenseLineItemsResult1075,
		{
			path: '/api/v1/spend/expenses/{id}/sync',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'purchaseOrders.createPurchaseOrder': operation(
		'purchaseOrders.createPurchaseOrder',
		'destructive',
		'Create a Purchase Order',
		args412,
		responseCreatePurchaseOrderResult1095,
		{
			path: '/api/v1/spend/purchase_orders/create',
			method: 'POST',
			fields: {},
		},
	),
	'purchaseOrders.retrievePurchaseOrder': operation(
		'purchaseOrders.retrievePurchaseOrder',
		'read',
		'Retrieve a Purchase Order',
		args0,
		responseCreatePurchaseOrderResult1095,
		{
			path: '/api/v1/spend/purchase_orders/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'purchaseOrders.listPurchaseOrders': operation(
		'purchaseOrders.listPurchaseOrders',
		'read',
		'List all Purchase Orders',
		args414,
		responseListPurchaseOrdersResult1096,
		{
			path: '/api/v1/spend/purchase_orders',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				from_updated_at: ['query', 'from_updated_at'],
				to_updated_at: ['query', 'to_updated_at'],
				status: ['query', 'status'],
				sync_status: ['query', 'sync_status'],
				legal_entity_id: ['query', 'legal_entity_id'],
				external_id: ['query', 'external_id'],
			},
		},
	),
	'purchaseOrders.syncPurchaseOrders': operation(
		'purchaseOrders.syncPurchaseOrders',
		'destructive',
		'Update Purchase Order Sync Status',
		args404,
		responseCreatePurchaseOrderResult1095,
		{
			path: '/api/v1/spend/purchase_orders/{id}/sync',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'reimbursements.retrieveReimbursement': operation(
		'reimbursements.retrieveReimbursement',
		'read',
		'Retrieve a Reimbursement',
		args416,
		responseRetrieveReimbursementResult1098,
		{
			path: '/api/v1/spend/reimbursement_reports/{id}/reimbursements/{reimbursement_id}',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				reimbursement_id: ['path', 'reimbursement_id'],
			},
		},
	),
	'reimbursements.retrieveReimbursementReports': operation(
		'reimbursements.retrieveReimbursementReports',
		'read',
		'Retrieve a Reimbursement Report',
		args0,
		responseRetrieveReimbursementReportsResult1100,
		{
			path: '/api/v1/spend/reimbursement_reports/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'reimbursements.retrieveTransfers': operation(
		'reimbursements.retrieveTransfers',
		'read',
		'Retrieve a Reimbursement Report Transfer',
		args418,
		responseRetrieveTransfersResult1101,
		{
			path: '/api/v1/spend/reimbursement_reports/{id}/transfers/{transfer_id}',
			method: 'GET',
			fields: { id: ['path', 'id'], transfer_id: ['path', 'transfer_id'] },
		},
	),
	'reimbursements.listReimbursements': operation(
		'reimbursements.listReimbursements',
		'read',
		'List all Reimbursements',
		args419,
		responseListReimbursementsResult1102,
		{
			path: '/api/v1/spend/reimbursement_reports/{id}/reimbursements',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
			},
		},
	),
	'reimbursements.listReimbursementReports': operation(
		'reimbursements.listReimbursementReports',
		'read',
		'List all Reimbursement Reports',
		args420,
		responseListReimbursementReportsResult1103,
		{
			path: '/api/v1/spend/reimbursement_reports',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				from_updated_at: ['query', 'from_updated_at'],
				to_updated_at: ['query', 'to_updated_at'],
				status: ['query', 'status'],
				sync_status: ['query', 'sync_status'],
				legal_entity_id: ['query', 'legal_entity_id'],
				approver: ['query', 'approver'],
			},
		},
	),
	'reimbursements.spendReimbursementReportsSync': operation(
		'reimbursements.spendReimbursementReportsSync',
		'destructive',
		'Update Reimbursement Report Sync Status',
		args421,
		responseRetrieveReimbursementReportsResult1100,
		{
			path: '/api/v1/spend/reimbursement_reports/{id}/sync',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'reimbursements.spendReimbursementReportsTransfersSync': operation(
		'reimbursements.spendReimbursementReportsTransfersSync',
		'destructive',
		'Update Reimbursement Report Transfer Sync Status',
		args422,
		responseRetrieveTransfersResult1101,
		{
			path: '/api/v1/spend/reimbursement_reports/{id}/transfers/{transfer_id}/sync',
			method: 'POST',
			fields: { id: ['path', 'id'], transfer_id: ['path', 'transfer_id'] },
		},
	),
	'reimbursements.spendReimbursementReportsMarkAsPaid': operation(
		'reimbursements.spendReimbursementReportsMarkAsPaid',
		'destructive',
		'Mark Reimbursement Report As Paid',
		args0,
		responseRetrieveReimbursementReportsResult1100,
		{
			path: '/api/v1/spend/reimbursement_reports/{id}/mark_as_paid',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'vendors.createVendor': operation(
		'vendors.createVendor',
		'destructive',
		'Create a Vendor',
		args424,
		responseCreateVendorResult1108,
		{ path: '/api/v1/spend/vendors/create', method: 'POST', fields: {} },
	),
	'vendors.retrieveVendor': operation(
		'vendors.retrieveVendor',
		'read',
		'Retrieve a Vendor',
		args0,
		responseCreateVendorResult1108,
		{
			path: '/api/v1/spend/vendors/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'vendors.listVendors': operation(
		'vendors.listVendors',
		'read',
		'List all Vendors',
		args426,
		responseListVendorsResult1109,
		{
			path: '/api/v1/spend/vendors',
			method: 'GET',
			fields: {
				page: ['query', 'page'],
				page_size: ['query', 'page_size'],
				from_created_at: ['query', 'from_created_at'],
				to_created_at: ['query', 'to_created_at'],
				from_updated_at: ['query', 'from_updated_at'],
				to_updated_at: ['query', 'to_updated_at'],
				status: ['query', 'status'],
				sync_status: ['query', 'sync_status'],
				legal_entity_id: ['query', 'legal_entity_id'],
				external_id: ['query', 'external_id'],
			},
		},
	),
	'vendors.syncVendors': operation(
		'vendors.syncVendors',
		'destructive',
		'Update Vendor Sync Status',
		args404,
		responseCreateVendorResult1108,
		{
			path: '/api/v1/spend/vendors/{id}/sync',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'connectedStores.retrieveConnectedStore': operation(
		'connectedStores.retrieveConnectedStore',
		'read',
		'Retrieve a Connected Store',
		args0,
		responseRetrieveConnectedStoreResult1110,
		{
			path: '/api/v1/ecosystem/connected_stores/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'connectedStores.listConnectedStores': operation(
		'connectedStores.listConnectedStores',
		'read',
		'List all Connected Stores',
		args22,
		responseListConnectedStoresResult1111,
		{
			path: '/api/v1/ecosystem/connected_stores',
			method: 'GET',
			fields: {
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'referenceData.listIndustryCategories': operation(
		'referenceData.listIndustryCategories',
		'read',
		'Industry Categories',
		args186,
		result430,
		{
			path: '/api/v1/reference/industry_categories',
			method: 'GET',
			fields: {},
		},
	),
	'referenceData.listInvalidConversionDates': operation(
		'referenceData.listInvalidConversionDates',
		'read',
		'Invalid Conversion Dates',
		args431,
		responseListInvalidConversionDatesResult1117,
		{
			path: '/api/v1/reference/invalid_conversion_dates',
			method: 'GET',
			fields: { currency_pair: ['query', 'currency_pair'] },
		},
	),
	'referenceData.listSupportedCurrencies': operation(
		'referenceData.listSupportedCurrencies',
		'read',
		'Supported Currencies',
		args186,
		result432,
		{
			path: '/api/v1/reference/supported_currencies',
			method: 'GET',
			fields: {},
		},
	),
	'referenceData.retrieveExpiringQuota': operation(
		'referenceData.retrieveExpiringQuota',
		'read',
		'Retrieve the Expiring Transfer or Deposit Limit',
		args433,
		responseRetrieveExpiringQuotaResult1119,
		{
			path: '/api/v1/reference/order_items/expiring_quota',
			method: 'GET',
			fields: { type: ['query', 'type'] },
		},
	),
	'referenceData.retrieveQuota': operation(
		'referenceData.retrieveQuota',
		'read',
		'Retrieve the Transfer or Deposit Limit',
		args433,
		responseRetrieveQuotaResult1120,
		{
			path: '/api/v1/reference/order_items/quota',
			method: 'GET',
			fields: { type: ['query', 'type'] },
		},
	),
	'referenceData.uploadOrderItems': operation(
		'referenceData.uploadOrderItems',
		'destructive',
		'Increase Transfer or Deposit Limit',
		args435,
		result161,
		{
			path: '/api/v1/reference/order_items/upload',
			method: 'POST',
			fields: {
				allow_partial_success: ['query', 'allow_partial_success'],
				types: ['query', 'types'],
			},
		},
	),
	'conversion.createConversion': operation(
		'conversion.createConversion',
		'destructive',
		'Create a Conversion',
		args436,
		responseCreateConversionResult1127,
		{ path: '/api/v1/fx/conversions/create', method: 'POST', fields: {} },
	),
	'conversion.retrieveConversion': operation(
		'conversion.retrieveConversion',
		'read',
		'Retrieve a Conversion',
		args437,
		responseCreateConversionResult1127,
		{
			path: '/api/v1/fx/conversions/{conversion_id}',
			method: 'GET',
			fields: { conversion_id: ['path', 'conversion_id'] },
		},
	),
	'conversion.listConversion': operation(
		'conversion.listConversion',
		'read',
		'List all Conversions',
		args438,
		responseListConversionResult1128,
		{
			path: '/api/v1/fx/conversions',
			method: 'GET',
			fields: {
				buy_currency: ['query', 'buy_currency'],
				from_created_at: ['query', 'from_created_at'],
				page_num: ['query', 'page_num'],
				page_size: ['query', 'page_size'],
				request_id: ['query', 'request_id'],
				sell_currency: ['query', 'sell_currency'],
				status: ['query', 'status'],
				to_created_at: ['query', 'to_created_at'],
			},
		},
	),
	'conversionAmendments.createConversionAmendment': operation(
		'conversionAmendments.createConversionAmendment',
		'destructive',
		'Create an Amendment',
		args439,
		responseCreateConversionAmendmentResult1131,
		{
			path: '/api/v1/fx/conversion_amendments/create',
			method: 'POST',
			fields: {},
		},
	),
	'conversionAmendments.retrieveConversionAmendment': operation(
		'conversionAmendments.retrieveConversionAmendment',
		'read',
		'Retrieve an Amendment',
		args440,
		responseCreateConversionAmendmentResult1131,
		{
			path: '/api/v1/fx/conversion_amendments/{conversion_amendment_id}',
			method: 'GET',
			fields: { conversion_amendment_id: ['path', 'conversion_amendment_id'] },
		},
	),
	'conversionAmendments.listConversionAmendments': operation(
		'conversionAmendments.listConversionAmendments',
		'read',
		'List all Amendments',
		args441,
		responseListConversionAmendmentsResult1132,
		{
			path: '/api/v1/fx/conversion_amendments',
			method: 'GET',
			fields: { conversion_id: ['query', 'conversion_id'] },
		},
	),
	'conversionAmendments.conversionAmendmentsQuote': operation(
		'conversionAmendments.conversionAmendmentsQuote',
		'destructive',
		'Create an Amendment Quote',
		args439,
		responseConversionAmendmentsQuoteResult1133,
		{
			path: '/api/v1/fx/conversion_amendments/quote',
			method: 'POST',
			fields: {},
		},
	),
	'quotes.createQuote': operation(
		'quotes.createQuote',
		'destructive',
		'Create a Quote',
		args443,
		responseCreateQuoteResult1135,
		{ path: '/api/v1/fx/quotes/create', method: 'POST', fields: {} },
	),
	'quotes.retrieveQuote': operation(
		'quotes.retrieveQuote',
		'read',
		'Retrieve a Quote',
		args444,
		responseCreateQuoteResult1135,
		{
			path: '/api/v1/fx/quotes/{quote_id}',
			method: 'GET',
			fields: { quote_id: ['path', 'quote_id'] },
		},
	),
	'rates.retrieveCurrent': operation(
		'rates.retrieveCurrent',
		'read',
		'Retrieve a Current Rate',
		args445,
		responseRetrieveCurrentResult1136,
		{
			path: '/api/v1/fx/rates/current',
			method: 'GET',
			fields: {
				buy_amount: ['query', 'buy_amount'],
				buy_currency: ['query', 'buy_currency'],
				conversion_date: ['query', 'conversion_date'],
				sell_amount: ['query', 'sell_amount'],
				sell_currency: ['query', 'sell_currency'],
			},
		},
	),
	'webhooks.createWebhook': operation(
		'webhooks.createWebhook',
		'destructive',
		'Create a Webhook',
		args446,
		createdWebhook,
		{ path: '/api/v1/webhooks/create', method: 'POST', fields: {} },
	),
	'webhooks.retrieveWebhook': operation(
		'webhooks.retrieveWebhook',
		'read',
		'Retrieve a Webhook',
		args0,
		responseCreateWebhookResult1138,
		{
			path: '/api/v1/webhooks/{id}',
			method: 'GET',
			fields: { id: ['path', 'id'] },
		},
	),
	'webhooks.listWebhooks': operation(
		'webhooks.listWebhooks',
		'read',
		'List all Webhooks',
		args448,
		responseListWebhooksResult1139,
		{
			path: '/api/v1/webhooks',
			method: 'GET',
			fields: { page_size: ['query', 'page_size'], page: ['query', 'page'] },
		},
	),
	'webhooks.updateWebhook': operation(
		'webhooks.updateWebhook',
		'destructive',
		'Update a Webhook',
		args449,
		responseCreateWebhookResult1138,
		{
			path: '/api/v1/webhooks/{id}/update',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
	'webhooks.deleteWebhook': operation(
		'webhooks.deleteWebhook',
		'destructive',
		'Delete a Webhook',
		args0,
		result205,
		{
			path: '/api/v1/webhooks/{id}/delete',
			method: 'POST',
			fields: { id: ['path', 'id'] },
		},
	),
} as const;
export const airwallexEndpoints: {
	accountCapability: {
		retrieveAccountCapability: Operations['accountCapability.retrieveAccountCapability']['endpoint'];
		apply: Operations['accountCapability.apply']['endpoint'];
		enable: Operations['accountCapability.enable']['endpoint'];
		listFundingLimits: Operations['accountCapability.listFundingLimits']['endpoint'];
	};
	accountingFieldValues: {
		createAccountingFieldValue: Operations['accountingFieldValues.createAccountingFieldValue']['endpoint'];
		retrieveAccountingFieldValue: Operations['accountingFieldValues.retrieveAccountingFieldValue']['endpoint'];
		listAccountingFieldValues: Operations['accountingFieldValues.listAccountingFieldValues']['endpoint'];
		updateAccountingFieldValue: Operations['accountingFieldValues.updateAccountingFieldValue']['endpoint'];
	};
	accountingFields: {
		createAccountingField: Operations['accountingFields.createAccountingField']['endpoint'];
		retrieveAccountingField: Operations['accountingFields.retrieveAccountingField']['endpoint'];
		listAccountingFields: Operations['accountingFields.listAccountingFields']['endpoint'];
		updateAccountingField: Operations['accountingFields.updateAccountingField']['endpoint'];
	};
	generalLedgerAccounts: {
		createGlaccount: Operations['generalLedgerAccounts.createGlaccount']['endpoint'];
		retrieveGlaccount: Operations['generalLedgerAccounts.retrieveGlaccount']['endpoint'];
		listGlaccounts: Operations['generalLedgerAccounts.listGlaccounts']['endpoint'];
		updateGlaccount: Operations['generalLedgerAccounts.updateGlaccount']['endpoint'];
	};
	taxCodes: {
		createTaxCode: Operations['taxCodes.createTaxCode']['endpoint'];
		retrieveTaxCode: Operations['taxCodes.retrieveTaxCode']['endpoint'];
		listTaxCodes: Operations['taxCodes.listTaxCodes']['endpoint'];
		updateTaxCode: Operations['taxCodes.updateTaxCode']['endpoint'];
	};
	autoPayments: {
		createAutoPayment: Operations['autoPayments.createAutoPayment']['endpoint'];
		retrieveAutoPayment: Operations['autoPayments.retrieveAutoPayment']['endpoint'];
		listAutoPayments: Operations['autoPayments.listAutoPayments']['endpoint'];
		updateAutoPayment: Operations['autoPayments.updateAutoPayment']['endpoint'];
		enableAutoPayments: Operations['autoPayments.enableAutoPayments']['endpoint'];
		disableAutoPayments: Operations['autoPayments.disableAutoPayments']['endpoint'];
		listTask: Operations['autoPayments.listTask']['endpoint'];
	};
	billingCheckouts: {
		createBillingCheckout: Operations['billingCheckouts.createBillingCheckout']['endpoint'];
		retrieveBillingCheckout: Operations['billingCheckouts.retrieveBillingCheckout']['endpoint'];
		listBillingCheckouts: Operations['billingCheckouts.listBillingCheckouts']['endpoint'];
		updateBillingCheckout: Operations['billingCheckouts.updateBillingCheckout']['endpoint'];
		billingCheckoutsCancel: Operations['billingCheckouts.billingCheckoutsCancel']['endpoint'];
	};
	billingCustomers: {
		createBillingCustomer: Operations['billingCustomers.createBillingCustomer']['endpoint'];
		retrieveBillingCustomer: Operations['billingCustomers.retrieveBillingCustomer']['endpoint'];
		listBillingCustomerBankTransferInstructions: Operations['billingCustomers.listBillingCustomerBankTransferInstructions']['endpoint'];
		listBillingCustomers: Operations['billingCustomers.listBillingCustomers']['endpoint'];
		updateBillingCustomer: Operations['billingCustomers.updateBillingCustomer']['endpoint'];
	};
	billingTransactions: {
		retrieveBillingTransaction: Operations['billingTransactions.retrieveBillingTransaction']['endpoint'];
		listBillingTransactions: Operations['billingTransactions.listBillingTransactions']['endpoint'];
	};
	coupons: {
		createCoupon: Operations['coupons.createCoupon']['endpoint'];
		retrieveCoupon: Operations['coupons.retrieveCoupon']['endpoint'];
		listCoupons: Operations['coupons.listCoupons']['endpoint'];
		updateCoupon: Operations['coupons.updateCoupon']['endpoint'];
	};
	creditBalances: {
		retrieveCreditBalance: Operations['creditBalances.retrieveCreditBalance']['endpoint'];
	};
	creditGrants: {
		createCreditGrant: Operations['creditGrants.createCreditGrant']['endpoint'];
		retrieveCreditGrant: Operations['creditGrants.retrieveCreditGrant']['endpoint'];
		listCreditGrants: Operations['creditGrants.listCreditGrants']['endpoint'];
		creditGrantsCancel: Operations['creditGrants.creditGrantsCancel']['endpoint'];
	};
	creditNotes: {
		createCreditNote: Operations['creditNotes.createCreditNote']['endpoint'];
		retrieveCreditNote: Operations['creditNotes.retrieveCreditNote']['endpoint'];
		listCreditNotes: Operations['creditNotes.listCreditNotes']['endpoint'];
		updateCreditNote: Operations['creditNotes.updateCreditNote']['endpoint'];
		creditNotesPreview: Operations['creditNotes.creditNotesPreview']['endpoint'];
		creditNotesFinalize: Operations['creditNotes.creditNotesFinalize']['endpoint'];
		deleteCreditNote: Operations['creditNotes.deleteCreditNote']['endpoint'];
		creditNotesVoid: Operations['creditNotes.creditNotesVoid']['endpoint'];
		creditNotesAddLineItems: Operations['creditNotes.creditNotesAddLineItems']['endpoint'];
		creditNotesRetrieveLineItem: Operations['creditNotes.creditNotesRetrieveLineItem']['endpoint'];
		creditNotesListLineItems: Operations['creditNotes.creditNotesListLineItems']['endpoint'];
		creditNotesUpdateLineItems: Operations['creditNotes.creditNotesUpdateLineItems']['endpoint'];
		creditNotesDeleteLineItems: Operations['creditNotes.creditNotesDeleteLineItems']['endpoint'];
	};
	creditTransactions: {
		createCreditTransaction: Operations['creditTransactions.createCreditTransaction']['endpoint'];
		retrieveCreditTransaction: Operations['creditTransactions.retrieveCreditTransaction']['endpoint'];
		listCreditTransactions: Operations['creditTransactions.listCreditTransactions']['endpoint'];
	};
	creditUnits: {
		createCreditUnit: Operations['creditUnits.createCreditUnit']['endpoint'];
		retrieveCreditUnit: Operations['creditUnits.retrieveCreditUnit']['endpoint'];
		listCreditUnits: Operations['creditUnits.listCreditUnits']['endpoint'];
		updateCreditUnit: Operations['creditUnits.updateCreditUnit']['endpoint'];
	};
	entitlements: {
		createEntitlement: Operations['entitlements.createEntitlement']['endpoint'];
		retrieveEntitlement: Operations['entitlements.retrieveEntitlement']['endpoint'];
		listEntitlements: Operations['entitlements.listEntitlements']['endpoint'];
		updateEntitlement: Operations['entitlements.updateEntitlement']['endpoint'];
	};
	invoices: {
		createInvoice: Operations['invoices.createInvoice']['endpoint'];
		retrieveInvoice: Operations['invoices.retrieveInvoice']['endpoint'];
		listInvoices: Operations['invoices.listInvoices']['endpoint'];
		updateInvoice: Operations['invoices.updateInvoice']['endpoint'];
		invoicesPreview: Operations['invoices.invoicesPreview']['endpoint'];
		invoicesFinalize: Operations['invoices.invoicesFinalize']['endpoint'];
		markAsPaid: Operations['invoices.markAsPaid']['endpoint'];
		payInvoice: Operations['invoices.payInvoice']['endpoint'];
		deleteInvoice: Operations['invoices.deleteInvoice']['endpoint'];
		invoicesVoid: Operations['invoices.invoicesVoid']['endpoint'];
		invoicesAddLineItems: Operations['invoices.invoicesAddLineItems']['endpoint'];
		invoicesRetrieveLineItem: Operations['invoices.invoicesRetrieveLineItem']['endpoint'];
		invoicesListLineItems: Operations['invoices.invoicesListLineItems']['endpoint'];
		invoicesUpdateLineItems: Operations['invoices.invoicesUpdateLineItems']['endpoint'];
		invoicesDeleteLineItems: Operations['invoices.invoicesDeleteLineItems']['endpoint'];
		retrieveLineItemGroups: Operations['invoices.retrieveLineItemGroups']['endpoint'];
		listLineItemGroups: Operations['invoices.listLineItemGroups']['endpoint'];
	};
	meters: {
		createMeter: Operations['meters.createMeter']['endpoint'];
		retrieveMeter: Operations['meters.retrieveMeter']['endpoint'];
		listMeters: Operations['meters.listMeters']['endpoint'];
		updateMeter: Operations['meters.updateMeter']['endpoint'];
		restore: Operations['meters.restore']['endpoint'];
		archive: Operations['meters.archive']['endpoint'];
		listSummaries: Operations['meters.listSummaries']['endpoint'];
	};
	paymentSources: {
		createPaymentSource: Operations['paymentSources.createPaymentSource']['endpoint'];
		retrievePaymentSource: Operations['paymentSources.retrievePaymentSource']['endpoint'];
		listPaymentSources: Operations['paymentSources.listPaymentSources']['endpoint'];
	};
	prices: {
		createPrice: Operations['prices.createPrice']['endpoint'];
		retrievePrice: Operations['prices.retrievePrice']['endpoint'];
		listPrices: Operations['prices.listPrices']['endpoint'];
		updatePrice: Operations['prices.updatePrice']['endpoint'];
	};
	products: {
		createProduct: Operations['products.createProduct']['endpoint'];
		retrieveProduct: Operations['products.retrieveProduct']['endpoint'];
		listProducts: Operations['products.listProducts']['endpoint'];
		updateProduct: Operations['products.updateProduct']['endpoint'];
	};
	rateCards: {
		createRateCard: Operations['rateCards.createRateCard']['endpoint'];
		retrieveRateCard: Operations['rateCards.retrieveRateCard']['endpoint'];
		listRateCards: Operations['rateCards.listRateCards']['endpoint'];
		updateRateCard: Operations['rateCards.updateRateCard']['endpoint'];
		createRateCardVersion: Operations['rateCards.createRateCardVersion']['endpoint'];
		retrieveRateCardVersion: Operations['rateCards.retrieveRateCardVersion']['endpoint'];
		listRateCardVersions: Operations['rateCards.listRateCardVersions']['endpoint'];
		retrieveRateCardVersionItem: Operations['rateCards.retrieveRateCardVersionItem']['endpoint'];
		listRateCardVersionItems: Operations['rateCards.listRateCardVersionItems']['endpoint'];
	};
	subscriptions: {
		createSubscription: Operations['subscriptions.createSubscription']['endpoint'];
		retrieveSubscription: Operations['subscriptions.retrieveSubscription']['endpoint'];
		listSubscriptions: Operations['subscriptions.listSubscriptions']['endpoint'];
		updateSubscription: Operations['subscriptions.updateSubscription']['endpoint'];
		subscriptionsCancel: Operations['subscriptions.subscriptionsCancel']['endpoint'];
		retrieveItem: Operations['subscriptions.retrieveItem']['endpoint'];
		subscriptionsListItems: Operations['subscriptions.subscriptionsListItems']['endpoint'];
	};
	usageEvents: { ingest: Operations['usageEvents.ingest']['endpoint'] };
	balances: {
		listCurrent: Operations['balances.listCurrent']['endpoint'];
		listHistory: Operations['balances.listHistory']['endpoint'];
	};
	deposits: {
		createDeposit: Operations['deposits.createDeposit']['endpoint'];
		retrieveDeposit: Operations['deposits.retrieveDeposit']['endpoint'];
		listDeposits: Operations['deposits.listDeposits']['endpoint'];
	};
	directDebits: {
		retrieveDirectDebit: Operations['directDebits.retrieveDirectDebit']['endpoint'];
		listDirectDebits: Operations['directDebits.listDirectDebits']['endpoint'];
		directDebitsCancel: Operations['directDebits.directDebitsCancel']['endpoint'];
	};
	financialReports: {
		createFinancialReport: Operations['financialReports.createFinancialReport']['endpoint'];
		retrieveFinancialReport: Operations['financialReports.retrieveFinancialReport']['endpoint'];
		listFinancialReports: Operations['financialReports.listFinancialReports']['endpoint'];
	};
	financialTransactions: {
		retrieveFinancialTransaction: Operations['financialTransactions.retrieveFinancialTransaction']['endpoint'];
		listFinancialTransactions: Operations['financialTransactions.listFinancialTransactions']['endpoint'];
	};
	globalAccounts: {
		createGlobalAccount: Operations['globalAccounts.createGlobalAccount']['endpoint'];
		retrieveGlobalAccount: Operations['globalAccounts.retrieveGlobalAccount']['endpoint'];
		listGlobalAccount: Operations['globalAccounts.listGlobalAccount']['endpoint'];
		updateGlobalAccount: Operations['globalAccounts.updateGlobalAccount']['endpoint'];
		close: Operations['globalAccounts.close']['endpoint'];
		aliasesCreate: Operations['globalAccounts.aliasesCreate']['endpoint'];
		retrieveAliases: Operations['globalAccounts.retrieveAliases']['endpoint'];
		listAliases: Operations['globalAccounts.listAliases']['endpoint'];
		aliasesInitiatePort: Operations['globalAccounts.aliasesInitiatePort']['endpoint'];
		aliasesSubmitVerificationCode: Operations['globalAccounts.aliasesSubmitVerificationCode']['endpoint'];
		aliasesRequestNewVerificationCode: Operations['globalAccounts.aliasesRequestNewVerificationCode']['endpoint'];
		aliasesCancel: Operations['globalAccounts.aliasesCancel']['endpoint'];
		globalAccountRetrieveMandate: Operations['globalAccounts.globalAccountRetrieveMandate']['endpoint'];
		listMandates: Operations['globalAccounts.listMandates']['endpoint'];
		mandatesCancel: Operations['globalAccounts.mandatesCancel']['endpoint'];
		globalAccountListTransactions: Operations['globalAccounts.globalAccountListTransactions']['endpoint'];
	};
	linkedAccounts: {
		createLinkedAccount: Operations['linkedAccounts.createLinkedAccount']['endpoint'];
		retrieveLinkedAccount: Operations['linkedAccounts.retrieveLinkedAccount']['endpoint'];
		listLinkedAccounts: Operations['linkedAccounts.listLinkedAccounts']['endpoint'];
		auth: Operations['linkedAccounts.auth']['endpoint'];
		linkedAccountsRefresh: Operations['linkedAccounts.linkedAccountsRefresh']['endpoint'];
		verifyMicrodeposits: Operations['linkedAccounts.verifyMicrodeposits']['endpoint'];
		listBalances: Operations['linkedAccounts.listBalances']['endpoint'];
		linkedAccountsSuspend: Operations['linkedAccounts.linkedAccountsSuspend']['endpoint'];
		linkedAccountsConfirm: Operations['linkedAccounts.linkedAccountsConfirm']['endpoint'];
		completeAuth: Operations['linkedAccounts.completeAuth']['endpoint'];
		linkedAccountsRetrieveMandate: Operations['linkedAccounts.linkedAccountsRetrieveMandate']['endpoint'];
		updateMandate: Operations['linkedAccounts.updateMandate']['endpoint'];
	};
	settlements: {
		retrieveSettlement: Operations['settlements.retrieveSettlement']['endpoint'];
		listSettlement: Operations['settlements.listSettlement']['endpoint'];
		listReport: Operations['settlements.listReport']['endpoint'];
	};
	cardProfiles: {
		retrieveCardProfile: Operations['cardProfiles.retrieveCardProfile']['endpoint'];
		listCardProfiles: Operations['cardProfiles.listCardProfiles']['endpoint'];
	};
	cardTransactionEvents: {
		retrieveCardTransactionEvent: Operations['cardTransactionEvents.retrieveCardTransactionEvent']['endpoint'];
		listCardTransactionEvents: Operations['cardTransactionEvents.listCardTransactionEvents']['endpoint'];
	};
	cardTransactionLifecycles: {
		retrieveLifecycles: Operations['cardTransactionLifecycles.retrieveLifecycles']['endpoint'];
		listLifecycles: Operations['cardTransactionLifecycles.listLifecycles']['endpoint'];
	};
	cardTransactions: {
		retrieveCardTransaction: Operations['cardTransactions.retrieveCardTransaction']['endpoint'];
		listCardTransactions: Operations['cardTransactions.listCardTransactions']['endpoint'];
	};
	cardholders: {
		createCardholder: Operations['cardholders.createCardholder']['endpoint'];
		retrieveCardholder: Operations['cardholders.retrieveCardholder']['endpoint'];
		listCardholders: Operations['cardholders.listCardholders']['endpoint'];
		updateCardholder: Operations['cardholders.updateCardholder']['endpoint'];
		deleteCardholder: Operations['cardholders.deleteCardholder']['endpoint'];
	};
	cards: {
		createCard: Operations['cards.createCard']['endpoint'];
		retrieveCard: Operations['cards.retrieveCard']['endpoint'];
		listCards: Operations['cards.listCards']['endpoint'];
		updateCard: Operations['cards.updateCard']['endpoint'];
		listLimits: Operations['cards.listLimits']['endpoint'];
	};
	config: {
		listConfig: Operations['config.listConfig']['endpoint'];
		updateConfig: Operations['config.updateConfig']['endpoint'];
		retrieveReservePlan: Operations['config.retrieveReservePlan']['endpoint'];
		listPaymentMethodTypes: Operations['config.listPaymentMethodTypes']['endpoint'];
		listBanks: Operations['config.listBanks']['endpoint'];
		listApplepayRegisteredDomains: Operations['config.listApplepayRegisteredDomains']['endpoint'];
		applepayRegisteredDomainsAddItems: Operations['config.applepayRegisteredDomainsAddItems']['endpoint'];
		applepayRegisteredDomainsRemoveItems: Operations['config.applepayRegisteredDomainsRemoveItems']['endpoint'];
		listConvertibleShopperCurrencies: Operations['config.listConvertibleShopperCurrencies']['endpoint'];
	};
	merchantBrands: {
		retrieveMerchantBrand: Operations['merchantBrands.retrieveMerchantBrand']['endpoint'];
		listMerchantBrands: Operations['merchantBrands.listMerchantBrands']['endpoint'];
	};
	transactionDisputes: {
		createTransactionDispute: Operations['transactionDisputes.createTransactionDispute']['endpoint'];
		retrieveTransactionDispute: Operations['transactionDisputes.retrieveTransactionDispute']['endpoint'];
		listTransactionDisputes: Operations['transactionDisputes.listTransactionDisputes']['endpoint'];
		updateTransactionDispute: Operations['transactionDisputes.updateTransactionDispute']['endpoint'];
		transactionDisputesSubmit: Operations['transactionDisputes.transactionDisputesSubmit']['endpoint'];
		transactionDisputesCancel: Operations['transactionDisputes.transactionDisputesCancel']['endpoint'];
	};
	borrower: {
		createBorrower: Operations['borrower.createBorrower']['endpoint'];
		listBorrower: Operations['borrower.listBorrower']['endpoint'];
		retrieveBorrower: Operations['borrower.retrieveBorrower']['endpoint'];
		updateBorrower: Operations['borrower.updateBorrower']['endpoint'];
	};
	lender: { retrieveLender: Operations['lender.retrieveLender']['endpoint'] };
	businesses: {
		listBusinesses: Operations['businesses.listBusinesses']['endpoint'];
		retrieveBusiness: Operations['businesses.retrieveBusiness']['endpoint'];
	};
	userFieldValues: {
		listUserFieldValues: Operations['userFieldValues.listUserFieldValues']['endpoint'];
		retrieveUserFieldValue: Operations['userFieldValues.retrieveUserFieldValue']['endpoint'];
		deleteUserFieldValue: Operations['userFieldValues.deleteUserFieldValue']['endpoint'];
		updateUserFieldValue: Operations['userFieldValues.updateUserFieldValue']['endpoint'];
		createUserFieldValue: Operations['userFieldValues.createUserFieldValue']['endpoint'];
	};
	users: {
		listUsers: Operations['users.listUsers']['endpoint'];
		retrieveUser: Operations['users.retrieveUser']['endpoint'];
		cancelUserInvitation: Operations['users.cancelUserInvitation']['endpoint'];
		resendUserInvitation: Operations['users.resendUserInvitation']['endpoint'];
		suspendUser: Operations['users.suspendUser']['endpoint'];
		unsuspendUser: Operations['users.unsuspendUser']['endpoint'];
		updateUser: Operations['users.updateUser']['endpoint'];
		sendUserInvitation: Operations['users.sendUserInvitation']['endpoint'];
	};
	conversionQuotes: {
		createConversionQuote: Operations['conversionQuotes.createConversionQuote']['endpoint'];
		retrieveConversionQuote: Operations['conversionQuotes.retrieveConversionQuote']['endpoint'];
	};
	customerBalanceTransactions: {
		retrieveCustomerBalanceTransaction: Operations['customerBalanceTransactions.retrieveCustomerBalanceTransaction']['endpoint'];
	};
	customers: {
		createCustomer: Operations['customers.createCustomer']['endpoint'];
		retrieveCustomer: Operations['customers.retrieveCustomer']['endpoint'];
		listCustomers: Operations['customers.listCustomers']['endpoint'];
		updateCustomer: Operations['customers.updateCustomer']['endpoint'];
	};
	customsDeclarations: {
		createCustomsDeclaration: Operations['customsDeclarations.createCustomsDeclaration']['endpoint'];
		retrieveCustomsDeclaration: Operations['customsDeclarations.retrieveCustomsDeclaration']['endpoint'];
		updateCustomsDeclaration: Operations['customsDeclarations.updateCustomsDeclaration']['endpoint'];
		redeclare: Operations['customsDeclarations.redeclare']['endpoint'];
	};
	fundsSplitReversals: {
		createFundsSplitReversal: Operations['fundsSplitReversals.createFundsSplitReversal']['endpoint'];
		retrieveFundsSplitReversal: Operations['fundsSplitReversals.retrieveFundsSplitReversal']['endpoint'];
		listFundsSplitReversals: Operations['fundsSplitReversals.listFundsSplitReversals']['endpoint'];
	};
	fundsSplits: {
		createFundsSplit: Operations['fundsSplits.createFundsSplit']['endpoint'];
		retrieveFundsSplit: Operations['fundsSplits.retrieveFundsSplit']['endpoint'];
		listFundsSplits: Operations['fundsSplits.listFundsSplits']['endpoint'];
		fundsSplitsRelease: Operations['fundsSplits.fundsSplitsRelease']['endpoint'];
	};
	paymentAttempts: {
		retrievePaymentAttempt: Operations['paymentAttempts.retrievePaymentAttempt']['endpoint'];
		listPaymentAttempts: Operations['paymentAttempts.listPaymentAttempts']['endpoint'];
	};
	paymentConsents: {
		createPaymentConsent: Operations['paymentConsents.createPaymentConsent']['endpoint'];
		retrievePaymentConsent: Operations['paymentConsents.retrievePaymentConsent']['endpoint'];
		listPaymentConsents: Operations['paymentConsents.listPaymentConsents']['endpoint'];
		updatePaymentConsent: Operations['paymentConsents.updatePaymentConsent']['endpoint'];
		verify: Operations['paymentConsents.verify']['endpoint'];
		verifyContinue: Operations['paymentConsents.verifyContinue']['endpoint'];
		paymentConsentsDisable: Operations['paymentConsents.paymentConsentsDisable']['endpoint'];
	};
	paymentDisputes: {
		retrievePaymentDispute: Operations['paymentDisputes.retrievePaymentDispute']['endpoint'];
		listPaymentDisputes: Operations['paymentDisputes.listPaymentDisputes']['endpoint'];
		updatePaymentDispute: Operations['paymentDisputes.updatePaymentDispute']['endpoint'];
		accept: Operations['paymentDisputes.accept']['endpoint'];
		challenge: Operations['paymentDisputes.challenge']['endpoint'];
		listRelatedPaymentIntents: Operations['paymentDisputes.listRelatedPaymentIntents']['endpoint'];
	};
	paymentIntents: {
		createPaymentIntent: Operations['paymentIntents.createPaymentIntent']['endpoint'];
		retrievePaymentIntent: Operations['paymentIntents.retrievePaymentIntent']['endpoint'];
		listPaymentIntents: Operations['paymentIntents.listPaymentIntents']['endpoint'];
		updatePaymentIntent: Operations['paymentIntents.updatePaymentIntent']['endpoint'];
		paymentIntentsConfirm: Operations['paymentIntents.paymentIntentsConfirm']['endpoint'];
		capture: Operations['paymentIntents.capture']['endpoint'];
		confirmContinue: Operations['paymentIntents.confirmContinue']['endpoint'];
		incrementAuthorization: Operations['paymentIntents.incrementAuthorization']['endpoint'];
		paymentIntentsCancel: Operations['paymentIntents.paymentIntentsCancel']['endpoint'];
	};
	paymentLinks: {
		createPaymentLink: Operations['paymentLinks.createPaymentLink']['endpoint'];
		retrievePaymentLink: Operations['paymentLinks.retrievePaymentLink']['endpoint'];
		listPaymentLinks: Operations['paymentLinks.listPaymentLinks']['endpoint'];
		updatePaymentLink: Operations['paymentLinks.updatePaymentLink']['endpoint'];
		notifyShopper: Operations['paymentLinks.notifyShopper']['endpoint'];
		paymentLinksActivate: Operations['paymentLinks.paymentLinksActivate']['endpoint'];
		paymentLinksDeactivate: Operations['paymentLinks.paymentLinksDeactivate']['endpoint'];
	};
	paymentMethods: {
		createPaymentMethod: Operations['paymentMethods.createPaymentMethod']['endpoint'];
		retrievePaymentMethod: Operations['paymentMethods.retrievePaymentMethod']['endpoint'];
		listPaymentMethods: Operations['paymentMethods.listPaymentMethods']['endpoint'];
		updatePaymentMethod: Operations['paymentMethods.updatePaymentMethod']['endpoint'];
		paymentMethodsDisable: Operations['paymentMethods.paymentMethodsDisable']['endpoint'];
	};
	refunds: {
		createRefund: Operations['refunds.createRefund']['endpoint'];
		retrieveRefund: Operations['refunds.retrieveRefund']['endpoint'];
		listRefunds: Operations['refunds.listRefunds']['endpoint'];
	};
	settlementRecords: {
		listSettlementRecords: Operations['settlementRecords.listSettlementRecords']['endpoint'];
	};
	terminals: {
		createTerminal: Operations['terminals.createTerminal']['endpoint'];
		retrieveTerminal: Operations['terminals.retrieveTerminal']['endpoint'];
		listTerminals: Operations['terminals.listTerminals']['endpoint'];
		updateTerminal: Operations['terminals.updateTerminal']['endpoint'];
		terminalsActivate: Operations['terminals.terminalsActivate']['endpoint'];
		processPaymentIntent: Operations['terminals.processPaymentIntent']['endpoint'];
		terminalsDeactivate: Operations['terminals.terminalsDeactivate']['endpoint'];
		terminate: Operations['terminals.terminate']['endpoint'];
		cancelCurrentOperation: Operations['terminals.cancelCurrentOperation']['endpoint'];
	};
	batchTransfers: {
		createBatchTransfer: Operations['batchTransfers.createBatchTransfer']['endpoint'];
		retrieveBatchTransfer: Operations['batchTransfers.retrieveBatchTransfer']['endpoint'];
		listBatchTransfers: Operations['batchTransfers.listBatchTransfers']['endpoint'];
		addItems: Operations['batchTransfers.addItems']['endpoint'];
		batchTransfersQuote: Operations['batchTransfers.batchTransfersQuote']['endpoint'];
		batchTransfersSubmit: Operations['batchTransfers.batchTransfersSubmit']['endpoint'];
		deleteBatchTransfer: Operations['batchTransfers.deleteBatchTransfer']['endpoint'];
		deleteItems: Operations['batchTransfers.deleteItems']['endpoint'];
		batchTransfersListItems: Operations['batchTransfers.batchTransfersListItems']['endpoint'];
	};
	beneficiaries: {
		createBeneficiary: Operations['beneficiaries.createBeneficiary']['endpoint'];
		retrieveBeneficiary: Operations['beneficiaries.retrieveBeneficiary']['endpoint'];
		listBeneficiaries: Operations['beneficiaries.listBeneficiaries']['endpoint'];
		updateBeneficiary: Operations['beneficiaries.updateBeneficiary']['endpoint'];
		beneficiariesValidate: Operations['beneficiaries.beneficiariesValidate']['endpoint'];
		verifyAccount: Operations['beneficiaries.verifyAccount']['endpoint'];
		deleteBeneficiary: Operations['beneficiaries.deleteBeneficiary']['endpoint'];
		generateApiSchemas: Operations['beneficiaries.generateApiSchemas']['endpoint'];
		generateFormSchemas: Operations['beneficiaries.generateFormSchemas']['endpoint'];
		beneficiariesSchema: Operations['beneficiaries.beneficiariesSchema']['endpoint'];
		listSupportedFinancialInstitutions: Operations['beneficiaries.listSupportedFinancialInstitutions']['endpoint'];
	};
	beneficiaryTaxProfiles: {
		createBeneficiaryTaxProfile: Operations['beneficiaryTaxProfiles.createBeneficiaryTaxProfile']['endpoint'];
		retrieveBeneficiaryTaxProfile: Operations['beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfile']['endpoint'];
		listBeneficiaryTaxProfiles: Operations['beneficiaryTaxProfiles.listBeneficiaryTaxProfiles']['endpoint'];
		retrieveBeneficiaryTaxProfileVersion: Operations['beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileVersion']['endpoint'];
		listBeneficiaryTaxProfileVersions: Operations['beneficiaryTaxProfiles.listBeneficiaryTaxProfileVersions']['endpoint'];
		createBeneficiaryTaxProfileAmendment: Operations['beneficiaryTaxProfiles.createBeneficiaryTaxProfileAmendment']['endpoint'];
		retrieveBeneficiaryTaxProfileAmendment: Operations['beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileAmendment']['endpoint'];
	};
	beneficiaryTaxStatements: {
		retrieveBeneficiaryTaxStatement: Operations['beneficiaryTaxStatements.retrieveBeneficiaryTaxStatement']['endpoint'];
		listBeneficiaryTaxStatements: Operations['beneficiaryTaxStatements.listBeneficiaryTaxStatements']['endpoint'];
		submitTaxStatement: Operations['beneficiaryTaxStatements.submitTaxStatement']['endpoint'];
	};
	payers: {
		createPayer: Operations['payers.createPayer']['endpoint'];
		retrievePayer: Operations['payers.retrievePayer']['endpoint'];
		listPayers: Operations['payers.listPayers']['endpoint'];
		updatePayer: Operations['payers.updatePayer']['endpoint'];
		payersValidate: Operations['payers.payersValidate']['endpoint'];
		deletePayer: Operations['payers.deletePayer']['endpoint'];
		payersSchema: Operations['payers.payersSchema']['endpoint'];
	};
	transfers: {
		createTransfer: Operations['transfers.createTransfer']['endpoint'];
		retrieveTransfer: Operations['transfers.retrieveTransfer']['endpoint'];
		listTransfers: Operations['transfers.listTransfers']['endpoint'];
		confirmFunding: Operations['transfers.confirmFunding']['endpoint'];
		transfersValidate: Operations['transfers.transfersValidate']['endpoint'];
		transfersCancel: Operations['transfers.transfersCancel']['endpoint'];
	};
	reconciliation: {
		listReconciliationBalances: Operations['reconciliation.listReconciliationBalances']['endpoint'];
		tcBalancesRequests: Operations['reconciliation.tcBalancesRequests']['endpoint'];
		listReconciliationTransactions: Operations['reconciliation.listReconciliationTransactions']['endpoint'];
		tcTransactionsRequests: Operations['reconciliation.tcTransactionsRequests']['endpoint'];
	};
	fraudFeedbackIssuing: {
		issuingFraudFeedback: Operations['fraudFeedbackIssuing.issuingFraudFeedback']['endpoint'];
	};
	requestForInformationRfi: {
		retrieveRequestForInformationRfi: Operations['requestForInformationRfi.retrieveRequestForInformationRfi']['endpoint'];
		listRequestForInformationRfi: Operations['requestForInformationRfi.listRequestForInformationRfi']['endpoint'];
		respond: Operations['requestForInformationRfi.respond']['endpoint'];
	};
	riskReports: {
		retrieveRiskReport: Operations['riskReports.retrieveRiskReport']['endpoint'];
		generateRiskReport: Operations['riskReports.generateRiskReport']['endpoint'];
	};
	sellers: {
		createSeller: Operations['sellers.createSeller']['endpoint'];
		retrieveSeller: Operations['sellers.retrieveSeller']['endpoint'];
		sellersDeactivate: Operations['sellers.sellersDeactivate']['endpoint'];
	};
	watchlist: {
		retrieveWatchlist: Operations['watchlist.retrieveWatchlist']['endpoint'];
		listWatchlist: Operations['watchlist.listWatchlist']['endpoint'];
		updateWatchlist: Operations['watchlist.updateWatchlist']['endpoint'];
		createWatchlist: Operations['watchlist.createWatchlist']['endpoint'];
	};
	accounts: {
		createAccount: Operations['accounts.createAccount']['endpoint'];
		retrieveAccount: Operations['accounts.retrieveAccount']['endpoint'];
		detail: Operations['accounts.detail']['endpoint'];
		listAccounts: Operations['accounts.listAccounts']['endpoint'];
		updateAccount: Operations['accounts.updateAccount']['endpoint'];
		accountsSubmit: Operations['accounts.accountsSubmit']['endpoint'];
		agreeTermsAndConditions: Operations['accounts.agreeTermsAndConditions']['endpoint'];
		accountsSuspend: Operations['accounts.accountsSuspend']['endpoint'];
		reactivate: Operations['accounts.reactivate']['endpoint'];
		createAmendment: Operations['accounts.createAmendment']['endpoint'];
		retrieveAmendment: Operations['accounts.retrieveAmendment']['endpoint'];
		retrieveWalletInfo: Operations['accounts.retrieveWalletInfo']['endpoint'];
	};
	charges: {
		createCharge: Operations['charges.createCharge']['endpoint'];
		retrieveCharge: Operations['charges.retrieveCharge']['endpoint'];
		listCharges: Operations['charges.listCharges']['endpoint'];
	};
	connectedAccountTransfers: {
		createConnectedAccountTransfer: Operations['connectedAccountTransfers.createConnectedAccountTransfer']['endpoint'];
		retrieveConnectedAccountTransfer: Operations['connectedAccountTransfers.retrieveConnectedAccountTransfer']['endpoint'];
		listConnectedAccountTransfers: Operations['connectedAccountTransfers.listConnectedAccountTransfers']['endpoint'];
	};
	hostedFlows: {
		createHostedFlow: Operations['hostedFlows.createHostedFlow']['endpoint'];
		retrieveHostedFlow: Operations['hostedFlows.retrieveHostedFlow']['endpoint'];
		hostedFlowsAuthorize: Operations['hostedFlows.hostedFlowsAuthorize']['endpoint'];
	};
	invitationLinks: {
		createInvitationLink: Operations['invitationLinks.createInvitationLink']['endpoint'];
		retrieveInvitationLink: Operations['invitationLinks.retrieveInvitationLink']['endpoint'];
	};
	offboardings: {
		createOffboarding: Operations['offboardings.createOffboarding']['endpoint'];
		retrieveOffboarding: Operations['offboardings.retrieveOffboarding']['endpoint'];
		listOffboarding: Operations['offboardings.listOffboarding']['endpoint'];
	};
	platformLiquidityPrograms: {
		retrievePlatformLiquidityProgram: Operations['platformLiquidityPrograms.retrievePlatformLiquidityProgram']['endpoint'];
		deposit: Operations['platformLiquidityPrograms.deposit']['endpoint'];
		withdraw: Operations['platformLiquidityPrograms.withdraw']['endpoint'];
		createProgramSpendingAccount: Operations['platformLiquidityPrograms.createProgramSpendingAccount']['endpoint'];
		retrieveProgramSpendingAccounts: Operations['platformLiquidityPrograms.retrieveProgramSpendingAccounts']['endpoint'];
		listProgramSpendingAccounts: Operations['platformLiquidityPrograms.listProgramSpendingAccounts']['endpoint'];
		programSpendingAccountsAdjustLimits: Operations['platformLiquidityPrograms.programSpendingAccountsAdjustLimits']['endpoint'];
		platformLiquidityProgramsListTransactions: Operations['platformLiquidityPrograms.platformLiquidityProgramsListTransactions']['endpoint'];
	};
	platformReports: {
		createPlatformReport: Operations['platformReports.createPlatformReport']['endpoint'];
		retrievePlatformReport: Operations['platformReports.retrievePlatformReport']['endpoint'];
	};
	pspSettlementDeposits: {
		listPspSettlementDeposits: Operations['pspSettlementDeposits.listPspSettlementDeposits']['endpoint'];
	};
	pspSettlementIntents: {
		createPspSettlementIntent: Operations['pspSettlementIntents.createPspSettlementIntent']['endpoint'];
		retrievePspSettlementIntent: Operations['pspSettlementIntents.retrievePspSettlementIntent']['endpoint'];
		listPspSettlementIntents: Operations['pspSettlementIntents.listPspSettlementIntents']['endpoint'];
		updatePspSettlementIntent: Operations['pspSettlementIntents.updatePspSettlementIntent']['endpoint'];
		pspSettlementIntentsSubmit: Operations['pspSettlementIntents.pspSettlementIntentsSubmit']['endpoint'];
		pspSettlementIntentsCancel: Operations['pspSettlementIntents.pspSettlementIntentsCancel']['endpoint'];
	};
	pspSettlementSplits: {
		retrievePspSettlementSplit: Operations['pspSettlementSplits.retrievePspSettlementSplit']['endpoint'];
		listPspSettlementSplits: Operations['pspSettlementSplits.listPspSettlementSplits']['endpoint'];
		splitPspSettlementIntent: Operations['pspSettlementSplits.splitPspSettlementIntent']['endpoint'];
		pspSettlementSplitsRelease: Operations['pspSettlementSplits.pspSettlementSplitsRelease']['endpoint'];
		pspSettlementSplitsCancel: Operations['pspSettlementSplits.pspSettlementSplitsCancel']['endpoint'];
	};
	scaleSettlements: {
		settlementReportsPrepare: Operations['scaleSettlements.settlementReportsPrepare']['endpoint'];
	};
	activityLog: {
		listSecurityAuditLogs: Operations['activityLog.listSecurityAuditLogs']['endpoint'];
	};
	bills: {
		createBill: Operations['bills.createBill']['endpoint'];
		retrieveBill: Operations['bills.retrieveBill']['endpoint'];
		listBills: Operations['bills.listBills']['endpoint'];
		markBillAsPaid: Operations['bills.markBillAsPaid']['endpoint'];
		syncBills: Operations['bills.syncBills']['endpoint'];
	};
	expenses: {
		addExpenseLineItems: Operations['expenses.addExpenseLineItems']['endpoint'];
		deleteExpenseLineItems: Operations['expenses.deleteExpenseLineItems']['endpoint'];
		updateExpense: Operations['expenses.updateExpense']['endpoint'];
		updateExpenseLineItems: Operations['expenses.updateExpenseLineItems']['endpoint'];
		retrieveExpense: Operations['expenses.retrieveExpense']['endpoint'];
		listExpenses: Operations['expenses.listExpenses']['endpoint'];
		syncExpenses: Operations['expenses.syncExpenses']['endpoint'];
	};
	purchaseOrders: {
		createPurchaseOrder: Operations['purchaseOrders.createPurchaseOrder']['endpoint'];
		retrievePurchaseOrder: Operations['purchaseOrders.retrievePurchaseOrder']['endpoint'];
		listPurchaseOrders: Operations['purchaseOrders.listPurchaseOrders']['endpoint'];
		syncPurchaseOrders: Operations['purchaseOrders.syncPurchaseOrders']['endpoint'];
	};
	reimbursements: {
		retrieveReimbursement: Operations['reimbursements.retrieveReimbursement']['endpoint'];
		retrieveReimbursementReports: Operations['reimbursements.retrieveReimbursementReports']['endpoint'];
		retrieveTransfers: Operations['reimbursements.retrieveTransfers']['endpoint'];
		listReimbursements: Operations['reimbursements.listReimbursements']['endpoint'];
		listReimbursementReports: Operations['reimbursements.listReimbursementReports']['endpoint'];
		spendReimbursementReportsSync: Operations['reimbursements.spendReimbursementReportsSync']['endpoint'];
		spendReimbursementReportsTransfersSync: Operations['reimbursements.spendReimbursementReportsTransfersSync']['endpoint'];
		spendReimbursementReportsMarkAsPaid: Operations['reimbursements.spendReimbursementReportsMarkAsPaid']['endpoint'];
	};
	vendors: {
		createVendor: Operations['vendors.createVendor']['endpoint'];
		retrieveVendor: Operations['vendors.retrieveVendor']['endpoint'];
		listVendors: Operations['vendors.listVendors']['endpoint'];
		syncVendors: Operations['vendors.syncVendors']['endpoint'];
	};
	connectedStores: {
		retrieveConnectedStore: Operations['connectedStores.retrieveConnectedStore']['endpoint'];
		listConnectedStores: Operations['connectedStores.listConnectedStores']['endpoint'];
	};
	referenceData: {
		listIndustryCategories: Operations['referenceData.listIndustryCategories']['endpoint'];
		listInvalidConversionDates: Operations['referenceData.listInvalidConversionDates']['endpoint'];
		listSupportedCurrencies: Operations['referenceData.listSupportedCurrencies']['endpoint'];
		retrieveExpiringQuota: Operations['referenceData.retrieveExpiringQuota']['endpoint'];
		retrieveQuota: Operations['referenceData.retrieveQuota']['endpoint'];
		uploadOrderItems: Operations['referenceData.uploadOrderItems']['endpoint'];
	};
	conversion: {
		createConversion: Operations['conversion.createConversion']['endpoint'];
		retrieveConversion: Operations['conversion.retrieveConversion']['endpoint'];
		listConversion: Operations['conversion.listConversion']['endpoint'];
	};
	conversionAmendments: {
		createConversionAmendment: Operations['conversionAmendments.createConversionAmendment']['endpoint'];
		retrieveConversionAmendment: Operations['conversionAmendments.retrieveConversionAmendment']['endpoint'];
		listConversionAmendments: Operations['conversionAmendments.listConversionAmendments']['endpoint'];
		conversionAmendmentsQuote: Operations['conversionAmendments.conversionAmendmentsQuote']['endpoint'];
	};
	quotes: {
		createQuote: Operations['quotes.createQuote']['endpoint'];
		retrieveQuote: Operations['quotes.retrieveQuote']['endpoint'];
	};
	rates: { retrieveCurrent: Operations['rates.retrieveCurrent']['endpoint'] };
	webhooks: {
		createWebhook: Operations['webhooks.createWebhook']['endpoint'];
		retrieveWebhook: Operations['webhooks.retrieveWebhook']['endpoint'];
		listWebhooks: Operations['webhooks.listWebhooks']['endpoint'];
		updateWebhook: Operations['webhooks.updateWebhook']['endpoint'];
		deleteWebhook: Operations['webhooks.deleteWebhook']['endpoint'];
	};
} = {
	accountCapability: {
		retrieveAccountCapability:
			operations['accountCapability.retrieveAccountCapability'].endpoint,
		apply: operations['accountCapability.apply'].endpoint,
		enable: operations['accountCapability.enable'].endpoint,
		listFundingLimits:
			operations['accountCapability.listFundingLimits'].endpoint,
	},
	accountingFieldValues: {
		createAccountingFieldValue:
			operations['accountingFieldValues.createAccountingFieldValue'].endpoint,
		retrieveAccountingFieldValue:
			operations['accountingFieldValues.retrieveAccountingFieldValue'].endpoint,
		listAccountingFieldValues:
			operations['accountingFieldValues.listAccountingFieldValues'].endpoint,
		updateAccountingFieldValue:
			operations['accountingFieldValues.updateAccountingFieldValue'].endpoint,
	},
	accountingFields: {
		createAccountingField:
			operations['accountingFields.createAccountingField'].endpoint,
		retrieveAccountingField:
			operations['accountingFields.retrieveAccountingField'].endpoint,
		listAccountingFields:
			operations['accountingFields.listAccountingFields'].endpoint,
		updateAccountingField:
			operations['accountingFields.updateAccountingField'].endpoint,
	},
	generalLedgerAccounts: {
		createGlaccount:
			operations['generalLedgerAccounts.createGlaccount'].endpoint,
		retrieveGlaccount:
			operations['generalLedgerAccounts.retrieveGlaccount'].endpoint,
		listGlaccounts: operations['generalLedgerAccounts.listGlaccounts'].endpoint,
		updateGlaccount:
			operations['generalLedgerAccounts.updateGlaccount'].endpoint,
	},
	taxCodes: {
		createTaxCode: operations['taxCodes.createTaxCode'].endpoint,
		retrieveTaxCode: operations['taxCodes.retrieveTaxCode'].endpoint,
		listTaxCodes: operations['taxCodes.listTaxCodes'].endpoint,
		updateTaxCode: operations['taxCodes.updateTaxCode'].endpoint,
	},
	autoPayments: {
		createAutoPayment: operations['autoPayments.createAutoPayment'].endpoint,
		retrieveAutoPayment:
			operations['autoPayments.retrieveAutoPayment'].endpoint,
		listAutoPayments: operations['autoPayments.listAutoPayments'].endpoint,
		updateAutoPayment: operations['autoPayments.updateAutoPayment'].endpoint,
		enableAutoPayments: operations['autoPayments.enableAutoPayments'].endpoint,
		disableAutoPayments:
			operations['autoPayments.disableAutoPayments'].endpoint,
		listTask: operations['autoPayments.listTask'].endpoint,
	},
	billingCheckouts: {
		createBillingCheckout:
			operations['billingCheckouts.createBillingCheckout'].endpoint,
		retrieveBillingCheckout:
			operations['billingCheckouts.retrieveBillingCheckout'].endpoint,
		listBillingCheckouts:
			operations['billingCheckouts.listBillingCheckouts'].endpoint,
		updateBillingCheckout:
			operations['billingCheckouts.updateBillingCheckout'].endpoint,
		billingCheckoutsCancel:
			operations['billingCheckouts.billingCheckoutsCancel'].endpoint,
	},
	billingCustomers: {
		createBillingCustomer:
			operations['billingCustomers.createBillingCustomer'].endpoint,
		retrieveBillingCustomer:
			operations['billingCustomers.retrieveBillingCustomer'].endpoint,
		listBillingCustomerBankTransferInstructions:
			operations['billingCustomers.listBillingCustomerBankTransferInstructions']
				.endpoint,
		listBillingCustomers:
			operations['billingCustomers.listBillingCustomers'].endpoint,
		updateBillingCustomer:
			operations['billingCustomers.updateBillingCustomer'].endpoint,
	},
	billingTransactions: {
		retrieveBillingTransaction:
			operations['billingTransactions.retrieveBillingTransaction'].endpoint,
		listBillingTransactions:
			operations['billingTransactions.listBillingTransactions'].endpoint,
	},
	coupons: {
		createCoupon: operations['coupons.createCoupon'].endpoint,
		retrieveCoupon: operations['coupons.retrieveCoupon'].endpoint,
		listCoupons: operations['coupons.listCoupons'].endpoint,
		updateCoupon: operations['coupons.updateCoupon'].endpoint,
	},
	creditBalances: {
		retrieveCreditBalance:
			operations['creditBalances.retrieveCreditBalance'].endpoint,
	},
	creditGrants: {
		createCreditGrant: operations['creditGrants.createCreditGrant'].endpoint,
		retrieveCreditGrant:
			operations['creditGrants.retrieveCreditGrant'].endpoint,
		listCreditGrants: operations['creditGrants.listCreditGrants'].endpoint,
		creditGrantsCancel: operations['creditGrants.creditGrantsCancel'].endpoint,
	},
	creditNotes: {
		createCreditNote: operations['creditNotes.createCreditNote'].endpoint,
		retrieveCreditNote: operations['creditNotes.retrieveCreditNote'].endpoint,
		listCreditNotes: operations['creditNotes.listCreditNotes'].endpoint,
		updateCreditNote: operations['creditNotes.updateCreditNote'].endpoint,
		creditNotesPreview: operations['creditNotes.creditNotesPreview'].endpoint,
		creditNotesFinalize: operations['creditNotes.creditNotesFinalize'].endpoint,
		deleteCreditNote: operations['creditNotes.deleteCreditNote'].endpoint,
		creditNotesVoid: operations['creditNotes.creditNotesVoid'].endpoint,
		creditNotesAddLineItems:
			operations['creditNotes.creditNotesAddLineItems'].endpoint,
		creditNotesRetrieveLineItem:
			operations['creditNotes.creditNotesRetrieveLineItem'].endpoint,
		creditNotesListLineItems:
			operations['creditNotes.creditNotesListLineItems'].endpoint,
		creditNotesUpdateLineItems:
			operations['creditNotes.creditNotesUpdateLineItems'].endpoint,
		creditNotesDeleteLineItems:
			operations['creditNotes.creditNotesDeleteLineItems'].endpoint,
	},
	creditTransactions: {
		createCreditTransaction:
			operations['creditTransactions.createCreditTransaction'].endpoint,
		retrieveCreditTransaction:
			operations['creditTransactions.retrieveCreditTransaction'].endpoint,
		listCreditTransactions:
			operations['creditTransactions.listCreditTransactions'].endpoint,
	},
	creditUnits: {
		createCreditUnit: operations['creditUnits.createCreditUnit'].endpoint,
		retrieveCreditUnit: operations['creditUnits.retrieveCreditUnit'].endpoint,
		listCreditUnits: operations['creditUnits.listCreditUnits'].endpoint,
		updateCreditUnit: operations['creditUnits.updateCreditUnit'].endpoint,
	},
	entitlements: {
		createEntitlement: operations['entitlements.createEntitlement'].endpoint,
		retrieveEntitlement:
			operations['entitlements.retrieveEntitlement'].endpoint,
		listEntitlements: operations['entitlements.listEntitlements'].endpoint,
		updateEntitlement: operations['entitlements.updateEntitlement'].endpoint,
	},
	invoices: {
		createInvoice: operations['invoices.createInvoice'].endpoint,
		retrieveInvoice: operations['invoices.retrieveInvoice'].endpoint,
		listInvoices: operations['invoices.listInvoices'].endpoint,
		updateInvoice: operations['invoices.updateInvoice'].endpoint,
		invoicesPreview: operations['invoices.invoicesPreview'].endpoint,
		invoicesFinalize: operations['invoices.invoicesFinalize'].endpoint,
		markAsPaid: operations['invoices.markAsPaid'].endpoint,
		payInvoice: operations['invoices.payInvoice'].endpoint,
		deleteInvoice: operations['invoices.deleteInvoice'].endpoint,
		invoicesVoid: operations['invoices.invoicesVoid'].endpoint,
		invoicesAddLineItems: operations['invoices.invoicesAddLineItems'].endpoint,
		invoicesRetrieveLineItem:
			operations['invoices.invoicesRetrieveLineItem'].endpoint,
		invoicesListLineItems:
			operations['invoices.invoicesListLineItems'].endpoint,
		invoicesUpdateLineItems:
			operations['invoices.invoicesUpdateLineItems'].endpoint,
		invoicesDeleteLineItems:
			operations['invoices.invoicesDeleteLineItems'].endpoint,
		retrieveLineItemGroups:
			operations['invoices.retrieveLineItemGroups'].endpoint,
		listLineItemGroups: operations['invoices.listLineItemGroups'].endpoint,
	},
	meters: {
		createMeter: operations['meters.createMeter'].endpoint,
		retrieveMeter: operations['meters.retrieveMeter'].endpoint,
		listMeters: operations['meters.listMeters'].endpoint,
		updateMeter: operations['meters.updateMeter'].endpoint,
		restore: operations['meters.restore'].endpoint,
		archive: operations['meters.archive'].endpoint,
		listSummaries: operations['meters.listSummaries'].endpoint,
	},
	paymentSources: {
		createPaymentSource:
			operations['paymentSources.createPaymentSource'].endpoint,
		retrievePaymentSource:
			operations['paymentSources.retrievePaymentSource'].endpoint,
		listPaymentSources:
			operations['paymentSources.listPaymentSources'].endpoint,
	},
	prices: {
		createPrice: operations['prices.createPrice'].endpoint,
		retrievePrice: operations['prices.retrievePrice'].endpoint,
		listPrices: operations['prices.listPrices'].endpoint,
		updatePrice: operations['prices.updatePrice'].endpoint,
	},
	products: {
		createProduct: operations['products.createProduct'].endpoint,
		retrieveProduct: operations['products.retrieveProduct'].endpoint,
		listProducts: operations['products.listProducts'].endpoint,
		updateProduct: operations['products.updateProduct'].endpoint,
	},
	rateCards: {
		createRateCard: operations['rateCards.createRateCard'].endpoint,
		retrieveRateCard: operations['rateCards.retrieveRateCard'].endpoint,
		listRateCards: operations['rateCards.listRateCards'].endpoint,
		updateRateCard: operations['rateCards.updateRateCard'].endpoint,
		createRateCardVersion:
			operations['rateCards.createRateCardVersion'].endpoint,
		retrieveRateCardVersion:
			operations['rateCards.retrieveRateCardVersion'].endpoint,
		listRateCardVersions: operations['rateCards.listRateCardVersions'].endpoint,
		retrieveRateCardVersionItem:
			operations['rateCards.retrieveRateCardVersionItem'].endpoint,
		listRateCardVersionItems:
			operations['rateCards.listRateCardVersionItems'].endpoint,
	},
	subscriptions: {
		createSubscription: operations['subscriptions.createSubscription'].endpoint,
		retrieveSubscription:
			operations['subscriptions.retrieveSubscription'].endpoint,
		listSubscriptions: operations['subscriptions.listSubscriptions'].endpoint,
		updateSubscription: operations['subscriptions.updateSubscription'].endpoint,
		subscriptionsCancel:
			operations['subscriptions.subscriptionsCancel'].endpoint,
		retrieveItem: operations['subscriptions.retrieveItem'].endpoint,
		subscriptionsListItems:
			operations['subscriptions.subscriptionsListItems'].endpoint,
	},
	usageEvents: { ingest: operations['usageEvents.ingest'].endpoint },
	balances: {
		listCurrent: operations['balances.listCurrent'].endpoint,
		listHistory: operations['balances.listHistory'].endpoint,
	},
	deposits: {
		createDeposit: operations['deposits.createDeposit'].endpoint,
		retrieveDeposit: operations['deposits.retrieveDeposit'].endpoint,
		listDeposits: operations['deposits.listDeposits'].endpoint,
	},
	directDebits: {
		retrieveDirectDebit:
			operations['directDebits.retrieveDirectDebit'].endpoint,
		listDirectDebits: operations['directDebits.listDirectDebits'].endpoint,
		directDebitsCancel: operations['directDebits.directDebitsCancel'].endpoint,
	},
	financialReports: {
		createFinancialReport:
			operations['financialReports.createFinancialReport'].endpoint,
		retrieveFinancialReport:
			operations['financialReports.retrieveFinancialReport'].endpoint,
		listFinancialReports:
			operations['financialReports.listFinancialReports'].endpoint,
	},
	financialTransactions: {
		retrieveFinancialTransaction:
			operations['financialTransactions.retrieveFinancialTransaction'].endpoint,
		listFinancialTransactions:
			operations['financialTransactions.listFinancialTransactions'].endpoint,
	},
	globalAccounts: {
		createGlobalAccount:
			operations['globalAccounts.createGlobalAccount'].endpoint,
		retrieveGlobalAccount:
			operations['globalAccounts.retrieveGlobalAccount'].endpoint,
		listGlobalAccount: operations['globalAccounts.listGlobalAccount'].endpoint,
		updateGlobalAccount:
			operations['globalAccounts.updateGlobalAccount'].endpoint,
		close: operations['globalAccounts.close'].endpoint,
		aliasesCreate: operations['globalAccounts.aliasesCreate'].endpoint,
		retrieveAliases: operations['globalAccounts.retrieveAliases'].endpoint,
		listAliases: operations['globalAccounts.listAliases'].endpoint,
		aliasesInitiatePort:
			operations['globalAccounts.aliasesInitiatePort'].endpoint,
		aliasesSubmitVerificationCode:
			operations['globalAccounts.aliasesSubmitVerificationCode'].endpoint,
		aliasesRequestNewVerificationCode:
			operations['globalAccounts.aliasesRequestNewVerificationCode'].endpoint,
		aliasesCancel: operations['globalAccounts.aliasesCancel'].endpoint,
		globalAccountRetrieveMandate:
			operations['globalAccounts.globalAccountRetrieveMandate'].endpoint,
		listMandates: operations['globalAccounts.listMandates'].endpoint,
		mandatesCancel: operations['globalAccounts.mandatesCancel'].endpoint,
		globalAccountListTransactions:
			operations['globalAccounts.globalAccountListTransactions'].endpoint,
	},
	linkedAccounts: {
		createLinkedAccount:
			operations['linkedAccounts.createLinkedAccount'].endpoint,
		retrieveLinkedAccount:
			operations['linkedAccounts.retrieveLinkedAccount'].endpoint,
		listLinkedAccounts:
			operations['linkedAccounts.listLinkedAccounts'].endpoint,
		auth: operations['linkedAccounts.auth'].endpoint,
		linkedAccountsRefresh:
			operations['linkedAccounts.linkedAccountsRefresh'].endpoint,
		verifyMicrodeposits:
			operations['linkedAccounts.verifyMicrodeposits'].endpoint,
		listBalances: operations['linkedAccounts.listBalances'].endpoint,
		linkedAccountsSuspend:
			operations['linkedAccounts.linkedAccountsSuspend'].endpoint,
		linkedAccountsConfirm:
			operations['linkedAccounts.linkedAccountsConfirm'].endpoint,
		completeAuth: operations['linkedAccounts.completeAuth'].endpoint,
		linkedAccountsRetrieveMandate:
			operations['linkedAccounts.linkedAccountsRetrieveMandate'].endpoint,
		updateMandate: operations['linkedAccounts.updateMandate'].endpoint,
	},
	settlements: {
		retrieveSettlement: operations['settlements.retrieveSettlement'].endpoint,
		listSettlement: operations['settlements.listSettlement'].endpoint,
		listReport: operations['settlements.listReport'].endpoint,
	},
	cardProfiles: {
		retrieveCardProfile:
			operations['cardProfiles.retrieveCardProfile'].endpoint,
		listCardProfiles: operations['cardProfiles.listCardProfiles'].endpoint,
	},
	cardTransactionEvents: {
		retrieveCardTransactionEvent:
			operations['cardTransactionEvents.retrieveCardTransactionEvent'].endpoint,
		listCardTransactionEvents:
			operations['cardTransactionEvents.listCardTransactionEvents'].endpoint,
	},
	cardTransactionLifecycles: {
		retrieveLifecycles:
			operations['cardTransactionLifecycles.retrieveLifecycles'].endpoint,
		listLifecycles:
			operations['cardTransactionLifecycles.listLifecycles'].endpoint,
	},
	cardTransactions: {
		retrieveCardTransaction:
			operations['cardTransactions.retrieveCardTransaction'].endpoint,
		listCardTransactions:
			operations['cardTransactions.listCardTransactions'].endpoint,
	},
	cardholders: {
		createCardholder: operations['cardholders.createCardholder'].endpoint,
		retrieveCardholder: operations['cardholders.retrieveCardholder'].endpoint,
		listCardholders: operations['cardholders.listCardholders'].endpoint,
		updateCardholder: operations['cardholders.updateCardholder'].endpoint,
		deleteCardholder: operations['cardholders.deleteCardholder'].endpoint,
	},
	cards: {
		createCard: operations['cards.createCard'].endpoint,
		retrieveCard: operations['cards.retrieveCard'].endpoint,
		listCards: operations['cards.listCards'].endpoint,
		updateCard: operations['cards.updateCard'].endpoint,
		listLimits: operations['cards.listLimits'].endpoint,
	},
	config: {
		listConfig: operations['config.listConfig'].endpoint,
		updateConfig: operations['config.updateConfig'].endpoint,
		retrieveReservePlan: operations['config.retrieveReservePlan'].endpoint,
		listPaymentMethodTypes:
			operations['config.listPaymentMethodTypes'].endpoint,
		listBanks: operations['config.listBanks'].endpoint,
		listApplepayRegisteredDomains:
			operations['config.listApplepayRegisteredDomains'].endpoint,
		applepayRegisteredDomainsAddItems:
			operations['config.applepayRegisteredDomainsAddItems'].endpoint,
		applepayRegisteredDomainsRemoveItems:
			operations['config.applepayRegisteredDomainsRemoveItems'].endpoint,
		listConvertibleShopperCurrencies:
			operations['config.listConvertibleShopperCurrencies'].endpoint,
	},
	merchantBrands: {
		retrieveMerchantBrand:
			operations['merchantBrands.retrieveMerchantBrand'].endpoint,
		listMerchantBrands:
			operations['merchantBrands.listMerchantBrands'].endpoint,
	},
	transactionDisputes: {
		createTransactionDispute:
			operations['transactionDisputes.createTransactionDispute'].endpoint,
		retrieveTransactionDispute:
			operations['transactionDisputes.retrieveTransactionDispute'].endpoint,
		listTransactionDisputes:
			operations['transactionDisputes.listTransactionDisputes'].endpoint,
		updateTransactionDispute:
			operations['transactionDisputes.updateTransactionDispute'].endpoint,
		transactionDisputesSubmit:
			operations['transactionDisputes.transactionDisputesSubmit'].endpoint,
		transactionDisputesCancel:
			operations['transactionDisputes.transactionDisputesCancel'].endpoint,
	},
	borrower: {
		createBorrower: operations['borrower.createBorrower'].endpoint,
		listBorrower: operations['borrower.listBorrower'].endpoint,
		retrieveBorrower: operations['borrower.retrieveBorrower'].endpoint,
		updateBorrower: operations['borrower.updateBorrower'].endpoint,
	},
	lender: { retrieveLender: operations['lender.retrieveLender'].endpoint },
	businesses: {
		listBusinesses: operations['businesses.listBusinesses'].endpoint,
		retrieveBusiness: operations['businesses.retrieveBusiness'].endpoint,
	},
	userFieldValues: {
		listUserFieldValues:
			operations['userFieldValues.listUserFieldValues'].endpoint,
		retrieveUserFieldValue:
			operations['userFieldValues.retrieveUserFieldValue'].endpoint,
		deleteUserFieldValue:
			operations['userFieldValues.deleteUserFieldValue'].endpoint,
		updateUserFieldValue:
			operations['userFieldValues.updateUserFieldValue'].endpoint,
		createUserFieldValue:
			operations['userFieldValues.createUserFieldValue'].endpoint,
	},
	users: {
		listUsers: operations['users.listUsers'].endpoint,
		retrieveUser: operations['users.retrieveUser'].endpoint,
		cancelUserInvitation: operations['users.cancelUserInvitation'].endpoint,
		resendUserInvitation: operations['users.resendUserInvitation'].endpoint,
		suspendUser: operations['users.suspendUser'].endpoint,
		unsuspendUser: operations['users.unsuspendUser'].endpoint,
		updateUser: operations['users.updateUser'].endpoint,
		sendUserInvitation: operations['users.sendUserInvitation'].endpoint,
	},
	conversionQuotes: {
		createConversionQuote:
			operations['conversionQuotes.createConversionQuote'].endpoint,
		retrieveConversionQuote:
			operations['conversionQuotes.retrieveConversionQuote'].endpoint,
	},
	customerBalanceTransactions: {
		retrieveCustomerBalanceTransaction:
			operations[
				'customerBalanceTransactions.retrieveCustomerBalanceTransaction'
			].endpoint,
	},
	customers: {
		createCustomer: operations['customers.createCustomer'].endpoint,
		retrieveCustomer: operations['customers.retrieveCustomer'].endpoint,
		listCustomers: operations['customers.listCustomers'].endpoint,
		updateCustomer: operations['customers.updateCustomer'].endpoint,
	},
	customsDeclarations: {
		createCustomsDeclaration:
			operations['customsDeclarations.createCustomsDeclaration'].endpoint,
		retrieveCustomsDeclaration:
			operations['customsDeclarations.retrieveCustomsDeclaration'].endpoint,
		updateCustomsDeclaration:
			operations['customsDeclarations.updateCustomsDeclaration'].endpoint,
		redeclare: operations['customsDeclarations.redeclare'].endpoint,
	},
	fundsSplitReversals: {
		createFundsSplitReversal:
			operations['fundsSplitReversals.createFundsSplitReversal'].endpoint,
		retrieveFundsSplitReversal:
			operations['fundsSplitReversals.retrieveFundsSplitReversal'].endpoint,
		listFundsSplitReversals:
			operations['fundsSplitReversals.listFundsSplitReversals'].endpoint,
	},
	fundsSplits: {
		createFundsSplit: operations['fundsSplits.createFundsSplit'].endpoint,
		retrieveFundsSplit: operations['fundsSplits.retrieveFundsSplit'].endpoint,
		listFundsSplits: operations['fundsSplits.listFundsSplits'].endpoint,
		fundsSplitsRelease: operations['fundsSplits.fundsSplitsRelease'].endpoint,
	},
	paymentAttempts: {
		retrievePaymentAttempt:
			operations['paymentAttempts.retrievePaymentAttempt'].endpoint,
		listPaymentAttempts:
			operations['paymentAttempts.listPaymentAttempts'].endpoint,
	},
	paymentConsents: {
		createPaymentConsent:
			operations['paymentConsents.createPaymentConsent'].endpoint,
		retrievePaymentConsent:
			operations['paymentConsents.retrievePaymentConsent'].endpoint,
		listPaymentConsents:
			operations['paymentConsents.listPaymentConsents'].endpoint,
		updatePaymentConsent:
			operations['paymentConsents.updatePaymentConsent'].endpoint,
		verify: operations['paymentConsents.verify'].endpoint,
		verifyContinue: operations['paymentConsents.verifyContinue'].endpoint,
		paymentConsentsDisable:
			operations['paymentConsents.paymentConsentsDisable'].endpoint,
	},
	paymentDisputes: {
		retrievePaymentDispute:
			operations['paymentDisputes.retrievePaymentDispute'].endpoint,
		listPaymentDisputes:
			operations['paymentDisputes.listPaymentDisputes'].endpoint,
		updatePaymentDispute:
			operations['paymentDisputes.updatePaymentDispute'].endpoint,
		accept: operations['paymentDisputes.accept'].endpoint,
		challenge: operations['paymentDisputes.challenge'].endpoint,
		listRelatedPaymentIntents:
			operations['paymentDisputes.listRelatedPaymentIntents'].endpoint,
	},
	paymentIntents: {
		createPaymentIntent:
			operations['paymentIntents.createPaymentIntent'].endpoint,
		retrievePaymentIntent:
			operations['paymentIntents.retrievePaymentIntent'].endpoint,
		listPaymentIntents:
			operations['paymentIntents.listPaymentIntents'].endpoint,
		updatePaymentIntent:
			operations['paymentIntents.updatePaymentIntent'].endpoint,
		paymentIntentsConfirm:
			operations['paymentIntents.paymentIntentsConfirm'].endpoint,
		capture: operations['paymentIntents.capture'].endpoint,
		confirmContinue: operations['paymentIntents.confirmContinue'].endpoint,
		incrementAuthorization:
			operations['paymentIntents.incrementAuthorization'].endpoint,
		paymentIntentsCancel:
			operations['paymentIntents.paymentIntentsCancel'].endpoint,
	},
	paymentLinks: {
		createPaymentLink: operations['paymentLinks.createPaymentLink'].endpoint,
		retrievePaymentLink:
			operations['paymentLinks.retrievePaymentLink'].endpoint,
		listPaymentLinks: operations['paymentLinks.listPaymentLinks'].endpoint,
		updatePaymentLink: operations['paymentLinks.updatePaymentLink'].endpoint,
		notifyShopper: operations['paymentLinks.notifyShopper'].endpoint,
		paymentLinksActivate:
			operations['paymentLinks.paymentLinksActivate'].endpoint,
		paymentLinksDeactivate:
			operations['paymentLinks.paymentLinksDeactivate'].endpoint,
	},
	paymentMethods: {
		createPaymentMethod:
			operations['paymentMethods.createPaymentMethod'].endpoint,
		retrievePaymentMethod:
			operations['paymentMethods.retrievePaymentMethod'].endpoint,
		listPaymentMethods:
			operations['paymentMethods.listPaymentMethods'].endpoint,
		updatePaymentMethod:
			operations['paymentMethods.updatePaymentMethod'].endpoint,
		paymentMethodsDisable:
			operations['paymentMethods.paymentMethodsDisable'].endpoint,
	},
	refunds: {
		createRefund: operations['refunds.createRefund'].endpoint,
		retrieveRefund: operations['refunds.retrieveRefund'].endpoint,
		listRefunds: operations['refunds.listRefunds'].endpoint,
	},
	settlementRecords: {
		listSettlementRecords:
			operations['settlementRecords.listSettlementRecords'].endpoint,
	},
	terminals: {
		createTerminal: operations['terminals.createTerminal'].endpoint,
		retrieveTerminal: operations['terminals.retrieveTerminal'].endpoint,
		listTerminals: operations['terminals.listTerminals'].endpoint,
		updateTerminal: operations['terminals.updateTerminal'].endpoint,
		terminalsActivate: operations['terminals.terminalsActivate'].endpoint,
		processPaymentIntent: operations['terminals.processPaymentIntent'].endpoint,
		terminalsDeactivate: operations['terminals.terminalsDeactivate'].endpoint,
		terminate: operations['terminals.terminate'].endpoint,
		cancelCurrentOperation:
			operations['terminals.cancelCurrentOperation'].endpoint,
	},
	batchTransfers: {
		createBatchTransfer:
			operations['batchTransfers.createBatchTransfer'].endpoint,
		retrieveBatchTransfer:
			operations['batchTransfers.retrieveBatchTransfer'].endpoint,
		listBatchTransfers:
			operations['batchTransfers.listBatchTransfers'].endpoint,
		addItems: operations['batchTransfers.addItems'].endpoint,
		batchTransfersQuote:
			operations['batchTransfers.batchTransfersQuote'].endpoint,
		batchTransfersSubmit:
			operations['batchTransfers.batchTransfersSubmit'].endpoint,
		deleteBatchTransfer:
			operations['batchTransfers.deleteBatchTransfer'].endpoint,
		deleteItems: operations['batchTransfers.deleteItems'].endpoint,
		batchTransfersListItems:
			operations['batchTransfers.batchTransfersListItems'].endpoint,
	},
	beneficiaries: {
		createBeneficiary: operations['beneficiaries.createBeneficiary'].endpoint,
		retrieveBeneficiary:
			operations['beneficiaries.retrieveBeneficiary'].endpoint,
		listBeneficiaries: operations['beneficiaries.listBeneficiaries'].endpoint,
		updateBeneficiary: operations['beneficiaries.updateBeneficiary'].endpoint,
		beneficiariesValidate:
			operations['beneficiaries.beneficiariesValidate'].endpoint,
		verifyAccount: operations['beneficiaries.verifyAccount'].endpoint,
		deleteBeneficiary: operations['beneficiaries.deleteBeneficiary'].endpoint,
		generateApiSchemas: operations['beneficiaries.generateApiSchemas'].endpoint,
		generateFormSchemas:
			operations['beneficiaries.generateFormSchemas'].endpoint,
		beneficiariesSchema:
			operations['beneficiaries.beneficiariesSchema'].endpoint,
		listSupportedFinancialInstitutions:
			operations['beneficiaries.listSupportedFinancialInstitutions'].endpoint,
	},
	beneficiaryTaxProfiles: {
		createBeneficiaryTaxProfile:
			operations['beneficiaryTaxProfiles.createBeneficiaryTaxProfile'].endpoint,
		retrieveBeneficiaryTaxProfile:
			operations['beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfile']
				.endpoint,
		listBeneficiaryTaxProfiles:
			operations['beneficiaryTaxProfiles.listBeneficiaryTaxProfiles'].endpoint,
		retrieveBeneficiaryTaxProfileVersion:
			operations['beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileVersion']
				.endpoint,
		listBeneficiaryTaxProfileVersions:
			operations['beneficiaryTaxProfiles.listBeneficiaryTaxProfileVersions']
				.endpoint,
		createBeneficiaryTaxProfileAmendment:
			operations['beneficiaryTaxProfiles.createBeneficiaryTaxProfileAmendment']
				.endpoint,
		retrieveBeneficiaryTaxProfileAmendment:
			operations[
				'beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileAmendment'
			].endpoint,
	},
	beneficiaryTaxStatements: {
		retrieveBeneficiaryTaxStatement:
			operations['beneficiaryTaxStatements.retrieveBeneficiaryTaxStatement']
				.endpoint,
		listBeneficiaryTaxStatements:
			operations['beneficiaryTaxStatements.listBeneficiaryTaxStatements']
				.endpoint,
		submitTaxStatement:
			operations['beneficiaryTaxStatements.submitTaxStatement'].endpoint,
	},
	payers: {
		createPayer: operations['payers.createPayer'].endpoint,
		retrievePayer: operations['payers.retrievePayer'].endpoint,
		listPayers: operations['payers.listPayers'].endpoint,
		updatePayer: operations['payers.updatePayer'].endpoint,
		payersValidate: operations['payers.payersValidate'].endpoint,
		deletePayer: operations['payers.deletePayer'].endpoint,
		payersSchema: operations['payers.payersSchema'].endpoint,
	},
	transfers: {
		createTransfer: operations['transfers.createTransfer'].endpoint,
		retrieveTransfer: operations['transfers.retrieveTransfer'].endpoint,
		listTransfers: operations['transfers.listTransfers'].endpoint,
		confirmFunding: operations['transfers.confirmFunding'].endpoint,
		transfersValidate: operations['transfers.transfersValidate'].endpoint,
		transfersCancel: operations['transfers.transfersCancel'].endpoint,
	},
	reconciliation: {
		listReconciliationBalances:
			operations['reconciliation.listReconciliationBalances'].endpoint,
		tcBalancesRequests:
			operations['reconciliation.tcBalancesRequests'].endpoint,
		listReconciliationTransactions:
			operations['reconciliation.listReconciliationTransactions'].endpoint,
		tcTransactionsRequests:
			operations['reconciliation.tcTransactionsRequests'].endpoint,
	},
	fraudFeedbackIssuing: {
		issuingFraudFeedback:
			operations['fraudFeedbackIssuing.issuingFraudFeedback'].endpoint,
	},
	requestForInformationRfi: {
		retrieveRequestForInformationRfi:
			operations['requestForInformationRfi.retrieveRequestForInformationRfi']
				.endpoint,
		listRequestForInformationRfi:
			operations['requestForInformationRfi.listRequestForInformationRfi']
				.endpoint,
		respond: operations['requestForInformationRfi.respond'].endpoint,
	},
	riskReports: {
		retrieveRiskReport: operations['riskReports.retrieveRiskReport'].endpoint,
		generateRiskReport: operations['riskReports.generateRiskReport'].endpoint,
	},
	sellers: {
		createSeller: operations['sellers.createSeller'].endpoint,
		retrieveSeller: operations['sellers.retrieveSeller'].endpoint,
		sellersDeactivate: operations['sellers.sellersDeactivate'].endpoint,
	},
	watchlist: {
		retrieveWatchlist: operations['watchlist.retrieveWatchlist'].endpoint,
		listWatchlist: operations['watchlist.listWatchlist'].endpoint,
		updateWatchlist: operations['watchlist.updateWatchlist'].endpoint,
		createWatchlist: operations['watchlist.createWatchlist'].endpoint,
	},
	accounts: {
		createAccount: operations['accounts.createAccount'].endpoint,
		retrieveAccount: operations['accounts.retrieveAccount'].endpoint,
		detail: operations['accounts.detail'].endpoint,
		listAccounts: operations['accounts.listAccounts'].endpoint,
		updateAccount: operations['accounts.updateAccount'].endpoint,
		accountsSubmit: operations['accounts.accountsSubmit'].endpoint,
		agreeTermsAndConditions:
			operations['accounts.agreeTermsAndConditions'].endpoint,
		accountsSuspend: operations['accounts.accountsSuspend'].endpoint,
		reactivate: operations['accounts.reactivate'].endpoint,
		createAmendment: operations['accounts.createAmendment'].endpoint,
		retrieveAmendment: operations['accounts.retrieveAmendment'].endpoint,
		retrieveWalletInfo: operations['accounts.retrieveWalletInfo'].endpoint,
	},
	charges: {
		createCharge: operations['charges.createCharge'].endpoint,
		retrieveCharge: operations['charges.retrieveCharge'].endpoint,
		listCharges: operations['charges.listCharges'].endpoint,
	},
	connectedAccountTransfers: {
		createConnectedAccountTransfer:
			operations['connectedAccountTransfers.createConnectedAccountTransfer']
				.endpoint,
		retrieveConnectedAccountTransfer:
			operations['connectedAccountTransfers.retrieveConnectedAccountTransfer']
				.endpoint,
		listConnectedAccountTransfers:
			operations['connectedAccountTransfers.listConnectedAccountTransfers']
				.endpoint,
	},
	hostedFlows: {
		createHostedFlow: operations['hostedFlows.createHostedFlow'].endpoint,
		retrieveHostedFlow: operations['hostedFlows.retrieveHostedFlow'].endpoint,
		hostedFlowsAuthorize:
			operations['hostedFlows.hostedFlowsAuthorize'].endpoint,
	},
	invitationLinks: {
		createInvitationLink:
			operations['invitationLinks.createInvitationLink'].endpoint,
		retrieveInvitationLink:
			operations['invitationLinks.retrieveInvitationLink'].endpoint,
	},
	offboardings: {
		createOffboarding: operations['offboardings.createOffboarding'].endpoint,
		retrieveOffboarding:
			operations['offboardings.retrieveOffboarding'].endpoint,
		listOffboarding: operations['offboardings.listOffboarding'].endpoint,
	},
	platformLiquidityPrograms: {
		retrievePlatformLiquidityProgram:
			operations['platformLiquidityPrograms.retrievePlatformLiquidityProgram']
				.endpoint,
		deposit: operations['platformLiquidityPrograms.deposit'].endpoint,
		withdraw: operations['platformLiquidityPrograms.withdraw'].endpoint,
		createProgramSpendingAccount:
			operations['platformLiquidityPrograms.createProgramSpendingAccount']
				.endpoint,
		retrieveProgramSpendingAccounts:
			operations['platformLiquidityPrograms.retrieveProgramSpendingAccounts']
				.endpoint,
		listProgramSpendingAccounts:
			operations['platformLiquidityPrograms.listProgramSpendingAccounts']
				.endpoint,
		programSpendingAccountsAdjustLimits:
			operations[
				'platformLiquidityPrograms.programSpendingAccountsAdjustLimits'
			].endpoint,
		platformLiquidityProgramsListTransactions:
			operations[
				'platformLiquidityPrograms.platformLiquidityProgramsListTransactions'
			].endpoint,
	},
	platformReports: {
		createPlatformReport:
			operations['platformReports.createPlatformReport'].endpoint,
		retrievePlatformReport:
			operations['platformReports.retrievePlatformReport'].endpoint,
	},
	pspSettlementDeposits: {
		listPspSettlementDeposits:
			operations['pspSettlementDeposits.listPspSettlementDeposits'].endpoint,
	},
	pspSettlementIntents: {
		createPspSettlementIntent:
			operations['pspSettlementIntents.createPspSettlementIntent'].endpoint,
		retrievePspSettlementIntent:
			operations['pspSettlementIntents.retrievePspSettlementIntent'].endpoint,
		listPspSettlementIntents:
			operations['pspSettlementIntents.listPspSettlementIntents'].endpoint,
		updatePspSettlementIntent:
			operations['pspSettlementIntents.updatePspSettlementIntent'].endpoint,
		pspSettlementIntentsSubmit:
			operations['pspSettlementIntents.pspSettlementIntentsSubmit'].endpoint,
		pspSettlementIntentsCancel:
			operations['pspSettlementIntents.pspSettlementIntentsCancel'].endpoint,
	},
	pspSettlementSplits: {
		retrievePspSettlementSplit:
			operations['pspSettlementSplits.retrievePspSettlementSplit'].endpoint,
		listPspSettlementSplits:
			operations['pspSettlementSplits.listPspSettlementSplits'].endpoint,
		splitPspSettlementIntent:
			operations['pspSettlementSplits.splitPspSettlementIntent'].endpoint,
		pspSettlementSplitsRelease:
			operations['pspSettlementSplits.pspSettlementSplitsRelease'].endpoint,
		pspSettlementSplitsCancel:
			operations['pspSettlementSplits.pspSettlementSplitsCancel'].endpoint,
	},
	scaleSettlements: {
		settlementReportsPrepare:
			operations['scaleSettlements.settlementReportsPrepare'].endpoint,
	},
	activityLog: {
		listSecurityAuditLogs:
			operations['activityLog.listSecurityAuditLogs'].endpoint,
	},
	bills: {
		createBill: operations['bills.createBill'].endpoint,
		retrieveBill: operations['bills.retrieveBill'].endpoint,
		listBills: operations['bills.listBills'].endpoint,
		markBillAsPaid: operations['bills.markBillAsPaid'].endpoint,
		syncBills: operations['bills.syncBills'].endpoint,
	},
	expenses: {
		addExpenseLineItems: operations['expenses.addExpenseLineItems'].endpoint,
		deleteExpenseLineItems:
			operations['expenses.deleteExpenseLineItems'].endpoint,
		updateExpense: operations['expenses.updateExpense'].endpoint,
		updateExpenseLineItems:
			operations['expenses.updateExpenseLineItems'].endpoint,
		retrieveExpense: operations['expenses.retrieveExpense'].endpoint,
		listExpenses: operations['expenses.listExpenses'].endpoint,
		syncExpenses: operations['expenses.syncExpenses'].endpoint,
	},
	purchaseOrders: {
		createPurchaseOrder:
			operations['purchaseOrders.createPurchaseOrder'].endpoint,
		retrievePurchaseOrder:
			operations['purchaseOrders.retrievePurchaseOrder'].endpoint,
		listPurchaseOrders:
			operations['purchaseOrders.listPurchaseOrders'].endpoint,
		syncPurchaseOrders:
			operations['purchaseOrders.syncPurchaseOrders'].endpoint,
	},
	reimbursements: {
		retrieveReimbursement:
			operations['reimbursements.retrieveReimbursement'].endpoint,
		retrieveReimbursementReports:
			operations['reimbursements.retrieveReimbursementReports'].endpoint,
		retrieveTransfers: operations['reimbursements.retrieveTransfers'].endpoint,
		listReimbursements:
			operations['reimbursements.listReimbursements'].endpoint,
		listReimbursementReports:
			operations['reimbursements.listReimbursementReports'].endpoint,
		spendReimbursementReportsSync:
			operations['reimbursements.spendReimbursementReportsSync'].endpoint,
		spendReimbursementReportsTransfersSync:
			operations['reimbursements.spendReimbursementReportsTransfersSync']
				.endpoint,
		spendReimbursementReportsMarkAsPaid:
			operations['reimbursements.spendReimbursementReportsMarkAsPaid'].endpoint,
	},
	vendors: {
		createVendor: operations['vendors.createVendor'].endpoint,
		retrieveVendor: operations['vendors.retrieveVendor'].endpoint,
		listVendors: operations['vendors.listVendors'].endpoint,
		syncVendors: operations['vendors.syncVendors'].endpoint,
	},
	connectedStores: {
		retrieveConnectedStore:
			operations['connectedStores.retrieveConnectedStore'].endpoint,
		listConnectedStores:
			operations['connectedStores.listConnectedStores'].endpoint,
	},
	referenceData: {
		listIndustryCategories:
			operations['referenceData.listIndustryCategories'].endpoint,
		listInvalidConversionDates:
			operations['referenceData.listInvalidConversionDates'].endpoint,
		listSupportedCurrencies:
			operations['referenceData.listSupportedCurrencies'].endpoint,
		retrieveExpiringQuota:
			operations['referenceData.retrieveExpiringQuota'].endpoint,
		retrieveQuota: operations['referenceData.retrieveQuota'].endpoint,
		uploadOrderItems: operations['referenceData.uploadOrderItems'].endpoint,
	},
	conversion: {
		createConversion: operations['conversion.createConversion'].endpoint,
		retrieveConversion: operations['conversion.retrieveConversion'].endpoint,
		listConversion: operations['conversion.listConversion'].endpoint,
	},
	conversionAmendments: {
		createConversionAmendment:
			operations['conversionAmendments.createConversionAmendment'].endpoint,
		retrieveConversionAmendment:
			operations['conversionAmendments.retrieveConversionAmendment'].endpoint,
		listConversionAmendments:
			operations['conversionAmendments.listConversionAmendments'].endpoint,
		conversionAmendmentsQuote:
			operations['conversionAmendments.conversionAmendmentsQuote'].endpoint,
	},
	quotes: {
		createQuote: operations['quotes.createQuote'].endpoint,
		retrieveQuote: operations['quotes.retrieveQuote'].endpoint,
	},
	rates: { retrieveCurrent: operations['rates.retrieveCurrent'].endpoint },
	webhooks: {
		createWebhook: operations['webhooks.createWebhook'].endpoint,
		retrieveWebhook: operations['webhooks.retrieveWebhook'].endpoint,
		listWebhooks: operations['webhooks.listWebhooks'].endpoint,
		updateWebhook: operations['webhooks.updateWebhook'].endpoint,
		deleteWebhook: operations['webhooks.deleteWebhook'].endpoint,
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
export const airwallexEndpointSchemas = Object.fromEntries(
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
export const airwallexEndpointMeta = Object.fromEntries(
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
export const airwallexEndpointInputSchemas: {
	[Id in OperationId]: Operations[Id]['input'];
} = project('input');
export const airwallexEndpointOutputSchemas: {
	[Id in OperationId]: Operations[Id]['output'];
} = project('output');
