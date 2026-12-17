import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { RecurlyContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<
		RecurlyContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Recurly ' + id + ' input');
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty Recurly ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

// Generated from https://github.com/recurly/recurly-client-node/blob/v3-v2021-02-25/openapi/api.yaml
const responseSettings1 = z
	.object({
		billing_address_requirement: z
			.literal(['full', 'none', 'streetzip', 'zip'])
			.nullish(),
		accepted_currencies: z.array(z.string()).nullish(),
		default_currency: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseFeaturesItem2 = z.literal([
	'credit_memos',
	'manual_invoicing',
	'only_bill_what_changed',
	'subscription_terms',
]);
const responseDataItem3 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	subdomain: z.string().nullish(),
	public_api_key: z.string().nullish(),
	mode: z.literal(['development', 'production', 'sandbox']).nullish(),
	settings: responseSettings1.nullish(),
	features: z.array(responseFeaturesItem2).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const responseListSitesResult4 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem3),
});
const args0 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	state: z.literal(['active', 'inactive']).optional(),
	cursor: z.string().optional(),
});
const args1 = z.strictObject({
	site_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseShippingAddressesItem5 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	account_id: z.string().nullish(),
	nickname: z.string().nullish(),
	street1: z.string().nullish(),
	street2: z.string().nullish(),
	city: z.string().nullish(),
	region: z.string().nullish(),
	postal_code: z.string().nullish(),
	country: z.string().nullish(),
	geo_code: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responsePreferredLocale6 = z.literal([
	'da-DK',
	'de-CH',
	'de-DE',
	'en-AU',
	'en-CA',
	'en-GB',
	'en-IE',
	'en-NZ',
	'en-US',
	'es-ES',
	'es-MX',
	'es-US',
	'fi-FI',
	'fr-BE',
	'fr-CA',
	'fr-CH',
	'fr-FR',
	'hi-IN',
	'it-IT',
	'ja-JP',
	'ko-KR',
	'nl-BE',
	'nl-NL',
	'pl-PL',
	'pt-BR',
	'pt-PT',
	'ro-RO',
	'ru-RU',
	'sk-SK',
	'sv-SE',
	'tr-TR',
	'zh-CN',
]);
const responseExternalAccountsItem7 = z.object({
	object: z.string().nullish(),
	id: z.string().min(1),
	external_account_code: z.string().nullish(),
	external_connection_type: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseFraud8 = z
	.object({
		score: z.int().nullish(),
		decision: z.literal(['approve', 'decline', 'escalate', 'review']).nullish(),
		risk_rules_triggered: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseUpdatedBy9 = z
	.object({ ip: z.string().nullish(), country: z.string().nullish() })
	.refine((value) => Object.keys(value).length > 0);
const responseBillingInfo10 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	account_id: z.string().nullish(),
	valid: z.boolean().nullish(),
	fraud: responseFraud8.nullish(),
	primary_payment_method: z.boolean().nullish(),
	backup_payment_method: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	updated_by: responseUpdatedBy9.nullish(),
});
const responseDataItem11 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	state: z.literal(['active', 'inactive']).nullish(),
	shipping_addresses: z.array(responseShippingAddressesItem5).nullish(),
	has_live_subscription: z.boolean().nullish(),
	has_active_subscription: z.boolean().nullish(),
	has_future_subscription: z.boolean().nullish(),
	has_canceled_subscription: z.boolean().nullish(),
	has_paused_subscription: z.boolean().nullish(),
	has_past_due_invoice: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
	code: z.string().nullish(),
	override_business_entity_id: z.string().nullish(),
	preferred_locale: responsePreferredLocale6.nullish(),
	preferred_time_zone: z.string().nullish(),
	tax_exempt: z.boolean().nullish(),
	exemption_certificate: z.string().nullish(),
	external_accounts: z.array(responseExternalAccountsItem7).nullish(),
	parent_account_id: z.string().nullish(),
	bill_to: z.literal(['parent', 'self']).nullish(),
	dunning_campaign_id: z.string().nullish(),
	invoice_template_id: z.string().nullish(),
	billing_info: responseBillingInfo10.nullish(),
	entity_use_code: z.string().nullish(),
	bill_date: z.string().nullish(),
});
const responseListAccountsResult12 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem11),
});
const args2 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	email: z.string().optional(),
	subscriber: z.boolean().optional(),
	past_due: z.literal([true]).optional(),
	cursor: z.string().optional(),
});
const inputChannel13 = z.literal([
	'advertising',
	'blog',
	'direct_traffic',
	'email',
	'events',
	'marketing_content',
	'organic_search',
	'other',
	'outbound_sales',
	'paid_search',
	'public_relations',
	'referral',
	'social_media',
]);
const inputAcquisition14 = z.strictObject({
	cost: z.array(z.record(z.string(), z.json())).optional(),
	channel: inputChannel13.optional(),
	subchannel: z.string().optional(),
	campaign: z.string().optional(),
	acquired_at: z.iso.datetime({ offset: true }).optional(),
});
const inputExternalAccountsItem15 = z.strictObject({
	external_account_code: z.string(),
	external_connection_type: z.string(),
});
const inputShippingAddressesItem16 = z.strictObject({
	nickname: z.string().max(255).optional(),
	first_name: z.string().max(255),
	last_name: z.string().max(255),
	company: z.string().max(255).optional(),
	email: z.string().max(255).optional(),
	vat_number: z.string().max(20).optional(),
	phone: z.string().max(30).optional(),
	street1: z.string().max(255),
	street2: z.string().max(255).optional(),
	city: z.string().max(255),
	region: z.string().max(255).optional(),
	postal_code: z.string().max(20),
	geo_code: z.string().max(20).optional(),
	country: z.string().max(50),
});
const inputAddress17 = z.strictObject({
	phone: z.string().optional(),
	street1: z.string().max(50).optional(),
	street2: z.string().max(50).optional(),
	city: z.string().optional(),
	region: z.string().optional(),
	postal_code: z.string().optional(),
	country: z.string().optional(),
	geo_code: z.string().max(20).optional(),
});
const inputPaymentGatewayReferencesItem18 = z.strictObject({
	token: z.string().optional(),
	reference_type: z
		.literal(['stripe_confirmation_token', 'upi_vpa'])
		.optional(),
});
const inputGatewayAttributes19 = z.strictObject({
	account_reference: z.string().max(264).optional(),
});
const inputType20 = z.literal([
	'bacs',
	'becs',
	'pix-automatico',
	'mercadopago',
	'upi-autopay',
]);
const inputCardType21 = z.literal([
	'American Express',
	'Dankort',
	'Diners Club',
	'Discover',
	'ELO',
	'Forbrugsforeningen',
	'Hipercard',
	'JCB',
	'Laser',
	'Maestro',
	'MasterCard',
	'Test Card',
	'Union Pay',
	'Unknown',
	'Visa',
	'Tarjeta Naranja',
]);
const inputCardNetworkPreference22 = z.literal([
	'Bancontact',
	'CartesBancaires',
	'Dankort',
	'MasterCard',
	'Visa',
]);
const inputBillingInfo23 = z.strictObject({
	token_id: z.string().max(22).optional(),
	first_name: z.string().max(50).optional(),
	last_name: z.string().max(50).optional(),
	company: z.string().max(100).optional(),
	address: inputAddress17.optional(),
	currency: z.string().optional(),
	vat_number: z.string().optional(),
	ip_address: z.string().max(20).optional(),
	gateway_token: z.string().max(50).optional(),
	gateway_code: z.string().max(12).optional(),
	backup_gateway_code: z.string().max(12).optional(),
	payment_gateway_references: z
		.array(inputPaymentGatewayReferencesItem18)
		.optional(),
	gateway_attributes: inputGatewayAttributes19.optional(),
	amazon_billing_agreement_id: z.string().optional(),
	paypal_billing_agreement_id: z.string().optional(),
	roku_billing_agreement_id: z.string().optional(),
	fraud_session_id: z.string().optional(),
	adyen_risk_profile_reference_id: z.string().optional(),
	transaction_type: z.literal(['moto']).optional(),
	three_d_secure_action_result_token_id: z.string().max(22).optional(),
	name_on_account: z.string().max(255).optional(),
	type: inputType20.optional(),
	account_type: z.literal(['checking', 'savings']).optional(),
	tax_identifier: z.string().optional(),
	tax_identifier_type: z.literal(['cpf', 'cnpj', 'cuit']).optional(),
	primary_payment_method: z.boolean().optional(),
	backup_payment_method: z.boolean().optional(),
	external_hpp_type: z.literal(['adyen']).optional(),
	online_banking_payment_type: z.literal(['ideal', 'sofort']).optional(),
	card_type: inputCardType21.optional(),
	card_network_preference: inputCardNetworkPreference22.optional(),
	return_url: z.string().optional(),
	authentication_method: z
		.literal(['vpa', 'qr-code', 'app-deep-links'])
		.optional(),
	store_billing_info: z.boolean().optional(),
});
const inputCustomFieldsItem24 = z.strictObject({
	name: z.string().max(50),
	value: z.string().max(255),
});
const inputCreateAccountBody25 = z.strictObject({
	code: z.string().max(50),
	acquisition: inputAcquisition14.optional(),
	external_accounts: z.array(inputExternalAccountsItem15).optional(),
	shipping_addresses: z.array(inputShippingAddressesItem16).optional(),
	username: z.string().max(255).optional(),
	email: z.email().max(255).optional(),
	preferred_locale: responsePreferredLocale6.optional(),
	preferred_time_zone: z.string().optional(),
	cc_emails: z.string().max(255).optional(),
	first_name: z.string().max(255).optional(),
	last_name: z.string().max(255).optional(),
	company: z.string().max(100).optional(),
	vat_number: z.string().max(20).optional(),
	tax_exempt: z.boolean().optional(),
	exemption_certificate: z.string().max(30).optional(),
	override_business_entity_id: z.string().optional(),
	parent_account_code: z.string().max(50).optional(),
	parent_account_id: z.string().max(13).optional(),
	bill_to: z.literal(['parent', 'self']).optional(),
	transaction_type: z.literal(['moto']).optional(),
	dunning_campaign_id: z.string().optional(),
	invoice_template_id: z.string().optional(),
	address: inputAddress17.optional(),
	billing_info: inputBillingInfo23.optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	entity_use_code: z.string().optional(),
	bill_date: z.iso.datetime({ offset: true }).optional(),
});
const args3 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateAccountBody25,
});
const args4 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateAccountBody26 = z.strictObject({
	username: z.string().max(255).optional(),
	email: z.email().max(255).optional(),
	preferred_locale: responsePreferredLocale6.optional(),
	preferred_time_zone: z.string().optional(),
	cc_emails: z.string().max(255).optional(),
	first_name: z.string().max(255).optional(),
	last_name: z.string().max(255).optional(),
	company: z.string().max(100).optional(),
	vat_number: z.string().max(20).optional(),
	tax_exempt: z.boolean().optional(),
	exemption_certificate: z.string().max(30).optional(),
	override_business_entity_id: z.string().optional(),
	parent_account_code: z.string().max(50).optional(),
	parent_account_id: z.string().max(13).optional(),
	bill_to: z.literal(['parent', 'self']).optional(),
	transaction_type: z.literal(['moto']).optional(),
	dunning_campaign_id: z.string().optional(),
	invoice_template_id: z.string().optional(),
	address: inputAddress17.optional(),
	billing_info: inputBillingInfo23.optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	entity_use_code: z.string().optional(),
	bill_date: z.iso.datetime({ offset: true }).optional(),
});
const args5 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateAccountBody26,
});
const args6 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	redact: z.boolean().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const args7 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseAccount27 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	parent_account_id: z.string().nullish(),
	bill_to: z.string().nullish(),
	dunning_campaign_id: z.string().nullish(),
});
const responseGetAccountAcquisitionResult28 = z.object({
	cost: z.array(z.record(z.string(), z.json())).nullish(),
	channel: inputChannel13.nullish(),
	subchannel: z.string().nullish(),
	campaign: z.string().nullish(),
	acquired_at: z.string().nullish(),
	id: z.string().min(1),
	object: z.string().nullish(),
	account: responseAccount27.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args9 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputAcquisition14,
});
const result10 = z.object({ status: z.literal(204) });
const responseBalancesItem29 = z
	.object({
		currency: z.string().nullish(),
		amount: z.number().nullish(),
		processing_prepayment_amount: z.number().nullish(),
		available_credit_amount: z.number().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseGetAccountBalanceResult30 = z
	.object({
		object: z.string().nullish(),
		account: responseAccount27.nullish(),
		past_due: z.boolean().nullish(),
		balances: z.array(responseBalancesItem29).nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const args14 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputBillingInfo23,
});
const inputVerifyBillingInfoBody31 = z.strictObject({
	gateway_code: z.string().max(13).optional(),
	three_d_secure_action_result_token_id: z.string().optional(),
});
const responseState32 = z.literal([
	'open',
	'pending',
	'processing',
	'past_due',
	'paid',
	'closed',
	'failed',
	'voided',
]);
const responseInvoice33 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	number: z.string().nullish(),
	business_entity_id: z.string().nullish(),
	type: z.literal(['charge', 'credit', 'legacy']).nullish(),
	state: responseState32.nullish(),
});
const responseMerchantReasonCode34 = z.literal([
	'incremental',
	'no_show',
	'resubmission',
	'service_extension',
	'split_shipment',
	'top_up',
]);
const responseType35 = z.literal([
	'authorization',
	'capture',
	'purchase',
	'refund',
	'verify',
]);
const responseOrigin36 = z.literal([
	'api',
	'chargeback',
	'external_recovery',
	'force_collect',
	'hpp',
	'merchant',
	'recurly_admin',
	'recurlyjs',
	'recurring',
	'refunded_externally',
	'transparent',
	'token_api',
	'api_force_collect',
	'api_sub_change',
	'api_verify_card',
	'refund_balance',
	'amazon_v2_ipn',
]);
const responseStatus37 = z.literal([
	'chargeback',
	'declined',
	'error',
	'pending',
	'processing',
	'scheduled',
	'success',
	'void',
]);
const responsePaymentGateway38 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
});
const responseAvsCheck39 = z.literal([
	'A',
	'B',
	'C',
	'D',
	'E',
	'F',
	'G',
	'H',
	'I',
	'J',
	'K',
	'L',
	'M',
	'N',
	'O',
	'P',
	'Q',
	'R',
	'S',
	'T',
	'U',
	'V',
	'W',
	'X',
	'Y',
	'Z',
]);
const responseVerifyBillingInfoResult40 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	uuid: z.string().nullish(),
	original_transaction_id: z.string().nullish(),
	account: responseAccount27.nullish(),
	initiator: z.literal(['customer', 'merchant']).nullish(),
	invoice: responseInvoice33.nullish(),
	merchant_reason_code: responseMerchantReasonCode34.nullish(),
	voided_by_invoice: responseInvoice33.nullish(),
	subscription_ids: z.array(z.string()).nullish(),
	type: responseType35.nullish(),
	origin: responseOrigin36.nullish(),
	currency: z.string().nullish(),
	description: z.string().nullish(),
	amount: z.number().nullish(),
	status: responseStatus37.nullish(),
	success: z.boolean().nullish(),
	backup_payment_method_used: z.boolean().nullish(),
	refunded: z.boolean().nullish(),
	collection_method: z.literal(['automatic', 'manual']).nullish(),
	ip_address_country: z.string().nullish(),
	status_code: z.string().nullish(),
	status_message: z.string().nullish(),
	customer_message_locale: z.string().nullish(),
	payment_gateway: responsePaymentGateway38.nullish(),
	gateway_reference: z.string().nullish(),
	gateway_response_code: z.string().nullish(),
	gateway_response_time: z.number().nullish(),
	cvv_check: z.literal(['D', 'I', 'M', 'N', 'P', 'S', 'U', 'X']).nullish(),
	avs_check: responseAvsCheck39.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	voided_at: z.string().nullish(),
	collected_at: z.string().nullish(),
});
const args16 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputVerifyBillingInfoBody31.optional(),
});
const responseListBillingInfosResult41 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseBillingInfo10),
});
const args17 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	cursor: z.string().optional(),
});
const args19 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	billing_info_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args20 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	billing_info_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputBillingInfo23,
});
const args21 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	billing_info_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const args22 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	billing_info_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputVerifyBillingInfoBody31.optional(),
});
const responseUniqueCouponCode42 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	state: z
		.literal(['expired', 'inactive', 'maxed_out', 'redeemable'])
		.nullish(),
	bulk_coupon_id: z.string().nullish(),
	bulk_coupon_code: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	redeemed_at: z.string().nullish(),
	expired_at: z.string().nullish(),
	redeem_by_date: z.string().nullish(),
});
const responsePlansItem43 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
});
const responseItemsItem44 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	state: z.literal(['active', 'inactive']).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
});
const responseCurrenciesItem45 = z
	.object({ currency: z.string().nullish(), amount: z.number().nullish() })
	.refine((value) => Object.keys(value).length > 0);
const responseTrial46 = z
	.object({
		unit: z.literal(['day', 'month', 'week', 'billing_period']).nullish(),
		length: z.int().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseDiscount47 = z
	.object({
		type: z.literal(['fixed', 'free_trial', 'percent']).nullish(),
		percent: z.int().nullish(),
		currencies: z.array(responseCurrenciesItem45).nullish(),
		trial: responseTrial46.nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseCoupon48 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	state: z.literal(['expired', 'maxed_out', 'redeemable']).nullish(),
	max_redemptions: z.int().nullish(),
	max_redemptions_per_account: z.int().nullish(),
	unique_coupon_codes_count: z.int().nullish(),
	unique_code_template: z.string().nullish(),
	unique_coupon_code: responseUniqueCouponCode42.nullish(),
	duration: z
		.literal(['forever', 'single_use', 'temporal', 'billing_periods'])
		.nullish(),
	temporal_amount: z.int().nullish(),
	temporal_unit: z
		.literal(['day', 'month', 'week', 'year', 'billing_period'])
		.nullish(),
	free_trial_unit: z
		.literal(['day', 'month', 'week', 'billing_period'])
		.nullish(),
	free_trial_amount: z.int().nullish(),
	applies_to_all_plans: z.boolean().nullish(),
	applies_to_all_items: z.boolean().nullish(),
	applies_to_non_plan_charges: z.boolean().nullish(),
	plans: z.array(responsePlansItem43).nullish(),
	items: z.array(responseItemsItem44).nullish(),
	redemption_resource: z.literal(['account', 'subscription']).nullish(),
	discount: responseDiscount47.nullish(),
	discount_application_mode: z.literal(['full_amount', 'draw_down']).nullish(),
	discount_periods: z.int().nullish(),
	coupon_type: z.literal(['bulk', 'single_code']).nullish(),
	hosted_page_description: z.string().nullish(),
	invoice_description: z.string().nullish(),
	redeem_by: z.string().nullish(),
	redeem_by_interval_unit: z
		.literal(['day', 'week', 'month', 'year'])
		.nullish(),
	redeem_by_interval_amount: z.int().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	expired_at: z.string().nullish(),
});
const responseRemainingDuration49 = z
	.object({
		type: z
			.literal(['forever', 'single_use', 'temporal', 'billing_periods'])
			.nullish(),
		expires_at: z.string().nullish(),
		redemptions_remaining: z.int().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseDataItem50 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	uuid: z.string().nullish(),
	account: responseAccount27.nullish(),
	subscription_id: z.string().nullish(),
	coupon: responseCoupon48.nullish(),
	state: z.literal(['active', 'inactive']).nullish(),
	remaining_duration: responseRemainingDuration49.nullish(),
	currency: z.string().nullish(),
	discounted: z.number().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	removed_at: z.string().nullish(),
	remaining_discount: z.number().nullish(),
	discount_period_ends_at: z.string().nullish(),
});
const responseListAccountCouponRedemptionsResult51 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem50),
});
const args23 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	state: z.literal(['active', 'inactive']).optional(),
	cursor: z.string().optional(),
});
const args24 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	cursor: z.string().optional(),
});
const inputCreateCouponRedemptionBody52 = z.strictObject({
	coupon_id: z.string(),
	currency: z.string().max(3).optional(),
	subscription_id: z.string().optional(),
});
const args25 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCouponRedemptionBody52,
});
const args27 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	coupon_redemption_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args28 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	coupon_redemption_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseDataItem53 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	uuid: z.string().nullish(),
	action: z.literal(['payment', 'reduction', 'refund', 'write_off']).nullish(),
	account: responseAccount27.nullish(),
	applied_to_invoice: responseInvoice33.nullish(),
	original_invoice: responseInvoice33.nullish(),
	currency: z.string().nullish(),
	amount: z.number().nullish(),
	original_credit_payment_id: z.string().nullish(),
	refund_transaction: responseVerifyBillingInfoResult40.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	voided_at: z.string().nullish(),
});
const responseListAccountCreditPaymentsResult54 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem53),
});
const args29 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	cursor: z.string().optional(),
});
const responseListAccountExternalAccountResult55 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseExternalAccountsItem7),
});
const args31 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputExternalAccountsItem15.optional(),
});
const args32 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	external_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateAccountExternalAccountBody56 = z.strictObject({
	external_account_code: z.string().optional(),
	external_connection_type: z.string().optional(),
});
const args33 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	external_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateAccountExternalAccountBody56.optional(),
});
const args34 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	external_account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseExternalProductReference57 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	reference_code: z.string().nullish(),
	external_connection_type: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseExternalProduct58 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	name: z.string().nullish(),
});
const responseExternalPaymentPhasesItem59 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	started_at: z.string().nullish(),
	ends_at: z.string().nullish(),
	starting_billing_period_index: z.int().nullish(),
	ending_billing_period_index: z.int().nullish(),
	offer_type: z.string().nullish(),
	offer_name: z.string().nullish(),
	period_count: z.int().nullish(),
	period_length: z.string().nullish(),
	amount: z.string().nullish(),
	currency: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseExternalSubscription60 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	account: responseAccount27.nullish(),
	external_product_reference: responseExternalProductReference57.nullish(),
	external_product: responseExternalProduct58.nullish(),
	plan: responsePlansItem43.nullish(),
	external_payment_phases: z
		.array(responseExternalPaymentPhasesItem59)
		.nullish(),
	external_id: z.string().nullish(),
	uuid: z.string().nullish(),
	last_purchased: z.string().nullish(),
	auto_renew: z.boolean().nullish(),
	in_grace_period: z.boolean().nullish(),
	app_identifier: z.string().nullish(),
	quantity: z.int().nullish(),
	state: z.string().nullish(),
	activated_at: z.string().nullish(),
	canceled_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	trial_started_at: z.string().nullish(),
	trial_ends_at: z.string().nullish(),
	test: z.boolean().nullish(),
	imported: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseLineItemsItem61 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	account: responseAccount27.nullish(),
	currency: z.string().nullish(),
	unit_amount: z.string().nullish(),
	quantity: z.int().nullish(),
	description: z.string().nullish(),
	external_product_reference: responseExternalProductReference57.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseDataItem62 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	account: responseAccount27.nullish(),
	external_subscription: responseExternalSubscription60.nullish(),
	external_id: z.string().nullish(),
	state: z.literal(['paid']).nullish(),
	total: z.string().nullish(),
	currency: z.string().nullish(),
	line_items: z.array(responseLineItemsItem61).nullish(),
	purchased_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseListAccountExternalInvoicesResult63 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem62),
});
const args35 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	cursor: z.string().optional(),
});
const inputState64 = z.literal([
	'pending',
	'processing',
	'past_due',
	'paid',
	'failed',
	'open',
	'closed',
	'voided',
]);
const responseOrigin65 = z.literal([
	'carryforward_credit',
	'carryforward_gift_credit',
	'credit',
	'external_refund',
	'gift_card',
	'immediate_change',
	'import',
	'line_item_refund',
	'open_amount_refund',
	'prepayment',
	'purchase',
	'refund',
	'renewal',
	'termination',
	'usage_correction',
	'write_off',
]);
const responseCoupon66 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	state: z.literal(['expired', 'maxed_out', 'redeemable']).nullish(),
	discount: responseDiscount47.nullish(),
	coupon_type: z.literal(['bulk', 'single_code']).nullish(),
	expired_at: z.string().nullish(),
});
const responseCouponRedemptionsItem67 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	coupon: responseCoupon66.nullish(),
	state: z.literal(['active', 'inactive']).nullish(),
	remaining_duration: responseRemainingDuration49.nullish(),
	discounted: z.number().nullish(),
	created_at: z.string().nullish(),
	remaining_discount: z.number().nullish(),
	discount_period_ends_at: z.string().nullish(),
});
const responseReferenceOnlyCurrencyConversion68 = z
	.object({
		currency: z.string().nullish(),
		subtotal_in_cents: z.number().nullish(),
		tax_in_cents: z.number().nullish(),
		rate: z.string().nullish(),
		source: z.string().nullish(),
		date: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseTaxDetailsItem69 = z
	.object({
		type: z.string().nullish(),
		region: z.string().nullish(),
		rate: z.number().nullish(),
		tax: z.number().nullish(),
		name: z.string().nullish(),
		level: z.string().nullish(),
		billable: z.boolean().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseTaxInfo70 = z
	.object({
		type: z.string().nullish(),
		region: z.string().nullish(),
		rate: z.number().nullish(),
		tax_details: z.array(responseTaxDetailsItem69).nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseRevenueScheduleType71 = z.literal([
	'at_invoice',
	'at_range_end',
	'at_range_start',
	'evenly',
	'never',
]);
const responseOrigin72 = z.literal([
	'add_on',
	'add_on_trial',
	'carryforward',
	'coupon',
	'credit',
	'debit',
	'one_time',
	'plan',
	'plan_trial',
	'setup_fee',
	'prepayment',
]);
const responseCreditReasonCode73 = z.literal([
	'general',
	'gift_card',
	'promotional',
	'refund',
	'service',
	'write_off',
]);
const responseDiscountsItem74 = z
	.object({
		object: z.string().nullish(),
		coupon_id: z.string().nullish(),
		coupon_redemption_id: z.string().nullish(),
		order_applied: z.int().nullish(),
		discount_amount: z.number().nullish(),
		currency: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseLineItemsItem75 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	uuid: z.string().nullish(),
	type: z.literal(['charge', 'credit']).nullish(),
	item_code: z.string().nullish(),
	item_id: z.string().nullish(),
	external_sku: z.string().nullish(),
	revenue_schedule_type: responseRevenueScheduleType71.nullish(),
	state: z.literal(['invoiced', 'pending']).nullish(),
	legacy_category: z
		.literal(['applied_credit', 'carryforward', 'charge', 'credit'])
		.nullish(),
	account: responseAccount27.nullish(),
	bill_for_account_id: z.string().nullish(),
	subscription_id: z.string().nullish(),
	plan_id: z.string().nullish(),
	plan_code: z.string().nullish(),
	add_on_id: z.string().nullish(),
	add_on_code: z.string().nullish(),
	invoice_id: z.string().nullish(),
	invoice_number: z.string().nullish(),
	previous_line_item_id: z.string().nullish(),
	original_line_item_invoice_id: z.string().nullish(),
	origin: responseOrigin72.nullish(),
	accounting_code: z.string().nullish(),
	product_code: z.string().nullish(),
	credit_reason_code: responseCreditReasonCode73.nullish(),
	currency: z.string().nullish(),
	amount: z.number().nullish(),
	description: z.string().nullish(),
	quantity: z.int().nullish(),
	quantity_decimal: z.string().nullish(),
	unit_amount: z.number().nullish(),
	unit_amount_decimal: z.string().nullish(),
	tax_inclusive: z.boolean().nullish(),
	subtotal: z.number().nullish(),
	discount: z.number().nullish(),
	discounts: z.array(responseDiscountsItem74).nullish(),
	liability_gl_account_code: z.string().nullish(),
	revenue_gl_account_code: z.string().nullish(),
	performance_obligation_id: z.string().nullish(),
	tax: z.number().nullish(),
	taxable: z.boolean().nullish(),
	tax_exempt: z.boolean().nullish(),
	avalara_transaction_type: z.int().nullish(),
	avalara_service_type: z.int().nullish(),
	vertex_transaction_type: z.literal(['sale', 'rental', 'lease']).nullish(),
	tax_code: z.string().nullish(),
	harmonized_system_code: z.string().nullish(),
	tax_info: responseTaxInfo70.nullish(),
	origin_tax_address_source: z.literal(['origin', 'destination']).nullish(),
	destination_tax_address_source: z
		.literal(['destination', 'origin'])
		.nullish(),
	proration_rate: z.number().nullish(),
	refund: z.boolean().nullish(),
	refunded_quantity: z.int().nullish(),
	refunded_quantity_decimal: z.string().nullish(),
	credit_applied: z.number().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseDataItem76 = z.object({
	id: z.string().min(1),
	uuid: z.string().nullish(),
	object: z.string().nullish(),
	type: z.literal(['charge', 'credit', 'legacy']).nullish(),
	origin: responseOrigin65.nullish(),
	state: responseState32.nullish(),
	account: responseAccount27.nullish(),
	billing_info_id: z.string().nullish(),
	subscription_ids: z.array(z.string()).nullish(),
	previous_invoice_id: z.string().nullish(),
	number: z.string().nullish(),
	collection_method: z.literal(['automatic', 'manual']).nullish(),
	po_number: z.string().nullish(),
	net_terms: z.int().nullish(),
	net_terms_type: z.literal(['net', 'eom']).nullish(),
	currency: z.string().nullish(),
	discount: z.number().nullish(),
	coupon_redemptions: z.array(responseCouponRedemptionsItem67).nullish(),
	subtotal: z.number().nullish(),
	subtotal_after_discount: z.number().nullish(),
	tax: z.number().nullish(),
	reference_only_currency_conversion:
		responseReferenceOnlyCurrencyConversion68.nullish(),
	total: z.number().nullish(),
	refundable_amount: z.number().nullish(),
	paid: z.number().nullish(),
	balance: z.number().nullish(),
	tax_info: responseTaxInfo70.nullish(),
	used_tax_service: z.boolean().nullish(),
	vat_reverse_charge_notes: z.string().nullish(),
	terms_and_conditions: z.string().nullish(),
	customer_notes: z.string().nullish(),
	line_items: z.array(responseLineItemsItem75).nullish(),
	has_more_line_items: z.boolean().nullish(),
	transactions: z.array(responseVerifyBillingInfoResult40).nullish(),
	credit_payments: z.array(responseDataItem53).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	due_at: z.string().nullish(),
	closed_at: z.string().nullish(),
	dunning_campaign_id: z.string().nullish(),
	dunning_events_sent: z.int().nullish(),
	final_dunning_event: z.boolean().nullish(),
	business_entity_id: z.string().nullish(),
});
const responseListAccountInvoicesResult77 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem76),
});
const args36 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	state: inputState64.optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	type: z.literal(['charge', 'credit', 'legacy', 'non-legacy']).optional(),
	cursor: z.string().optional(),
});
const inputAllowedOriginsItem78 = z.literal([
	'line_item_refund',
	'open_amount_refund',
	'immediate_change',
	'termination',
	'credit',
	'write_off',
	'refund',
	'external_refund',
	'carryforward_credit',
	'usage_correction',
	'prepayment',
	'gift_card',
	'carryforward_gift_credit',
]);
const inputCreditApplicationPolicy79 = z.strictObject({
	mode: z.literal(['all', 'none']),
	allowed_origins: z.array(inputAllowedOriginsItem78).optional(),
});
const inputCreateInvoiceBody80 = z.strictObject({
	currency: z.string().max(3),
	business_entity_id: z.string().optional(),
	business_entity_code: z.string().optional(),
	collection_method: z.literal(['automatic', 'manual']).optional(),
	charge_customer_notes: z.string().optional(),
	credit_customer_notes: z.string().optional(),
	net_terms: z.int().min(0).optional(),
	net_terms_type: z.literal(['net', 'eom']).optional(),
	credit_application_policy: inputCreditApplicationPolicy79.optional(),
	po_number: z.string().max(50).optional(),
	terms_and_conditions: z.string().optional(),
	vat_reverse_charge_notes: z.string().optional(),
	vertex_transaction_type: z.literal(['sale', 'rental', 'lease']).optional(),
	transaction_descriptor_suffix: z.string().max(255).optional(),
});
const responseCreateInvoiceResult81 = z
	.object({
		object: z.string().nullish(),
		charge_invoice: responseDataItem76.nullish(),
		credit_invoices: z.array(responseDataItem76).nullish(),
		verification_transactions: z
			.array(responseVerifyBillingInfoResult40)
			.nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const args37 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateInvoiceBody80,
});
const responseListAccountLineItemsResult82 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseLineItemsItem75),
});
const args39 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	original: z.literal([true]).optional(),
	state: z.literal(['invoiced', 'pending']).optional(),
	type: z.literal(['charge', 'credit']).optional(),
	cursor: z.string().optional(),
});
const inputCreateLineItemBody83 = z.strictObject({
	currency: z.string().max(3),
	unit_amount: z.number(),
	tax_inclusive: z.boolean().optional(),
	quantity: z.int().optional(),
	description: z.string().max(255).optional(),
	item_code: z.string().max(50).optional(),
	item_id: z.string().max(13).optional(),
	revenue_schedule_type: responseRevenueScheduleType71.optional(),
	type: z.literal(['charge', 'credit']),
	credit_reason_code: z
		.literal(['general', 'promotional', 'service'])
		.optional(),
	accounting_code: z.string().max(20).optional(),
	liability_gl_account_id: z.string().max(13).optional(),
	revenue_gl_account_id: z.string().max(13).optional(),
	performance_obligation_id: z.string().max(13).optional(),
	tax_exempt: z.boolean().optional(),
	avalara_transaction_type: z.int().min(0).optional(),
	avalara_service_type: z.int().min(0).optional(),
	vertex_transaction_type: z.literal(['sale', 'rental', 'lease']).optional(),
	tax_code: z.string().max(50).optional(),
	harmonized_system_code: z.string().max(25).optional(),
	product_code: z.string().max(50).optional(),
	origin: z.literal(['external_gift_card', 'prepayment']).optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	start_date: z.iso.datetime({ offset: true }).optional(),
	end_date: z.iso.datetime({ offset: true }).optional(),
	origin_tax_address_source: z.literal(['origin', 'destination']).optional(),
	destination_tax_address_source: z
		.literal(['destination', 'origin'])
		.optional(),
});
const args40 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateLineItemBody83,
});
const responseUser84 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	time_zone: z.string().nullish(),
	created_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const responseDataItem85 = z.object({
	id: z.string().min(1).nullish(),
	object: z.string().nullish(),
	account_id: z.string().nullish(),
	user: responseUser84.nullish(),
	message: z.string(),
	created_at: z.string().nullish(),
});
const responseListAccountNotesResult86 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem85),
});
const args41 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	cursor: z.string().optional(),
});
const args42 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ message: z.string() }),
});
const args43 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	account_note_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args44 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	account_note_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseListShippingAddressesResult87 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseShippingAddressesItem5),
});
const args45 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	cursor: z.string().optional(),
});
const args46 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputShippingAddressesItem16,
});
const args47 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	shipping_address_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateShippingAddressBody88 = z.strictObject({
	nickname: z.string().max(255).optional(),
	first_name: z.string().max(255).optional(),
	last_name: z.string().max(255).optional(),
	company: z.string().max(255).optional(),
	email: z.string().max(255).optional(),
	vat_number: z.string().max(20).optional(),
	phone: z.string().max(30).optional(),
	street1: z.string().max(255).optional(),
	street2: z.string().max(255).optional(),
	city: z.string().max(255).optional(),
	region: z.string().max(255).optional(),
	postal_code: z.string().max(20).optional(),
	country: z.string().max(50).optional(),
	geo_code: z.string().max(20).optional(),
});
const args48 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	shipping_address_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateShippingAddressBody88,
});
const args49 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	shipping_address_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputState89 = z.literal([
	'active',
	'canceled',
	'expired',
	'future',
	'in_trial',
	'live',
]);
const responseState90 = z.literal([
	'active',
	'canceled',
	'expired',
	'failed',
	'future',
	'paused',
]);
const responseShipping91 = z
	.object({
		object: z.string().nullish(),
		method: responsePlansItem43.nullish(),
		amount: z.number().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseAddOn92 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	add_on_type: z.literal(['fixed', 'usage']).nullish(),
	usage_type: z.literal(['price', 'percentage']).nullish(),
	usage_percentage: z.number().nullish(),
	measured_unit_id: z.string().nullish(),
	item_id: z.string().nullish(),
	external_sku: z.string().nullish(),
	accounting_code: z.string().nullish(),
});
const responseTiersItem93 = z
	.object({
		ending_quantity: z.int().nullish(),
		unit_amount: z.number().nullish(),
		unit_amount_decimal: z.string().nullish(),
		usage_percentage: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responsePercentageTiersItem94 = z
	.object({
		ending_amount: z.number().nullish(),
		usage_percentage: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseAddOnsItem95 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	subscription_id: z.string().nullish(),
	add_on: responseAddOn92.nullish(),
	add_on_source: z.literal(['plan_add_on', 'item']).nullish(),
	quantity: z.int().nullish(),
	unit_amount: z.number().nullish(),
	unit_amount_decimal: z.string().nullish(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.nullish(),
	tier_type: z.literal(['flat', 'tiered', 'stairstep', 'volume']).nullish(),
	usage_calculation_type: z.literal(['cumulative', 'last_in_period']).nullish(),
	usage_timeframe: z.literal(['billing_period', 'subscription_term']).nullish(),
	tiers: z.array(responseTiersItem93).nullish(),
	percentage_tiers: z.array(responsePercentageTiersItem94).nullish(),
	usage_percentage: z.number().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	expired_at: z.string().nullish(),
});
const responseBillingInfo96 = z
	.object({ three_d_secure_action_result_token_id: z.string().nullish() })
	.refine((value) => Object.keys(value).length > 0);
const responseRampIntervalsItem97 = z
	.object({
		starting_billing_cycle: z.int().nullish(),
		remaining_billing_cycles: z.int().nullish(),
		starting_on: z.string().nullish(),
		ending_on: z.string().nullish(),
		unit_amount: z.number().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responsePendingChange98 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	subscription_id: z.string().nullish(),
	plan: responsePlansItem43.nullish(),
	add_ons: z.array(responseAddOnsItem95).nullish(),
	unit_amount: z.number().nullish(),
	tax_inclusive: z.boolean().nullish(),
	quantity: z.int().nullish(),
	shipping: responseShipping91.nullish(),
	activate_at: z.string().nullish(),
	activated: z.boolean().nullish(),
	price_segment_id: z.string().nullish(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.nullish(),
	invoice_collection: responseCreateInvoiceResult81.nullish(),
	business_entity: responsePlansItem43.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
	billing_info: responseBillingInfo96.nullish(),
	ramp_intervals: z.array(responseRampIntervalsItem97).nullish(),
	next_bill_date: z.string().nullish(),
});
const responseCreditApplicationPolicy99 = z.object({
	mode: z.literal(['all', 'none']),
	allowed_origins: z.array(inputAllowedOriginsItem78).nullish(),
});
const responseDataItem100 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	uuid: z.string().nullish(),
	account: responseAccount27.nullish(),
	plan: responsePlansItem43.nullish(),
	state: responseState90.nullish(),
	shipping: responseShipping91.nullish(),
	coupon_redemptions: z.array(responseCouponRedemptionsItem67).nullish(),
	pending_change: responsePendingChange98.nullish(),
	current_period_started_at: z.string().nullish(),
	current_period_ends_at: z.string().nullish(),
	current_term_started_at: z.string().nullish(),
	current_term_ends_at: z.string().nullish(),
	trial_started_at: z.string().nullish(),
	trial_ends_at: z.string().nullish(),
	remaining_billing_cycles: z.int().nullish(),
	total_billing_cycles: z.int().nullish(),
	renewal_billing_cycles: z.int().nullish(),
	auto_renew: z.boolean().nullish(),
	ramp_intervals: z.array(responseRampIntervalsItem97).nullish(),
	paused_at: z.string().nullish(),
	remaining_pause_cycles: z.int().nullish(),
	resume_at: z.string().nullish(),
	currency: z.string().nullish(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.nullish(),
	unit_amount: z.number().nullish(),
	tax_inclusive: z.boolean().nullish(),
	quantity: z.int().nullish(),
	add_ons: z.array(responseAddOnsItem95).nullish(),
	add_ons_total: z.number().nullish(),
	subtotal: z.number().nullish(),
	tax: z.number().nullish(),
	tax_info: responseTaxInfo70.nullish(),
	price_segment_id: z.string().nullish(),
	total: z.number().nullish(),
	collection_method: z.literal(['automatic', 'manual']).nullish(),
	po_number: z.string().nullish(),
	net_terms: z.int().nullish(),
	net_terms_type: z.literal(['net', 'eom']).nullish(),
	credit_application_policy: responseCreditApplicationPolicy99.nullish(),
	terms_and_conditions: z.string().nullish(),
	customer_notes: z.string().nullish(),
	expiration_reason: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	activated_at: z.string().nullish(),
	canceled_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	bank_account_authorized_at: z.string().nullish(),
	gateway_code: z.string().nullish(),
	billing_info_id: z.string().nullish(),
	active_invoice_id: z.string().nullish(),
	business_entity_id: z.string().nullish(),
	started_with_gift: z.boolean().nullish(),
	converted_at: z.string().nullish(),
});
const responseListAccountSubscriptionsResult101 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem100),
});
const args50 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	state: inputState89.optional(),
	cursor: z.string().optional(),
});
const inputType102 = z.literal([
	'authorization',
	'capture',
	'payment',
	'purchase',
	'refund',
	'verify',
]);
const responseListAccountTransactionsResult103 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseVerifyBillingInfoResult40),
});
const args51 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	type: inputType102.optional(),
	success: z.literal([true]).optional(),
	cursor: z.string().optional(),
});
const args52 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	email: z.string().optional(),
	subscriber: z.boolean().optional(),
	past_due: z.literal([true]).optional(),
	cursor: z.string().optional(),
});
const responseListAccountAcquisitionResult104 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseGetAccountAcquisitionResult28),
});
const args53 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	cursor: z.string().optional(),
});
const responseListCouponsResult105 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseCoupon48),
});
const inputCurrenciesItem106 = z.strictObject({
	currency: z.string().optional(),
	discount: z.number().optional(),
});
const inputCreateCouponBody107 = z.strictObject({
	name: z.string(),
	max_redemptions: z.int().optional(),
	max_redemptions_per_account: z.int().optional(),
	hosted_description: z.string().optional(),
	invoice_description: z.string().max(255).optional(),
	redeem_by_date: z.string().optional(),
	redeem_by_interval_unit: z
		.literal(['day', 'week', 'month', 'year'])
		.optional(),
	redeem_by_interval_amount: z.int().min(1).optional(),
	code: z.string(),
	discount_type: z.literal(['fixed', 'free_trial', 'percent']),
	discount_percent: z.int().optional(),
	free_trial_unit: z
		.literal(['day', 'month', 'week', 'billing_period'])
		.optional(),
	free_trial_amount: z.int().min(1).max(9999).optional(),
	currencies: z.array(inputCurrenciesItem106).optional(),
	discount_application_mode: z.literal(['full_amount', 'draw_down']).optional(),
	discount_periods: z.int().min(1).max(9999).optional(),
	applies_to_non_plan_charges: z.boolean().optional(),
	applies_to_all_plans: z.boolean().optional(),
	applies_to_all_items: z.boolean().optional(),
	plan_codes: z.array(z.string()).optional(),
	item_codes: z.array(z.string()).optional(),
	duration: z
		.literal(['forever', 'single_use', 'temporal', 'billing_periods'])
		.optional(),
	temporal_amount: z.int().optional(),
	temporal_unit: z
		.literal(['day', 'month', 'week', 'year', 'billing_period'])
		.optional(),
	coupon_type: z.literal(['bulk', 'single_code']).optional(),
	unique_code_template: z.string().optional(),
	redemption_resource: z.literal(['account', 'subscription']).optional(),
});
const args55 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCouponBody107,
});
const args56 = z.strictObject({
	coupon_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateCouponBody108 = z.strictObject({
	name: z.string().optional(),
	max_redemptions: z.int().optional(),
	max_redemptions_per_account: z.int().optional(),
	hosted_description: z.string().optional(),
	invoice_description: z.string().max(255).optional(),
	redeem_by_date: z.string().optional(),
	redeem_by_interval_unit: z
		.literal(['day', 'week', 'month', 'year'])
		.optional(),
	redeem_by_interval_amount: z.int().min(1).optional(),
});
const args57 = z.strictObject({
	coupon_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateCouponBody108,
});
const args58 = z.strictObject({
	coupon_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputGenerateUniqueCouponCodesBody109 = z.strictObject({
	number_of_unique_codes: z.int().min(1).optional(),
});
const responseGenerateUniqueCouponCodesResult110 = z
	.object({
		limit: z.int().nullish(),
		order: z.string().nullish(),
		sort: z.string().nullish(),
		begin_time: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const args59 = z.strictObject({
	coupon_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGenerateUniqueCouponCodesBody109,
});
const inputGenerateUniqueCouponCodesSyncBody111 = z.strictObject({
	number_of_unique_codes: z.int().min(1).max(200),
});
const responseGenerateUniqueCouponCodesSyncResult112 = z
	.object({
		object: z.string().nullish(),
		unique_coupon_codes: z.array(responseUniqueCouponCode42).nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const args60 = z.strictObject({
	coupon_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputGenerateUniqueCouponCodesSyncBody111,
});
const responseListUniqueCouponCodesResult113 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseUniqueCouponCode42),
});
const args62 = z.strictObject({
	coupon_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	redeemed: z.literal([true, false]).optional(),
	cursor: z.string().optional(),
});
const args63 = z.strictObject({
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	cursor: z.string().optional(),
});
const args64 = z.strictObject({
	credit_payment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseDataItem114 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	related_type: z
		.literal(['account', 'item', 'plan', 'subscription', 'charge'])
		.nullish(),
	name: z.string().nullish(),
	user_access: z
		.literal(['api_only', 'read_only', 'write', 'set_only'])
		.nullish(),
	display_name: z.string().nullish(),
	tooltip: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const responseListCustomFieldDefinitionsResult115 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem114),
});
const args65 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	related_type: z
		.literal(['account', 'item', 'plan', 'subscription', 'charge'])
		.optional(),
	cursor: z.string().optional(),
});
const args66 = z.strictObject({
	custom_field_definition_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputCreateGeneralLedgerAccountBody116 = z.strictObject({
	code: z.string().max(255).optional(),
	description: z.string().max(255).optional(),
	account_type: z.literal(['liability', 'revenue']).optional(),
});
const responseCreateGeneralLedgerAccountResult117 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	description: z.string().nullish(),
	account_type: z.literal(['liability', 'revenue']).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args67 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateGeneralLedgerAccountBody116,
});
const responseListGeneralLedgerAccountsResult118 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseCreateGeneralLedgerAccountResult117),
});
const args68 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	account_type: z.literal(['liability', 'revenue']).optional(),
	cursor: z.string().optional(),
});
const args69 = z.strictObject({
	general_ledger_account_id: z
		.string()
		.max(13)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateGeneralLedgerAccountBody119 = z.strictObject({
	code: z.string().max(255).optional(),
	description: z.string().max(255).optional(),
});
const args70 = z.strictObject({
	general_ledger_account_id: z
		.string()
		.max(13)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateGeneralLedgerAccountBody119,
});
const responseGetPerformanceObligationResult120 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args71 = z.strictObject({
	performance_obligation_id: z
		.string()
		.max(13)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseGetPerformanceObligationsResult121 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseGetPerformanceObligationResult120),
});
const args72 = z.strictObject({});
const args73 = z.strictObject({
	invoice_template_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	email: z.string().optional(),
	subscriber: z.boolean().optional(),
	past_due: z.literal([true]).optional(),
	cursor: z.string().optional(),
});
const responseCurrenciesItem122 = z.object({
	currency: z.string(),
	unit_amount: z.number(),
	tax_inclusive: z.boolean().nullish(),
});
const responseDataItem123 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	state: z.literal(['active', 'inactive']).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	external_sku: z.string().nullish(),
	accounting_code: z.string().nullish(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.nullish(),
	performance_obligation_id: z.string().nullish(),
	liability_gl_account_id: z.string().nullish(),
	revenue_gl_account_id: z.string().nullish(),
	avalara_transaction_type: z.int().nullish(),
	avalara_service_type: z.int().nullish(),
	tax_code: z.string().nullish(),
	harmonized_system_code: z.string().nullish(),
	tax_exempt: z.boolean().nullish(),
	currencies: z.array(responseCurrenciesItem122).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const responseListItemsResult124 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem123),
});
const args74 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	state: z.literal(['active', 'inactive']).optional(),
	cursor: z.string().optional(),
});
const inputCurrenciesItem125 = z.strictObject({
	currency: z.string().max(3),
	unit_amount: z.number().min(0).max(1000000),
	tax_inclusive: z.boolean().optional(),
});
const inputCreateItemBody126 = z.strictObject({
	code: z.string().max(50),
	name: z.string().max(255),
	description: z.string().optional(),
	external_sku: z.string().max(50).optional(),
	accounting_code: z.string().max(20).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	performance_obligation_id: z.string().max(13).optional(),
	liability_gl_account_id: z.string().max(13).optional(),
	revenue_gl_account_id: z.string().max(13).optional(),
	avalara_transaction_type: z.int().min(0).optional(),
	avalara_service_type: z.int().min(0).optional(),
	tax_code: z.string().max(50).optional(),
	harmonized_system_code: z.string().max(25).optional(),
	tax_exempt: z.boolean().optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	currencies: z.array(inputCurrenciesItem125).optional(),
});
const args75 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateItemBody126,
});
const args76 = z.strictObject({
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateItemBody127 = z.strictObject({
	code: z.string().max(50).optional(),
	name: z.string().max(255).optional(),
	description: z.string().optional(),
	external_sku: z.string().max(50).optional(),
	accounting_code: z.string().max(20).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	performance_obligation_id: z.string().max(13).optional(),
	liability_gl_account_id: z.string().max(13).optional(),
	revenue_gl_account_id: z.string().max(13).optional(),
	avalara_transaction_type: z.int().min(0).optional(),
	avalara_service_type: z.int().min(0).optional(),
	tax_code: z.string().max(50).optional(),
	harmonized_system_code: z.string().max(25).optional(),
	tax_exempt: z.boolean().optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	currencies: z.array(inputCurrenciesItem125).optional(),
});
const args77 = z.strictObject({
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateItemBody127,
});
const args78 = z.strictObject({
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseDataItem128 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	state: z.literal(['active', 'inactive']).nullish(),
	description: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const responseListMeasuredUnitResult129 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem128),
});
const inputCreateMeasuredUnitBody130 = z.strictObject({
	name: z.string().max(255),
	display_name: z.string().max(50),
	description: z.string().optional(),
});
const args81 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateMeasuredUnitBody130,
});
const args82 = z.strictObject({
	measured_unit_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateMeasuredUnitBody131 = z.strictObject({
	name: z.string().max(255).optional(),
	display_name: z.string().max(50).optional(),
	description: z.string().optional(),
});
const args83 = z.strictObject({
	measured_unit_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateMeasuredUnitBody131,
});
const args84 = z.strictObject({
	measured_unit_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseDataItem132 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	name: z.string().nullish(),
	plan: responsePlansItem43.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	external_product_references: z
		.array(responseExternalProductReference57)
		.nullish(),
});
const responseListExternalProductsResult133 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem132),
});
const args85 = z.strictObject({
	sort: z.literal(['created_at', 'updated_at']).optional(),
	cursor: z.string().optional(),
});
const inputExternalProductReferencesItem134 = z.strictObject({
	reference_code: z.string().max(255).optional(),
	external_connection_type: z.string().optional(),
});
const inputCreateExternalProductBody135 = z.strictObject({
	name: z.string(),
	plan_id: z.string().optional(),
	external_product_references: z
		.array(inputExternalProductReferencesItem134)
		.optional(),
});
const args86 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateExternalProductBody135,
});
const args87 = z.strictObject({
	external_product_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args88 = z.strictObject({
	external_product_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ plan_id: z.string() }),
});
const args89 = z.strictObject({
	external_product_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseListExternalProductExternalProductReferencesResult136 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseExternalProductReference57),
});
const args90 = z.strictObject({
	external_product_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	cursor: z.string().optional(),
});
const inputCreateExternalProductExternalProductReferenceBody137 =
	z.strictObject({
		reference_code: z.string().max(255),
		external_connection_type: z.string(),
	});
const args91 = z.strictObject({
	external_product_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateExternalProductExternalProductReferenceBody137,
});
const args92 = z.strictObject({
	external_product_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	external_product_reference_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args93 = z.strictObject({
	external_product_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	external_product_reference_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputCreateExternalSubscriptionBody138 = z.strictObject({
	account: z.strictObject({ account_code: z.string().max(50) }).optional(),
	external_product_reference:
		inputCreateExternalProductExternalProductReferenceBody137.optional(),
	external_id: z.string(),
	last_purchased: z.iso.datetime({ offset: true }).optional(),
	auto_renew: z.boolean().optional(),
	state: z.string().optional(),
	app_identifier: z.string().optional(),
	quantity: z.int().min(0),
	activated_at: z.iso.datetime({ offset: true }),
	expires_at: z.iso.datetime({ offset: true }),
	trial_started_at: z.iso.datetime({ offset: true }).optional(),
	trial_ends_at: z.iso.datetime({ offset: true }).optional(),
	imported: z.boolean().optional(),
});
const args94 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateExternalSubscriptionBody138,
});
const responseListExternalSubscriptionsResult139 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseExternalSubscription60),
});
const args96 = z.strictObject({
	external_subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputPutExternalSubscriptionBody140 = z.strictObject({
	external_product_reference: inputExternalProductReferencesItem134.optional(),
	external_id: z.string().optional(),
	last_purchased: z.iso.datetime({ offset: true }).optional(),
	auto_renew: z.boolean().optional(),
	state: z.string().optional(),
	app_identifier: z.string().optional(),
	quantity: z.int().min(0).optional(),
	activated_at: z.iso.datetime({ offset: true }).optional(),
	expires_at: z.iso.datetime({ offset: true }).optional(),
	trial_started_at: z.iso.datetime({ offset: true }).optional(),
	trial_ends_at: z.iso.datetime({ offset: true }).optional(),
	imported: z.boolean().optional(),
});
const args97 = z.strictObject({
	external_subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutExternalSubscriptionBody140.optional(),
});
const args98 = z.strictObject({
	external_subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	cursor: z.string().optional(),
});
const inputLineItemsItem141 = z.strictObject({
	currency: z.string().max(3),
	unit_amount: z.string(),
	quantity: z.int(),
	description: z.string().optional(),
	external_product_reference:
		inputCreateExternalProductExternalProductReferenceBody137.optional(),
});
const inputExternalPaymentPhase142 = z.strictObject({
	started_at: z.iso.datetime({ offset: true }).optional(),
	ends_at: z.iso.datetime({ offset: true }).optional(),
	starting_billing_period_index: z.int().optional(),
	ending_billing_period_index: z.int().optional(),
	offer_type: z.string().optional(),
	offer_name: z.string().optional(),
	period_count: z.int().optional(),
	period_length: z.string().optional(),
	amount: z.string().optional(),
	currency: z.string().max(3).optional(),
});
const inputCreateExternalInvoiceBody143 = z.strictObject({
	external_id: z.string(),
	state: z.literal(['paid']),
	total: z.string(),
	currency: z.string().max(3),
	purchased_at: z.iso.datetime({ offset: true }),
	line_items: z.array(inputLineItemsItem141).optional(),
	external_payment_phase: inputExternalPaymentPhase142.optional(),
	external_payment_phase_id: z.string().optional(),
});
const args99 = z.strictObject({
	external_subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateExternalInvoiceBody143,
});
const args100 = z.strictObject({
	ids: z.array(z.string()).optional(),
	state: inputState64.optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	type: z.literal(['charge', 'credit', 'legacy', 'non-legacy']).optional(),
	cursor: z.string().optional(),
});
const args101 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputAddress144 = z.strictObject({
	phone: z.string().optional(),
	street1: z.string().max(50).optional(),
	street2: z.string().max(50).optional(),
	city: z.string().optional(),
	region: z.string().optional(),
	postal_code: z.string().optional(),
	country: z.string().optional(),
	geo_code: z.string().max(20).optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	name_on_account: z.string().optional(),
	company: z.string().optional(),
});
const inputUpdateInvoiceBody145 = z.strictObject({
	po_number: z.string().max(50).optional(),
	vat_reverse_charge_notes: z.string().optional(),
	terms_and_conditions: z.string().optional(),
	customer_notes: z.string().optional(),
	net_terms: z.int().min(0).max(999).optional(),
	address: inputAddress144.optional(),
	gateway_code: z.string().optional(),
});
const args102 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateInvoiceBody145,
});
const args103 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputCollectInvoiceBody146 = z.strictObject({
	three_d_secure_action_result_token_id: z.string().max(22).optional(),
	transaction_type: z.literal(['moto']).optional(),
	billing_info_id: z.string().optional(),
});
const args104 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCollectInvoiceBody146.optional(),
});
const inputPaymentMethod147 = z.literal([
	'bacs',
	'ach',
	'amazon',
	'apple_pay',
	'braintree_apple_pay',
	'check',
	'credit_card',
	'eft',
	'google_pay',
	'mercadopago',
	'money_order',
	'other',
	'paypal',
	'pix_automatico',
	'roku',
	'sepadirectdebit',
	'wire_transfer',
]);
const inputRecordExternalTransactionBody148 = z.strictObject({
	payment_method: inputPaymentMethod147.optional(),
	description: z.string().max(50).optional(),
	amount: z.number().optional(),
	collected_at: z.iso.datetime({ offset: true }).optional(),
});
const args109 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputRecordExternalTransactionBody148,
});
const args110 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	original: z.literal([true]).optional(),
	state: z.literal(['invoiced', 'pending']).optional(),
	type: z.literal(['charge', 'credit']).optional(),
	cursor: z.string().optional(),
});
const args111 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	cursor: z.string().optional(),
});
const args112 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	cursor: z.string().optional(),
});
const inputLineItemsItem149 = z.strictObject({
	id: z.string().max(13).optional(),
	quantity: z.int().optional(),
	quantity_decimal: z.string().optional(),
	amount: z.number().optional(),
	percentage: z.int().min(1).max(100).optional(),
	prorate: z.boolean().optional(),
});
const inputRefundMethod150 = z.literal([
	'all_credit',
	'all_transaction',
	'credit_first',
	'transaction_first',
]);
const inputExternalRefund151 = z.strictObject({
	payment_method: inputPaymentMethod147,
	description: z.string().max(50).optional(),
	refunded_at: z.iso.datetime({ offset: true }).optional(),
});
const inputRefundInvoiceBody152 = z.strictObject({
	type: z.literal(['amount', 'percentage', 'line_items']),
	amount: z.number().optional(),
	percentage: z.int().min(1).max(100).optional(),
	line_items: z.array(inputLineItemsItem149).optional(),
	refund_method: inputRefundMethod150.optional(),
	credit_customer_notes: z.string().optional(),
	external_refund: inputExternalRefund151.optional(),
});
const args113 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputRefundInvoiceBody152,
});
const inputAddress153 = z.strictObject({
	phone: z.string().optional(),
	street1: z.string().max(50).optional(),
	street2: z.string().max(50).optional(),
	city: z.string().optional(),
	region: z.string().optional(),
	postal_code: z.string().optional(),
	country: z.string().optional(),
});
const inputObject154 = z.literal([
	'credit_card',
	'apple_pay',
	'google_pay',
	'google_pay_device_pan',
	'paypal_billing_agreement',
]);
const inputPaymentMethod155 = z.strictObject({
	object: inputObject154.optional(),
	card_type: inputCardType21.optional(),
	first_six: z.string().max(6).optional(),
	last_four: z.string().max(4).optional(),
	exp_month: z.int().optional(),
	exp_year: z.int().optional(),
});
const inputTransactionsItem156 = z.strictObject({
	gateway_error_code: z.string().max(50),
	merchant_advice_code: z.string().max(2).optional(),
	attempted_collection_date: z.iso.datetime({ offset: true }),
});
const inputBillingInfosItem157 = z.strictObject({
	first_name: z.string().max(50).optional(),
	last_name: z.string().max(50).optional(),
	company: z.string().max(100).optional(),
	address: inputAddress153.optional(),
	ip_address: z.string().max(20).optional(),
	gateway_code: z.string().max(12).optional(),
	primary_payment_method: z.boolean().optional(),
	backup_payment_method: z.boolean().optional(),
	payment_gateway_references: z
		.array(inputPaymentGatewayReferencesItem18)
		.optional(),
	payment_method: inputPaymentMethod155.optional(),
	network_transaction_id: z.string().max(16).optional(),
	transactions: z.array(inputTransactionsItem156).optional(),
});
const inputAccount158 = z.strictObject({
	address: inputAddress153.optional(),
	billing_infos: z.array(inputBillingInfosItem157),
	code: z.string().max(50),
	email: z.email().max(255).optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	dunning_campaign_id: z.string().optional(),
});
const inputLineItemsItem159 = z.strictObject({
	tax: z.number().optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	harmonized_system_code: z.string().max(25).optional(),
	product_code: z.string().max(50).optional(),
	quantity: z.int().optional(),
	description: z.string().max(255).optional(),
	unit_amount: z.number(),
});
const inputCreateInvoiceRetryBody160 = z.strictObject({
	currency: z.string().max(3),
	due_at: z.iso.datetime({ offset: true }),
	po_number: z.string().max(50).optional(),
	external_recovery_eligible: z.boolean(),
	account: inputAccount158,
	line_items: z.array(inputLineItemsItem159),
	transaction_descriptor_suffix: z.string().max(255).optional(),
});
const args114 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateInvoiceRetryBody160,
});
const args115 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	original: z.literal([true]).optional(),
	state: z.literal(['invoiced', 'pending']).optional(),
	type: z.literal(['charge', 'credit']).optional(),
	cursor: z.string().optional(),
});
const args116 = z.strictObject({
	line_item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args117 = z.strictObject({
	line_item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseCurrenciesItem161 = z
	.object({
		currency: z.string().nullish(),
		setup_fee: z.number().nullish(),
		unit_amount: z.number().nullish(),
		price_segment_id: z.string().nullish(),
		tax_inclusive: z.boolean().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseCurrenciesItem162 = z.object({
	currency: z.string(),
	unit_amount: z.number(),
	price_segment_id: z.string().nullish(),
});
const responseRampIntervalsItem163 = z
	.object({
		starting_billing_cycle: z.int().nullish(),
		currencies: z.array(responseCurrenciesItem162).nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseSetupFeesItem164 = z
	.object({ currency: z.string().nullish(), unit_amount: z.number().nullish() })
	.refine((value) => Object.keys(value).length > 0);
const responseHostedPages165 = z
	.object({
		success_url: z.string().nullish(),
		cancel_url: z.string().nullish(),
		bypass_confirmation: z.boolean().nullish(),
		display_quantity: z.boolean().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseDataItem166 = z.object({
	id: z.string().min(1).nullish(),
	object: z.string().nullish(),
	code: z.string(),
	name: z.string(),
	state: z.literal(['active', 'inactive']).nullish(),
	pricing_model: z.literal(['fixed', 'ramp']).nullish(),
	currencies: z.array(responseCurrenciesItem161).nullish(),
	ramp_intervals: z.array(responseRampIntervalsItem163).nullish(),
	setup_fees: z.array(responseSetupFeesItem164).nullish(),
	interval_unit: z.literal(['days', 'months']).nullish(),
	interval_length: z.int().nullish(),
	description: z.string().nullish(),
	accounting_code: z.string().nullish(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.nullish(),
	liability_gl_account_id: z.string().nullish(),
	revenue_gl_account_id: z.string().nullish(),
	performance_obligation_id: z.string().nullish(),
	setup_fee_accounting_code: z.string().nullish(),
	setup_fee_revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.nullish(),
	setup_fee_liability_gl_account_id: z.string().nullish(),
	setup_fee_revenue_gl_account_id: z.string().nullish(),
	setup_fee_performance_obligation_id: z.string().nullish(),
	trial_unit: z.literal(['days', 'months']).nullish(),
	trial_length: z.int().nullish(),
	trial_requires_billing_info: z.boolean().nullish(),
	total_billing_cycles: z.int().nullish(),
	auto_renew: z.boolean().nullish(),
	avalara_transaction_type: z.int().nullish(),
	avalara_service_type: z.int().nullish(),
	tax_code: z.string().nullish(),
	harmonized_system_code: z.string().nullish(),
	tax_exempt: z.boolean().nullish(),
	vertex_transaction_type: z.string().nullish(),
	hosted_pages: responseHostedPages165.nullish(),
	allow_any_item_on_subscriptions: z.boolean().nullish(),
	dunning_campaign_id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const responseListPlansResult167 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem166),
});
const inputCurrenciesItem168 = z.strictObject({
	currency: z.string().max(3).optional(),
	setup_fee: z.number().min(0).max(1000000).optional(),
	unit_amount: z.number().min(0).max(1000000).optional(),
	price_segment_id: z.string().max(55).optional(),
	tax_inclusive: z.boolean().optional(),
});
const inputCurrenciesItem169 = z.strictObject({
	currency: z.string().max(3),
	unit_amount: z.number().min(0).max(1000000),
	price_segment_id: z.string().max(55).optional(),
});
const inputRampIntervalsItem170 = z.strictObject({
	starting_billing_cycle: z.int().optional(),
	currencies: z.array(inputCurrenciesItem169).optional(),
});
const inputSetupFeesItem171 = z.strictObject({
	currency: z.string().max(3).optional(),
	unit_amount: z.number().min(0).max(1000000).optional(),
});
const inputCurrenciesItem172 = z.strictObject({
	currency: z.string().max(3),
	unit_amount: z.number().min(0).max(1000000).optional(),
	unit_amount_decimal: z.string().optional(),
	tax_inclusive: z.boolean().optional(),
});
const inputCurrenciesItem173 = z.strictObject({
	currency: z.string().max(3),
	unit_amount: z.number().min(0).max(1000000).optional(),
	unit_amount_decimal: z.string().optional(),
});
const inputTiersItem174 = z.strictObject({
	ending_quantity: z.int().min(1).max(999999999).optional(),
	usage_percentage: z.string().optional(),
	currencies: z.array(inputCurrenciesItem173).min(1).optional(),
});
const inputTiersItem175 = z.strictObject({
	ending_amount: z.number().min(0.01).max(9999999999999.99).optional(),
	usage_percentage: z.string().optional(),
});
const inputPercentageTiersItem176 = z.strictObject({
	currency: z.string().max(3).optional(),
	tiers: z.array(inputTiersItem175).min(1).optional(),
});
const inputAddOnsItem177 = z.strictObject({
	item_code: z.string().max(50).optional(),
	item_id: z.string().max(13).optional(),
	code: z.string().max(50),
	name: z.string().max(255),
	add_on_type: z.literal(['fixed', 'usage']).optional(),
	usage_type: z.literal(['price', 'percentage']).optional(),
	usage_calculation_type: z
		.literal(['cumulative', 'last_in_period'])
		.optional(),
	usage_percentage: z.number().optional(),
	measured_unit_id: z.string().max(13).optional(),
	measured_unit_name: z.string().optional(),
	liability_gl_account_id: z.string().max(13).optional(),
	revenue_gl_account_id: z.string().max(13).optional(),
	performance_obligation_id: z.string().max(13).optional(),
	accounting_code: z.string().max(20).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	display_quantity: z.boolean().optional(),
	default_quantity: z.int().optional(),
	optional: z.boolean().optional(),
	avalara_transaction_type: z.int().min(0).optional(),
	avalara_service_type: z.int().min(0).optional(),
	tax_code: z.string().max(50).optional(),
	harmonized_system_code: z.string().max(25).optional(),
	currencies: z.array(inputCurrenciesItem172).min(1).optional(),
	tier_type: z.literal(['flat', 'tiered', 'stairstep', 'volume']).optional(),
	usage_timeframe: z
		.literal(['billing_period', 'subscription_term'])
		.optional(),
	tiers: z.array(inputTiersItem174).optional(),
	percentage_tiers: z.array(inputPercentageTiersItem176).optional(),
});
const inputHostedPages178 = z.strictObject({
	success_url: z.string().optional(),
	cancel_url: z.string().optional(),
	bypass_confirmation: z.boolean().optional(),
	display_quantity: z.boolean().optional(),
});
const inputCreatePlanBody179 = z.strictObject({
	code: z.string().max(50),
	name: z.string().max(255),
	pricing_model: z.literal(['fixed', 'ramp']).optional(),
	currencies: z.array(inputCurrenciesItem168).min(1),
	ramp_intervals: z.array(inputRampIntervalsItem170).optional(),
	setup_fees: z.array(inputSetupFeesItem171).optional(),
	add_ons: z.array(inputAddOnsItem177).optional(),
	interval_unit: z.literal(['days', 'months']).optional(),
	interval_length: z.int().min(1).optional(),
	description: z.string().optional(),
	accounting_code: z.string().max(20).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	liability_gl_account_id: z.string().max(13).optional(),
	revenue_gl_account_id: z.string().max(13).optional(),
	performance_obligation_id: z.string().max(13).optional(),
	setup_fee_accounting_code: z.string().max(20).optional(),
	setup_fee_revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	setup_fee_liability_gl_account_id: z.string().max(13).optional(),
	setup_fee_revenue_gl_account_id: z.string().max(13).optional(),
	setup_fee_performance_obligation_id: z.string().max(13).optional(),
	trial_unit: z.literal(['days', 'months']).optional(),
	trial_length: z.int().min(0).optional(),
	trial_requires_billing_info: z.boolean().optional(),
	total_billing_cycles: z.int().min(0).optional(),
	auto_renew: z.boolean().optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	avalara_transaction_type: z.int().min(0).optional(),
	avalara_service_type: z.int().min(0).optional(),
	tax_code: z.string().max(50).optional(),
	harmonized_system_code: z.string().max(25).optional(),
	tax_exempt: z.boolean().optional(),
	vertex_transaction_type: z.string().optional(),
	hosted_pages: inputHostedPages178.optional(),
	allow_any_item_on_subscriptions: z.boolean().optional(),
	dunning_campaign_id: z.string().optional(),
});
const args119 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreatePlanBody179,
});
const args120 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdatePlanBody180 = z.strictObject({
	code: z.string().max(50).optional(),
	name: z.string().max(255).optional(),
	currencies: z.array(inputCurrenciesItem168).min(1).optional(),
	ramp_intervals: z.array(inputRampIntervalsItem170).optional(),
	setup_fees: z.array(inputSetupFeesItem171).optional(),
	description: z.string().optional(),
	accounting_code: z.string().max(20).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	liability_gl_account_id: z.string().max(13).optional(),
	revenue_gl_account_id: z.string().max(13).optional(),
	performance_obligation_id: z.string().max(13).optional(),
	setup_fee_accounting_code: z.string().max(20).optional(),
	setup_fee_revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	setup_fee_liability_gl_account_id: z.string().max(13).optional(),
	setup_fee_revenue_gl_account_id: z.string().max(13).optional(),
	setup_fee_performance_obligation_id: z.string().max(13).optional(),
	trial_unit: z.literal(['days', 'months']).optional(),
	trial_length: z.int().min(0).optional(),
	trial_requires_billing_info: z.boolean().optional(),
	total_billing_cycles: z.int().min(0).optional(),
	auto_renew: z.boolean().optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	avalara_transaction_type: z.int().min(0).optional(),
	avalara_service_type: z.int().min(0).optional(),
	tax_code: z.string().max(50).optional(),
	harmonized_system_code: z.string().max(25).optional(),
	tax_exempt: z.boolean().optional(),
	vertex_transaction_type: z.string().optional(),
	hosted_pages: inputHostedPages178.optional(),
	allow_any_item_on_subscriptions: z.boolean().optional(),
	dunning_campaign_id: z.string().optional(),
});
const args121 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdatePlanBody180,
});
const args122 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseCurrenciesItem181 = z.object({
	currency: z.string(),
	unit_amount: z.number().nullish(),
	unit_amount_decimal: z.string().nullish(),
	tax_inclusive: z.boolean().nullish(),
});
const responseCurrenciesItem182 = z.object({
	currency: z.string(),
	unit_amount: z.number().nullish(),
	unit_amount_decimal: z.string().nullish(),
});
const responseTiersItem183 = z
	.object({
		ending_quantity: z.int().nullish(),
		usage_percentage: z.string().nullish(),
		currencies: z.array(responseCurrenciesItem182).nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responsePercentageTiersItem184 = z
	.object({
		currency: z.string().nullish(),
		tiers: z.array(responsePercentageTiersItem94).nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseDataItem185 = z.object({
	id: z.string().min(1).nullish(),
	object: z.string().nullish(),
	plan_id: z.string().nullish(),
	code: z.string(),
	state: z.literal(['active', 'inactive']).nullish(),
	name: z.string(),
	add_on_type: z.literal(['fixed', 'usage']).nullish(),
	usage_type: z.literal(['price', 'percentage']).nullish(),
	usage_calculation_type: z.literal(['cumulative', 'last_in_period']).nullish(),
	usage_percentage: z.number().nullish(),
	measured_unit_id: z.string().nullish(),
	liability_gl_account_id: z.string().nullish(),
	revenue_gl_account_id: z.string().nullish(),
	performance_obligation_id: z.string().nullish(),
	accounting_code: z.string().nullish(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.nullish(),
	avalara_transaction_type: z.int().nullish(),
	avalara_service_type: z.int().nullish(),
	tax_code: z.string().nullish(),
	harmonized_system_code: z.string().nullish(),
	display_quantity: z.boolean().nullish(),
	default_quantity: z.int().nullish(),
	optional: z.boolean().nullish(),
	currencies: z.array(responseCurrenciesItem181).nullish(),
	item: responseItemsItem44.nullish(),
	tier_type: z.literal(['flat', 'tiered', 'stairstep', 'volume']).nullish(),
	usage_timeframe: z.literal(['billing_period', 'subscription_term']).nullish(),
	tiers: z.array(responseTiersItem183).nullish(),
	percentage_tiers: z.array(responsePercentageTiersItem184).nullish(),
	external_sku: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const responseListPlanAddOnsResult186 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem185),
});
const args123 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	state: z.literal(['active', 'inactive']).optional(),
	cursor: z.string().optional(),
});
const args124 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputAddOnsItem177,
});
const args125 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	add_on_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdatePlanAddOnBody187 = z.strictObject({
	code: z.string().max(50).optional(),
	name: z.string().max(255).optional(),
	usage_percentage: z.number().optional(),
	usage_calculation_type: z
		.literal(['cumulative', 'last_in_period'])
		.optional(),
	measured_unit_id: z.string().max(13).optional(),
	measured_unit_name: z.string().optional(),
	accounting_code: z.string().max(20).optional(),
	liability_gl_account_id: z.string().max(13).optional(),
	revenue_gl_account_id: z.string().max(13).optional(),
	performance_obligation_id: z.string().max(13).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	avalara_transaction_type: z.int().min(0).optional(),
	avalara_service_type: z.int().min(0).optional(),
	tax_code: z.string().max(50).optional(),
	harmonized_system_code: z.string().max(25).optional(),
	display_quantity: z.boolean().optional(),
	default_quantity: z.int().optional(),
	optional: z.boolean().optional(),
	currencies: z.array(inputCurrenciesItem172).min(1).optional(),
	tiers: z.array(inputTiersItem174).optional(),
	percentage_tiers: z.array(inputPercentageTiersItem176).optional(),
});
const args126 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	add_on_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdatePlanAddOnBody187,
});
const args127 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	add_on_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseDataItem188 = z.object({
	object: z.string().nullish(),
	id: z.string().min(1),
	code: z.string().nullish(),
});
const responseListPriceSegmentsResult189 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem188),
});
const args128 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	cursor: z.string().optional(),
});
const args129 = z.strictObject({
	price_segment_id: z
		.string()
		.max(55)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args131 = z.strictObject({
	add_on_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseDataItem190 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	accounting_code: z.string().nullish(),
	tax_code: z.string().nullish(),
	liability_gl_account_id: z.string().nullish(),
	revenue_gl_account_id: z.string().nullish(),
	performance_obligation_id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const responseListShippingMethodsResult191 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem190),
});
const inputCreateShippingMethodBody192 = z.strictObject({
	code: z.string().max(50),
	name: z.string().max(100),
	accounting_code: z.string().max(20).optional(),
	tax_code: z.string().max(50).optional(),
	liability_gl_account_id: z.string().max(13).optional(),
	revenue_gl_account_id: z.string().max(13).optional(),
	performance_obligation_id: z.string().max(13).optional(),
});
const args133 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateShippingMethodBody192,
});
const args134 = z.strictObject({
	shipping_method_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateShippingMethodBody193 = z.strictObject({
	code: z.string().max(50).optional(),
	name: z.string().max(100).optional(),
	accounting_code: z.string().max(20).optional(),
	tax_code: z.string().max(50).optional(),
	liability_gl_account_id: z.string().max(13).optional(),
	revenue_gl_account_id: z.string().max(13).optional(),
	performance_obligation_id: z.string().max(13).optional(),
});
const args135 = z.strictObject({
	shipping_method_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateShippingMethodBody193,
});
const args136 = z.strictObject({
	shipping_method_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const args137 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	state: inputState89.optional(),
	cursor: z.string().optional(),
});
const inputShipping194 = z.strictObject({
	address: inputShippingAddressesItem16.optional(),
	address_id: z.string().max(13).optional(),
	method_id: z.string().max(13).optional(),
	method_code: z.string().max(50).optional(),
	amount: z.number().optional(),
	expected_first_delivery_at: z.iso.datetime({ offset: true }).optional(),
});
const inputTiersItem195 = z.strictObject({
	ending_quantity: z.int().min(1).max(999999999).optional(),
	unit_amount: z.number().min(0).max(1000000).optional(),
	unit_amount_decimal: z.string().optional(),
	usage_percentage: z.string().optional(),
});
const inputPercentageTiersItem196 = z.strictObject({
	ending_amount: z.number().min(1).max(9999999999999.99).optional(),
	usage_percentage: z.string().optional(),
});
const inputAddOnsItem197 = z.strictObject({
	code: z.string().max(50),
	add_on_source: z.literal(['plan_add_on', 'item']).optional(),
	quantity: z.int().min(0).optional(),
	unit_amount: z.number().min(0).max(1000000).optional(),
	unit_amount_decimal: z.string().optional(),
	tiers: z.array(inputTiersItem195).min(1).optional(),
	percentage_tiers: z.array(inputPercentageTiersItem196).min(1).optional(),
	usage_percentage: z.number().min(0).max(100).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
});
const inputRampIntervalsItem198 = z.strictObject({
	starting_billing_cycle: z.int().optional(),
	unit_amount: z.number().optional(),
});
const inputProrationSettings199 = z.strictObject({
	charge: z.literal(['full_amount', 'prorated_amount']).optional(),
});
const inputCreateSubscriptionBody200 = z.strictObject({
	plan_code: z.string().max(50),
	plan_id: z.string().max(13).optional(),
	business_entity_id: z.string().optional(),
	business_entity_code: z.string().optional(),
	account: inputCreateAccountBody25,
	price_segment_id: z.string().max(50).optional(),
	billing_info_id: z.string().optional(),
	shipping: inputShipping194.optional(),
	collection_method: z.literal(['automatic', 'manual']).optional(),
	currency: z.string().max(3),
	unit_amount: z.number().min(0).max(1000000).optional(),
	tax_inclusive: z.boolean().optional(),
	quantity: z.int().min(0).optional(),
	add_ons: z.array(inputAddOnsItem197).optional(),
	coupon_codes: z.array(z.string()).optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	trial_ends_at: z.iso.datetime({ offset: true }).optional(),
	starts_at: z.iso.datetime({ offset: true }).optional(),
	next_bill_date: z.iso.datetime({ offset: true }).optional(),
	total_billing_cycles: z.int().min(1).optional(),
	renewal_billing_cycles: z.int().optional(),
	auto_renew: z.boolean().optional(),
	ramp_intervals: z.array(inputRampIntervalsItem198).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	terms_and_conditions: z.string().optional(),
	customer_notes: z.string().optional(),
	credit_customer_notes: z.string().optional(),
	vat_reverse_charge_notes: z.string().optional(),
	po_number: z.string().max(50).optional(),
	net_terms: z.int().min(0).optional(),
	net_terms_type: z.literal(['net', 'eom']).optional(),
	credit_application_policy: inputCreditApplicationPolicy79.optional(),
	gateway_code: z.string().max(13).optional(),
	transaction_type: z.literal(['moto']).optional(),
	gift_card_redemption_code: z.string().optional(),
	bulk: z.boolean().optional(),
	proration_settings: inputProrationSettings199.optional(),
	transaction_descriptor_suffix: z.string().max(255).optional(),
});
const args138 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateSubscriptionBody200,
});
const args139 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputShipping201 = z.strictObject({
	object: z.string().optional(),
	address: inputShippingAddressesItem16.optional(),
	address_id: z.string().max(13).optional(),
});
const inputUpdateSubscriptionBody202 = z.strictObject({
	collection_method: z.literal(['automatic', 'manual']).optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	remaining_billing_cycles: z.int().optional(),
	renewal_billing_cycles: z.int().optional(),
	auto_renew: z.boolean().optional(),
	next_bill_date: z.iso.datetime({ offset: true }).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	terms_and_conditions: z.string().optional(),
	customer_notes: z.string().optional(),
	vat_reverse_charge_notes: z.string().optional(),
	po_number: z.string().max(50).optional(),
	price_segment_id: z.string().max(50).optional(),
	net_terms: z.int().min(0).optional(),
	net_terms_type: z.literal(['net', 'eom']).optional(),
	credit_application_policy: inputCreditApplicationPolicy79.optional(),
	gateway_code: z.string().max(13).optional(),
	tax_inclusive: z.boolean().optional(),
	shipping: inputShipping201.optional(),
	billing_info_id: z.string().optional(),
	transaction_descriptor_suffix: z.string().max(255).optional(),
});
const args140 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateSubscriptionBody202,
});
const args141 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	refund: z.literal(['full', 'none', 'partial']).optional(),
	charge: z.boolean().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputCancelSubscriptionBody203 = z.strictObject({
	timeframe: z.literal(['bill_date', 'term_end']).optional(),
});
const args142 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCancelSubscriptionBody203.optional(),
});
const args143 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const args144 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ remaining_pause_cycles: z.int() }),
});
const inputShipping204 = z.strictObject({
	method_id: z.string().max(13).optional(),
	method_code: z.string().max(50).optional(),
	amount: z.number().optional(),
	address_id: z.string().optional(),
	address: inputShippingAddressesItem16.optional(),
});
const inputAddOnsItem205 = z.strictObject({
	id: z.string().max(13).optional(),
	code: z.string().max(50).optional(),
	add_on_source: z.literal(['plan_add_on', 'item']).optional(),
	quantity: z.int().min(0).optional(),
	unit_amount: z.number().min(0).max(1000000).optional(),
	unit_amount_decimal: z.string().optional(),
	tiers: z.array(inputTiersItem195).min(1).optional(),
	percentage_tiers: z.array(inputPercentageTiersItem196).min(1).optional(),
	usage_percentage: z.number().optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
});
const inputBillingInfo206 = z.strictObject({
	three_d_secure_action_result_token_id: z.string().max(22).optional(),
});
const inputProrationSettings207 = z.strictObject({
	charge: z.literal(['full_amount', 'prorated_amount', 'none']).optional(),
	credit: z.literal(['full_amount', 'prorated_amount', 'none']).optional(),
});
const inputCreateSubscriptionChangeBody208 = z.strictObject({
	timeframe: z.literal(['bill_date', 'now', 'renewal', 'term_end']).optional(),
	plan_id: z.string().max(13).optional(),
	plan_code: z.string().max(50).optional(),
	business_entity_id: z.string().optional(),
	business_entity_code: z.string().optional(),
	price_segment_id: z.string().max(50).optional(),
	unit_amount: z.number().min(0).max(1000000).optional(),
	tax_inclusive: z.boolean().optional(),
	quantity: z.int().min(0).optional(),
	shipping: inputShipping204.optional(),
	coupon_codes: z.array(z.string()).optional(),
	add_ons: z.array(inputAddOnsItem205).optional(),
	collection_method: z.literal(['automatic', 'manual']).optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	po_number: z.string().max(50).optional(),
	net_terms: z.int().min(0).optional(),
	net_terms_type: z.literal(['net', 'eom']).optional(),
	transaction_type: z.literal(['moto']).optional(),
	billing_info: inputBillingInfo206.optional(),
	ramp_intervals: z.array(inputRampIntervalsItem198).optional(),
	proration_settings: inputProrationSettings207.optional(),
	next_bill_date: z.iso.datetime({ offset: true }).optional(),
});
const args149 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateSubscriptionChangeBody208,
});
const args152 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	state: inputState64.optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	type: z.literal(['charge', 'credit', 'legacy', 'non-legacy']).optional(),
	cursor: z.string().optional(),
});
const args153 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	original: z.literal([true]).optional(),
	state: z.literal(['invoiced', 'pending']).optional(),
	type: z.literal(['charge', 'credit']).optional(),
	cursor: z.string().optional(),
});
const args154 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	cursor: z.string().optional(),
});
const args155 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	coupon_redemption_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args156 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	coupon_redemption_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseDataItem209 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	merchant_tag: z.string().nullish(),
	amount: z.number().nullish(),
	usage_type: z.literal(['price', 'percentage']).nullish(),
	tier_type: z.literal(['flat', 'tiered', 'stairstep', 'volume']).nullish(),
	tiers: z.array(responseTiersItem93).nullish(),
	percentage_tiers: z.array(responsePercentageTiersItem94).nullish(),
	measured_unit_id: z.string().nullish(),
	recording_timestamp: z.string().nullish(),
	usage_timestamp: z.string().nullish(),
	usage_percentage: z.number().nullish(),
	unit_amount: z.number().nullish(),
	unit_amount_decimal: z.string().nullish(),
	billed_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseListUsageResult210 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem209),
});
const args157 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	add_on_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['recorded_timestamp', 'usage_timestamp']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	billing_status: z.literal(['unbilled', 'billed', 'all']).optional(),
	cursor: z.string().optional(),
});
const inputCreateUsageBody211 = z.strictObject({
	merchant_tag: z.string().optional(),
	amount: z.number().optional(),
	recording_timestamp: z.iso.datetime({ offset: true }).optional(),
	usage_timestamp: z.iso.datetime({ offset: true }).optional(),
});
const args158 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	add_on_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateUsageBody211,
});
const args159 = z.strictObject({
	usage_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args160 = z.strictObject({
	usage_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateUsageBody211,
});
const args161 = z.strictObject({
	usage_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const args162 = z.strictObject({
	ids: z.array(z.string()).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	type: inputType102.optional(),
	success: z.literal([true]).optional(),
	cursor: z.string().optional(),
});
const args163 = z.strictObject({
	transaction_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args164 = z.strictObject({
	unique_coupon_code_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args165 = z.strictObject({
	unique_coupon_code_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputAccount212 = z.strictObject({
	id: z.string().max(13).optional(),
	code: z.string().max(50),
	acquisition: inputAcquisition14.optional(),
	username: z.string().max(255).optional(),
	email: z.email().max(255).optional(),
	preferred_locale: responsePreferredLocale6.optional(),
	preferred_time_zone: z.string().optional(),
	cc_emails: z.string().max(255).optional(),
	first_name: z.string().max(255).optional(),
	last_name: z.string().max(255).optional(),
	company: z.string().max(100).optional(),
	vat_number: z.string().max(20).optional(),
	tax_exempt: z.boolean().optional(),
	exemption_certificate: z.string().max(30).optional(),
	override_business_entity_id: z.string().optional(),
	parent_account_code: z.string().max(50).optional(),
	parent_account_id: z.string().max(13).optional(),
	bill_to: z.literal(['parent', 'self']).optional(),
	transaction_type: z.literal(['moto']).optional(),
	dunning_campaign_id: z.string().optional(),
	invoice_template_id: z.string().optional(),
	address: inputAddress17.optional(),
	billing_info: inputBillingInfo23.optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	entity_use_code: z.string().optional(),
	bill_date: z.iso.datetime({ offset: true }).optional(),
});
const inputTransaction213 = z.strictObject({
	initiator: z.literal(['customer', 'merchant']).optional(),
	merchant_reason_code: responseMerchantReasonCode34.optional(),
	skip_gateway_fraud: z.boolean().optional(),
	skip_recurly_fraud: z.boolean().optional(),
	skip_all_fraud: z.boolean().optional(),
	descriptor_suffix: z.string().max(255).optional(),
});
const inputFeesItem214 = z.strictObject({
	method_id: z.string().max(13).optional(),
	method_code: z.string().max(50).optional(),
	amount: z.number().min(0).optional(),
});
const inputShipping215 = z.strictObject({
	address_id: z.string().max(13).optional(),
	address: inputShippingAddressesItem16.optional(),
	fees: z.array(inputFeesItem214).optional(),
});
const inputShipping216 = z.strictObject({
	method_id: z.string().max(13).optional(),
	method_code: z.string().max(50).optional(),
	amount: z.number().optional(),
	expected_first_delivery_at: z.iso.datetime({ offset: true }).optional(),
});
const inputSubscriptionsItem217 = z.strictObject({
	plan_code: z.string(),
	plan_id: z.string().max(13).optional(),
	unit_amount: z.number().min(0).max(1000000).optional(),
	price_segment_id: z.string().max(55).optional(),
	tax_inclusive: z.boolean().optional(),
	quantity: z.int().min(0).optional(),
	add_ons: z.array(inputAddOnsItem197).optional(),
	custom_fields: z.array(inputCustomFieldsItem24).optional(),
	shipping: inputShipping216.optional(),
	trial_ends_at: z.iso.datetime({ offset: true }).optional(),
	starts_at: z.iso.datetime({ offset: true }).optional(),
	next_bill_date: z.iso.datetime({ offset: true }).optional(),
	total_billing_cycles: z.int().min(1).optional(),
	renewal_billing_cycles: z.int().optional(),
	auto_renew: z.boolean().optional(),
	revenue_schedule_type: z
		.literal(['at_range_end', 'at_range_start', 'evenly', 'never'])
		.optional(),
	ramp_intervals: z.array(inputRampIntervalsItem198).optional(),
	credit_application_policy: inputCreditApplicationPolicy79.optional(),
	terms_and_conditions: z.string().optional(),
	customer_notes: z.string().optional(),
	vat_reverse_charge_notes: z.string().optional(),
	bulk: z.boolean().optional(),
	proration_settings: inputProrationSettings199.optional(),
});
const inputCreatePurchaseBody218 = z.strictObject({
	currency: z.string().max(3),
	account: inputAccount212,
	billing_info_id: z.string().optional(),
	business_entity_id: z.string().optional(),
	business_entity_code: z.string().optional(),
	collection_method: z.literal(['automatic', 'manual']).optional(),
	po_number: z.string().max(50).optional(),
	net_terms: z.int().min(0).optional(),
	net_terms_type: z.literal(['net', 'eom']).optional(),
	credit_application_policy_override: inputCreditApplicationPolicy79.optional(),
	terms_and_conditions: z.string().optional(),
	transaction: inputTransaction213.optional(),
	customer_notes: z.string().optional(),
	vat_reverse_charge_notes: z.string().optional(),
	vertex_transaction_type: z.literal(['sale', 'rental', 'lease']).optional(),
	credit_customer_notes: z.string().optional(),
	gateway_code: z.string().max(13).optional(),
	shipping: inputShipping215.optional(),
	line_items: z.array(inputCreateLineItemBody83).optional(),
	subscriptions: z.array(inputSubscriptionsItem217).optional(),
	coupon_codes: z.array(z.string()).optional(),
	gift_card_redemption_code: z.string().optional(),
	transaction_type: z.literal(['moto']).optional(),
});
const args167 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreatePurchaseBody218,
});
const args171 = z.strictObject({
	transaction_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseGetExportDatesResult219 = z
	.object({
		object: z.string().nullish(),
		dates: z.array(z.string()).nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseIntervalsItem220 = z
	.object({
		days: z.int().nullish(),
		email_template: z.string().nullish(),
		email_template_id: z.string().nullable().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseDunningCyclesItem221 = z
	.object({
		type: z.literal(['automatic', 'manual', 'trial']).nullish(),
		applies_to_manual_trial: z.boolean().nullish(),
		first_communication_interval: z.int().nullish(),
		send_immediately_on_hard_decline: z.boolean().nullish(),
		intervals: z.array(responseIntervalsItem220).nullish(),
		expire_subscription: z.boolean().nullish(),
		fail_invoice: z.boolean().nullish(),
		total_dunning_days: z.int().nullish(),
		total_recycling_days: z.int().nullish(),
		version: z.int().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseDataItem222 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	default_campaign: z.boolean().nullish(),
	dunning_cycles: z.array(responseDunningCyclesItem221).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const responseListDunningCampaignsResult223 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem222),
});
const inputIntervalsItem224 = z.strictObject({
	days: z.int().optional(),
	email_template_id: z.string().nullable().optional(),
});
const inputDunningCyclesItem225 = z.strictObject({
	type: z.literal(['automatic', 'manual', 'trial']),
	active: z.boolean().optional(),
	applies_to_manual_trial: z.boolean().optional(),
	expire_subscription: z.boolean().optional(),
	fail_invoice: z.boolean().optional(),
	send_immediately_on_hard_decline: z.boolean().optional(),
	external_payment_recovery_extension_days: z.int().optional(),
	intervals: z.array(inputIntervalsItem224).optional(),
});
const inputCreateDunningCampaignBody226 = z.strictObject({
	name: z.string().max(255),
	code: z.string().max(50),
	description: z.string().max(255).optional(),
	dunning_cycles: z.array(inputDunningCyclesItem225).optional(),
});
const args175 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateDunningCampaignBody226,
});
const args176 = z.strictObject({
	dunning_campaign_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateDunningCampaignBody227 = z.strictObject({
	name: z.string().max(255).optional(),
	code: z.string().max(50).optional(),
	description: z.string().max(255).optional(),
	default_campaign: z.boolean().optional(),
	dunning_cycles: z.array(inputDunningCyclesItem225).optional(),
});
const args177 = z.strictObject({
	dunning_campaign_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateDunningCampaignBody227,
});
const args178 = z.strictObject({
	dunning_campaign_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseDataItem228 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const responseListDunningCampaignEmailTemplatesResult229 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem228),
});
const args179 = z.strictObject({ cursor: z.string().optional() });
const inputPutDunningCampaignBulkUpdateBody230 = z.strictObject({
	plan_codes: z.array(z.string()).max(200).optional(),
	plan_ids: z.array(z.string()).max(200).optional(),
});
const responsePutDunningCampaignBulkUpdateResult231 = z
	.object({
		object: z.string().nullish(),
		plans: z.array(responseDataItem166).nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const args180 = z.strictObject({
	dunning_campaign_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutDunningCampaignBulkUpdateBody230.optional(),
});
const responseDataItem232 = z.object({
	id: z.string().min(1),
	code: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseListInvoiceTemplatesResult233 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem232),
});
const args182 = z.strictObject({
	invoice_template_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args183 = z.strictObject({
	sort: z.literal(['created_at', 'updated_at']).optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	cursor: z.string().optional(),
});
const args184 = z.strictObject({
	external_invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListExternalSubscriptionExternalPaymentPhasesResult234 = z.object(
	{
		object: z.string().nullish(),
		has_more: z.boolean(),
		next: z.string().nullable().nullish(),
		data: z.array(responseExternalPaymentPhasesItem59),
	},
);
const args186 = z.strictObject({
	external_subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	external_payment_phase_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseCustomerPermission235 = z.object({
	id: z.string().min(1),
	code: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	object: z.string().nullish(),
});
const responseGrantedBy236 = z.array(
	z.object({ object: z.string().nullish(), id: z.string().min(1) }),
);
const responseDataItem237 = z
	.object({
		object: z.string().nullish(),
		customer_permission: responseCustomerPermission235.nullish(),
		granted_by: responseGrantedBy236.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseListEntitlementsResult238 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem237),
});
const args187 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	state: z.literal(['active', 'canceled', 'expired', 'future']).optional(),
	cursor: z.string().optional(),
});
const args188 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	cursor: z.string().optional(),
});
const responseInvoiceDisplayAddress239 = z
	.object({
		street1: z.string().nullish(),
		street2: z.string().nullish(),
		city: z.string().nullish(),
		region: z.string().nullish(),
		postal_code: z.string().nullish(),
		country: z.string().nullish(),
		geo_code: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseGetBusinessEntityResult240 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	invoice_display_address: responseInvoiceDisplayAddress239.nullish(),
	tax_address: responseInvoiceDisplayAddress239.nullish(),
	origin_tax_address_source: z.literal(['origin', 'destination']).nullish(),
	destination_tax_address_source: z
		.literal(['destination', 'origin'])
		.nullish(),
	default_vat_number: z.string().nullish(),
	default_registration_number: z.string().nullish(),
	subscriber_location_countries: z.array(z.string()).nullish(),
	default_liability_gl_account_id: z.string().nullish(),
	default_revenue_gl_account_id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args189 = z.strictObject({
	business_entity_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseListBusinessEntitiesResult241 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseGetBusinessEntityResult240),
});
const responseDelivery242 = z
	.object({
		method: z.literal(['email', 'post']).nullish(),
		email_address: z.string().nullish(),
		deliver_at: z.string().nullish(),
		recipient_address: responseInvoiceDisplayAddress239.nullish(),
		gifter_name: z.string().nullish(),
		personal_message: z.string().nullish(),
	})
	.refine((value) => Object.keys(value).length > 0);
const responseDataItem243 = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	gifter_account_id: z.string().nullish(),
	recipient_account_id: z.string().nullish(),
	purchase_invoice_id: z.string().nullish(),
	redemption_invoice_id: z.string().nullish(),
	balance: z.number().nullish(),
	product_code: z.string().nullish(),
	unit_amount: z.number().nullish(),
	currency: z.string().nullish(),
	delivery: responseDelivery242.nullish(),
	performance_obligation_id: z.string().nullish(),
	liability_gl_account_id: z.string().nullish(),
	revenue_gl_account_id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	delivered_at: z.string().nullish(),
	redeemed_at: z.string().nullish(),
	canceled_at: z.string().nullish(),
});
const responseListGiftCardsResult244 = z.object({
	object: z.string().nullish(),
	has_more: z.boolean(),
	next: z.string().nullable().nullish(),
	data: z.array(responseDataItem243),
});
const inputCreateGiftCardBody245 = z.strictObject({
	product_code: z.string(),
	unit_amount: z.number(),
	currency: z.string().max(3),
	tax_service_opt_out: z.boolean().optional(),
});
const args192 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateGiftCardBody245,
});
const args193 = z.strictObject({
	gift_card_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputRecipientAccount246 = z.strictObject({
	id: z.string().max(13).optional(),
	code: z.string().max(50).optional(),
});
const args195 = z.strictObject({
	redemption_code: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ recipient_account: inputRecipientAccount246 }),
});
const args196 = z.strictObject({
	business_entity_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	ids: z.array(z.string()).optional(),
	state: inputState64.optional(),
	limit: z.int().min(1).max(200).optional(),
	order: z.literal(['asc', 'desc']).optional(),
	sort: z.literal(['created_at', 'updated_at']).optional(),
	begin_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	type: z.literal(['charge', 'credit', 'legacy', 'non-legacy']).optional(),
	cursor: z.string().optional(),
});
const operations: {
	'site.listSites': ReturnType<
		typeof operation<typeof args0, typeof responseListSitesResult4>
	>;
	'site.getSite': ReturnType<
		typeof operation<typeof args1, typeof responseDataItem3>
	>;
	'account.listAccounts': ReturnType<
		typeof operation<typeof args2, typeof responseListAccountsResult12>
	>;
	'account.createAccount': ReturnType<
		typeof operation<typeof args3, typeof responseDataItem11>
	>;
	'account.getAccount': ReturnType<
		typeof operation<typeof args4, typeof responseDataItem11>
	>;
	'account.updateAccount': ReturnType<
		typeof operation<typeof args5, typeof responseDataItem11>
	>;
	'account.deactivateAccount': ReturnType<
		typeof operation<typeof args6, typeof responseDataItem11>
	>;
	'account.redactAccount': ReturnType<
		typeof operation<typeof args7, typeof responseDataItem11>
	>;
	'accountAcquisitionInfo.getAccountAcquisition': ReturnType<
		typeof operation<typeof args4, typeof responseGetAccountAcquisitionResult28>
	>;
	'accountAcquisitionInfo.updateAccountAcquisition': ReturnType<
		typeof operation<typeof args9, typeof responseGetAccountAcquisitionResult28>
	>;
	'accountAcquisitionInfo.removeAccountAcquisition': ReturnType<
		typeof operation<typeof args7, typeof result10>
	>;
	'account.reactivateAccount': ReturnType<
		typeof operation<typeof args7, typeof responseDataItem11>
	>;
	'account.getAccountBalance': ReturnType<
		typeof operation<typeof args4, typeof responseGetAccountBalanceResult30>
	>;
	'billingInfo.getBillingInfo': ReturnType<
		typeof operation<typeof args4, typeof responseBillingInfo10>
	>;
	'billingInfo.updateBillingInfo': ReturnType<
		typeof operation<typeof args14, typeof responseBillingInfo10>
	>;
	'billingInfo.removeBillingInfo': ReturnType<
		typeof operation<typeof args7, typeof result10>
	>;
	'billingInfo.verifyBillingInfo': ReturnType<
		typeof operation<typeof args16, typeof responseVerifyBillingInfoResult40>
	>;
	'billingInfos.listBillingInfos': ReturnType<
		typeof operation<typeof args17, typeof responseListBillingInfosResult41>
	>;
	'billingInfos.createBillingInfo': ReturnType<
		typeof operation<typeof args14, typeof responseBillingInfo10>
	>;
	'billingInfos.getABillingInfo': ReturnType<
		typeof operation<typeof args19, typeof responseBillingInfo10>
	>;
	'billingInfos.updateABillingInfo': ReturnType<
		typeof operation<typeof args20, typeof responseBillingInfo10>
	>;
	'billingInfos.removeABillingInfo': ReturnType<
		typeof operation<typeof args21, typeof result10>
	>;
	'billingInfos.verifyBillingInfos': ReturnType<
		typeof operation<typeof args22, typeof responseVerifyBillingInfoResult40>
	>;
	'couponRedemption.listAccountCouponRedemptions': ReturnType<
		typeof operation<
			typeof args23,
			typeof responseListAccountCouponRedemptionsResult51
		>
	>;
	'couponRedemption.listActiveCouponRedemptions': ReturnType<
		typeof operation<
			typeof args24,
			typeof responseListAccountCouponRedemptionsResult51
		>
	>;
	'couponRedemption.createCouponRedemption': ReturnType<
		typeof operation<typeof args25, typeof responseDataItem50>
	>;
	'couponRedemption.removeCouponRedemption': ReturnType<
		typeof operation<typeof args7, typeof responseDataItem50>
	>;
	'couponRedemption.getCouponRedemption': ReturnType<
		typeof operation<typeof args27, typeof responseDataItem50>
	>;
	'couponRedemption.removeCouponRedemptionById': ReturnType<
		typeof operation<typeof args28, typeof responseDataItem50>
	>;
	'creditPayment.listAccountCreditPayments': ReturnType<
		typeof operation<
			typeof args29,
			typeof responseListAccountCreditPaymentsResult54
		>
	>;
	'externalAccount.listAccountExternalAccount': ReturnType<
		typeof operation<
			typeof args24,
			typeof responseListAccountExternalAccountResult55
		>
	>;
	'externalAccount.createAccountExternalAccount': ReturnType<
		typeof operation<typeof args31, typeof responseExternalAccountsItem7>
	>;
	'externalAccount.getAccountExternalAccount': ReturnType<
		typeof operation<typeof args32, typeof responseExternalAccountsItem7>
	>;
	'externalAccount.updateAccountExternalAccount': ReturnType<
		typeof operation<typeof args33, typeof responseExternalAccountsItem7>
	>;
	'externalAccount.deleteAccountExternalAccount': ReturnType<
		typeof operation<typeof args34, typeof responseExternalAccountsItem7>
	>;
	'account.listAccountExternalInvoices': ReturnType<
		typeof operation<
			typeof args35,
			typeof responseListAccountExternalInvoicesResult63
		>
	>;
	'invoice.listAccountInvoices': ReturnType<
		typeof operation<typeof args36, typeof responseListAccountInvoicesResult77>
	>;
	'invoice.createInvoice': ReturnType<
		typeof operation<typeof args37, typeof responseCreateInvoiceResult81>
	>;
	'invoice.previewInvoice': ReturnType<
		typeof operation<typeof args37, typeof responseCreateInvoiceResult81>
	>;
	'lineItem.listAccountLineItems': ReturnType<
		typeof operation<typeof args39, typeof responseListAccountLineItemsResult82>
	>;
	'lineItem.createLineItem': ReturnType<
		typeof operation<typeof args40, typeof responseLineItemsItem75>
	>;
	'accountNote.listAccountNotes': ReturnType<
		typeof operation<typeof args41, typeof responseListAccountNotesResult86>
	>;
	'accountNote.createAccountNote': ReturnType<
		typeof operation<typeof args42, typeof responseDataItem85>
	>;
	'accountNote.getAccountNote': ReturnType<
		typeof operation<typeof args43, typeof responseDataItem85>
	>;
	'accountNote.removeAccountNote': ReturnType<
		typeof operation<typeof args44, typeof result10>
	>;
	'shippingAddress.listShippingAddresses': ReturnType<
		typeof operation<
			typeof args45,
			typeof responseListShippingAddressesResult87
		>
	>;
	'shippingAddress.createShippingAddress': ReturnType<
		typeof operation<typeof args46, typeof responseShippingAddressesItem5>
	>;
	'shippingAddress.getShippingAddress': ReturnType<
		typeof operation<typeof args47, typeof responseShippingAddressesItem5>
	>;
	'shippingAddress.updateShippingAddress': ReturnType<
		typeof operation<typeof args48, typeof responseShippingAddressesItem5>
	>;
	'shippingAddress.removeShippingAddress': ReturnType<
		typeof operation<typeof args49, typeof result10>
	>;
	'subscription.listAccountSubscriptions': ReturnType<
		typeof operation<
			typeof args50,
			typeof responseListAccountSubscriptionsResult101
		>
	>;
	'transaction.listAccountTransactions': ReturnType<
		typeof operation<
			typeof args51,
			typeof responseListAccountTransactionsResult103
		>
	>;
	'account.listChildAccounts': ReturnType<
		typeof operation<typeof args52, typeof responseListAccountsResult12>
	>;
	'accountAcquisitionInfo.listAccountAcquisition': ReturnType<
		typeof operation<
			typeof args53,
			typeof responseListAccountAcquisitionResult104
		>
	>;
	'coupon.listCoupons': ReturnType<
		typeof operation<typeof args53, typeof responseListCouponsResult105>
	>;
	'coupon.createCoupon': ReturnType<
		typeof operation<typeof args55, typeof responseCoupon48>
	>;
	'coupon.getCoupon': ReturnType<
		typeof operation<typeof args56, typeof responseCoupon48>
	>;
	'coupon.updateCoupon': ReturnType<
		typeof operation<typeof args57, typeof responseCoupon48>
	>;
	'coupon.deactivateCoupon': ReturnType<
		typeof operation<typeof args58, typeof responseCoupon48>
	>;
	'uniqueCouponCode.generateUniqueCouponCodes': ReturnType<
		typeof operation<
			typeof args59,
			typeof responseGenerateUniqueCouponCodesResult110
		>
	>;
	'uniqueCouponCode.generateUniqueCouponCodesSync': ReturnType<
		typeof operation<
			typeof args60,
			typeof responseGenerateUniqueCouponCodesSyncResult112
		>
	>;
	'coupon.restoreCoupon': ReturnType<
		typeof operation<typeof args57, typeof responseCoupon48>
	>;
	'uniqueCouponCode.listUniqueCouponCodes': ReturnType<
		typeof operation<
			typeof args62,
			typeof responseListUniqueCouponCodesResult113
		>
	>;
	'creditPayment.listCreditPayments': ReturnType<
		typeof operation<
			typeof args63,
			typeof responseListAccountCreditPaymentsResult54
		>
	>;
	'creditPayment.getCreditPayment': ReturnType<
		typeof operation<typeof args64, typeof responseDataItem53>
	>;
	'customFieldDefinition.listCustomFieldDefinitions': ReturnType<
		typeof operation<
			typeof args65,
			typeof responseListCustomFieldDefinitionsResult115
		>
	>;
	'customFieldDefinition.getCustomFieldDefinition': ReturnType<
		typeof operation<typeof args66, typeof responseDataItem114>
	>;
	'generalLedgerAccount.createGeneralLedgerAccount': ReturnType<
		typeof operation<
			typeof args67,
			typeof responseCreateGeneralLedgerAccountResult117
		>
	>;
	'generalLedgerAccount.listGeneralLedgerAccounts': ReturnType<
		typeof operation<
			typeof args68,
			typeof responseListGeneralLedgerAccountsResult118
		>
	>;
	'generalLedgerAccount.getGeneralLedgerAccount': ReturnType<
		typeof operation<
			typeof args69,
			typeof responseCreateGeneralLedgerAccountResult117
		>
	>;
	'generalLedgerAccount.updateGeneralLedgerAccount': ReturnType<
		typeof operation<
			typeof args70,
			typeof responseCreateGeneralLedgerAccountResult117
		>
	>;
	'performanceObligations.getPerformanceObligation': ReturnType<
		typeof operation<
			typeof args71,
			typeof responseGetPerformanceObligationResult120
		>
	>;
	'performanceObligations.getPerformanceObligations': ReturnType<
		typeof operation<
			typeof args72,
			typeof responseGetPerformanceObligationsResult121
		>
	>;
	'account.listInvoiceTemplateAccounts': ReturnType<
		typeof operation<typeof args73, typeof responseListAccountsResult12>
	>;
	'item.listItems': ReturnType<
		typeof operation<typeof args74, typeof responseListItemsResult124>
	>;
	'item.createItem': ReturnType<
		typeof operation<typeof args75, typeof responseDataItem123>
	>;
	'item.getItem': ReturnType<
		typeof operation<typeof args76, typeof responseDataItem123>
	>;
	'item.updateItem': ReturnType<
		typeof operation<typeof args77, typeof responseDataItem123>
	>;
	'item.deactivateItem': ReturnType<
		typeof operation<typeof args78, typeof responseDataItem123>
	>;
	'item.reactivateItem': ReturnType<
		typeof operation<typeof args78, typeof responseDataItem123>
	>;
	'measuredUnit.listMeasuredUnit': ReturnType<
		typeof operation<typeof args74, typeof responseListMeasuredUnitResult129>
	>;
	'measuredUnit.createMeasuredUnit': ReturnType<
		typeof operation<typeof args81, typeof responseDataItem128>
	>;
	'measuredUnit.getMeasuredUnit': ReturnType<
		typeof operation<typeof args82, typeof responseDataItem128>
	>;
	'measuredUnit.updateMeasuredUnit': ReturnType<
		typeof operation<typeof args83, typeof responseDataItem128>
	>;
	'measuredUnit.removeMeasuredUnit': ReturnType<
		typeof operation<typeof args84, typeof responseDataItem128>
	>;
	'externalProduct.listExternalProducts': ReturnType<
		typeof operation<
			typeof args85,
			typeof responseListExternalProductsResult133
		>
	>;
	'externalProduct.createExternalProduct': ReturnType<
		typeof operation<typeof args86, typeof responseDataItem132>
	>;
	'externalProduct.getExternalProduct': ReturnType<
		typeof operation<typeof args87, typeof responseDataItem132>
	>;
	'externalProduct.updateExternalProduct': ReturnType<
		typeof operation<typeof args88, typeof responseDataItem132>
	>;
	'externalProduct.deactivateExternalProducts': ReturnType<
		typeof operation<typeof args89, typeof responseDataItem132>
	>;
	'externalProductReference.listExternalProductExternalProductReferences': ReturnType<
		typeof operation<
			typeof args90,
			typeof responseListExternalProductExternalProductReferencesResult136
		>
	>;
	'externalProductReference.createExternalProductExternalProductReference': ReturnType<
		typeof operation<typeof args91, typeof responseExternalProductReference57>
	>;
	'externalProductReference.getExternalProductExternalProductReference': ReturnType<
		typeof operation<typeof args92, typeof responseExternalProductReference57>
	>;
	'externalProductReference.deactivateExternalProductExternalProductReference': ReturnType<
		typeof operation<typeof args93, typeof responseExternalProductReference57>
	>;
	'externalSubscription.createExternalSubscription': ReturnType<
		typeof operation<typeof args94, typeof responseExternalSubscription60>
	>;
	'externalSubscription.listExternalSubscriptions': ReturnType<
		typeof operation<
			typeof args85,
			typeof responseListExternalSubscriptionsResult139
		>
	>;
	'externalSubscription.getExternalSubscription': ReturnType<
		typeof operation<typeof args96, typeof responseExternalSubscription60>
	>;
	'externalSubscription.putExternalSubscription': ReturnType<
		typeof operation<typeof args97, typeof responseExternalSubscription60>
	>;
	'externalSubscription.listExternalSubscriptionExternalInvoices': ReturnType<
		typeof operation<
			typeof args98,
			typeof responseListAccountExternalInvoicesResult63
		>
	>;
	'externalInvoice.createExternalInvoice': ReturnType<
		typeof operation<typeof args99, typeof responseDataItem62>
	>;
	'invoice.listInvoices': ReturnType<
		typeof operation<typeof args100, typeof responseListAccountInvoicesResult77>
	>;
	'invoice.getInvoice': ReturnType<
		typeof operation<typeof args101, typeof responseDataItem76>
	>;
	'invoice.updateInvoice': ReturnType<
		typeof operation<typeof args102, typeof responseDataItem76>
	>;
	'invoice.applyCreditBalance': ReturnType<
		typeof operation<typeof args103, typeof responseDataItem76>
	>;
	'invoice.collectInvoice': ReturnType<
		typeof operation<typeof args104, typeof responseDataItem76>
	>;
	'invoice.markInvoiceFailed': ReturnType<
		typeof operation<typeof args103, typeof responseDataItem76>
	>;
	'invoice.markInvoiceSuccessful': ReturnType<
		typeof operation<typeof args103, typeof responseDataItem76>
	>;
	'invoice.reopenInvoice': ReturnType<
		typeof operation<typeof args103, typeof responseDataItem76>
	>;
	'invoice.voidInvoice': ReturnType<
		typeof operation<typeof args103, typeof responseDataItem76>
	>;
	'invoice.recordExternalTransaction': ReturnType<
		typeof operation<typeof args109, typeof responseVerifyBillingInfoResult40>
	>;
	'lineItem.listInvoiceLineItems': ReturnType<
		typeof operation<
			typeof args110,
			typeof responseListAccountLineItemsResult82
		>
	>;
	'couponRedemption.listInvoiceCouponRedemptions': ReturnType<
		typeof operation<
			typeof args111,
			typeof responseListAccountCouponRedemptionsResult51
		>
	>;
	'invoice.listRelatedInvoices': ReturnType<
		typeof operation<typeof args112, typeof responseListAccountInvoicesResult77>
	>;
	'invoice.refundInvoice': ReturnType<
		typeof operation<typeof args113, typeof responseDataItem76>
	>;
	'revenueRecovery.createInvoiceRetry': ReturnType<
		typeof operation<typeof args114, typeof responseCreateInvoiceResult81>
	>;
	'lineItem.listLineItems': ReturnType<
		typeof operation<
			typeof args115,
			typeof responseListAccountLineItemsResult82
		>
	>;
	'lineItem.getLineItem': ReturnType<
		typeof operation<typeof args116, typeof responseLineItemsItem75>
	>;
	'lineItem.removeLineItem': ReturnType<
		typeof operation<typeof args117, typeof result10>
	>;
	'plan.listPlans': ReturnType<
		typeof operation<typeof args74, typeof responseListPlansResult167>
	>;
	'plan.createPlan': ReturnType<
		typeof operation<typeof args119, typeof responseDataItem166>
	>;
	'plan.getPlan': ReturnType<
		typeof operation<typeof args120, typeof responseDataItem166>
	>;
	'plan.updatePlan': ReturnType<
		typeof operation<typeof args121, typeof responseDataItem166>
	>;
	'plan.removePlan': ReturnType<
		typeof operation<typeof args122, typeof responseDataItem166>
	>;
	'addOn.listPlanAddOns': ReturnType<
		typeof operation<typeof args123, typeof responseListPlanAddOnsResult186>
	>;
	'addOn.createPlanAddOn': ReturnType<
		typeof operation<typeof args124, typeof responseDataItem185>
	>;
	'addOn.getPlanAddOn': ReturnType<
		typeof operation<typeof args125, typeof responseDataItem185>
	>;
	'addOn.updatePlanAddOn': ReturnType<
		typeof operation<typeof args126, typeof responseDataItem185>
	>;
	'addOn.removePlanAddOn': ReturnType<
		typeof operation<typeof args127, typeof responseDataItem185>
	>;
	'priceSegment.listPriceSegments': ReturnType<
		typeof operation<typeof args128, typeof responseListPriceSegmentsResult189>
	>;
	'priceSegment.getPriceSegment': ReturnType<
		typeof operation<typeof args129, typeof responseDataItem188>
	>;
	'addOn.listAddOns': ReturnType<
		typeof operation<typeof args74, typeof responseListPlanAddOnsResult186>
	>;
	'addOn.getAddOn': ReturnType<
		typeof operation<typeof args131, typeof responseDataItem185>
	>;
	'shippingMethod.listShippingMethods': ReturnType<
		typeof operation<typeof args53, typeof responseListShippingMethodsResult191>
	>;
	'shippingMethod.createShippingMethod': ReturnType<
		typeof operation<typeof args133, typeof responseDataItem190>
	>;
	'shippingMethod.getShippingMethod': ReturnType<
		typeof operation<typeof args134, typeof responseDataItem190>
	>;
	'shippingMethod.updateShippingMethod': ReturnType<
		typeof operation<typeof args135, typeof responseDataItem190>
	>;
	'shippingMethod.deactivateShippingMethod': ReturnType<
		typeof operation<typeof args136, typeof responseDataItem190>
	>;
	'subscription.listSubscriptions': ReturnType<
		typeof operation<
			typeof args137,
			typeof responseListAccountSubscriptionsResult101
		>
	>;
	'subscription.createSubscription': ReturnType<
		typeof operation<typeof args138, typeof responseDataItem100>
	>;
	'subscription.getSubscription': ReturnType<
		typeof operation<typeof args139, typeof responseDataItem100>
	>;
	'subscription.updateSubscription': ReturnType<
		typeof operation<typeof args140, typeof responseDataItem100>
	>;
	'subscription.terminateSubscription': ReturnType<
		typeof operation<typeof args141, typeof responseDataItem100>
	>;
	'subscription.cancelSubscription': ReturnType<
		typeof operation<typeof args142, typeof responseDataItem100>
	>;
	'subscription.reactivateSubscription': ReturnType<
		typeof operation<typeof args143, typeof responseDataItem100>
	>;
	'subscription.pauseSubscription': ReturnType<
		typeof operation<typeof args144, typeof responseDataItem100>
	>;
	'subscription.resumeSubscription': ReturnType<
		typeof operation<typeof args143, typeof responseDataItem100>
	>;
	'subscription.convertTrial': ReturnType<
		typeof operation<typeof args143, typeof responseDataItem100>
	>;
	'subscription.getPreviewRenewal': ReturnType<
		typeof operation<typeof args139, typeof responseCreateInvoiceResult81>
	>;
	'subscriptionChange.getSubscriptionChange': ReturnType<
		typeof operation<typeof args139, typeof responsePendingChange98>
	>;
	'subscriptionChange.createSubscriptionChange': ReturnType<
		typeof operation<typeof args149, typeof responsePendingChange98>
	>;
	'subscriptionChange.removeSubscriptionChange': ReturnType<
		typeof operation<typeof args143, typeof result10>
	>;
	'subscriptionChange.previewSubscriptionChange': ReturnType<
		typeof operation<typeof args149, typeof responsePendingChange98>
	>;
	'invoice.listSubscriptionInvoices': ReturnType<
		typeof operation<typeof args152, typeof responseListAccountInvoicesResult77>
	>;
	'lineItem.listSubscriptionLineItems': ReturnType<
		typeof operation<
			typeof args153,
			typeof responseListAccountLineItemsResult82
		>
	>;
	'couponRedemption.listSubscriptionCouponRedemptions': ReturnType<
		typeof operation<
			typeof args154,
			typeof responseListAccountCouponRedemptionsResult51
		>
	>;
	'couponRedemption.getSubscriptionCouponRedemption': ReturnType<
		typeof operation<typeof args155, typeof responseDataItem50>
	>;
	'couponRedemption.removeSubscriptionCouponRedemption': ReturnType<
		typeof operation<typeof args156, typeof responseDataItem50>
	>;
	'usage.listUsage': ReturnType<
		typeof operation<typeof args157, typeof responseListUsageResult210>
	>;
	'usage.createUsage': ReturnType<
		typeof operation<typeof args158, typeof responseDataItem209>
	>;
	'usage.getUsage': ReturnType<
		typeof operation<typeof args159, typeof responseDataItem209>
	>;
	'usage.updateUsage': ReturnType<
		typeof operation<typeof args160, typeof responseDataItem209>
	>;
	'usage.removeUsage': ReturnType<
		typeof operation<typeof args161, typeof result10>
	>;
	'transaction.listTransactions': ReturnType<
		typeof operation<
			typeof args162,
			typeof responseListAccountTransactionsResult103
		>
	>;
	'transaction.getTransaction': ReturnType<
		typeof operation<typeof args163, typeof responseVerifyBillingInfoResult40>
	>;
	'uniqueCouponCode.getUniqueCouponCode': ReturnType<
		typeof operation<typeof args164, typeof responseUniqueCouponCode42>
	>;
	'uniqueCouponCode.deactivateUniqueCouponCode': ReturnType<
		typeof operation<typeof args165, typeof responseUniqueCouponCode42>
	>;
	'uniqueCouponCode.reactivateUniqueCouponCode': ReturnType<
		typeof operation<typeof args165, typeof responseUniqueCouponCode42>
	>;
	'purchase.createPurchase': ReturnType<
		typeof operation<typeof args167, typeof responseCreateInvoiceResult81>
	>;
	'purchase.previewPurchase': ReturnType<
		typeof operation<typeof args167, typeof responseCreateInvoiceResult81>
	>;
	'purchase.createPendingPurchase': ReturnType<
		typeof operation<typeof args167, typeof responseCreateInvoiceResult81>
	>;
	'purchase.createAuthorizePurchase': ReturnType<
		typeof operation<typeof args167, typeof responseCreateInvoiceResult81>
	>;
	'purchase.createCapturePurchase': ReturnType<
		typeof operation<typeof args171, typeof responseCreateInvoiceResult81>
	>;
	'purchase.cancelPurchase': ReturnType<
		typeof operation<typeof args171, typeof responseCreateInvoiceResult81>
	>;
	'automatedExports.getExportDates': ReturnType<
		typeof operation<typeof args72, typeof responseGetExportDatesResult219>
	>;
	'dunningCampaigns.listDunningCampaigns': ReturnType<
		typeof operation<
			typeof args85,
			typeof responseListDunningCampaignsResult223
		>
	>;
	'dunningCampaigns.createDunningCampaign': ReturnType<
		typeof operation<typeof args175, typeof responseDataItem222>
	>;
	'dunningCampaigns.getDunningCampaign': ReturnType<
		typeof operation<typeof args176, typeof responseDataItem222>
	>;
	'dunningCampaigns.updateDunningCampaign': ReturnType<
		typeof operation<typeof args177, typeof responseDataItem222>
	>;
	'dunningCampaigns.deactivateDunningCampaign': ReturnType<
		typeof operation<typeof args178, typeof responseDataItem222>
	>;
	'dunningCampaigns.listDunningCampaignEmailTemplates': ReturnType<
		typeof operation<
			typeof args179,
			typeof responseListDunningCampaignEmailTemplatesResult229
		>
	>;
	'dunningCampaigns.putDunningCampaignBulkUpdate': ReturnType<
		typeof operation<
			typeof args180,
			typeof responsePutDunningCampaignBulkUpdateResult231
		>
	>;
	'invoiceTemplates.listInvoiceTemplates': ReturnType<
		typeof operation<
			typeof args85,
			typeof responseListInvoiceTemplatesResult233
		>
	>;
	'invoiceTemplates.getInvoiceTemplate': ReturnType<
		typeof operation<typeof args182, typeof responseDataItem232>
	>;
	'externalInvoice.listExternalInvoices': ReturnType<
		typeof operation<
			typeof args183,
			typeof responseListAccountExternalInvoicesResult63
		>
	>;
	'externalInvoice.showExternalInvoice': ReturnType<
		typeof operation<typeof args184, typeof responseDataItem62>
	>;
	'externalSubscription.listExternalSubscriptionExternalPaymentPhases': ReturnType<
		typeof operation<
			typeof args98,
			typeof responseListExternalSubscriptionExternalPaymentPhasesResult234
		>
	>;
	'externalPaymentPhase.getExternalSubscriptionExternalPaymentPhase': ReturnType<
		typeof operation<typeof args186, typeof responseExternalPaymentPhasesItem59>
	>;
	'account.listEntitlements': ReturnType<
		typeof operation<typeof args187, typeof responseListEntitlementsResult238>
	>;
	'account.listAccountExternalSubscriptions': ReturnType<
		typeof operation<
			typeof args188,
			typeof responseListExternalSubscriptionsResult139
		>
	>;
	'businessEntities.getBusinessEntity': ReturnType<
		typeof operation<typeof args189, typeof responseGetBusinessEntityResult240>
	>;
	'businessEntities.listBusinessEntities': ReturnType<
		typeof operation<
			typeof args179,
			typeof responseListBusinessEntitiesResult241
		>
	>;
	'giftCards.listGiftCards': ReturnType<
		typeof operation<typeof args179, typeof responseListGiftCardsResult244>
	>;
	'giftCards.createGiftCard': ReturnType<
		typeof operation<typeof args192, typeof responseDataItem243>
	>;
	'giftCards.getGiftCard': ReturnType<
		typeof operation<typeof args193, typeof responseDataItem243>
	>;
	'giftCards.previewGiftCard': ReturnType<
		typeof operation<typeof args192, typeof responseDataItem243>
	>;
	'giftCards.redeemGiftCard': ReturnType<
		typeof operation<typeof args195, typeof responseDataItem243>
	>;
	'invoice.listBusinessEntityInvoices': ReturnType<
		typeof operation<typeof args196, typeof responseListAccountInvoicesResult77>
	>;
} = {
	'site.listSites': operation(
		'site.listSites',
		'read',
		'List sites',
		args0,
		responseListSitesResult4,
		{
			path: '/sites',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'site.getSite': operation(
		'site.getSite',
		'read',
		'Fetch a site',
		args1,
		responseDataItem3,
		{
			path: '/sites/{site_id}',
			method: 'GET',
			fields: { site_id: ['path', 'site_id'] },
		},
	),
	'account.listAccounts': operation(
		'account.listAccounts',
		'read',
		"List a site's accounts",
		args2,
		responseListAccountsResult12,
		{
			path: '/accounts',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				email: ['query', 'email'],
				subscriber: ['query', 'subscriber'],
				past_due: ['query', 'past_due'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'account.createAccount': operation(
		'account.createAccount',
		'write',
		'Create an account',
		args3,
		responseDataItem11,
		{
			path: '/accounts',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'account.getAccount': operation(
		'account.getAccount',
		'read',
		'Fetch an account',
		args4,
		responseDataItem11,
		{
			path: '/accounts/{account_id}',
			method: 'GET',
			fields: { account_id: ['path', 'account_id'] },
		},
	),
	'account.updateAccount': operation(
		'account.updateAccount',
		'write',
		'Update an account',
		args5,
		responseDataItem11,
		{
			path: '/accounts/{account_id}',
			method: 'PUT',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'account.deactivateAccount': operation(
		'account.deactivateAccount',
		'destructive',
		'Deactivate an account',
		args6,
		responseDataItem11,
		{
			path: '/accounts/{account_id}',
			method: 'DELETE',
			fields: {
				account_id: ['path', 'account_id'],
				redact: ['query', 'redact'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'account.redactAccount': operation(
		'account.redactAccount',
		'destructive',
		'Redact an account (GDPR Right to Erasure)',
		args7,
		responseDataItem11,
		{
			path: '/accounts/{account_id}/redact',
			method: 'PUT',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'accountAcquisitionInfo.getAccountAcquisition': operation(
		'accountAcquisitionInfo.getAccountAcquisition',
		'read',
		"Fetch an account's acquisition data",
		args4,
		responseGetAccountAcquisitionResult28,
		{
			path: '/accounts/{account_id}/acquisition',
			method: 'GET',
			fields: { account_id: ['path', 'account_id'] },
		},
	),
	'accountAcquisitionInfo.updateAccountAcquisition': operation(
		'accountAcquisitionInfo.updateAccountAcquisition',
		'destructive',
		"Update an account's acquisition data",
		args9,
		responseGetAccountAcquisitionResult28,
		{
			path: '/accounts/{account_id}/acquisition',
			method: 'PUT',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'accountAcquisitionInfo.removeAccountAcquisition': operation(
		'accountAcquisitionInfo.removeAccountAcquisition',
		'destructive',
		"Remove an account's acquisition data",
		args7,
		result10,
		{
			path: '/accounts/{account_id}/acquisition',
			method: 'DELETE',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'account.reactivateAccount': operation(
		'account.reactivateAccount',
		'destructive',
		'Reactivate an inactive account',
		args7,
		responseDataItem11,
		{
			path: '/accounts/{account_id}/reactivate',
			method: 'PUT',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'account.getAccountBalance': operation(
		'account.getAccountBalance',
		'read',
		"Fetch an account's balance and past due status",
		args4,
		responseGetAccountBalanceResult30,
		{
			path: '/accounts/{account_id}/balance',
			method: 'GET',
			fields: { account_id: ['path', 'account_id'] },
		},
	),
	'billingInfo.getBillingInfo': operation(
		'billingInfo.getBillingInfo',
		'read',
		"Fetch an account's billing information",
		args4,
		responseBillingInfo10,
		{
			path: '/accounts/{account_id}/billing_info',
			method: 'GET',
			fields: { account_id: ['path', 'account_id'] },
		},
	),
	'billingInfo.updateBillingInfo': operation(
		'billingInfo.updateBillingInfo',
		'destructive',
		"Set an account's billing information",
		args14,
		responseBillingInfo10,
		{
			path: '/accounts/{account_id}/billing_info',
			method: 'PUT',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingInfo.removeBillingInfo': operation(
		'billingInfo.removeBillingInfo',
		'destructive',
		"Remove an account's billing information",
		args7,
		result10,
		{
			path: '/accounts/{account_id}/billing_info',
			method: 'DELETE',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'billingInfo.verifyBillingInfo': operation(
		'billingInfo.verifyBillingInfo',
		'destructive',
		"Verify an account's credit card billing information",
		args16,
		responseVerifyBillingInfoResult40,
		{
			path: '/accounts/{account_id}/billing_info/verify',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingInfos.listBillingInfos': operation(
		'billingInfos.listBillingInfos',
		'read',
		'Get the list of billing information associated with an account',
		args17,
		responseListBillingInfosResult41,
		{
			path: '/accounts/{account_id}/billing_infos',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				ids: ['query', 'ids'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'billingInfos.createBillingInfo': operation(
		'billingInfos.createBillingInfo',
		'destructive',
		'Add new billing information on an account',
		args14,
		responseBillingInfo10,
		{
			path: '/accounts/{account_id}/billing_infos',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingInfos.getABillingInfo': operation(
		'billingInfos.getABillingInfo',
		'read',
		'Fetch a billing info',
		args19,
		responseBillingInfo10,
		{
			path: '/accounts/{account_id}/billing_infos/{billing_info_id}',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				billing_info_id: ['path', 'billing_info_id'],
			},
		},
	),
	'billingInfos.updateABillingInfo': operation(
		'billingInfos.updateABillingInfo',
		'destructive',
		"Update an account's billing information",
		args20,
		responseBillingInfo10,
		{
			path: '/accounts/{account_id}/billing_infos/{billing_info_id}',
			method: 'PUT',
			fields: {
				account_id: ['path', 'account_id'],
				billing_info_id: ['path', 'billing_info_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingInfos.removeABillingInfo': operation(
		'billingInfos.removeABillingInfo',
		'destructive',
		"Remove an account's billing information",
		args21,
		result10,
		{
			path: '/accounts/{account_id}/billing_infos/{billing_info_id}',
			method: 'DELETE',
			fields: {
				account_id: ['path', 'account_id'],
				billing_info_id: ['path', 'billing_info_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'billingInfos.verifyBillingInfos': operation(
		'billingInfos.verifyBillingInfos',
		'destructive',
		"Verify a billing information's credit card",
		args22,
		responseVerifyBillingInfoResult40,
		{
			path: '/accounts/{account_id}/billing_infos/{billing_info_id}/verify',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				billing_info_id: ['path', 'billing_info_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'couponRedemption.listAccountCouponRedemptions': operation(
		'couponRedemption.listAccountCouponRedemptions',
		'read',
		'List the coupon redemptions for an account',
		args23,
		responseListAccountCouponRedemptionsResult51,
		{
			path: '/accounts/{account_id}/coupon_redemptions',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				ids: ['query', 'ids'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'couponRedemption.listActiveCouponRedemptions': operation(
		'couponRedemption.listActiveCouponRedemptions',
		'read',
		'List the coupon redemptions that are active on an account',
		args24,
		responseListAccountCouponRedemptionsResult51,
		{
			path: '/accounts/{account_id}/coupon_redemptions/active',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'couponRedemption.createCouponRedemption': operation(
		'couponRedemption.createCouponRedemption',
		'destructive',
		'Generate an active coupon redemption on an account or subscription',
		args25,
		responseDataItem50,
		{
			path: '/accounts/{account_id}/coupon_redemptions/active',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'couponRedemption.removeCouponRedemption': operation(
		'couponRedemption.removeCouponRedemption',
		'destructive',
		'Delete the active coupon redemption from an account',
		args7,
		responseDataItem50,
		{
			path: '/accounts/{account_id}/coupon_redemptions/active',
			method: 'DELETE',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'couponRedemption.getCouponRedemption': operation(
		'couponRedemption.getCouponRedemption',
		'read',
		'Show the coupon redemption',
		args27,
		responseDataItem50,
		{
			path: '/accounts/{account_id}/coupon_redemptions/{coupon_redemption_id}',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				coupon_redemption_id: ['path', 'coupon_redemption_id'],
			},
		},
	),
	'couponRedemption.removeCouponRedemptionById': operation(
		'couponRedemption.removeCouponRedemptionById',
		'destructive',
		'Delete the coupon redemption',
		args28,
		responseDataItem50,
		{
			path: '/accounts/{account_id}/coupon_redemptions/{coupon_redemption_id}',
			method: 'DELETE',
			fields: {
				account_id: ['path', 'account_id'],
				coupon_redemption_id: ['path', 'coupon_redemption_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'creditPayment.listAccountCreditPayments': operation(
		'creditPayment.listAccountCreditPayments',
		'read',
		"List an account's credit payments",
		args29,
		responseListAccountCreditPaymentsResult54,
		{
			path: '/accounts/{account_id}/credit_payments',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'externalAccount.listAccountExternalAccount': operation(
		'externalAccount.listAccountExternalAccount',
		'read',
		'List external accounts for an account',
		args24,
		responseListAccountExternalAccountResult55,
		{
			path: '/accounts/{account_id}/external_accounts',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'externalAccount.createAccountExternalAccount': operation(
		'externalAccount.createAccountExternalAccount',
		'destructive',
		'Create an external account',
		args31,
		responseExternalAccountsItem7,
		{
			path: '/accounts/{account_id}/external_accounts',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'externalAccount.getAccountExternalAccount': operation(
		'externalAccount.getAccountExternalAccount',
		'read',
		'Get an external account for an account',
		args32,
		responseExternalAccountsItem7,
		{
			path: '/accounts/{account_id}/external_accounts/{external_account_id}',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				external_account_id: ['path', 'external_account_id'],
			},
		},
	),
	'externalAccount.updateAccountExternalAccount': operation(
		'externalAccount.updateAccountExternalAccount',
		'destructive',
		'Update an external account',
		args33,
		responseExternalAccountsItem7,
		{
			path: '/accounts/{account_id}/external_accounts/{external_account_id}',
			method: 'PUT',
			fields: {
				account_id: ['path', 'account_id'],
				external_account_id: ['path', 'external_account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'externalAccount.deleteAccountExternalAccount': operation(
		'externalAccount.deleteAccountExternalAccount',
		'destructive',
		'Delete an external account for an account',
		args34,
		responseExternalAccountsItem7,
		{
			path: '/accounts/{account_id}/external_accounts/{external_account_id}',
			method: 'DELETE',
			fields: {
				account_id: ['path', 'account_id'],
				external_account_id: ['path', 'external_account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'account.listAccountExternalInvoices': operation(
		'account.listAccountExternalInvoices',
		'read',
		'List the external invoices on an account',
		args35,
		responseListAccountExternalInvoicesResult63,
		{
			path: '/accounts/{account_id}/external_invoices',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				sort: ['query', 'sort'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'invoice.listAccountInvoices': operation(
		'invoice.listAccountInvoices',
		'read',
		"List an account's invoices",
		args36,
		responseListAccountInvoicesResult77,
		{
			path: '/accounts/{account_id}/invoices',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				ids: ['query', 'ids'],
				state: ['query', 'state'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				type: ['query', 'type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'invoice.createInvoice': operation(
		'invoice.createInvoice',
		'destructive',
		'Create an invoice for pending line items',
		args37,
		responseCreateInvoiceResult81,
		{
			path: '/accounts/{account_id}/invoices',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.previewInvoice': operation(
		'invoice.previewInvoice',
		'read',
		'Preview new invoice for pending line items',
		args37,
		responseCreateInvoiceResult81,
		{
			path: '/accounts/{account_id}/invoices/preview',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'lineItem.listAccountLineItems': operation(
		'lineItem.listAccountLineItems',
		'read',
		"List an account's line items",
		args39,
		responseListAccountLineItemsResult82,
		{
			path: '/accounts/{account_id}/line_items',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				original: ['query', 'original'],
				state: ['query', 'state'],
				type: ['query', 'type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'lineItem.createLineItem': operation(
		'lineItem.createLineItem',
		'destructive',
		'Create a new line item for the account',
		args40,
		responseLineItemsItem75,
		{
			path: '/accounts/{account_id}/line_items',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'accountNote.listAccountNotes': operation(
		'accountNote.listAccountNotes',
		'read',
		"List an account's notes",
		args41,
		responseListAccountNotesResult86,
		{
			path: '/accounts/{account_id}/notes',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				ids: ['query', 'ids'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'accountNote.createAccountNote': operation(
		'accountNote.createAccountNote',
		'write',
		'Create an account note',
		args42,
		responseDataItem85,
		{
			path: '/accounts/{account_id}/notes',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'accountNote.getAccountNote': operation(
		'accountNote.getAccountNote',
		'read',
		'Fetch an account note',
		args43,
		responseDataItem85,
		{
			path: '/accounts/{account_id}/notes/{account_note_id}',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				account_note_id: ['path', 'account_note_id'],
			},
		},
	),
	'accountNote.removeAccountNote': operation(
		'accountNote.removeAccountNote',
		'destructive',
		'Delete an account note',
		args44,
		result10,
		{
			path: '/accounts/{account_id}/notes/{account_note_id}',
			method: 'DELETE',
			fields: {
				account_id: ['path', 'account_id'],
				account_note_id: ['path', 'account_note_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'shippingAddress.listShippingAddresses': operation(
		'shippingAddress.listShippingAddresses',
		'read',
		"Fetch a list of an account's shipping addresses",
		args45,
		responseListShippingAddressesResult87,
		{
			path: '/accounts/{account_id}/shipping_addresses',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'shippingAddress.createShippingAddress': operation(
		'shippingAddress.createShippingAddress',
		'write',
		'Create a new shipping address for the account',
		args46,
		responseShippingAddressesItem5,
		{
			path: '/accounts/{account_id}/shipping_addresses',
			method: 'POST',
			fields: {
				account_id: ['path', 'account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'shippingAddress.getShippingAddress': operation(
		'shippingAddress.getShippingAddress',
		'read',
		"Fetch an account's shipping address",
		args47,
		responseShippingAddressesItem5,
		{
			path: '/accounts/{account_id}/shipping_addresses/{shipping_address_id}',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				shipping_address_id: ['path', 'shipping_address_id'],
			},
		},
	),
	'shippingAddress.updateShippingAddress': operation(
		'shippingAddress.updateShippingAddress',
		'write',
		"Update an account's shipping address",
		args48,
		responseShippingAddressesItem5,
		{
			path: '/accounts/{account_id}/shipping_addresses/{shipping_address_id}',
			method: 'PUT',
			fields: {
				account_id: ['path', 'account_id'],
				shipping_address_id: ['path', 'shipping_address_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'shippingAddress.removeShippingAddress': operation(
		'shippingAddress.removeShippingAddress',
		'destructive',
		"Remove an account's shipping address",
		args49,
		result10,
		{
			path: '/accounts/{account_id}/shipping_addresses/{shipping_address_id}',
			method: 'DELETE',
			fields: {
				account_id: ['path', 'account_id'],
				shipping_address_id: ['path', 'shipping_address_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'subscription.listAccountSubscriptions': operation(
		'subscription.listAccountSubscriptions',
		'read',
		"List an account's subscriptions",
		args50,
		responseListAccountSubscriptionsResult101,
		{
			path: '/accounts/{account_id}/subscriptions',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'transaction.listAccountTransactions': operation(
		'transaction.listAccountTransactions',
		'read',
		"List an account's transactions",
		args51,
		responseListAccountTransactionsResult103,
		{
			path: '/accounts/{account_id}/transactions',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				type: ['query', 'type'],
				success: ['query', 'success'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'account.listChildAccounts': operation(
		'account.listChildAccounts',
		'read',
		"List an account's child accounts",
		args52,
		responseListAccountsResult12,
		{
			path: '/accounts/{account_id}/accounts',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				email: ['query', 'email'],
				subscriber: ['query', 'subscriber'],
				past_due: ['query', 'past_due'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'accountAcquisitionInfo.listAccountAcquisition': operation(
		'accountAcquisitionInfo.listAccountAcquisition',
		'read',
		"List a site's account acquisition data",
		args53,
		responseListAccountAcquisitionResult104,
		{
			path: '/acquisitions',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'coupon.listCoupons': operation(
		'coupon.listCoupons',
		'read',
		"List a site's coupons",
		args53,
		responseListCouponsResult105,
		{
			path: '/coupons',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'coupon.createCoupon': operation(
		'coupon.createCoupon',
		'write',
		'Create a new coupon',
		args55,
		responseCoupon48,
		{
			path: '/coupons',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'coupon.getCoupon': operation(
		'coupon.getCoupon',
		'read',
		'Fetch a coupon',
		args56,
		responseCoupon48,
		{
			path: '/coupons/{coupon_id}',
			method: 'GET',
			fields: { coupon_id: ['path', 'coupon_id'] },
		},
	),
	'coupon.updateCoupon': operation(
		'coupon.updateCoupon',
		'destructive',
		'Update an active coupon',
		args57,
		responseCoupon48,
		{
			path: '/coupons/{coupon_id}',
			method: 'PUT',
			fields: {
				coupon_id: ['path', 'coupon_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'coupon.deactivateCoupon': operation(
		'coupon.deactivateCoupon',
		'destructive',
		'Expire a coupon',
		args58,
		responseCoupon48,
		{
			path: '/coupons/{coupon_id}',
			method: 'DELETE',
			fields: {
				coupon_id: ['path', 'coupon_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'uniqueCouponCode.generateUniqueCouponCodes': operation(
		'uniqueCouponCode.generateUniqueCouponCodes',
		'destructive',
		'Generate unique coupon codes',
		args59,
		responseGenerateUniqueCouponCodesResult110,
		{
			path: '/coupons/{coupon_id}/generate',
			method: 'POST',
			fields: {
				coupon_id: ['path', 'coupon_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'uniqueCouponCode.generateUniqueCouponCodesSync': operation(
		'uniqueCouponCode.generateUniqueCouponCodesSync',
		'destructive',
		'Generate unique coupon codes synchronously',
		args60,
		responseGenerateUniqueCouponCodesSyncResult112,
		{
			path: '/coupons/{coupon_id}/generate_sync',
			method: 'POST',
			fields: {
				coupon_id: ['path', 'coupon_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'coupon.restoreCoupon': operation(
		'coupon.restoreCoupon',
		'destructive',
		'Restore an inactive coupon',
		args57,
		responseCoupon48,
		{
			path: '/coupons/{coupon_id}/restore',
			method: 'PUT',
			fields: {
				coupon_id: ['path', 'coupon_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'uniqueCouponCode.listUniqueCouponCodes': operation(
		'uniqueCouponCode.listUniqueCouponCodes',
		'read',
		'List unique coupon codes associated with a bulk coupon',
		args62,
		responseListUniqueCouponCodesResult113,
		{
			path: '/coupons/{coupon_id}/unique_coupon_codes',
			method: 'GET',
			fields: {
				coupon_id: ['path', 'coupon_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				redeemed: ['query', 'redeemed'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'creditPayment.listCreditPayments': operation(
		'creditPayment.listCreditPayments',
		'read',
		"List a site's credit payments",
		args63,
		responseListAccountCreditPaymentsResult54,
		{
			path: '/credit_payments',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'creditPayment.getCreditPayment': operation(
		'creditPayment.getCreditPayment',
		'read',
		'Fetch a credit payment',
		args64,
		responseDataItem53,
		{
			path: '/credit_payments/{credit_payment_id}',
			method: 'GET',
			fields: { credit_payment_id: ['path', 'credit_payment_id'] },
		},
	),
	'customFieldDefinition.listCustomFieldDefinitions': operation(
		'customFieldDefinition.listCustomFieldDefinitions',
		'read',
		"List a site's custom field definitions",
		args65,
		responseListCustomFieldDefinitionsResult115,
		{
			path: '/custom_field_definitions',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				related_type: ['query', 'related_type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'customFieldDefinition.getCustomFieldDefinition': operation(
		'customFieldDefinition.getCustomFieldDefinition',
		'read',
		'Fetch an custom field definition',
		args66,
		responseDataItem114,
		{
			path: '/custom_field_definitions/{custom_field_definition_id}',
			method: 'GET',
			fields: {
				custom_field_definition_id: ['path', 'custom_field_definition_id'],
			},
		},
	),
	'generalLedgerAccount.createGeneralLedgerAccount': operation(
		'generalLedgerAccount.createGeneralLedgerAccount',
		'destructive',
		'Create a new general ledger account',
		args67,
		responseCreateGeneralLedgerAccountResult117,
		{
			path: '/general_ledger_accounts',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'generalLedgerAccount.listGeneralLedgerAccounts': operation(
		'generalLedgerAccount.listGeneralLedgerAccounts',
		'read',
		"List a site's general ledger accounts",
		args68,
		responseListGeneralLedgerAccountsResult118,
		{
			path: '/general_ledger_accounts',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				account_type: ['query', 'account_type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'generalLedgerAccount.getGeneralLedgerAccount': operation(
		'generalLedgerAccount.getGeneralLedgerAccount',
		'read',
		'Fetch a general ledger account',
		args69,
		responseCreateGeneralLedgerAccountResult117,
		{
			path: '/general_ledger_accounts/{general_ledger_account_id}',
			method: 'GET',
			fields: {
				general_ledger_account_id: ['path', 'general_ledger_account_id'],
			},
		},
	),
	'generalLedgerAccount.updateGeneralLedgerAccount': operation(
		'generalLedgerAccount.updateGeneralLedgerAccount',
		'destructive',
		'Update a general ledger account',
		args70,
		responseCreateGeneralLedgerAccountResult117,
		{
			path: '/general_ledger_accounts/{general_ledger_account_id}',
			method: 'PUT',
			fields: {
				general_ledger_account_id: ['path', 'general_ledger_account_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'performanceObligations.getPerformanceObligation': operation(
		'performanceObligations.getPerformanceObligation',
		'read',
		'Get a single Performance Obligation.',
		args71,
		responseGetPerformanceObligationResult120,
		{
			path: '/performance_obligations/{performance_obligation_id}',
			method: 'GET',
			fields: {
				performance_obligation_id: ['path', 'performance_obligation_id'],
			},
		},
	),
	'performanceObligations.getPerformanceObligations': operation(
		'performanceObligations.getPerformanceObligations',
		'read',
		"Get a site's Performance Obligations",
		args72,
		responseGetPerformanceObligationsResult121,
		{ path: '/performance_obligations', method: 'GET', fields: {} },
	),
	'account.listInvoiceTemplateAccounts': operation(
		'account.listInvoiceTemplateAccounts',
		'read',
		"List an invoice template's associated accounts",
		args73,
		responseListAccountsResult12,
		{
			path: '/invoice_templates/{invoice_template_id}/accounts',
			method: 'GET',
			fields: {
				invoice_template_id: ['path', 'invoice_template_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				email: ['query', 'email'],
				subscriber: ['query', 'subscriber'],
				past_due: ['query', 'past_due'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'item.listItems': operation(
		'item.listItems',
		'read',
		"List a site's items",
		args74,
		responseListItemsResult124,
		{
			path: '/items',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'item.createItem': operation(
		'item.createItem',
		'write',
		'Create a new item',
		args75,
		responseDataItem123,
		{
			path: '/items',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'item.getItem': operation(
		'item.getItem',
		'read',
		'Fetch an item',
		args76,
		responseDataItem123,
		{
			path: '/items/{item_id}',
			method: 'GET',
			fields: { item_id: ['path', 'item_id'] },
		},
	),
	'item.updateItem': operation(
		'item.updateItem',
		'destructive',
		'Update an active item',
		args77,
		responseDataItem123,
		{
			path: '/items/{item_id}',
			method: 'PUT',
			fields: {
				item_id: ['path', 'item_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'item.deactivateItem': operation(
		'item.deactivateItem',
		'destructive',
		'Deactivate an item',
		args78,
		responseDataItem123,
		{
			path: '/items/{item_id}',
			method: 'DELETE',
			fields: {
				item_id: ['path', 'item_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'item.reactivateItem': operation(
		'item.reactivateItem',
		'destructive',
		'Reactivate an inactive item',
		args78,
		responseDataItem123,
		{
			path: '/items/{item_id}/reactivate',
			method: 'PUT',
			fields: {
				item_id: ['path', 'item_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'measuredUnit.listMeasuredUnit': operation(
		'measuredUnit.listMeasuredUnit',
		'read',
		"List a site's measured units",
		args74,
		responseListMeasuredUnitResult129,
		{
			path: '/measured_units',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'measuredUnit.createMeasuredUnit': operation(
		'measuredUnit.createMeasuredUnit',
		'write',
		'Create a new measured unit',
		args81,
		responseDataItem128,
		{
			path: '/measured_units',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'measuredUnit.getMeasuredUnit': operation(
		'measuredUnit.getMeasuredUnit',
		'read',
		'Fetch a measured unit',
		args82,
		responseDataItem128,
		{
			path: '/measured_units/{measured_unit_id}',
			method: 'GET',
			fields: { measured_unit_id: ['path', 'measured_unit_id'] },
		},
	),
	'measuredUnit.updateMeasuredUnit': operation(
		'measuredUnit.updateMeasuredUnit',
		'destructive',
		'Update a measured unit',
		args83,
		responseDataItem128,
		{
			path: '/measured_units/{measured_unit_id}',
			method: 'PUT',
			fields: {
				measured_unit_id: ['path', 'measured_unit_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'measuredUnit.removeMeasuredUnit': operation(
		'measuredUnit.removeMeasuredUnit',
		'destructive',
		'Remove a measured unit',
		args84,
		responseDataItem128,
		{
			path: '/measured_units/{measured_unit_id}',
			method: 'DELETE',
			fields: {
				measured_unit_id: ['path', 'measured_unit_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'externalProduct.listExternalProducts': operation(
		'externalProduct.listExternalProducts',
		'read',
		"List a site's external products",
		args85,
		responseListExternalProductsResult133,
		{
			path: '/external_products',
			method: 'GET',
			fields: { sort: ['query', 'sort'], cursor: ['query', 'cursor'] },
		},
	),
	'externalProduct.createExternalProduct': operation(
		'externalProduct.createExternalProduct',
		'write',
		'Create an external product',
		args86,
		responseDataItem132,
		{
			path: '/external_products',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'externalProduct.getExternalProduct': operation(
		'externalProduct.getExternalProduct',
		'read',
		'Fetch an external product',
		args87,
		responseDataItem132,
		{
			path: '/external_products/{external_product_id}',
			method: 'GET',
			fields: { external_product_id: ['path', 'external_product_id'] },
		},
	),
	'externalProduct.updateExternalProduct': operation(
		'externalProduct.updateExternalProduct',
		'destructive',
		'Update an external product',
		args88,
		responseDataItem132,
		{
			path: '/external_products/{external_product_id}',
			method: 'PUT',
			fields: {
				external_product_id: ['path', 'external_product_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'externalProduct.deactivateExternalProducts': operation(
		'externalProduct.deactivateExternalProducts',
		'destructive',
		'Deactivate an external product',
		args89,
		responseDataItem132,
		{
			path: '/external_products/{external_product_id}',
			method: 'DELETE',
			fields: {
				external_product_id: ['path', 'external_product_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'externalProductReference.listExternalProductExternalProductReferences':
		operation(
			'externalProductReference.listExternalProductExternalProductReferences',
			'read',
			'List the external product references for an external product',
			args90,
			responseListExternalProductExternalProductReferencesResult136,
			{
				path: '/external_products/{external_product_id}/external_product_references',
				method: 'GET',
				fields: {
					external_product_id: ['path', 'external_product_id'],
					sort: ['query', 'sort'],
					cursor: ['query', 'cursor'],
				},
			},
		),
	'externalProductReference.createExternalProductExternalProductReference':
		operation(
			'externalProductReference.createExternalProductExternalProductReference',
			'destructive',
			'Create an external product reference on an external product',
			args91,
			responseExternalProductReference57,
			{
				path: '/external_products/{external_product_id}/external_product_references',
				method: 'POST',
				fields: {
					external_product_id: ['path', 'external_product_id'],
					'Idempotency-Key': ['header', 'Idempotency-Key'],
				},
			},
		),
	'externalProductReference.getExternalProductExternalProductReference':
		operation(
			'externalProductReference.getExternalProductExternalProductReference',
			'read',
			'Fetch an external product reference',
			args92,
			responseExternalProductReference57,
			{
				path: '/external_products/{external_product_id}/external_product_references/{external_product_reference_id}',
				method: 'GET',
				fields: {
					external_product_id: ['path', 'external_product_id'],
					external_product_reference_id: [
						'path',
						'external_product_reference_id',
					],
				},
			},
		),
	'externalProductReference.deactivateExternalProductExternalProductReference':
		operation(
			'externalProductReference.deactivateExternalProductExternalProductReference',
			'destructive',
			'Deactivate an external product reference',
			args93,
			responseExternalProductReference57,
			{
				path: '/external_products/{external_product_id}/external_product_references/{external_product_reference_id}',
				method: 'DELETE',
				fields: {
					external_product_id: ['path', 'external_product_id'],
					external_product_reference_id: [
						'path',
						'external_product_reference_id',
					],
					'Idempotency-Key': ['header', 'Idempotency-Key'],
				},
			},
		),
	'externalSubscription.createExternalSubscription': operation(
		'externalSubscription.createExternalSubscription',
		'destructive',
		'Create an external subscription',
		args94,
		responseExternalSubscription60,
		{
			path: '/external_subscriptions',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'externalSubscription.listExternalSubscriptions': operation(
		'externalSubscription.listExternalSubscriptions',
		'read',
		'List the external subscriptions on a site',
		args85,
		responseListExternalSubscriptionsResult139,
		{
			path: '/external_subscriptions',
			method: 'GET',
			fields: { sort: ['query', 'sort'], cursor: ['query', 'cursor'] },
		},
	),
	'externalSubscription.getExternalSubscription': operation(
		'externalSubscription.getExternalSubscription',
		'read',
		'Fetch an external subscription',
		args96,
		responseExternalSubscription60,
		{
			path: '/external_subscriptions/{external_subscription_id}',
			method: 'GET',
			fields: {
				external_subscription_id: ['path', 'external_subscription_id'],
			},
		},
	),
	'externalSubscription.putExternalSubscription': operation(
		'externalSubscription.putExternalSubscription',
		'destructive',
		'Update an external subscription',
		args97,
		responseExternalSubscription60,
		{
			path: '/external_subscriptions/{external_subscription_id}',
			method: 'PUT',
			fields: {
				external_subscription_id: ['path', 'external_subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'externalSubscription.listExternalSubscriptionExternalInvoices': operation(
		'externalSubscription.listExternalSubscriptionExternalInvoices',
		'read',
		'List the external invoices on an external subscription',
		args98,
		responseListAccountExternalInvoicesResult63,
		{
			path: '/external_subscriptions/{external_subscription_id}/external_invoices',
			method: 'GET',
			fields: {
				external_subscription_id: ['path', 'external_subscription_id'],
				sort: ['query', 'sort'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'externalInvoice.createExternalInvoice': operation(
		'externalInvoice.createExternalInvoice',
		'destructive',
		'Create an external invoice',
		args99,
		responseDataItem62,
		{
			path: '/external_subscriptions/{external_subscription_id}/external_invoices',
			method: 'POST',
			fields: {
				external_subscription_id: ['path', 'external_subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.listInvoices': operation(
		'invoice.listInvoices',
		'read',
		"List a site's invoices",
		args100,
		responseListAccountInvoicesResult77,
		{
			path: '/invoices',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				state: ['query', 'state'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				type: ['query', 'type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'invoice.getInvoice': operation(
		'invoice.getInvoice',
		'read',
		'Fetch an invoice',
		args101,
		responseDataItem76,
		{
			path: '/invoices/{invoice_id}',
			method: 'GET',
			fields: { invoice_id: ['path', 'invoice_id'] },
		},
	),
	'invoice.updateInvoice': operation(
		'invoice.updateInvoice',
		'destructive',
		'Update an invoice',
		args102,
		responseDataItem76,
		{
			path: '/invoices/{invoice_id}',
			method: 'PUT',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.applyCreditBalance': operation(
		'invoice.applyCreditBalance',
		'destructive',
		'Apply available credit to a pending or past due charge invoice',
		args103,
		responseDataItem76,
		{
			path: '/invoices/{invoice_id}/apply_credit_balance',
			method: 'PUT',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.collectInvoice': operation(
		'invoice.collectInvoice',
		'destructive',
		'Collect a pending or past due, automatic invoice',
		args104,
		responseDataItem76,
		{
			path: '/invoices/{invoice_id}/collect',
			method: 'PUT',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.markInvoiceFailed': operation(
		'invoice.markInvoiceFailed',
		'destructive',
		'Mark an open invoice as failed',
		args103,
		responseDataItem76,
		{
			path: '/invoices/{invoice_id}/mark_failed',
			method: 'PUT',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.markInvoiceSuccessful': operation(
		'invoice.markInvoiceSuccessful',
		'destructive',
		'Mark an open invoice as successful',
		args103,
		responseDataItem76,
		{
			path: '/invoices/{invoice_id}/mark_successful',
			method: 'PUT',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.reopenInvoice': operation(
		'invoice.reopenInvoice',
		'destructive',
		'Reopen a closed, manual invoice',
		args103,
		responseDataItem76,
		{
			path: '/invoices/{invoice_id}/reopen',
			method: 'PUT',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.voidInvoice': operation(
		'invoice.voidInvoice',
		'destructive',
		'Void a credit invoice.',
		args103,
		responseDataItem76,
		{
			path: '/invoices/{invoice_id}/void',
			method: 'PUT',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.recordExternalTransaction': operation(
		'invoice.recordExternalTransaction',
		'destructive',
		'Record an external payment for a manual invoices.',
		args109,
		responseVerifyBillingInfoResult40,
		{
			path: '/invoices/{invoice_id}/transactions',
			method: 'POST',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'lineItem.listInvoiceLineItems': operation(
		'lineItem.listInvoiceLineItems',
		'read',
		"List an invoice's line items",
		args110,
		responseListAccountLineItemsResult82,
		{
			path: '/invoices/{invoice_id}/line_items',
			method: 'GET',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				original: ['query', 'original'],
				state: ['query', 'state'],
				type: ['query', 'type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'couponRedemption.listInvoiceCouponRedemptions': operation(
		'couponRedemption.listInvoiceCouponRedemptions',
		'read',
		'List the coupon redemptions applied to an invoice',
		args111,
		responseListAccountCouponRedemptionsResult51,
		{
			path: '/invoices/{invoice_id}/coupon_redemptions',
			method: 'GET',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				ids: ['query', 'ids'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'invoice.listRelatedInvoices': operation(
		'invoice.listRelatedInvoices',
		'read',
		"List an invoice's related credit or charge invoices",
		args112,
		responseListAccountInvoicesResult77,
		{
			path: '/invoices/{invoice_id}/related_invoices',
			method: 'GET',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'invoice.refundInvoice': operation(
		'invoice.refundInvoice',
		'destructive',
		'Refund an invoice',
		args113,
		responseDataItem76,
		{
			path: '/invoices/{invoice_id}/refund',
			method: 'POST',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'revenueRecovery.createInvoiceRetry': operation(
		'revenueRecovery.createInvoiceRetry',
		'destructive',
		'Create an invoice for revenue recovery',
		args114,
		responseCreateInvoiceResult81,
		{
			path: '/invoices/recovery',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'lineItem.listLineItems': operation(
		'lineItem.listLineItems',
		'read',
		"List a site's line items",
		args115,
		responseListAccountLineItemsResult82,
		{
			path: '/line_items',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				original: ['query', 'original'],
				state: ['query', 'state'],
				type: ['query', 'type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'lineItem.getLineItem': operation(
		'lineItem.getLineItem',
		'read',
		'Fetch a line item',
		args116,
		responseLineItemsItem75,
		{
			path: '/line_items/{line_item_id}',
			method: 'GET',
			fields: { line_item_id: ['path', 'line_item_id'] },
		},
	),
	'lineItem.removeLineItem': operation(
		'lineItem.removeLineItem',
		'destructive',
		'Delete an uninvoiced line item',
		args117,
		result10,
		{
			path: '/line_items/{line_item_id}',
			method: 'DELETE',
			fields: {
				line_item_id: ['path', 'line_item_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'plan.listPlans': operation(
		'plan.listPlans',
		'read',
		"List a site's plans",
		args74,
		responseListPlansResult167,
		{
			path: '/plans',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'plan.createPlan': operation(
		'plan.createPlan',
		'write',
		'Create a plan',
		args119,
		responseDataItem166,
		{
			path: '/plans',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'plan.getPlan': operation(
		'plan.getPlan',
		'read',
		'Fetch a plan',
		args120,
		responseDataItem166,
		{
			path: '/plans/{plan_id}',
			method: 'GET',
			fields: { plan_id: ['path', 'plan_id'] },
		},
	),
	'plan.updatePlan': operation(
		'plan.updatePlan',
		'destructive',
		'Update a plan',
		args121,
		responseDataItem166,
		{
			path: '/plans/{plan_id}',
			method: 'PUT',
			fields: {
				plan_id: ['path', 'plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'plan.removePlan': operation(
		'plan.removePlan',
		'destructive',
		'Remove a plan',
		args122,
		responseDataItem166,
		{
			path: '/plans/{plan_id}',
			method: 'DELETE',
			fields: {
				plan_id: ['path', 'plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'addOn.listPlanAddOns': operation(
		'addOn.listPlanAddOns',
		'read',
		"List a plan's add-ons",
		args123,
		responseListPlanAddOnsResult186,
		{
			path: '/plans/{plan_id}/add_ons',
			method: 'GET',
			fields: {
				plan_id: ['path', 'plan_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'addOn.createPlanAddOn': operation(
		'addOn.createPlanAddOn',
		'destructive',
		'Create an add-on',
		args124,
		responseDataItem185,
		{
			path: '/plans/{plan_id}/add_ons',
			method: 'POST',
			fields: {
				plan_id: ['path', 'plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'addOn.getPlanAddOn': operation(
		'addOn.getPlanAddOn',
		'read',
		"Fetch a plan's add-on",
		args125,
		responseDataItem185,
		{
			path: '/plans/{plan_id}/add_ons/{add_on_id}',
			method: 'GET',
			fields: {
				plan_id: ['path', 'plan_id'],
				add_on_id: ['path', 'add_on_id'],
			},
		},
	),
	'addOn.updatePlanAddOn': operation(
		'addOn.updatePlanAddOn',
		'destructive',
		'Update an add-on',
		args126,
		responseDataItem185,
		{
			path: '/plans/{plan_id}/add_ons/{add_on_id}',
			method: 'PUT',
			fields: {
				plan_id: ['path', 'plan_id'],
				add_on_id: ['path', 'add_on_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'addOn.removePlanAddOn': operation(
		'addOn.removePlanAddOn',
		'destructive',
		'Remove an add-on',
		args127,
		responseDataItem185,
		{
			path: '/plans/{plan_id}/add_ons/{add_on_id}',
			method: 'DELETE',
			fields: {
				plan_id: ['path', 'plan_id'],
				add_on_id: ['path', 'add_on_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'priceSegment.listPriceSegments': operation(
		'priceSegment.listPriceSegments',
		'read',
		"List a site's price segments",
		args128,
		responseListPriceSegmentsResult189,
		{
			path: '/price_segments',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'priceSegment.getPriceSegment': operation(
		'priceSegment.getPriceSegment',
		'read',
		'Fetch a price segment',
		args129,
		responseDataItem188,
		{
			path: '/price_segments/{price_segment_id}',
			method: 'GET',
			fields: { price_segment_id: ['path', 'price_segment_id'] },
		},
	),
	'addOn.listAddOns': operation(
		'addOn.listAddOns',
		'read',
		"List a site's add-ons",
		args74,
		responseListPlanAddOnsResult186,
		{
			path: '/add_ons',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'addOn.getAddOn': operation(
		'addOn.getAddOn',
		'read',
		'Fetch an add-on',
		args131,
		responseDataItem185,
		{
			path: '/add_ons/{add_on_id}',
			method: 'GET',
			fields: { add_on_id: ['path', 'add_on_id'] },
		},
	),
	'shippingMethod.listShippingMethods': operation(
		'shippingMethod.listShippingMethods',
		'read',
		"List a site's shipping methods",
		args53,
		responseListShippingMethodsResult191,
		{
			path: '/shipping_methods',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'shippingMethod.createShippingMethod': operation(
		'shippingMethod.createShippingMethod',
		'write',
		'Create a new shipping method',
		args133,
		responseDataItem190,
		{
			path: '/shipping_methods',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'shippingMethod.getShippingMethod': operation(
		'shippingMethod.getShippingMethod',
		'read',
		'Fetch a shipping method',
		args134,
		responseDataItem190,
		{
			path: '/shipping_methods/{shipping_method_id}',
			method: 'GET',
			fields: { shipping_method_id: ['path', 'shipping_method_id'] },
		},
	),
	'shippingMethod.updateShippingMethod': operation(
		'shippingMethod.updateShippingMethod',
		'destructive',
		'Update an active Shipping Method',
		args135,
		responseDataItem190,
		{
			path: '/shipping_methods/{shipping_method_id}',
			method: 'PUT',
			fields: {
				shipping_method_id: ['path', 'shipping_method_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'shippingMethod.deactivateShippingMethod': operation(
		'shippingMethod.deactivateShippingMethod',
		'destructive',
		'Deactivate a shipping method',
		args136,
		responseDataItem190,
		{
			path: '/shipping_methods/{shipping_method_id}',
			method: 'DELETE',
			fields: {
				shipping_method_id: ['path', 'shipping_method_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.listSubscriptions': operation(
		'subscription.listSubscriptions',
		'read',
		"List a site's subscriptions",
		args137,
		responseListAccountSubscriptionsResult101,
		{
			path: '/subscriptions',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'subscription.createSubscription': operation(
		'subscription.createSubscription',
		'destructive',
		'Create a new subscription',
		args138,
		responseDataItem100,
		{
			path: '/subscriptions',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'subscription.getSubscription': operation(
		'subscription.getSubscription',
		'read',
		'Fetch a subscription',
		args139,
		responseDataItem100,
		{
			path: '/subscriptions/{subscription_id}',
			method: 'GET',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscription.updateSubscription': operation(
		'subscription.updateSubscription',
		'destructive',
		'Update a subscription',
		args140,
		responseDataItem100,
		{
			path: '/subscriptions/{subscription_id}',
			method: 'PUT',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.terminateSubscription': operation(
		'subscription.terminateSubscription',
		'destructive',
		'Terminate a subscription',
		args141,
		responseDataItem100,
		{
			path: '/subscriptions/{subscription_id}',
			method: 'DELETE',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				refund: ['query', 'refund'],
				charge: ['query', 'charge'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.cancelSubscription': operation(
		'subscription.cancelSubscription',
		'destructive',
		'Cancel a subscription',
		args142,
		responseDataItem100,
		{
			path: '/subscriptions/{subscription_id}/cancel',
			method: 'PUT',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.reactivateSubscription': operation(
		'subscription.reactivateSubscription',
		'destructive',
		'Reactivate a canceled subscription',
		args143,
		responseDataItem100,
		{
			path: '/subscriptions/{subscription_id}/reactivate',
			method: 'PUT',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.pauseSubscription': operation(
		'subscription.pauseSubscription',
		'destructive',
		'Pause subscription',
		args144,
		responseDataItem100,
		{
			path: '/subscriptions/{subscription_id}/pause',
			method: 'PUT',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.resumeSubscription': operation(
		'subscription.resumeSubscription',
		'destructive',
		'Resume subscription',
		args143,
		responseDataItem100,
		{
			path: '/subscriptions/{subscription_id}/resume',
			method: 'PUT',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.convertTrial': operation(
		'subscription.convertTrial',
		'destructive',
		'Convert trial subscription',
		args143,
		responseDataItem100,
		{
			path: '/subscriptions/{subscription_id}/convert_trial',
			method: 'PUT',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.getPreviewRenewal': operation(
		'subscription.getPreviewRenewal',
		'read',
		"Fetch a preview of a subscription's renewal invoice(s)",
		args139,
		responseCreateInvoiceResult81,
		{
			path: '/subscriptions/{subscription_id}/preview_renewal',
			method: 'GET',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptionChange.getSubscriptionChange': operation(
		'subscriptionChange.getSubscriptionChange',
		'read',
		"Fetch a subscription's pending change",
		args139,
		responsePendingChange98,
		{
			path: '/subscriptions/{subscription_id}/change',
			method: 'GET',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptionChange.createSubscriptionChange': operation(
		'subscriptionChange.createSubscriptionChange',
		'destructive',
		'Create a new subscription change',
		args149,
		responsePendingChange98,
		{
			path: '/subscriptions/{subscription_id}/change',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscriptionChange.removeSubscriptionChange': operation(
		'subscriptionChange.removeSubscriptionChange',
		'destructive',
		'Delete the pending subscription change',
		args143,
		result10,
		{
			path: '/subscriptions/{subscription_id}/change',
			method: 'DELETE',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'subscriptionChange.previewSubscriptionChange': operation(
		'subscriptionChange.previewSubscriptionChange',
		'read',
		'Preview a new subscription change',
		args149,
		responsePendingChange98,
		{
			path: '/subscriptions/{subscription_id}/change/preview',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.listSubscriptionInvoices': operation(
		'invoice.listSubscriptionInvoices',
		'read',
		"List a subscription's invoices",
		args152,
		responseListAccountInvoicesResult77,
		{
			path: '/subscriptions/{subscription_id}/invoices',
			method: 'GET',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				ids: ['query', 'ids'],
				state: ['query', 'state'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				type: ['query', 'type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'lineItem.listSubscriptionLineItems': operation(
		'lineItem.listSubscriptionLineItems',
		'read',
		"List a subscription's line items",
		args153,
		responseListAccountLineItemsResult82,
		{
			path: '/subscriptions/{subscription_id}/line_items',
			method: 'GET',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				original: ['query', 'original'],
				state: ['query', 'state'],
				type: ['query', 'type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'couponRedemption.listSubscriptionCouponRedemptions': operation(
		'couponRedemption.listSubscriptionCouponRedemptions',
		'read',
		'List the coupon redemptions for a subscription',
		args154,
		responseListAccountCouponRedemptionsResult51,
		{
			path: '/subscriptions/{subscription_id}/coupon_redemptions',
			method: 'GET',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				ids: ['query', 'ids'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'couponRedemption.getSubscriptionCouponRedemption': operation(
		'couponRedemption.getSubscriptionCouponRedemption',
		'read',
		'Show the coupon redemption for a subscription',
		args155,
		responseDataItem50,
		{
			path: '/subscriptions/{subscription_id}/coupon_redemptions/{coupon_redemption_id}',
			method: 'GET',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				coupon_redemption_id: ['path', 'coupon_redemption_id'],
			},
		},
	),
	'couponRedemption.removeSubscriptionCouponRedemption': operation(
		'couponRedemption.removeSubscriptionCouponRedemption',
		'destructive',
		'Delete the coupon redemption from a subscription',
		args156,
		responseDataItem50,
		{
			path: '/subscriptions/{subscription_id}/coupon_redemptions/{coupon_redemption_id}',
			method: 'DELETE',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				coupon_redemption_id: ['path', 'coupon_redemption_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'usage.listUsage': operation(
		'usage.listUsage',
		'read',
		"List a subscription add-on's usage records",
		args157,
		responseListUsageResult210,
		{
			path: '/subscriptions/{subscription_id}/add_ons/{add_on_id}/usage',
			method: 'GET',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				add_on_id: ['path', 'add_on_id'],
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				billing_status: ['query', 'billing_status'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'usage.createUsage': operation(
		'usage.createUsage',
		'destructive',
		'Log a usage record on this subscription add-on',
		args158,
		responseDataItem209,
		{
			path: '/subscriptions/{subscription_id}/add_ons/{add_on_id}/usage',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				add_on_id: ['path', 'add_on_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'usage.getUsage': operation(
		'usage.getUsage',
		'read',
		'Get a usage record',
		args159,
		responseDataItem209,
		{
			path: '/usage/{usage_id}',
			method: 'GET',
			fields: { usage_id: ['path', 'usage_id'] },
		},
	),
	'usage.updateUsage': operation(
		'usage.updateUsage',
		'destructive',
		'Update a usage record',
		args160,
		responseDataItem209,
		{
			path: '/usage/{usage_id}',
			method: 'PUT',
			fields: {
				usage_id: ['path', 'usage_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'usage.removeUsage': operation(
		'usage.removeUsage',
		'destructive',
		'Delete a usage record.',
		args161,
		result10,
		{
			path: '/usage/{usage_id}',
			method: 'DELETE',
			fields: {
				usage_id: ['path', 'usage_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'transaction.listTransactions': operation(
		'transaction.listTransactions',
		'read',
		"List a site's transactions",
		args162,
		responseListAccountTransactionsResult103,
		{
			path: '/transactions',
			method: 'GET',
			fields: {
				ids: ['query', 'ids'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				type: ['query', 'type'],
				success: ['query', 'success'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'transaction.getTransaction': operation(
		'transaction.getTransaction',
		'read',
		'Fetch a transaction',
		args163,
		responseVerifyBillingInfoResult40,
		{
			path: '/transactions/{transaction_id}',
			method: 'GET',
			fields: { transaction_id: ['path', 'transaction_id'] },
		},
	),
	'uniqueCouponCode.getUniqueCouponCode': operation(
		'uniqueCouponCode.getUniqueCouponCode',
		'read',
		'Fetch a unique coupon code',
		args164,
		responseUniqueCouponCode42,
		{
			path: '/unique_coupon_codes/{unique_coupon_code_id}',
			method: 'GET',
			fields: { unique_coupon_code_id: ['path', 'unique_coupon_code_id'] },
		},
	),
	'uniqueCouponCode.deactivateUniqueCouponCode': operation(
		'uniqueCouponCode.deactivateUniqueCouponCode',
		'destructive',
		'Deactivate a unique coupon code',
		args165,
		responseUniqueCouponCode42,
		{
			path: '/unique_coupon_codes/{unique_coupon_code_id}',
			method: 'DELETE',
			fields: {
				unique_coupon_code_id: ['path', 'unique_coupon_code_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'uniqueCouponCode.reactivateUniqueCouponCode': operation(
		'uniqueCouponCode.reactivateUniqueCouponCode',
		'destructive',
		'Restore a unique coupon code',
		args165,
		responseUniqueCouponCode42,
		{
			path: '/unique_coupon_codes/{unique_coupon_code_id}/restore',
			method: 'PUT',
			fields: {
				unique_coupon_code_id: ['path', 'unique_coupon_code_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'purchase.createPurchase': operation(
		'purchase.createPurchase',
		'destructive',
		'Create a new purchase',
		args167,
		responseCreateInvoiceResult81,
		{
			path: '/purchases',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'purchase.previewPurchase': operation(
		'purchase.previewPurchase',
		'read',
		'Preview a new purchase',
		args167,
		responseCreateInvoiceResult81,
		{
			path: '/purchases/preview',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'purchase.createPendingPurchase': operation(
		'purchase.createPendingPurchase',
		'destructive',
		'Create a pending purchase',
		args167,
		responseCreateInvoiceResult81,
		{
			path: '/purchases/pending',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'purchase.createAuthorizePurchase': operation(
		'purchase.createAuthorizePurchase',
		'destructive',
		'Authorize a purchase',
		args167,
		responseCreateInvoiceResult81,
		{
			path: '/purchases/authorize',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'purchase.createCapturePurchase': operation(
		'purchase.createCapturePurchase',
		'destructive',
		'Capture a purchase',
		args171,
		responseCreateInvoiceResult81,
		{
			path: '/purchases/{transaction_id}/capture',
			method: 'POST',
			fields: {
				transaction_id: ['path', 'transaction_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'purchase.cancelPurchase': operation(
		'purchase.cancelPurchase',
		'destructive',
		'Cancel Purchase',
		args171,
		responseCreateInvoiceResult81,
		{
			path: '/purchases/{transaction_id}/cancel/',
			method: 'POST',
			fields: {
				transaction_id: ['path', 'transaction_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'automatedExports.getExportDates': operation(
		'automatedExports.getExportDates',
		'read',
		'List the dates that have an available export to download.',
		args72,
		responseGetExportDatesResult219,
		{ path: '/export_dates', method: 'GET', fields: {} },
	),
	'dunningCampaigns.listDunningCampaigns': operation(
		'dunningCampaigns.listDunningCampaigns',
		'read',
		'List the dunning campaigns for a site',
		args85,
		responseListDunningCampaignsResult223,
		{
			path: '/dunning_campaigns',
			method: 'GET',
			fields: { sort: ['query', 'sort'], cursor: ['query', 'cursor'] },
		},
	),
	'dunningCampaigns.createDunningCampaign': operation(
		'dunningCampaigns.createDunningCampaign',
		'destructive',
		'Create a new dunning campaign',
		args175,
		responseDataItem222,
		{
			path: '/dunning_campaigns',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'dunningCampaigns.getDunningCampaign': operation(
		'dunningCampaigns.getDunningCampaign',
		'read',
		'Fetch a dunning campaign',
		args176,
		responseDataItem222,
		{
			path: '/dunning_campaigns/{dunning_campaign_id}',
			method: 'GET',
			fields: { dunning_campaign_id: ['path', 'dunning_campaign_id'] },
		},
	),
	'dunningCampaigns.updateDunningCampaign': operation(
		'dunningCampaigns.updateDunningCampaign',
		'destructive',
		'Update a dunning campaign',
		args177,
		responseDataItem222,
		{
			path: '/dunning_campaigns/{dunning_campaign_id}',
			method: 'PUT',
			fields: {
				dunning_campaign_id: ['path', 'dunning_campaign_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'dunningCampaigns.deactivateDunningCampaign': operation(
		'dunningCampaigns.deactivateDunningCampaign',
		'destructive',
		'Deactivate a dunning campaign',
		args178,
		responseDataItem222,
		{
			path: '/dunning_campaigns/{dunning_campaign_id}',
			method: 'DELETE',
			fields: {
				dunning_campaign_id: ['path', 'dunning_campaign_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'dunningCampaigns.listDunningCampaignEmailTemplates': operation(
		'dunningCampaigns.listDunningCampaignEmailTemplates',
		'read',
		'List the custom email templates assignable to a dunning campaign interval',
		args179,
		responseListDunningCampaignEmailTemplatesResult229,
		{
			path: '/dunning_campaigns/email_templates',
			method: 'GET',
			fields: { cursor: ['query', 'cursor'] },
		},
	),
	'dunningCampaigns.putDunningCampaignBulkUpdate': operation(
		'dunningCampaigns.putDunningCampaignBulkUpdate',
		'destructive',
		'Assign a dunning campaign to multiple plans',
		args180,
		responsePutDunningCampaignBulkUpdateResult231,
		{
			path: '/dunning_campaigns/{dunning_campaign_id}/bulk_update',
			method: 'PUT',
			fields: {
				dunning_campaign_id: ['path', 'dunning_campaign_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoiceTemplates.listInvoiceTemplates': operation(
		'invoiceTemplates.listInvoiceTemplates',
		'read',
		'Show the invoice templates for a site',
		args85,
		responseListInvoiceTemplatesResult233,
		{
			path: '/invoice_templates',
			method: 'GET',
			fields: { sort: ['query', 'sort'], cursor: ['query', 'cursor'] },
		},
	),
	'invoiceTemplates.getInvoiceTemplate': operation(
		'invoiceTemplates.getInvoiceTemplate',
		'read',
		'Fetch an invoice template',
		args182,
		responseDataItem232,
		{
			path: '/invoice_templates/{invoice_template_id}',
			method: 'GET',
			fields: { invoice_template_id: ['path', 'invoice_template_id'] },
		},
	),
	'externalInvoice.listExternalInvoices': operation(
		'externalInvoice.listExternalInvoices',
		'read',
		'List the external invoices on a site',
		args183,
		responseListAccountExternalInvoicesResult63,
		{
			path: '/external_invoices',
			method: 'GET',
			fields: {
				sort: ['query', 'sort'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'externalInvoice.showExternalInvoice': operation(
		'externalInvoice.showExternalInvoice',
		'read',
		'Fetch an external invoice',
		args184,
		responseDataItem62,
		{
			path: '/external_invoices/{external_invoice_id}',
			method: 'GET',
			fields: { external_invoice_id: ['path', 'external_invoice_id'] },
		},
	),
	'externalSubscription.listExternalSubscriptionExternalPaymentPhases':
		operation(
			'externalSubscription.listExternalSubscriptionExternalPaymentPhases',
			'read',
			'List the external payment phases on an external subscription',
			args98,
			responseListExternalSubscriptionExternalPaymentPhasesResult234,
			{
				path: '/external_subscriptions/{external_subscription_id}/external_payment_phases',
				method: 'GET',
				fields: {
					external_subscription_id: ['path', 'external_subscription_id'],
					sort: ['query', 'sort'],
					limit: ['query', 'limit'],
					order: ['query', 'order'],
					cursor: ['query', 'cursor'],
				},
			},
		),
	'externalPaymentPhase.getExternalSubscriptionExternalPaymentPhase': operation(
		'externalPaymentPhase.getExternalSubscriptionExternalPaymentPhase',
		'read',
		'Fetch an external payment phase',
		args186,
		responseExternalPaymentPhasesItem59,
		{
			path: '/external_subscriptions/{external_subscription_id}/external_payment_phases/{external_payment_phase_id}',
			method: 'GET',
			fields: {
				external_subscription_id: ['path', 'external_subscription_id'],
				external_payment_phase_id: ['path', 'external_payment_phase_id'],
			},
		},
	),
	'account.listEntitlements': operation(
		'account.listEntitlements',
		'read',
		'List entitlements granted to an account',
		args187,
		responseListEntitlementsResult238,
		{
			path: '/accounts/{account_id}/entitlements',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				state: ['query', 'state'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'account.listAccountExternalSubscriptions': operation(
		'account.listAccountExternalSubscriptions',
		'read',
		"List an account's external subscriptions",
		args188,
		responseListExternalSubscriptionsResult139,
		{
			path: '/accounts/{account_id}/external_subscriptions',
			method: 'GET',
			fields: {
				account_id: ['path', 'account_id'],
				sort: ['query', 'sort'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'businessEntities.getBusinessEntity': operation(
		'businessEntities.getBusinessEntity',
		'read',
		'Fetch a business entity',
		args189,
		responseGetBusinessEntityResult240,
		{
			path: '/business_entities/{business_entity_id}',
			method: 'GET',
			fields: { business_entity_id: ['path', 'business_entity_id'] },
		},
	),
	'businessEntities.listBusinessEntities': operation(
		'businessEntities.listBusinessEntities',
		'read',
		'List business entities',
		args179,
		responseListBusinessEntitiesResult241,
		{
			path: '/business_entities',
			method: 'GET',
			fields: { cursor: ['query', 'cursor'] },
		},
	),
	'giftCards.listGiftCards': operation(
		'giftCards.listGiftCards',
		'read',
		'List gift cards',
		args179,
		responseListGiftCardsResult244,
		{
			path: '/gift_cards',
			method: 'GET',
			fields: { cursor: ['query', 'cursor'] },
		},
	),
	'giftCards.createGiftCard': operation(
		'giftCards.createGiftCard',
		'destructive',
		'Create gift card',
		args192,
		responseDataItem243,
		{
			path: '/gift_cards',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'giftCards.getGiftCard': operation(
		'giftCards.getGiftCard',
		'read',
		'Fetch a gift card',
		args193,
		responseDataItem243,
		{
			path: '/gift_cards/{gift_card_id}',
			method: 'GET',
			fields: { gift_card_id: ['path', 'gift_card_id'] },
		},
	),
	'giftCards.previewGiftCard': operation(
		'giftCards.previewGiftCard',
		'read',
		'Preview gift card',
		args192,
		responseDataItem243,
		{
			path: '/gift_cards/preview',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'giftCards.redeemGiftCard': operation(
		'giftCards.redeemGiftCard',
		'destructive',
		'Redeem gift card',
		args195,
		responseDataItem243,
		{
			path: '/gift_cards/{redemption_code}/redeem',
			method: 'POST',
			fields: {
				redemption_code: ['path', 'redemption_code'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.listBusinessEntityInvoices': operation(
		'invoice.listBusinessEntityInvoices',
		'read',
		"List a business entity's invoices",
		args196,
		responseListAccountInvoicesResult77,
		{
			path: '/business_entities/{business_entity_id}/invoices',
			method: 'GET',
			fields: {
				business_entity_id: ['path', 'business_entity_id'],
				ids: ['query', 'ids'],
				state: ['query', 'state'],
				limit: ['query', 'limit'],
				order: ['query', 'order'],
				sort: ['query', 'sort'],
				begin_time: ['query', 'begin_time'],
				end_time: ['query', 'end_time'],
				type: ['query', 'type'],
				cursor: ['query', 'cursor'],
			},
		},
	),
} as const;
export const recurlyEndpoints: {
	site: {
		listSites: Operations['site.listSites']['endpoint'];
		getSite: Operations['site.getSite']['endpoint'];
	};
	account: {
		listAccounts: Operations['account.listAccounts']['endpoint'];
		createAccount: Operations['account.createAccount']['endpoint'];
		getAccount: Operations['account.getAccount']['endpoint'];
		updateAccount: Operations['account.updateAccount']['endpoint'];
		deactivateAccount: Operations['account.deactivateAccount']['endpoint'];
		redactAccount: Operations['account.redactAccount']['endpoint'];
		reactivateAccount: Operations['account.reactivateAccount']['endpoint'];
		getAccountBalance: Operations['account.getAccountBalance']['endpoint'];
		listAccountExternalInvoices: Operations['account.listAccountExternalInvoices']['endpoint'];
		listChildAccounts: Operations['account.listChildAccounts']['endpoint'];
		listInvoiceTemplateAccounts: Operations['account.listInvoiceTemplateAccounts']['endpoint'];
		listEntitlements: Operations['account.listEntitlements']['endpoint'];
		listAccountExternalSubscriptions: Operations['account.listAccountExternalSubscriptions']['endpoint'];
	};
	accountAcquisitionInfo: {
		getAccountAcquisition: Operations['accountAcquisitionInfo.getAccountAcquisition']['endpoint'];
		updateAccountAcquisition: Operations['accountAcquisitionInfo.updateAccountAcquisition']['endpoint'];
		removeAccountAcquisition: Operations['accountAcquisitionInfo.removeAccountAcquisition']['endpoint'];
		listAccountAcquisition: Operations['accountAcquisitionInfo.listAccountAcquisition']['endpoint'];
	};
	billingInfo: {
		getBillingInfo: Operations['billingInfo.getBillingInfo']['endpoint'];
		updateBillingInfo: Operations['billingInfo.updateBillingInfo']['endpoint'];
		removeBillingInfo: Operations['billingInfo.removeBillingInfo']['endpoint'];
		verifyBillingInfo: Operations['billingInfo.verifyBillingInfo']['endpoint'];
	};
	billingInfos: {
		listBillingInfos: Operations['billingInfos.listBillingInfos']['endpoint'];
		createBillingInfo: Operations['billingInfos.createBillingInfo']['endpoint'];
		getABillingInfo: Operations['billingInfos.getABillingInfo']['endpoint'];
		updateABillingInfo: Operations['billingInfos.updateABillingInfo']['endpoint'];
		removeABillingInfo: Operations['billingInfos.removeABillingInfo']['endpoint'];
		verifyBillingInfos: Operations['billingInfos.verifyBillingInfos']['endpoint'];
	};
	couponRedemption: {
		listAccountCouponRedemptions: Operations['couponRedemption.listAccountCouponRedemptions']['endpoint'];
		listActiveCouponRedemptions: Operations['couponRedemption.listActiveCouponRedemptions']['endpoint'];
		createCouponRedemption: Operations['couponRedemption.createCouponRedemption']['endpoint'];
		removeCouponRedemption: Operations['couponRedemption.removeCouponRedemption']['endpoint'];
		getCouponRedemption: Operations['couponRedemption.getCouponRedemption']['endpoint'];
		removeCouponRedemptionById: Operations['couponRedemption.removeCouponRedemptionById']['endpoint'];
		listInvoiceCouponRedemptions: Operations['couponRedemption.listInvoiceCouponRedemptions']['endpoint'];
		listSubscriptionCouponRedemptions: Operations['couponRedemption.listSubscriptionCouponRedemptions']['endpoint'];
		getSubscriptionCouponRedemption: Operations['couponRedemption.getSubscriptionCouponRedemption']['endpoint'];
		removeSubscriptionCouponRedemption: Operations['couponRedemption.removeSubscriptionCouponRedemption']['endpoint'];
	};
	creditPayment: {
		listAccountCreditPayments: Operations['creditPayment.listAccountCreditPayments']['endpoint'];
		listCreditPayments: Operations['creditPayment.listCreditPayments']['endpoint'];
		getCreditPayment: Operations['creditPayment.getCreditPayment']['endpoint'];
	};
	externalAccount: {
		listAccountExternalAccount: Operations['externalAccount.listAccountExternalAccount']['endpoint'];
		createAccountExternalAccount: Operations['externalAccount.createAccountExternalAccount']['endpoint'];
		getAccountExternalAccount: Operations['externalAccount.getAccountExternalAccount']['endpoint'];
		updateAccountExternalAccount: Operations['externalAccount.updateAccountExternalAccount']['endpoint'];
		deleteAccountExternalAccount: Operations['externalAccount.deleteAccountExternalAccount']['endpoint'];
	};
	invoice: {
		listAccountInvoices: Operations['invoice.listAccountInvoices']['endpoint'];
		createInvoice: Operations['invoice.createInvoice']['endpoint'];
		previewInvoice: Operations['invoice.previewInvoice']['endpoint'];
		listInvoices: Operations['invoice.listInvoices']['endpoint'];
		getInvoice: Operations['invoice.getInvoice']['endpoint'];
		updateInvoice: Operations['invoice.updateInvoice']['endpoint'];
		applyCreditBalance: Operations['invoice.applyCreditBalance']['endpoint'];
		collectInvoice: Operations['invoice.collectInvoice']['endpoint'];
		markInvoiceFailed: Operations['invoice.markInvoiceFailed']['endpoint'];
		markInvoiceSuccessful: Operations['invoice.markInvoiceSuccessful']['endpoint'];
		reopenInvoice: Operations['invoice.reopenInvoice']['endpoint'];
		voidInvoice: Operations['invoice.voidInvoice']['endpoint'];
		recordExternalTransaction: Operations['invoice.recordExternalTransaction']['endpoint'];
		listRelatedInvoices: Operations['invoice.listRelatedInvoices']['endpoint'];
		refundInvoice: Operations['invoice.refundInvoice']['endpoint'];
		listSubscriptionInvoices: Operations['invoice.listSubscriptionInvoices']['endpoint'];
		listBusinessEntityInvoices: Operations['invoice.listBusinessEntityInvoices']['endpoint'];
	};
	lineItem: {
		listAccountLineItems: Operations['lineItem.listAccountLineItems']['endpoint'];
		createLineItem: Operations['lineItem.createLineItem']['endpoint'];
		listInvoiceLineItems: Operations['lineItem.listInvoiceLineItems']['endpoint'];
		listLineItems: Operations['lineItem.listLineItems']['endpoint'];
		getLineItem: Operations['lineItem.getLineItem']['endpoint'];
		removeLineItem: Operations['lineItem.removeLineItem']['endpoint'];
		listSubscriptionLineItems: Operations['lineItem.listSubscriptionLineItems']['endpoint'];
	};
	accountNote: {
		listAccountNotes: Operations['accountNote.listAccountNotes']['endpoint'];
		createAccountNote: Operations['accountNote.createAccountNote']['endpoint'];
		getAccountNote: Operations['accountNote.getAccountNote']['endpoint'];
		removeAccountNote: Operations['accountNote.removeAccountNote']['endpoint'];
	};
	shippingAddress: {
		listShippingAddresses: Operations['shippingAddress.listShippingAddresses']['endpoint'];
		createShippingAddress: Operations['shippingAddress.createShippingAddress']['endpoint'];
		getShippingAddress: Operations['shippingAddress.getShippingAddress']['endpoint'];
		updateShippingAddress: Operations['shippingAddress.updateShippingAddress']['endpoint'];
		removeShippingAddress: Operations['shippingAddress.removeShippingAddress']['endpoint'];
	};
	subscription: {
		listAccountSubscriptions: Operations['subscription.listAccountSubscriptions']['endpoint'];
		listSubscriptions: Operations['subscription.listSubscriptions']['endpoint'];
		createSubscription: Operations['subscription.createSubscription']['endpoint'];
		getSubscription: Operations['subscription.getSubscription']['endpoint'];
		updateSubscription: Operations['subscription.updateSubscription']['endpoint'];
		terminateSubscription: Operations['subscription.terminateSubscription']['endpoint'];
		cancelSubscription: Operations['subscription.cancelSubscription']['endpoint'];
		reactivateSubscription: Operations['subscription.reactivateSubscription']['endpoint'];
		pauseSubscription: Operations['subscription.pauseSubscription']['endpoint'];
		resumeSubscription: Operations['subscription.resumeSubscription']['endpoint'];
		convertTrial: Operations['subscription.convertTrial']['endpoint'];
		getPreviewRenewal: Operations['subscription.getPreviewRenewal']['endpoint'];
	};
	transaction: {
		listAccountTransactions: Operations['transaction.listAccountTransactions']['endpoint'];
		listTransactions: Operations['transaction.listTransactions']['endpoint'];
		getTransaction: Operations['transaction.getTransaction']['endpoint'];
	};
	coupon: {
		listCoupons: Operations['coupon.listCoupons']['endpoint'];
		createCoupon: Operations['coupon.createCoupon']['endpoint'];
		getCoupon: Operations['coupon.getCoupon']['endpoint'];
		updateCoupon: Operations['coupon.updateCoupon']['endpoint'];
		deactivateCoupon: Operations['coupon.deactivateCoupon']['endpoint'];
		restoreCoupon: Operations['coupon.restoreCoupon']['endpoint'];
	};
	uniqueCouponCode: {
		generateUniqueCouponCodes: Operations['uniqueCouponCode.generateUniqueCouponCodes']['endpoint'];
		generateUniqueCouponCodesSync: Operations['uniqueCouponCode.generateUniqueCouponCodesSync']['endpoint'];
		listUniqueCouponCodes: Operations['uniqueCouponCode.listUniqueCouponCodes']['endpoint'];
		getUniqueCouponCode: Operations['uniqueCouponCode.getUniqueCouponCode']['endpoint'];
		deactivateUniqueCouponCode: Operations['uniqueCouponCode.deactivateUniqueCouponCode']['endpoint'];
		reactivateUniqueCouponCode: Operations['uniqueCouponCode.reactivateUniqueCouponCode']['endpoint'];
	};
	customFieldDefinition: {
		listCustomFieldDefinitions: Operations['customFieldDefinition.listCustomFieldDefinitions']['endpoint'];
		getCustomFieldDefinition: Operations['customFieldDefinition.getCustomFieldDefinition']['endpoint'];
	};
	generalLedgerAccount: {
		createGeneralLedgerAccount: Operations['generalLedgerAccount.createGeneralLedgerAccount']['endpoint'];
		listGeneralLedgerAccounts: Operations['generalLedgerAccount.listGeneralLedgerAccounts']['endpoint'];
		getGeneralLedgerAccount: Operations['generalLedgerAccount.getGeneralLedgerAccount']['endpoint'];
		updateGeneralLedgerAccount: Operations['generalLedgerAccount.updateGeneralLedgerAccount']['endpoint'];
	};
	performanceObligations: {
		getPerformanceObligation: Operations['performanceObligations.getPerformanceObligation']['endpoint'];
		getPerformanceObligations: Operations['performanceObligations.getPerformanceObligations']['endpoint'];
	};
	item: {
		listItems: Operations['item.listItems']['endpoint'];
		createItem: Operations['item.createItem']['endpoint'];
		getItem: Operations['item.getItem']['endpoint'];
		updateItem: Operations['item.updateItem']['endpoint'];
		deactivateItem: Operations['item.deactivateItem']['endpoint'];
		reactivateItem: Operations['item.reactivateItem']['endpoint'];
	};
	measuredUnit: {
		listMeasuredUnit: Operations['measuredUnit.listMeasuredUnit']['endpoint'];
		createMeasuredUnit: Operations['measuredUnit.createMeasuredUnit']['endpoint'];
		getMeasuredUnit: Operations['measuredUnit.getMeasuredUnit']['endpoint'];
		updateMeasuredUnit: Operations['measuredUnit.updateMeasuredUnit']['endpoint'];
		removeMeasuredUnit: Operations['measuredUnit.removeMeasuredUnit']['endpoint'];
	};
	externalProduct: {
		listExternalProducts: Operations['externalProduct.listExternalProducts']['endpoint'];
		createExternalProduct: Operations['externalProduct.createExternalProduct']['endpoint'];
		getExternalProduct: Operations['externalProduct.getExternalProduct']['endpoint'];
		updateExternalProduct: Operations['externalProduct.updateExternalProduct']['endpoint'];
		deactivateExternalProducts: Operations['externalProduct.deactivateExternalProducts']['endpoint'];
	};
	externalProductReference: {
		listExternalProductExternalProductReferences: Operations['externalProductReference.listExternalProductExternalProductReferences']['endpoint'];
		createExternalProductExternalProductReference: Operations['externalProductReference.createExternalProductExternalProductReference']['endpoint'];
		getExternalProductExternalProductReference: Operations['externalProductReference.getExternalProductExternalProductReference']['endpoint'];
		deactivateExternalProductExternalProductReference: Operations['externalProductReference.deactivateExternalProductExternalProductReference']['endpoint'];
	};
	externalSubscription: {
		createExternalSubscription: Operations['externalSubscription.createExternalSubscription']['endpoint'];
		listExternalSubscriptions: Operations['externalSubscription.listExternalSubscriptions']['endpoint'];
		getExternalSubscription: Operations['externalSubscription.getExternalSubscription']['endpoint'];
		putExternalSubscription: Operations['externalSubscription.putExternalSubscription']['endpoint'];
		listExternalSubscriptionExternalInvoices: Operations['externalSubscription.listExternalSubscriptionExternalInvoices']['endpoint'];
		listExternalSubscriptionExternalPaymentPhases: Operations['externalSubscription.listExternalSubscriptionExternalPaymentPhases']['endpoint'];
	};
	externalInvoice: {
		createExternalInvoice: Operations['externalInvoice.createExternalInvoice']['endpoint'];
		listExternalInvoices: Operations['externalInvoice.listExternalInvoices']['endpoint'];
		showExternalInvoice: Operations['externalInvoice.showExternalInvoice']['endpoint'];
	};
	revenueRecovery: {
		createInvoiceRetry: Operations['revenueRecovery.createInvoiceRetry']['endpoint'];
	};
	plan: {
		listPlans: Operations['plan.listPlans']['endpoint'];
		createPlan: Operations['plan.createPlan']['endpoint'];
		getPlan: Operations['plan.getPlan']['endpoint'];
		updatePlan: Operations['plan.updatePlan']['endpoint'];
		removePlan: Operations['plan.removePlan']['endpoint'];
	};
	addOn: {
		listPlanAddOns: Operations['addOn.listPlanAddOns']['endpoint'];
		createPlanAddOn: Operations['addOn.createPlanAddOn']['endpoint'];
		getPlanAddOn: Operations['addOn.getPlanAddOn']['endpoint'];
		updatePlanAddOn: Operations['addOn.updatePlanAddOn']['endpoint'];
		removePlanAddOn: Operations['addOn.removePlanAddOn']['endpoint'];
		listAddOns: Operations['addOn.listAddOns']['endpoint'];
		getAddOn: Operations['addOn.getAddOn']['endpoint'];
	};
	priceSegment: {
		listPriceSegments: Operations['priceSegment.listPriceSegments']['endpoint'];
		getPriceSegment: Operations['priceSegment.getPriceSegment']['endpoint'];
	};
	shippingMethod: {
		listShippingMethods: Operations['shippingMethod.listShippingMethods']['endpoint'];
		createShippingMethod: Operations['shippingMethod.createShippingMethod']['endpoint'];
		getShippingMethod: Operations['shippingMethod.getShippingMethod']['endpoint'];
		updateShippingMethod: Operations['shippingMethod.updateShippingMethod']['endpoint'];
		deactivateShippingMethod: Operations['shippingMethod.deactivateShippingMethod']['endpoint'];
	};
	subscriptionChange: {
		getSubscriptionChange: Operations['subscriptionChange.getSubscriptionChange']['endpoint'];
		createSubscriptionChange: Operations['subscriptionChange.createSubscriptionChange']['endpoint'];
		removeSubscriptionChange: Operations['subscriptionChange.removeSubscriptionChange']['endpoint'];
		previewSubscriptionChange: Operations['subscriptionChange.previewSubscriptionChange']['endpoint'];
	};
	usage: {
		listUsage: Operations['usage.listUsage']['endpoint'];
		createUsage: Operations['usage.createUsage']['endpoint'];
		getUsage: Operations['usage.getUsage']['endpoint'];
		updateUsage: Operations['usage.updateUsage']['endpoint'];
		removeUsage: Operations['usage.removeUsage']['endpoint'];
	};
	purchase: {
		createPurchase: Operations['purchase.createPurchase']['endpoint'];
		previewPurchase: Operations['purchase.previewPurchase']['endpoint'];
		createPendingPurchase: Operations['purchase.createPendingPurchase']['endpoint'];
		createAuthorizePurchase: Operations['purchase.createAuthorizePurchase']['endpoint'];
		createCapturePurchase: Operations['purchase.createCapturePurchase']['endpoint'];
		cancelPurchase: Operations['purchase.cancelPurchase']['endpoint'];
	};
	automatedExports: {
		getExportDates: Operations['automatedExports.getExportDates']['endpoint'];
	};
	dunningCampaigns: {
		listDunningCampaigns: Operations['dunningCampaigns.listDunningCampaigns']['endpoint'];
		createDunningCampaign: Operations['dunningCampaigns.createDunningCampaign']['endpoint'];
		getDunningCampaign: Operations['dunningCampaigns.getDunningCampaign']['endpoint'];
		updateDunningCampaign: Operations['dunningCampaigns.updateDunningCampaign']['endpoint'];
		deactivateDunningCampaign: Operations['dunningCampaigns.deactivateDunningCampaign']['endpoint'];
		listDunningCampaignEmailTemplates: Operations['dunningCampaigns.listDunningCampaignEmailTemplates']['endpoint'];
		putDunningCampaignBulkUpdate: Operations['dunningCampaigns.putDunningCampaignBulkUpdate']['endpoint'];
	};
	invoiceTemplates: {
		listInvoiceTemplates: Operations['invoiceTemplates.listInvoiceTemplates']['endpoint'];
		getInvoiceTemplate: Operations['invoiceTemplates.getInvoiceTemplate']['endpoint'];
	};
	externalPaymentPhase: {
		getExternalSubscriptionExternalPaymentPhase: Operations['externalPaymentPhase.getExternalSubscriptionExternalPaymentPhase']['endpoint'];
	};
	businessEntities: {
		getBusinessEntity: Operations['businessEntities.getBusinessEntity']['endpoint'];
		listBusinessEntities: Operations['businessEntities.listBusinessEntities']['endpoint'];
	};
	giftCards: {
		listGiftCards: Operations['giftCards.listGiftCards']['endpoint'];
		createGiftCard: Operations['giftCards.createGiftCard']['endpoint'];
		getGiftCard: Operations['giftCards.getGiftCard']['endpoint'];
		previewGiftCard: Operations['giftCards.previewGiftCard']['endpoint'];
		redeemGiftCard: Operations['giftCards.redeemGiftCard']['endpoint'];
	};
} = {
	site: {
		listSites: operations['site.listSites'].endpoint,
		getSite: operations['site.getSite'].endpoint,
	},
	account: {
		listAccounts: operations['account.listAccounts'].endpoint,
		createAccount: operations['account.createAccount'].endpoint,
		getAccount: operations['account.getAccount'].endpoint,
		updateAccount: operations['account.updateAccount'].endpoint,
		deactivateAccount: operations['account.deactivateAccount'].endpoint,
		redactAccount: operations['account.redactAccount'].endpoint,
		reactivateAccount: operations['account.reactivateAccount'].endpoint,
		getAccountBalance: operations['account.getAccountBalance'].endpoint,
		listAccountExternalInvoices:
			operations['account.listAccountExternalInvoices'].endpoint,
		listChildAccounts: operations['account.listChildAccounts'].endpoint,
		listInvoiceTemplateAccounts:
			operations['account.listInvoiceTemplateAccounts'].endpoint,
		listEntitlements: operations['account.listEntitlements'].endpoint,
		listAccountExternalSubscriptions:
			operations['account.listAccountExternalSubscriptions'].endpoint,
	},
	accountAcquisitionInfo: {
		getAccountAcquisition:
			operations['accountAcquisitionInfo.getAccountAcquisition'].endpoint,
		updateAccountAcquisition:
			operations['accountAcquisitionInfo.updateAccountAcquisition'].endpoint,
		removeAccountAcquisition:
			operations['accountAcquisitionInfo.removeAccountAcquisition'].endpoint,
		listAccountAcquisition:
			operations['accountAcquisitionInfo.listAccountAcquisition'].endpoint,
	},
	billingInfo: {
		getBillingInfo: operations['billingInfo.getBillingInfo'].endpoint,
		updateBillingInfo: operations['billingInfo.updateBillingInfo'].endpoint,
		removeBillingInfo: operations['billingInfo.removeBillingInfo'].endpoint,
		verifyBillingInfo: operations['billingInfo.verifyBillingInfo'].endpoint,
	},
	billingInfos: {
		listBillingInfos: operations['billingInfos.listBillingInfos'].endpoint,
		createBillingInfo: operations['billingInfos.createBillingInfo'].endpoint,
		getABillingInfo: operations['billingInfos.getABillingInfo'].endpoint,
		updateABillingInfo: operations['billingInfos.updateABillingInfo'].endpoint,
		removeABillingInfo: operations['billingInfos.removeABillingInfo'].endpoint,
		verifyBillingInfos: operations['billingInfos.verifyBillingInfos'].endpoint,
	},
	couponRedemption: {
		listAccountCouponRedemptions:
			operations['couponRedemption.listAccountCouponRedemptions'].endpoint,
		listActiveCouponRedemptions:
			operations['couponRedemption.listActiveCouponRedemptions'].endpoint,
		createCouponRedemption:
			operations['couponRedemption.createCouponRedemption'].endpoint,
		removeCouponRedemption:
			operations['couponRedemption.removeCouponRedemption'].endpoint,
		getCouponRedemption:
			operations['couponRedemption.getCouponRedemption'].endpoint,
		removeCouponRedemptionById:
			operations['couponRedemption.removeCouponRedemptionById'].endpoint,
		listInvoiceCouponRedemptions:
			operations['couponRedemption.listInvoiceCouponRedemptions'].endpoint,
		listSubscriptionCouponRedemptions:
			operations['couponRedemption.listSubscriptionCouponRedemptions'].endpoint,
		getSubscriptionCouponRedemption:
			operations['couponRedemption.getSubscriptionCouponRedemption'].endpoint,
		removeSubscriptionCouponRedemption:
			operations['couponRedemption.removeSubscriptionCouponRedemption']
				.endpoint,
	},
	creditPayment: {
		listAccountCreditPayments:
			operations['creditPayment.listAccountCreditPayments'].endpoint,
		listCreditPayments: operations['creditPayment.listCreditPayments'].endpoint,
		getCreditPayment: operations['creditPayment.getCreditPayment'].endpoint,
	},
	externalAccount: {
		listAccountExternalAccount:
			operations['externalAccount.listAccountExternalAccount'].endpoint,
		createAccountExternalAccount:
			operations['externalAccount.createAccountExternalAccount'].endpoint,
		getAccountExternalAccount:
			operations['externalAccount.getAccountExternalAccount'].endpoint,
		updateAccountExternalAccount:
			operations['externalAccount.updateAccountExternalAccount'].endpoint,
		deleteAccountExternalAccount:
			operations['externalAccount.deleteAccountExternalAccount'].endpoint,
	},
	invoice: {
		listAccountInvoices: operations['invoice.listAccountInvoices'].endpoint,
		createInvoice: operations['invoice.createInvoice'].endpoint,
		previewInvoice: operations['invoice.previewInvoice'].endpoint,
		listInvoices: operations['invoice.listInvoices'].endpoint,
		getInvoice: operations['invoice.getInvoice'].endpoint,
		updateInvoice: operations['invoice.updateInvoice'].endpoint,
		applyCreditBalance: operations['invoice.applyCreditBalance'].endpoint,
		collectInvoice: operations['invoice.collectInvoice'].endpoint,
		markInvoiceFailed: operations['invoice.markInvoiceFailed'].endpoint,
		markInvoiceSuccessful: operations['invoice.markInvoiceSuccessful'].endpoint,
		reopenInvoice: operations['invoice.reopenInvoice'].endpoint,
		voidInvoice: operations['invoice.voidInvoice'].endpoint,
		recordExternalTransaction:
			operations['invoice.recordExternalTransaction'].endpoint,
		listRelatedInvoices: operations['invoice.listRelatedInvoices'].endpoint,
		refundInvoice: operations['invoice.refundInvoice'].endpoint,
		listSubscriptionInvoices:
			operations['invoice.listSubscriptionInvoices'].endpoint,
		listBusinessEntityInvoices:
			operations['invoice.listBusinessEntityInvoices'].endpoint,
	},
	lineItem: {
		listAccountLineItems: operations['lineItem.listAccountLineItems'].endpoint,
		createLineItem: operations['lineItem.createLineItem'].endpoint,
		listInvoiceLineItems: operations['lineItem.listInvoiceLineItems'].endpoint,
		listLineItems: operations['lineItem.listLineItems'].endpoint,
		getLineItem: operations['lineItem.getLineItem'].endpoint,
		removeLineItem: operations['lineItem.removeLineItem'].endpoint,
		listSubscriptionLineItems:
			operations['lineItem.listSubscriptionLineItems'].endpoint,
	},
	accountNote: {
		listAccountNotes: operations['accountNote.listAccountNotes'].endpoint,
		createAccountNote: operations['accountNote.createAccountNote'].endpoint,
		getAccountNote: operations['accountNote.getAccountNote'].endpoint,
		removeAccountNote: operations['accountNote.removeAccountNote'].endpoint,
	},
	shippingAddress: {
		listShippingAddresses:
			operations['shippingAddress.listShippingAddresses'].endpoint,
		createShippingAddress:
			operations['shippingAddress.createShippingAddress'].endpoint,
		getShippingAddress:
			operations['shippingAddress.getShippingAddress'].endpoint,
		updateShippingAddress:
			operations['shippingAddress.updateShippingAddress'].endpoint,
		removeShippingAddress:
			operations['shippingAddress.removeShippingAddress'].endpoint,
	},
	subscription: {
		listAccountSubscriptions:
			operations['subscription.listAccountSubscriptions'].endpoint,
		listSubscriptions: operations['subscription.listSubscriptions'].endpoint,
		createSubscription: operations['subscription.createSubscription'].endpoint,
		getSubscription: operations['subscription.getSubscription'].endpoint,
		updateSubscription: operations['subscription.updateSubscription'].endpoint,
		terminateSubscription:
			operations['subscription.terminateSubscription'].endpoint,
		cancelSubscription: operations['subscription.cancelSubscription'].endpoint,
		reactivateSubscription:
			operations['subscription.reactivateSubscription'].endpoint,
		pauseSubscription: operations['subscription.pauseSubscription'].endpoint,
		resumeSubscription: operations['subscription.resumeSubscription'].endpoint,
		convertTrial: operations['subscription.convertTrial'].endpoint,
		getPreviewRenewal: operations['subscription.getPreviewRenewal'].endpoint,
	},
	transaction: {
		listAccountTransactions:
			operations['transaction.listAccountTransactions'].endpoint,
		listTransactions: operations['transaction.listTransactions'].endpoint,
		getTransaction: operations['transaction.getTransaction'].endpoint,
	},
	coupon: {
		listCoupons: operations['coupon.listCoupons'].endpoint,
		createCoupon: operations['coupon.createCoupon'].endpoint,
		getCoupon: operations['coupon.getCoupon'].endpoint,
		updateCoupon: operations['coupon.updateCoupon'].endpoint,
		deactivateCoupon: operations['coupon.deactivateCoupon'].endpoint,
		restoreCoupon: operations['coupon.restoreCoupon'].endpoint,
	},
	uniqueCouponCode: {
		generateUniqueCouponCodes:
			operations['uniqueCouponCode.generateUniqueCouponCodes'].endpoint,
		generateUniqueCouponCodesSync:
			operations['uniqueCouponCode.generateUniqueCouponCodesSync'].endpoint,
		listUniqueCouponCodes:
			operations['uniqueCouponCode.listUniqueCouponCodes'].endpoint,
		getUniqueCouponCode:
			operations['uniqueCouponCode.getUniqueCouponCode'].endpoint,
		deactivateUniqueCouponCode:
			operations['uniqueCouponCode.deactivateUniqueCouponCode'].endpoint,
		reactivateUniqueCouponCode:
			operations['uniqueCouponCode.reactivateUniqueCouponCode'].endpoint,
	},
	customFieldDefinition: {
		listCustomFieldDefinitions:
			operations['customFieldDefinition.listCustomFieldDefinitions'].endpoint,
		getCustomFieldDefinition:
			operations['customFieldDefinition.getCustomFieldDefinition'].endpoint,
	},
	generalLedgerAccount: {
		createGeneralLedgerAccount:
			operations['generalLedgerAccount.createGeneralLedgerAccount'].endpoint,
		listGeneralLedgerAccounts:
			operations['generalLedgerAccount.listGeneralLedgerAccounts'].endpoint,
		getGeneralLedgerAccount:
			operations['generalLedgerAccount.getGeneralLedgerAccount'].endpoint,
		updateGeneralLedgerAccount:
			operations['generalLedgerAccount.updateGeneralLedgerAccount'].endpoint,
	},
	performanceObligations: {
		getPerformanceObligation:
			operations['performanceObligations.getPerformanceObligation'].endpoint,
		getPerformanceObligations:
			operations['performanceObligations.getPerformanceObligations'].endpoint,
	},
	item: {
		listItems: operations['item.listItems'].endpoint,
		createItem: operations['item.createItem'].endpoint,
		getItem: operations['item.getItem'].endpoint,
		updateItem: operations['item.updateItem'].endpoint,
		deactivateItem: operations['item.deactivateItem'].endpoint,
		reactivateItem: operations['item.reactivateItem'].endpoint,
	},
	measuredUnit: {
		listMeasuredUnit: operations['measuredUnit.listMeasuredUnit'].endpoint,
		createMeasuredUnit: operations['measuredUnit.createMeasuredUnit'].endpoint,
		getMeasuredUnit: operations['measuredUnit.getMeasuredUnit'].endpoint,
		updateMeasuredUnit: operations['measuredUnit.updateMeasuredUnit'].endpoint,
		removeMeasuredUnit: operations['measuredUnit.removeMeasuredUnit'].endpoint,
	},
	externalProduct: {
		listExternalProducts:
			operations['externalProduct.listExternalProducts'].endpoint,
		createExternalProduct:
			operations['externalProduct.createExternalProduct'].endpoint,
		getExternalProduct:
			operations['externalProduct.getExternalProduct'].endpoint,
		updateExternalProduct:
			operations['externalProduct.updateExternalProduct'].endpoint,
		deactivateExternalProducts:
			operations['externalProduct.deactivateExternalProducts'].endpoint,
	},
	externalProductReference: {
		listExternalProductExternalProductReferences:
			operations[
				'externalProductReference.listExternalProductExternalProductReferences'
			].endpoint,
		createExternalProductExternalProductReference:
			operations[
				'externalProductReference.createExternalProductExternalProductReference'
			].endpoint,
		getExternalProductExternalProductReference:
			operations[
				'externalProductReference.getExternalProductExternalProductReference'
			].endpoint,
		deactivateExternalProductExternalProductReference:
			operations[
				'externalProductReference.deactivateExternalProductExternalProductReference'
			].endpoint,
	},
	externalSubscription: {
		createExternalSubscription:
			operations['externalSubscription.createExternalSubscription'].endpoint,
		listExternalSubscriptions:
			operations['externalSubscription.listExternalSubscriptions'].endpoint,
		getExternalSubscription:
			operations['externalSubscription.getExternalSubscription'].endpoint,
		putExternalSubscription:
			operations['externalSubscription.putExternalSubscription'].endpoint,
		listExternalSubscriptionExternalInvoices:
			operations[
				'externalSubscription.listExternalSubscriptionExternalInvoices'
			].endpoint,
		listExternalSubscriptionExternalPaymentPhases:
			operations[
				'externalSubscription.listExternalSubscriptionExternalPaymentPhases'
			].endpoint,
	},
	externalInvoice: {
		createExternalInvoice:
			operations['externalInvoice.createExternalInvoice'].endpoint,
		listExternalInvoices:
			operations['externalInvoice.listExternalInvoices'].endpoint,
		showExternalInvoice:
			operations['externalInvoice.showExternalInvoice'].endpoint,
	},
	revenueRecovery: {
		createInvoiceRetry:
			operations['revenueRecovery.createInvoiceRetry'].endpoint,
	},
	plan: {
		listPlans: operations['plan.listPlans'].endpoint,
		createPlan: operations['plan.createPlan'].endpoint,
		getPlan: operations['plan.getPlan'].endpoint,
		updatePlan: operations['plan.updatePlan'].endpoint,
		removePlan: operations['plan.removePlan'].endpoint,
	},
	addOn: {
		listPlanAddOns: operations['addOn.listPlanAddOns'].endpoint,
		createPlanAddOn: operations['addOn.createPlanAddOn'].endpoint,
		getPlanAddOn: operations['addOn.getPlanAddOn'].endpoint,
		updatePlanAddOn: operations['addOn.updatePlanAddOn'].endpoint,
		removePlanAddOn: operations['addOn.removePlanAddOn'].endpoint,
		listAddOns: operations['addOn.listAddOns'].endpoint,
		getAddOn: operations['addOn.getAddOn'].endpoint,
	},
	priceSegment: {
		listPriceSegments: operations['priceSegment.listPriceSegments'].endpoint,
		getPriceSegment: operations['priceSegment.getPriceSegment'].endpoint,
	},
	shippingMethod: {
		listShippingMethods:
			operations['shippingMethod.listShippingMethods'].endpoint,
		createShippingMethod:
			operations['shippingMethod.createShippingMethod'].endpoint,
		getShippingMethod: operations['shippingMethod.getShippingMethod'].endpoint,
		updateShippingMethod:
			operations['shippingMethod.updateShippingMethod'].endpoint,
		deactivateShippingMethod:
			operations['shippingMethod.deactivateShippingMethod'].endpoint,
	},
	subscriptionChange: {
		getSubscriptionChange:
			operations['subscriptionChange.getSubscriptionChange'].endpoint,
		createSubscriptionChange:
			operations['subscriptionChange.createSubscriptionChange'].endpoint,
		removeSubscriptionChange:
			operations['subscriptionChange.removeSubscriptionChange'].endpoint,
		previewSubscriptionChange:
			operations['subscriptionChange.previewSubscriptionChange'].endpoint,
	},
	usage: {
		listUsage: operations['usage.listUsage'].endpoint,
		createUsage: operations['usage.createUsage'].endpoint,
		getUsage: operations['usage.getUsage'].endpoint,
		updateUsage: operations['usage.updateUsage'].endpoint,
		removeUsage: operations['usage.removeUsage'].endpoint,
	},
	purchase: {
		createPurchase: operations['purchase.createPurchase'].endpoint,
		previewPurchase: operations['purchase.previewPurchase'].endpoint,
		createPendingPurchase:
			operations['purchase.createPendingPurchase'].endpoint,
		createAuthorizePurchase:
			operations['purchase.createAuthorizePurchase'].endpoint,
		createCapturePurchase:
			operations['purchase.createCapturePurchase'].endpoint,
		cancelPurchase: operations['purchase.cancelPurchase'].endpoint,
	},
	automatedExports: {
		getExportDates: operations['automatedExports.getExportDates'].endpoint,
	},
	dunningCampaigns: {
		listDunningCampaigns:
			operations['dunningCampaigns.listDunningCampaigns'].endpoint,
		createDunningCampaign:
			operations['dunningCampaigns.createDunningCampaign'].endpoint,
		getDunningCampaign:
			operations['dunningCampaigns.getDunningCampaign'].endpoint,
		updateDunningCampaign:
			operations['dunningCampaigns.updateDunningCampaign'].endpoint,
		deactivateDunningCampaign:
			operations['dunningCampaigns.deactivateDunningCampaign'].endpoint,
		listDunningCampaignEmailTemplates:
			operations['dunningCampaigns.listDunningCampaignEmailTemplates'].endpoint,
		putDunningCampaignBulkUpdate:
			operations['dunningCampaigns.putDunningCampaignBulkUpdate'].endpoint,
	},
	invoiceTemplates: {
		listInvoiceTemplates:
			operations['invoiceTemplates.listInvoiceTemplates'].endpoint,
		getInvoiceTemplate:
			operations['invoiceTemplates.getInvoiceTemplate'].endpoint,
	},
	externalPaymentPhase: {
		getExternalSubscriptionExternalPaymentPhase:
			operations[
				'externalPaymentPhase.getExternalSubscriptionExternalPaymentPhase'
			].endpoint,
	},
	businessEntities: {
		getBusinessEntity:
			operations['businessEntities.getBusinessEntity'].endpoint,
		listBusinessEntities:
			operations['businessEntities.listBusinessEntities'].endpoint,
	},
	giftCards: {
		listGiftCards: operations['giftCards.listGiftCards'].endpoint,
		createGiftCard: operations['giftCards.createGiftCard'].endpoint,
		getGiftCard: operations['giftCards.getGiftCard'].endpoint,
		previewGiftCard: operations['giftCards.previewGiftCard'].endpoint,
		redeemGiftCard: operations['giftCards.redeemGiftCard'].endpoint,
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
export const recurlyEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const recurlyEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const recurlyEndpointInputSchemas: {
	[Id in OperationId]: Operations[Id]['input'];
} = project('input');
export const recurlyEndpointOutputSchemas: {
	[Id in OperationId]: Operations[Id]['output'];
} = project('output');
