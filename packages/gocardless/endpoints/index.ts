import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { GoCardlessContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<
		GoCardlessContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid GoCardless ' + id + ' input');
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty GoCardless ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

// Generated from https://github.com/gocardless/gocardless-nodejs/tree/master/src/services
const responseBalanceType1 = z.literal([
	'confirmed_funds',
	'pending_payouts',
	'pending_payments_submitted',
]);
const responseLinks2 = z
	.object({ creditor: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseBalancesItem3 = z
	.object({
		amount: z.number().nullish(),
		balance_type: responseBalanceType1.nullish(),
		currency: z
			.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
			.nullish(),
		last_updated_at: z.string().nullish(),
		links: responseLinks2.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCursors4 = z.object({
	before: z.string().nullable(),
	after: z.string().nullable(),
});
const responseListResult5 = z.object({
	balances: z.array(responseBalancesItem3),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args0 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	creditor: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
});
const inputBankAccountHolderVerifications6 = z.strictObject({
	links: z.strictObject({ bank_account: z.string() }),
	reference: z.string().optional(),
	type: z.literal(['confirmation_of_payee']),
});
const inputCreateBody7 = z.strictObject({
	bank_account_holder_verifications: inputBankAccountHolderVerifications6,
});
const responseResult8 = z.literal([
	'full_match',
	'partial_match',
	'no_match',
	'unable_to_match',
]);
const responseBankAccountHolderVerifications9 = z.object({
	id: z.string().min(1),
	result: responseResult8.nullish(),
	status: z.literal(['pending', 'completed']),
	type: z.literal(['confirmation_of_payee']),
});
const responseCreateResult10 = z.object({
	bank_account_holder_verifications: responseBankAccountHolderVerifications9,
});
const args1 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateBody7,
});
const args2 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseLinks11 = z
	.object({
		billing_request: z.string().nullish(),
		institution: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseBankAuthorisations12 = z.object({
	authorisation_type: z.literal(['mandate', 'payment', 'ais']).nullish(),
	authorised_at: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	id: z.string().min(1),
	last_visited_at: z.string().nullable().nullish(),
	links: responseLinks11.nullish(),
	redirect_uri: z.string().nullish(),
});
const result3 = z.object({ bank_authorisations: responseBankAuthorisations12 });
const inputBankDetailsLookups13 = z.strictObject({
	account_holder_name: z.string().optional(),
	account_number: z.string().optional(),
	bank_code: z.string().optional(),
	branch_code: z.string().optional(),
	country_code: z.string().optional(),
	iban: z.string().optional(),
});
const inputCreateBody14 = z.strictObject({
	bank_details_lookups: inputBankDetailsLookups13,
});
const responseAvailableDebitSchemesItem15 = z.literal([
	'ach',
	'autogiro',
	'bacs',
	'becs',
	'becs_nz',
	'betalingsservice',
	'faster_payments',
	'pad',
	'pay_to',
	'sepa_core',
]);
const responsePayerNameVerificationResult16 = z
	.literal(['full', 'close', 'cannot_perform_verification'])
	.nullable();
const responseBankDetailsLookups17 = z.object({
	available_debit_schemes: z.array(responseAvailableDebitSchemesItem15),
	bank_name: z.string().nullable(),
	bic: z.string().nullable(),
	payer_name_verification_result: responsePayerNameVerificationResult16,
});
const args4 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateBody14,
});
const result4 = z.object({
	bank_details_lookups: responseBankDetailsLookups17,
});
const responsePrefilledBankAccount18 = z
	.object({ account_type: z.literal(['savings', 'checking']).nullish() })
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responsePrefilledCustomer19 = z
	.object({
		company_name: z.string().nullable().nullish(),
		country_code: z.string().nullable().nullish(),
		danish_identity_number: z.string().nullable().nullish(),
		language: z.string().nullable().nullish(),
		region: z.string().nullable().nullish(),
		swedish_identity_number: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseBillingRequestFlows20 = z.object({
	auto_fulfil: z.boolean().nullish(),
	created_at: z.string().nullish(),
	customer_details_captured: z.boolean().nullish(),
	exit_uri: z.string().nullable().nullish(),
	expires_at: z.string().nullish(),
	id: z.string().min(1),
	language: z.string().nullable().nullish(),
	links: z.object({ billing_request: z.string() }).nullish(),
	lock_bank_account: z.boolean().nullish(),
	lock_currency: z.boolean().nullish(),
	lock_customer_details: z.boolean().nullish(),
	prefilled_bank_account: responsePrefilledBankAccount18.nullish(),
	prefilled_customer: responsePrefilledCustomer19.nullish(),
	redirect_uri: z.string().nullable().nullish(),
	show_redirect_buttons: z.boolean().nullish(),
	show_success_redirect_button: z.boolean().nullish(),
	skip_success_screen: z.boolean().nullish(),
});
const responseInitialiseResult21 = z.object({
	billing_request_flows: responseBillingRequestFlows20,
});
const args5 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
});
const inputAccountInformationRequest22 = z.strictObject({
	country_code: z.string(),
	scopes: z.array(z.literal(['account_verification'])),
});
const inputInstalmentsWithDatesItem23 = z.strictObject({
	amount: z.number(),
	charge_date: z.string().nullable(),
	description: z.string().nullable().optional(),
});
const inputInstalmentsWithSchedule24 = z
	.strictObject({
		amounts: z.array(z.number()),
		interval: z.number(),
		interval_unit: z.literal(['weekly', 'monthly', 'yearly']),
		start_date: z.string().nullable().optional(),
	})
	.nullable();
const inputInstalmentScheduleRequest25 = z.strictObject({
	app_fee: z.number().nullable().optional(),
	currency: z.string().optional(),
	instalments_with_dates: z
		.array(inputInstalmentsWithDatesItem23)
		.nullable()
		.optional(),
	instalments_with_schedule: inputInstalmentsWithSchedule24.optional(),
	links: z
		.strictObject({ instalment_schedule: z.string().optional() })
		.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().optional(),
	payment_reference: z.string().nullable().optional(),
	retry_if_possible: z.boolean().optional(),
	total_amount: z.number().optional(),
});
const inputLinks26 = z.strictObject({
	creditor: z.string().optional(),
	customer: z.string().optional(),
	customer_bank_account: z.string().optional(),
});
const inputPeriodicLimitsItem27 = z.strictObject({
	alignment: z.literal(['calendar', 'creation_date']).optional(),
	max_payments: z.number().nullable().optional(),
	max_total_amount: z.number().nullable().optional(),
	period: z.literal(['day', 'week', 'month', 'year', 'flexible']).optional(),
});
const inputConstraints28 = z
	.strictObject({
		end_date: z.string().nullable().optional(),
		max_amount_per_payment: z.number().optional(),
		payment_method: z.string().optional(),
		periodic_limits: z.array(inputPeriodicLimitsItem27).optional(),
		start_date: z.string().nullable().optional(),
	})
	.nullable();
const inputMandateRequest29 = z.strictObject({
	authorisation_source: z.literal(['web', 'telephone', 'paper']).optional(),
	consent_type: z.string().nullable().optional(),
	constraints: inputConstraints28.optional(),
	currency: z.string().optional(),
	description: z.string().nullable().optional(),
	funds_settlement: z.literal(['managed', 'direct']).optional(),
	links: z.strictObject({ mandate: z.string().optional() }).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payer_requested_dual_signature: z.boolean().optional(),
	scheme: z.string().nullable().optional(),
	sweeping: z.boolean().optional(),
	verify: z
		.literal(['minimum', 'recommended', 'when_available', 'always'])
		.optional(),
});
const inputPaymentContextCode30 = z.literal([
	'billing_goods_and_services_in_advance',
	'billing_goods_and_services_in_arrears',
	'face_to_face_point_of_sale',
	'ecommerce_merchant_initiated_payment',
	'transfer_to_self',
	'transfer_to_third_party',
]);
const inputPaymentRequest31 = z.strictObject({
	amount: z.number().optional(),
	app_fee: z.number().nullable().optional(),
	currency: z.string().optional(),
	description: z.string().nullable().optional(),
	funds_settlement: z.literal(['managed', 'direct']).optional(),
	links: z.strictObject({ payment: z.string().optional() }).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reference: z.string().nullable().optional(),
	retry_if_possible: z.boolean().optional(),
	scheme: z.string().nullable().optional(),
});
const inputPurposeCode32 = z.literal([
	'mortgage',
	'utility',
	'loan',
	'dependant_support',
	'gambling',
	'retail',
	'salary',
	'personal',
	'government',
	'pension',
	'tax',
	'other',
	'bonus_payment',
	'cash_management_transfer',
	'card_bulk_clearing',
	'credit_card_payment',
	'trade_settlement_payment',
	'debit_card_payment',
	'dividend',
	'deliver_against_payment',
	'epayment',
	'fee_collection_and_interest',
	'fee_collection',
	'person_to_person_payment',
	'government_payment',
	'hedging_transaction',
	'irrevocable_credit_card_payment',
	'irrevocable_debit_card_payment',
	'intra_company_payment',
	'interest',
	'lockbox_transactions',
	'commercial',
	'consumer',
	'other_payment',
	'pension_payment',
	'represented',
	'reimbursement_received_credit_transfer',
	'receive_against_payment',
	'salary_payment',
	'securities',
	'social_security_benefit',
	'supplier_payment',
	'tax_payment',
	'trade',
	'treasury_payment',
	'value_added_tax_payment',
	'with_holding',
	'cash_management_sweep_account',
	'cash_management_top_account',
	'cash_management_zero_balance_account',
	'crossborder_mi_payments',
	'foreign_currency_domestic_transfer',
	'cash_in_pre_credit',
	'cash_out_notes_coins',
	'carrier_guarded_wholesale_valuables',
]);
const inputMonth33 = z.literal([
	'january',
	'february',
	'march',
	'april',
	'may',
	'june',
	'july',
	'august',
	'september',
	'october',
	'november',
	'december',
]);
const inputSubscriptionRequest34 = z.strictObject({
	amount: z.number().optional(),
	app_fee: z.number().nullable().optional(),
	count: z.number().nullable().optional(),
	currency: z.string().optional(),
	day_of_month: z.number().nullable().optional(),
	interval: z.number().optional(),
	interval_unit: z.literal(['weekly', 'monthly', 'yearly']).optional(),
	links: z.strictObject({ subscription: z.string().optional() }).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	month: inputMonth33.optional(),
	name: z.string().nullable().optional(),
	payment_reference: z.string().nullable().optional(),
	retry_if_possible: z.boolean().optional(),
	start_date: z.string().nullable().optional(),
});
const inputBillingRequests35 = z.strictObject({
	account_information_request: inputAccountInformationRequest22.optional(),
	fallback_enabled: z.boolean().optional(),
	instalment_schedule_request: inputInstalmentScheduleRequest25.optional(),
	links: inputLinks26.optional(),
	mandate_request: inputMandateRequest29.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payment_context_code: inputPaymentContextCode30.optional(),
	payment_purpose_code: z.string().optional(),
	payment_request: inputPaymentRequest31.optional(),
	purpose_code: inputPurposeCode32.optional(),
	subscription_request: inputSubscriptionRequest34.optional(),
});
const responseAccountInformationRequest36 = z
	.object({
		country_code: z.string(),
		scopes: z.array(z.literal(['account_verification'])),
	})
	.nullable();
const responseAdapter37 = z.literal([
	'open_banking_gateway_pis',
	'open_banking_gateway_ais',
	'bankid_ais',
	'bank_pay_recurring',
	'ais',
]);
const responseBankAuthorisation38 = z
	.object({
		adapter: responseAdapter37.nullish(),
		authorisation_type: z.literal(['payment', 'mandate', 'ais']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseIncompleteFields39 = z
	.object({
		customer: z.array(z.string()).nullish(),
		customer_billing_detail: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCollectCustomerDetails40 = z
	.object({
		default_country_code: z.string().nullable().nullish(),
		incomplete_fields: responseIncompleteFields39.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseType41 = z.literal([
	'choose_currency',
	'collect_amount',
	'collect_customer_details',
	'collect_bank_account',
	'bank_authorisation',
	'confirm_payer_details',
	'select_institution',
]);
const responseActionsItem42 = z
	.object({
		available_country_codes: z.array(z.string()).nullish(),
		available_currencies: z.array(z.string()).nullish(),
		bank_authorisation: responseBankAuthorisation38.nullish(),
		collect_customer_details: responseCollectCustomerDetails40.nullish(),
		completes_actions: z.array(z.string()).nullish(),
		institution_guess_status: z
			.literal(['not_needed', 'pending', 'failed', 'success'])
			.nullish(),
		required: z.boolean().nullish(),
		requires_actions: z.array(z.string()).nullish(),
		status: z.literal(['pending', 'completed']).nullish(),
		type: responseType41.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseInstalmentsWithDatesItem43 = z.object({
	amount: z.number(),
	charge_date: z.string().nullable(),
	description: z.string().nullable().nullish(),
});
const responseInstalmentsWithSchedule44 = z
	.object({
		amounts: z.array(z.number()),
		interval: z.number(),
		interval_unit: z.literal(['weekly', 'monthly', 'yearly']),
		start_date: z.string().nullable().nullish(),
	})
	.nullable();
const responseLinks45 = z
	.object({ instalment_schedule: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseInstalmentScheduleRequest46 = z
	.object({
		app_fee: z.number().nullable().nullish(),
		currency: z.string().nullish(),
		instalments_with_dates: z
			.array(responseInstalmentsWithDatesItem43)
			.nullable()
			.nullish(),
		instalments_with_schedule: responseInstalmentsWithSchedule44.nullish(),
		links: responseLinks45.nullish(),
		name: z.string().nullish(),
		payment_reference: z.string().nullable().nullish(),
		retry_if_possible: z.boolean().nullish(),
		total_amount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseLinks47 = z
	.object({
		account_information_request: z.string().nullish(),
		bank_authorisation: z.string().nullish(),
		creditor: z.string().nullish(),
		customer: z.string().nullish(),
		customer_bank_account: z.string().nullish(),
		customer_billing_detail: z.string().nullish(),
		instalment_schedule_request: z.string().nullish(),
		instalment_schedule_request_instalment_schedule: z.string().nullish(),
		mandate_request: z.string().nullish(),
		mandate_request_mandate: z.string().nullish(),
		organisation: z.string().nullish(),
		payment_provider: z.string().nullish(),
		payment_request: z.string().nullish(),
		payment_request_payment: z.string().nullish(),
		subscription_request: z.string().nullish(),
		subscription_request_subscription: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePeriodicLimitsItem48 = z
	.object({
		alignment: z.literal(['calendar', 'creation_date']).nullish(),
		max_payments: z.number().nullable().nullish(),
		max_total_amount: z.number().nullable().nullish(),
		period: z.literal(['day', 'week', 'month', 'year', 'flexible']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseConstraints49 = z
	.object({
		end_date: z.string().nullable().nullish(),
		max_amount_per_payment: z.number().nullish(),
		payment_method: z.string().nullish(),
		periodic_limits: z.array(responsePeriodicLimitsItem48).nullish(),
		start_date: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseLinks50 = z
	.object({ mandate: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseMandateRequest51 = z
	.object({
		authorisation_source: z.literal(['web', 'telephone', 'paper']).nullish(),
		consent_type: z.string().nullable().nullish(),
		constraints: responseConstraints49.nullish(),
		currency: z.string().nullish(),
		description: z.string().nullable().nullish(),
		funds_settlement: z.literal(['managed', 'direct']).nullish(),
		links: responseLinks50.nullish(),
		payer_requested_dual_signature: z.boolean().nullish(),
		scheme: z.string().nullable().nullish(),
		sweeping: z.boolean().nullish(),
		verify: z
			.literal(['minimum', 'recommended', 'when_available', 'always'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseLinks52 = z
	.object({ payment: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentRequest53 = z
	.object({
		amount: z.number().nullish(),
		app_fee: z.number().nullable().nullish(),
		currency: z.string().nullish(),
		description: z.string().nullable().nullish(),
		funds_settlement: z.literal(['managed', 'direct']).nullish(),
		links: responseLinks52.nullish(),
		reference: z.string().nullable().nullish(),
		retry_if_possible: z.boolean().nullish(),
		scheme: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseCustomer54 = z.object({
	company_name: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	language: z.string().nullable().nullish(),
});
const responseLinks55 = z
	.object({ customer: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseCustomerBankAccount56 = z
	.object({
		account_type: z.literal(['savings', 'checking']).nullish(),
		bank_account_token: z.string().nullable().nullish(),
		bank_name: z.string().nullable().nullish(),
		country_code: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		currency: z.string().nullable().nullish(),
		enabled: z.boolean().nullish(),
		id: z.string().min(1),
		links: responseLinks55.nullish(),
		payer_name_verification_result: z
			.literal(['full', 'close', 'cannot_perform_verification'])
			.nullish(),
	})
	.nullable();
const responseCustomerBillingDetail57 = z.object({
	country_code: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	danish_identity_number: z.string().nullable().nullish(),
	id: z.string().min(1),
	ip_address: z.string().nullable().nullish(),
	region: z.string().nullable().nullish(),
	schemes: z.array(z.string()).nullish(),
	swedish_identity_number: z.string().nullable().nullish(),
});
const responseMandate58 = z.object({
	id: z.string().min(1),
	reference: z.string().nullable().nullish(),
});
const responseResources59 = z
	.object({
		customer: responseCustomer54.nullish(),
		customer_bank_account: responseCustomerBankAccount56.nullish(),
		customer_billing_detail: responseCustomerBillingDetail57.nullish(),
		mandate: responseMandate58.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus60 = z.literal([
	'pending',
	'ready_to_fulfil',
	'fulfilling',
	'fulfilled',
	'cancelled',
]);
const responseLinks61 = z
	.object({ subscription: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubscriptionRequest62 = z
	.object({
		amount: z.number().nullish(),
		app_fee: z.number().nullable().nullish(),
		count: z.number().nullable().nullish(),
		currency: z.string().nullish(),
		day_of_month: z.number().nullable().nullish(),
		interval: z.number().nullish(),
		interval_unit: z.literal(['weekly', 'monthly', 'yearly']).nullish(),
		links: responseLinks61.nullish(),
		month: inputMonth33.nullish(),
		name: z.string().nullable().nullish(),
		payment_reference: z.string().nullable().nullish(),
		retry_if_possible: z.boolean().nullish(),
		start_date: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseBillingRequests63 = z.object({
	account_information_request: responseAccountInformationRequest36.nullish(),
	actions: z.array(responseActionsItem42).nullish(),
	created_at: z.string().nullish(),
	fallback_enabled: z.boolean().nullish(),
	fallback_occurred: z.boolean().nullish(),
	id: z.string().min(1),
	instalment_schedule_request: responseInstalmentScheduleRequest46.nullish(),
	links: responseLinks47.nullish(),
	mandate_request: responseMandateRequest51.nullish(),
	payment_context_code: inputPaymentContextCode30.nullish(),
	payment_purpose_code: z.string().nullish(),
	payment_request: responsePaymentRequest53.nullish(),
	purpose_code: inputPurposeCode32.nullish(),
	resources: responseResources59.nullish(),
	status: responseStatus60.nullish(),
	subscription_request: responseSubscriptionRequest62.nullish(),
});
const args6 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ billing_requests: inputBillingRequests35 }),
});
const result6 = z.object({ billing_requests: responseBillingRequests63 });
const responseListResult64 = z.object({
	billing_requests: z.array(responseBillingRequests63),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args7 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	customer: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
	status: responseStatus60.optional(),
});
const inputCustomer65 = z.strictObject({
	company_name: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	family_name: z.string().nullable().optional(),
	given_name: z.string().nullable().optional(),
	language: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	phone_number: z.string().nullable().optional(),
});
const inputCustomerBillingDetail66 = z.strictObject({
	address_line1: z.string().nullable().optional(),
	address_line2: z.string().nullable().optional(),
	address_line3: z.string().nullable().optional(),
	city: z.string().nullable().optional(),
	country_code: z.string().nullable().optional(),
	danish_identity_number: z.string().nullable().optional(),
	ip_address: z.string().nullable().optional(),
	postal_code: z.string().nullable().optional(),
	region: z.string().nullable().optional(),
	swedish_identity_number: z.string().nullable().optional(),
});
const inputData67 = z.strictObject({
	customer: inputCustomer65.optional(),
	customer_billing_detail: inputCustomerBillingDetail66.optional(),
});
const args8 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData67 }).optional(),
});
const inputData68 = z.strictObject({
	account_holder_name: z.string().optional(),
	account_number: z.string().optional(),
	account_number_suffix: z.string().optional(),
	account_type: z.literal(['savings', 'checking']).optional(),
	bank_code: z.string().optional(),
	branch_code: z.string().optional(),
	country_code: z.string().optional(),
	currency: z.string().optional(),
	iban: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	pay_id: z.string().optional(),
});
const args9 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData68 }).optional(),
});
const inputData69 = z.strictObject({
	metadata: z.record(z.string(), z.string()).optional(),
	payer_requested_dual_signature: z.boolean().optional(),
});
const args10 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData69 }).optional(),
});
const inputData70 = z.strictObject({
	metadata: z.record(z.string(), z.string()).optional(),
});
const args11 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData70 }).optional(),
});
const inputData71 = z.strictObject({
	notification_type: z.literal(['email']),
	redirect_uri: z.string().optional(),
});
const args14 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData71 }).optional(),
});
const inputData72 = z.strictObject({
	currency: z.string(),
	metadata: z.record(z.string(), z.string()).optional(),
});
const args16 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData72 }).optional(),
});
const inputData73 = z.strictObject({
	country_code: z.string(),
	institution: z.string(),
});
const args17 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData73 }).optional(),
});
const responseMandateRequestVerify74 = z
	.literal(['minimum', 'recommended', 'when_available', 'always'])
	.nullable();
const responseBillingRequestTemplatesItem75 = z.object({
	created_at: z.string(),
	id: z.string().min(1),
	mandate_request_constraints: responseConstraints49,
	mandate_request_currency: z.string().nullable(),
	mandate_request_description: z.string().nullable(),
	mandate_request_metadata: z.record(z.string(), z.string()).nullable(),
	mandate_request_scheme: z.string().nullable(),
	mandate_request_verify: responseMandateRequestVerify74,
	name: z.string(),
	payment_request_amount: z.string().nullable(),
	payment_request_currency: z.string().nullable(),
	payment_request_description: z.string().nullable(),
	payment_request_metadata: z.record(z.string(), z.string()).nullable(),
	payment_request_scheme: z.string().nullable(),
	redirect_uri: z.string().nullable(),
	updated_at: z.string(),
});
const responseListResult76 = z.object({
	billing_request_templates: z.array(responseBillingRequestTemplatesItem75),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args18 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
	payment_request_scheme: z.string().optional(),
});
const inputMandateRequestConstraints77 = z.strictObject({
	end_date: z.string().nullable().optional(),
	max_amount_per_payment: z.number().optional(),
	payment_method: z.string().optional(),
	periodic_limits: z.array(inputPeriodicLimitsItem27).optional(),
	start_date: z.string().nullable().optional(),
});
const inputBillingRequestTemplates78 = z.strictObject({
	links: z.strictObject({ creditor: z.string().optional() }).optional(),
	mandate_request_constraints: inputMandateRequestConstraints77.optional(),
	mandate_request_currency: z.string().optional(),
	mandate_request_description: z.string().optional(),
	mandate_request_metadata: z.record(z.string(), z.string()).optional(),
	mandate_request_scheme: z.string().optional(),
	mandate_request_verify: z
		.literal(['minimum', 'recommended', 'when_available', 'always'])
		.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().optional(),
	payment_request_amount: z.string().optional(),
	payment_request_currency: z.string().optional(),
	payment_request_description: z.string().optional(),
	payment_request_metadata: z.record(z.string(), z.string()).optional(),
	payment_request_scheme: z.string().optional(),
	redirect_uri: z.string().optional(),
});
const inputCreateBody79 = z.strictObject({
	billing_request_templates: inputBillingRequestTemplates78,
});
const responseCreateResult80 = z.object({
	billing_request_templates: responseBillingRequestTemplatesItem75,
});
const args19 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateBody79,
});
const inputBillingRequestTemplates81 = z.strictObject({
	mandate_request_constraints: inputMandateRequestConstraints77.optional(),
	mandate_request_currency: z.string().optional(),
	mandate_request_description: z.string().optional(),
	mandate_request_metadata: z.record(z.string(), z.string()).optional(),
	mandate_request_scheme: z.string().optional(),
	mandate_request_verify: z
		.literal(['minimum', 'recommended', 'when_available', 'always'])
		.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().optional(),
	payment_request_amount: z.string().optional(),
	payment_request_currency: z.string().optional(),
	payment_request_description: z.string().optional(),
	payment_request_metadata: z.record(z.string(), z.string()).optional(),
	payment_request_scheme: z.string().optional(),
	redirect_uri: z.string().optional(),
});
const inputUpdateBody82 = z.strictObject({
	billing_request_templates: inputBillingRequestTemplates81,
});
const args21 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody82.optional(),
});
const inputCollectBankAccount83 = z.strictObject({
	account_holder_name: z.string().optional(),
	account_number: z.string().nullable().optional(),
	account_number_suffix: z.string().nullable().optional(),
	account_type: z.literal(['savings', 'checking']).optional(),
	bank_code: z.string().nullable().optional(),
	branch_code: z.string().nullable().optional(),
	country_code: z.string().nullable().optional(),
	currency: z.string().nullable().optional(),
	iban: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	pay_id: z.string().optional(),
});
const inputActions84 = z.strictObject({
	bank_authorisation_redirect_uri: z.string().nullable().optional(),
	collect_bank_account: inputCollectBankAccount83.optional(),
	collect_customer_details: inputData67.optional(),
	confirm_payer_details: inputData69.optional(),
	create_bank_authorisation: z.boolean().optional(),
	select_institution: inputData73.optional(),
});
const inputMandateRequest85 = z.strictObject({
	authorisation_source: z.literal(['web', 'telephone', 'paper']).optional(),
	constraints: inputConstraints28.optional(),
	currency: z.string().optional(),
	description: z.string().nullable().optional(),
	funds_settlement: z.literal(['managed', 'direct']).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reference: z.string().nullable().optional(),
	scheme: z.string().nullable().optional(),
	sweeping: z.boolean().optional(),
	verify: z
		.literal(['minimum', 'recommended', 'when_available', 'always'])
		.optional(),
});
const inputPaymentRequest86 = z.strictObject({
	amount: z.number().optional(),
	app_fee: z.number().nullable().optional(),
	currency: z.string().optional(),
	description: z.string().nullable().optional(),
	funds_settlement: z.literal(['managed', 'direct']).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reference: z.string().nullable().optional(),
	retry_if_possible: z.boolean().optional(),
	scheme: z.string().nullable().optional(),
});
const inputBillingRequestWithActions87 = z.strictObject({
	actions: inputActions84.optional(),
	fallback_enabled: z.boolean().optional(),
	links: inputLinks26.optional(),
	mandate_request: inputMandateRequest85.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payment_context_code: inputPaymentContextCode30.optional(),
	payment_purpose_code: z.string().optional(),
	payment_request: inputPaymentRequest86.optional(),
	purpose_code: inputPurposeCode32.optional(),
});
const inputCreateWithActionsBody88 = z.strictObject({
	billing_request_with_actions: inputBillingRequestWithActions87,
});
const responseBankAuthorisations89 = z
	.object({
		authorisation_type: z.literal(['mandate', 'payment', 'ais']).nullish(),
		authorised_at: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		expires_at: z.string().nullish(),
		id: z.string().min(1),
		last_visited_at: z.string().nullable().nullish(),
		links: responseLinks11.nullish(),
		redirect_uri: z.string().nullish(),
	})
	.nullable();
const responseBillingRequestWithActions90 = z.object({
	bank_authorisations: responseBankAuthorisations89.nullish(),
	billing_requests: responseBillingRequests63,
});
const responseCreateWithActionsResult91 = z.object({
	billing_request_with_actions: responseBillingRequestWithActions90,
});
const args22 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateWithActionsBody88,
});
const inputReasonType92 = z.literal([
	'identity_fraud',
	'no_intent_to_pay',
	'unfair_chargeback',
	'other',
]);
const inputBlocks93 = z.strictObject({
	active: z.boolean().optional(),
	block_type: z
		.literal(['email', 'email_domain', 'bank_account', 'bank_name'])
		.optional(),
	reason_description: z.string().optional(),
	reason_type: inputReasonType92.optional(),
	resource_reference: z.string().optional(),
});
const responseBlocks94 = z.object({
	active: z.boolean().nullable().nullish(),
	block_type: z
		.literal(['email', 'email_domain', 'bank_account', 'bank_name'])
		.nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	reason_description: z.string().nullable().nullish(),
	reason_type: inputReasonType92.nullish(),
	resource_reference: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const args23 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ blocks: inputBlocks93 }),
});
const result23 = z.object({ blocks: responseBlocks94 });
const inputCreatedAt95 = z.strictObject({
	gt: z.string().optional(),
	gte: z.string().optional(),
	lt: z.string().optional(),
	lte: z.string().optional(),
});
const responseListResult96 = z.object({
	blocks: z.array(responseBlocks94),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args24 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	block_type: z
		.literal(['email', 'email_domain', 'bank_account', 'bank_name'])
		.optional(),
	created_at: inputCreatedAt95.optional(),
	limit: z.int().min(1).max(500).optional(),
	reason_type: inputReasonType92.optional(),
});
const inputData97 = z.strictObject({
	active: z.boolean().optional(),
	reason_description: z.string().optional(),
	reason_type: inputReasonType92.optional(),
	reference_type: z.literal(['customer', 'mandate']).optional(),
	reference_value: z.string().optional(),
});
const args28 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData97 }).optional(),
});
const inputCreditorBankAccounts98 = z.strictObject({
	account_holder_name: z.string(),
	account_number: z.string().optional(),
	account_type: z.literal(['savings', 'checking']).optional(),
	bank_code: z.string().optional(),
	branch_code: z.string().optional(),
	country_code: z.string().optional(),
	currency: z.string().optional(),
	iban: z.string().optional(),
	links: z.strictObject({ creditor: z.string() }),
	metadata: z.record(z.string(), z.string()).optional(),
	set_as_default_payout_account: z.boolean().optional(),
});
const inputCreateBody99 = z.strictObject({
	creditor_bank_accounts: inputCreditorBankAccounts98,
});
const responseVerificationStatus100 = z.literal([
	'pending',
	'in_review',
	'successful',
	'could_not_verify',
]);
const responseCreditorBankAccounts101 = z.object({
	account_type: z.literal(['savings', 'checking']).nullish(),
	bank_name: z.string().nullable().nullish(),
	country_code: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullable().nullish(),
	enabled: z.boolean().nullish(),
	id: z.string().min(1),
	links: responseLinks2.nullish(),
	verification_status: responseVerificationStatus100.nullish(),
});
const responseCreateResult102 = z.object({
	creditor_bank_accounts: responseCreditorBankAccounts101,
});
const args29 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateBody99,
});
const responseListResult103 = z.object({
	creditor_bank_accounts: z.array(responseCreditorBankAccounts101),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args30 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	creditor: z.string().optional(),
	enabled: z.boolean().optional(),
	limit: z.int().min(1).max(500).optional(),
});
const inputCreditorType104 = z.literal([
	'company',
	'individual',
	'charity',
	'partnership',
	'trust',
]);
const inputCreditors105 = z.strictObject({
	bank_reference_prefix: z.string().optional(),
	country_code: z.string(),
	creditor_type: inputCreditorType104,
	name: z.string(),
});
const responseLinks106 = z
	.object({
		default_aud_payout_account: z.string().nullable().nullish(),
		default_cad_payout_account: z.string().nullable().nullish(),
		default_dkk_payout_account: z.string().nullable().nullish(),
		default_eur_payout_account: z.string().nullable().nullish(),
		default_gbp_payout_account: z.string().nullable().nullish(),
		default_nzd_payout_account: z.string().nullable().nullish(),
		default_sek_payout_account: z.string().nullable().nullish(),
		default_usd_payout_account: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseScheme107 = z.literal([
	'ach',
	'autogiro',
	'bacs',
	'becs',
	'becs_nz',
	'betalingsservice',
	'faster_payments',
	'pad',
	'pay_to',
	'sepa',
	'sepa_credit_transfer',
	'sepa_instant_credit_transfer',
]);
const responseSchemeIdentifiersItem108 = z.object({
	can_specify_mandate_reference: z.boolean().nullish(),
	country_code: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	currency: z
		.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
		.nullish(),
	id: z.string().min(1),
	minimum_advance_notice: z.number().nullish(),
	name: z.string().nullish(),
	reference: z.string().nullable().nullish(),
	region: z.string().nullable().nullish(),
	scheme: responseScheme107.nullish(),
	status: z.literal(['pending', 'active']).nullish(),
});
const responseCreditors109 = z.object({
	bank_reference_prefix: z.string().nullish(),
	can_create_refunds: z.boolean().nullish(),
	country_code: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	creditor_type: inputCreditorType104.nullish(),
	custom_payment_pages_enabled: z.boolean().nullish(),
	fx_payout_currency: z
		.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
		.nullish(),
	id: z.string().min(1),
	links: responseLinks106.nullish(),
	logo_url: z.string().nullable().nullish(),
	mandate_imports_enabled: z.boolean().nullish(),
	merchant_responsible_for_notifications: z.boolean().nullish(),
	name: z.string().nullish(),
	region: z.string().nullable().nullish(),
	scheme_identifiers: z.array(responseSchemeIdentifiersItem108).nullish(),
	verification_status: z
		.literal(['successful', 'in_review', 'action_required'])
		.nullish(),
});
const args33 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ creditors: inputCreditors105 }),
});
const result33 = z.object({ creditors: responseCreditors109 });
const responseListResult110 = z.object({
	creditors: z.array(responseCreditors109),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args34 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	limit: z.int().min(1).max(500).optional(),
});
const inputLinks111 = z.strictObject({
	default_aud_payout_account: z.string().nullable().optional(),
	default_cad_payout_account: z.string().nullable().optional(),
	default_dkk_payout_account: z.string().nullable().optional(),
	default_eur_payout_account: z.string().nullable().optional(),
	default_gbp_payout_account: z.string().nullable().optional(),
	default_nzd_payout_account: z.string().nullable().optional(),
	default_sek_payout_account: z.string().nullable().optional(),
	default_usd_payout_account: z.string().nullable().optional(),
});
const inputCreditors112 = z.strictObject({
	address_line1: z.string().optional(),
	address_line2: z.string().optional(),
	address_line3: z.string().optional(),
	bank_reference_prefix: z.string().optional(),
	city: z.string().optional(),
	country_code: z.string().optional(),
	links: inputLinks111.optional(),
	name: z.string().optional(),
	postal_code: z.string().optional(),
	region: z.string().optional(),
});
const args36 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ creditors: inputCreditors112 }).optional(),
});
const responseCurrencyExchangeRatesItem113 = z.object({
	rate: z.string(),
	source: z.string(),
	target: z.string(),
	time: z.string(),
});
const responseListResult114 = z.object({
	currency_exchange_rates: z.array(responseCurrencyExchangeRatesItem113),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args37 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
	source: z.string().optional(),
	target: z.string().optional(),
});
const inputLinks115 = z.strictObject({
	customer: z.string(),
	customer_bank_account_token: z.string().optional(),
});
const inputCustomerBankAccounts116 = z.strictObject({
	account_holder_name: z.string().optional(),
	account_number: z.string().optional(),
	account_type: z.literal(['savings', 'checking']).optional(),
	bank_code: z.string().optional(),
	branch_code: z.string().optional(),
	country_code: z.string().optional(),
	currency: z.string().optional(),
	iban: z.string().optional(),
	links: inputLinks115,
	metadata: z.record(z.string(), z.string()).optional(),
});
const inputCreateBody117 = z.strictObject({
	customer_bank_accounts: inputCustomerBankAccounts116,
});
const responseCustomerBankAccounts118 = z.object({
	account_type: z.literal(['savings', 'checking']).nullish(),
	bank_account_token: z.string().nullable().nullish(),
	bank_name: z.string().nullable().nullish(),
	country_code: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullable().nullish(),
	enabled: z.boolean().nullish(),
	id: z.string().min(1),
	links: responseLinks55.nullish(),
	payer_name_verification_result: z
		.literal(['full', 'close', 'cannot_perform_verification'])
		.nullish(),
	trusted_recipient: z.boolean().nullish(),
});
const responseCreateResult119 = z.object({
	customer_bank_accounts: responseCustomerBankAccounts118,
});
const args38 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateBody117,
});
const responseListResult120 = z.object({
	customer_bank_accounts: z.array(responseCustomerBankAccounts118),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args39 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	customer: z.string().optional(),
	enabled: z.boolean().optional(),
	limit: z.int().min(1).max(500).optional(),
});
const args41 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ customer_bank_accounts: inputData70 }).optional(),
});
const responseLinks121 = z.object({
	customer: z.string(),
	event: z.string(),
	mandate: z.string().nullish(),
	payment: z.string().nullish(),
	refund: z.string().nullish(),
	subscription: z.string().nullish(),
});
const responseType122 = z.literal([
	'payment_created',
	'payment_cancelled',
	'mandate_created',
	'mandate_blocked',
	'subscription_created',
	'subscription_cancelled',
	'instalment_schedule_created',
	'instalment_schedule_cancelled',
]);
const responseCustomerNotifications123 = z.object({
	action_taken: z.literal(['handled']).nullish(),
	action_taken_at: z.string().nullable().nullish(),
	action_taken_by: z.string().nullable().nullish(),
	id: z.string().min(1),
	links: responseLinks121.nullish(),
	type: responseType122.nullish(),
});
const responseHandleResult124 = z.object({
	customer_notifications: responseCustomerNotifications123,
});
const inputCustomers125 = z.strictObject({
	address_line1: z.string().optional(),
	address_line2: z.string().optional(),
	address_line3: z.string().optional(),
	city: z.string().optional(),
	company_name: z.string().optional(),
	country_code: z.string().optional(),
	danish_identity_number: z.string().optional(),
	email: z.string().optional(),
	family_name: z.string().optional(),
	given_name: z.string().optional(),
	language: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	phone_number: z.string().optional(),
	postal_code: z.string().optional(),
	region: z.string().optional(),
	swedish_identity_number: z.string().optional(),
});
const responseCustomers126 = z.object({
	company_name: z.string().nullable().nullish(),
	country_code: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	danish_identity_number: z.string().nullable().nullish(),
	id: z.string().min(1),
	language: z.string().nullable().nullish(),
	region: z.string().nullable().nullish(),
	swedish_identity_number: z.string().nullable().nullish(),
});
const args44 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ customers: inputCustomers125 }),
});
const result44 = z.object({ customers: responseCustomers126 });
const responseListResult127 = z.object({
	customers: z.array(responseCustomers126),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args45 = z.strictObject({
	action_required: z.literal(['true', 'false']).optional(),
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	currency: z
		.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
		.optional(),
	limit: z.int().min(1).max(500).optional(),
	sort_direction: z.literal(['asc', 'desc']).optional(),
	sort_field: z.literal(['name', 'company_name', 'created_at']).optional(),
});
const args47 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ customers: inputCustomers125 }).optional(),
});
const inputSubmitDateOfBirthBody128 = z.strictObject({
	data: z.strictObject({ date_of_birth: z.string() }),
});
const args49 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputSubmitDateOfBirthBody128.optional(),
});
const inputInclude129 = z.literal([
	'billing_request',
	'creditor',
	'customer',
	'instalment_schedule',
	'mandate',
	'outbound_payment',
	'payer_authorisation',
	'payment',
	'payment_account_transaction',
	'payout',
	'refund',
	'scheme_identifier',
	'subscription',
]);
const inputResourceType130 = z.literal([
	'billing_requests',
	'creditors',
	'customers',
	'exports',
	'instalment_schedules',
	'mandates',
	'organisations',
	'outbound_payments',
	'payer_authorisations',
	'payments',
	'payment_account_transactions',
	'payouts',
	'refunds',
	'scheme_identifiers',
	'subscriptions',
]);
const responseCustomerNotificationsItem131 = z.object({
	deadline: z.string().nullish(),
	id: z.string().min(1),
	mandatory: z.boolean().nullish(),
	type: z.string().nullish(),
});
const responseScheme132 = z.literal([
	'ach',
	'autogiro',
	'bacs',
	'becs',
	'becs_nz',
	'betalingsservice',
	'faster_payments',
	'pad',
	'pay_to',
	'sepa_core',
	'sepa_cor1',
	'sepa_credit_transfer',
	'sepa_instant_credit_transfer',
]);
const responseDetails133 = z
	.object({
		bank_account_id: z.string().nullish(),
		cause: z.string().nullish(),
		currency: z.string().nullish(),
		description: z.string().nullish(),
		item_count: z.number().nullish(),
		not_retried_reason: z.string().nullish(),
		origin: z
			.literal(['bank', 'api', 'gocardless', 'customer', 'payer'])
			.nullish(),
		property: z.string().nullish(),
		reason_code: z.string().nullish(),
		scheme: responseScheme132.nullish(),
		will_attempt_retry: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseLinks134 = z
	.object({
		bank_authorisation: z.string().nullish(),
		billing_request: z.string().nullish(),
		billing_request_flow: z.string().nullish(),
		creditor: z.string().nullish(),
		customer: z.string().nullish(),
		customer_bank_account: z.string().nullish(),
		instalment_schedule: z.string().nullish(),
		mandate: z.string().nullish(),
		mandate_request: z.string().nullish(),
		mandate_request_mandate: z.string().nullish(),
		new_customer_bank_account: z.string().nullish(),
		new_mandate: z.string().nullish(),
		organisation: z.string().nullish(),
		outbound_payment: z.string().nullish(),
		parent_event: z.string().nullish(),
		payer_authorisation: z.string().nullish(),
		payment: z.string().nullish(),
		payment_account_transaction: z.string().nullish(),
		payment_request_payment: z.string().nullish(),
		payout: z.string().nullish(),
		previous_customer_bank_account: z.string().nullish(),
		refund: z.string().nullish(),
		scheme_identifier: z.string().nullish(),
		subscription: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseType135 = z.literal([
	'app',
	'user',
	'gc_team',
	'access_token',
	'billing_request',
	'billing_request_flow',
	'dropin',
	'hosted_payment_page',
]);
const responseSource136 = z
	.object({ name: z.string().nullish(), type: responseType135.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseEventsItem137 = z.object({
	action: z.string().nullish(),
	created_at: z.string().nullish(),
	customer_notifications: z
		.array(responseCustomerNotificationsItem131)
		.nullable()
		.nullish(),
	details: responseDetails133.nullish(),
	id: z.string().min(1),
	links: responseLinks134.nullish(),
	resource_metadata: z.record(z.string(), z.string()).nullish(),
	resource_type: inputResourceType130.nullish(),
	source: responseSource136.nullish(),
});
const responseListResult138 = z.object({
	events: z.array(responseEventsItem137),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args50 = z.strictObject({
	action: z.string().optional(),
	after: z.string().optional(),
	before: z.string().optional(),
	billing_request: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	creditor: z.string().optional(),
	export: z.string().optional(),
	include: inputInclude129.optional(),
	instalment_schedule: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
	mandate: z.string().optional(),
	outbound_payment: z.string().optional(),
	parent_event: z.string().optional(),
	payer_authorisation: z.string().optional(),
	payment: z.string().optional(),
	payment_account_transaction: z.string().optional(),
	payout: z.string().optional(),
	refund: z.string().optional(),
	resource_type: inputResourceType130.optional(),
	scheme_identifier: z.string().optional(),
	subscription: z.string().optional(),
});
const result51 = z.object({ events: responseEventsItem137 });
const responseFundsAvailability139 = z
	.object({ available: z.boolean().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const args52 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	amount: z.string().optional(),
});
const result52 = z.object({ funds_availability: responseFundsAvailability139 });
const inputInstalmentSchedules140 = z.strictObject({
	app_fee: z.number().optional(),
	currency: z.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD']),
	instalments: z.array(inputInstalmentsWithDatesItem23),
	links: z.strictObject({ mandate: z.string() }),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string(),
	payment_reference: z.string().optional(),
	retry_if_possible: z.boolean().optional(),
	total_amount: z.number(),
});
const inputCreateWithDatesBody141 = z.strictObject({
	instalment_schedules: inputInstalmentSchedules140,
});
const responseLinks142 = z.object({
	customer: z.string(),
	mandate: z.string(),
	payments: z.array(z.string()).nullish(),
});
const responseStatus143 = z.literal([
	'pending',
	'active',
	'creation_failed',
	'completed',
	'cancelled',
	'errored',
]);
const responseInstalmentSchedules144 = z.object({
	created_at: z.string().nullish(),
	currency: z
		.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
		.nullish(),
	id: z.string().min(1),
	links: responseLinks142.nullish(),
	name: z.string().nullish(),
	payment_errors: z.record(z.string(), z.string()).nullish(),
	status: responseStatus143.nullish(),
	total_amount: z.number().nullish(),
});
const responseCreateWithDatesResult145 = z.object({
	instalment_schedules: responseInstalmentSchedules144,
});
const args53 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateWithDatesBody141,
});
const inputInstalments146 = z.strictObject({
	amounts: z.array(z.number()),
	interval: z.number(),
	interval_unit: z.literal(['weekly', 'monthly', 'yearly']),
	start_date: z.string().nullable().optional(),
});
const inputInstalmentSchedules147 = z.strictObject({
	app_fee: z.number().optional(),
	currency: z.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD']),
	instalments: inputInstalments146,
	links: z.strictObject({ mandate: z.string() }),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string(),
	payment_reference: z.string().optional(),
	retry_if_possible: z.boolean().optional(),
	total_amount: z.number(),
});
const inputCreateWithScheduleBody148 = z.strictObject({
	instalment_schedules: inputInstalmentSchedules147,
});
const args54 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateWithScheduleBody148,
});
const responseListResult149 = z.object({
	instalment_schedules: z.array(responseInstalmentSchedules144),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args55 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	customer: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
	mandate: z.string().optional(),
	status: z.array(responseStatus143).optional(),
});
const args57 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ instalment_schedules: inputData70 }).optional(),
});
const responseLimits150 = z
	.object({
		daily: z.record(z.string(), z.string()).nullable().nullish(),
		single: z.record(z.string(), z.string()).nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseInstitutionsItem151 = z.object({
	country_code: z.string().nullish(),
	icon_url: z.string().nullish(),
	id: z.string().min(1),
	limits: responseLimits150.nullish(),
	logo_url: z.string().nullish(),
	name: z.string().nullish(),
	roles: z.array(z.string()).nullish(),
	status: z.literal(['enabled', 'disabled', 'temporarily_disabled']).nullish(),
});
const responseListResult152 = z.object({
	institutions: z.array(responseInstitutionsItem151),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args59 = z.strictObject({
	branch_code: z.string().optional(),
	country_code: z.string().optional(),
	feature: z.string().optional(),
	include_disabled: z.literal(['true', 'false']).optional(),
	scheme: z.string().optional(),
});
const args60 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	country_code: z.string().optional(),
	ids: z.array(z.string()).optional(),
	include_disabled: z.literal(['true', 'false']).optional(),
	search: z.string().optional(),
});
const inputAmendment153 = z.strictObject({
	original_creditor_id: z.string(),
	original_creditor_name: z.string(),
	original_mandate_reference: z.string(),
});
const inputBankAccount154 = z.strictObject({
	account_holder_name: z.string(),
	account_number: z.string().nullable().optional(),
	account_type: z.literal(['savings', 'checking']).optional(),
	bank_code: z.string().nullable().optional(),
	branch_code: z.string().nullable().optional(),
	country_code: z.string().nullable().optional(),
	iban: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
});
const inputCustomer155 = z.strictObject({
	address_line1: z.string().optional(),
	address_line2: z.string().nullable().optional(),
	address_line3: z.string().nullable().optional(),
	city: z.string().nullable().optional(),
	company_name: z.string().nullable().optional(),
	country_code: z.string().nullable().optional(),
	danish_identity_number: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	family_name: z.string().nullable().optional(),
	given_name: z.string().nullable().optional(),
	language: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	phone_number: z.string().nullable().optional(),
	postal_code: z.string().optional(),
	region: z.string().nullable().optional(),
	swedish_identity_number: z.string().nullable().optional(),
});
const inputMandate156 = z.strictObject({
	authorisation_source: z.literal(['web', 'telephone', 'paper']).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reference: z.string().nullable().optional(),
});
const inputMandateImportEntries157 = z.strictObject({
	amendment: inputAmendment153.optional(),
	bank_account: inputBankAccount154,
	customer: inputCustomer155,
	links: z.strictObject({ mandate_import: z.string() }),
	mandate: inputMandate156.optional(),
	record_identifier: z.string().optional(),
});
const inputCreateBody158 = z.strictObject({
	mandate_import_entries: inputMandateImportEntries157,
});
const responseLinks159 = z.object({
	customer: z.string().nullish(),
	customer_bank_account: z.string().nullish(),
	mandate: z.string().nullish(),
	mandate_import: z.string(),
});
const responseMandateImportEntries160 = z.object({
	created_at: z.string(),
	links: responseLinks159,
	mandate_reference: z.string().nullable(),
	processing_errors: z.record(z.string(), z.string()).nullable(),
	record_identifier: z.string().nullable(),
});
const responseCreateResult161 = z.object({
	mandate_import_entries: responseMandateImportEntries160,
});
const args61 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateBody158,
});
const responseListResult162 = z.object({
	mandate_import_entries: z.array(responseMandateImportEntries160),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args62 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
	mandate_import: z.string().optional(),
	status: z
		.literal(['successfully_processed', 'unsuccessfully_processed'])
		.optional(),
});
const inputMandateImports163 = z.strictObject({
	links: z.strictObject({ creditor: z.string().optional() }).optional(),
	scheme: responseAvailableDebitSchemesItem15,
});
const responseStatus164 = z.literal([
	'created',
	'submitted',
	'cancelled',
	'processing',
	'processed',
]);
const responseMandateImports165 = z.object({
	created_at: z.string(),
	id: z.string().min(1),
	links: responseLinks2,
	scheme: responseAvailableDebitSchemesItem15,
	status: responseStatus164,
});
const args63 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ mandate_imports: inputMandateImports163 }),
});
const result63 = z.object({ mandate_imports: responseMandateImports165 });
const inputLinks166 = z.strictObject({
	creditor: z.string().optional(),
	customer_bank_account: z.string(),
});
const inputMandates167 = z.strictObject({
	authorisation_source: z.literal(['web', 'telephone', 'paper']).optional(),
	links: inputLinks166,
	metadata: z.record(z.string(), z.string()).optional(),
	payer_ip_address: z.string().optional(),
	reference: z.string().optional(),
	scheme: z.string().optional(),
});
const responseConsentParameters168 = z
	.object({
		currency: z.string().nullish(),
		end_date: z.string().nullable().nullish(),
		fixed_amount_per_payment: z.number().nullable().nullish(),
		id: z.string().min(1),
		max_amount_per_payment: z.number().nullable().nullish(),
		max_amount_per_period: z.number().nullable().nullish(),
		max_payments_per_period: z.number().nullable().nullish(),
		period: z.literal(['day', 'week', 'month', 'year', 'flexible']).nullish(),
		period_alignment: z
			.literal(['calendar', 'consent', 'creation_date'])
			.nullish(),
		scheme: z.string().nullish(),
		start_date: z.string().nullish(),
	})
	.nullable();
const responseConsentType169 = z
	.literal(['one_off', 'single', 'recurring', 'standing', 'sporadic'])
	.nullable();
const responseLinks170 = z
	.object({
		creditor: z.string().nullish(),
		customer: z.string().nullish(),
		customer_bank_account: z.string().nullish(),
		new_mandate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseMandateType171 = z
	.literal([
		'bank_debit',
		'instant',
		'recurring',
		'vrp_commercial',
		'vrp_sweeping',
	])
	.nullable();
const responseStatus172 = z.literal([
	'pending_customer_approval',
	'pending_submission',
	'submitted',
	'active',
	'failed',
	'cancelled',
	'expired',
	'consumed',
	'blocked',
	'suspended_by_payer',
]);
const responseMandates173 = z.object({
	authorisation_source: z.literal(['web', 'telephone', 'paper']).nullish(),
	consent_parameters: responseConsentParameters168.nullish(),
	consent_type: responseConsentType169.nullish(),
	created_at: z.string().nullish(),
	funds_settlement: z.literal(['managed', 'direct']).nullish(),
	id: z.string().min(1),
	links: responseLinks170.nullish(),
	mandate_type: responseMandateType171.nullish(),
	next_possible_charge_date: z.string().nullable().nullish(),
	next_possible_standard_ach_charge_date: z.string().nullable().nullish(),
	payments_require_approval: z.boolean().nullish(),
	reference: z.string().nullable().nullish(),
	scheme: z.string().nullable().nullish(),
	status: responseStatus172.nullish(),
	verified_at: z.string().nullable().nullish(),
});
const args67 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ mandates: inputMandates167 }),
});
const result67 = z.object({ mandates: responseMandates173 });
const inputMandateType174 = z.literal([
	'bank_debit',
	'instant',
	'recurring',
	'vrp_commercial',
	'vrp_sweeping',
]);
const responseListResult175 = z.object({
	mandates: z.array(responseMandates173),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args68 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	creditor: z.string().optional(),
	customer: z.string().optional(),
	customer_bank_account: z.string().optional(),
	include: z.array(z.string()).optional(),
	limit: z.int().min(1).max(500).optional(),
	mandate_type: inputMandateType174.optional(),
	reference: z.string().optional(),
	scheme: z.array(z.string()).optional(),
	status: z.array(responseStatus172).optional(),
});
const args70 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ mandates: inputData70 }).optional(),
});
const responseLinks176 = z
	.object({
		creator_user: z.string().nullish(),
		creditor: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseNegativeBalanceLimitsItem177 = z.object({
	balance_limit: z.number(),
	created_at: z.string(),
	currency: z.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD']),
	id: z.string().min(1),
	links: responseLinks176,
});
const responseListResult178 = z.object({
	negative_balance_limits: z.array(responseNegativeBalanceLimitsItem177),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args73 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	creditor: z.string().optional(),
	currency: z
		.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
		.optional(),
	limit: z.int().min(1).max(500).optional(),
});
const responseLinks179 = z
	.object({
		outbound_payment: z.string().nullable().nullish(),
		outbound_payment_import: z.string().nullish(),
		recipient_bank_account: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOutboundPayment180 = z
	.object({
		amount: z.array(z.string()).nullish(),
		recipient_bank_account: z.array(z.string()).nullish(),
		reference: z.array(z.string()).nullish(),
		scheme: z.literal(['faster_payments', 'bacs']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseValidationErrors181 = z
	.object({ outbound_payment: responseOutboundPayment180.nullish() })
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseVerificationResult182 = z
	.literal(['full_match', 'partial_match', 'no_match', 'unable_to_match'])
	.nullable();
const responseOutboundPaymentImportEntriesItem183 = z.object({
	amount: z.number().nullable().nullish(),
	created_at: z.string().nullish(),
	id: z.string().min(1),
	links: responseLinks179.nullish(),
	processed_at: z.string().nullable().nullish(),
	reference: z.string().nullable().nullish(),
	scheme: z.literal(['faster_payments', 'bacs']).nullish(),
	validation_errors: responseValidationErrors181.nullish(),
	verification_result: responseVerificationResult182.nullish(),
});
const responseListResult184 = z.object({
	outbound_payment_import_entries: z.array(
		responseOutboundPaymentImportEntriesItem183,
	),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args74 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
	outbound_payment_import: z.string().optional(),
});
const inputStatus185 = z.literal([
	'created',
	'validating',
	'valid',
	'invalid',
	'processing',
	'processed',
	'cancelled',
]);
const responseEntryCounts186 = z
	.object({
		failed_to_process: z.number().nullish(),
		invalid: z.number().nullish(),
		processed: z.number().nullish(),
		total: z.number().nullish(),
		valid: z.number().nullish(),
		verified: z.number().nullish(),
		verified_with_full_match: z.number().nullish(),
		verified_with_no_match: z.number().nullish(),
		verified_with_partial_match: z.number().nullish(),
		verified_with_unable_to_match: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOutboundPaymentImportsItem187 = z.object({
	amount_sum: z.number().nullish(),
	created_at: z.string().nullish(),
	currency: z.literal(['GBP']).nullish(),
	entry_counts: responseEntryCounts186.nullish(),
	id: z.string().min(1),
	links: responseLinks2.nullish(),
	status: inputStatus185.nullish(),
});
const responseListResult188 = z.object({
	outbound_payment_imports: z.array(responseOutboundPaymentImportsItem187),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args75 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	limit: z.int().min(1).max(500).optional(),
	status: inputStatus185.optional(),
});
const responseFindResult189 = z.object({
	outbound_payment_imports: responseOutboundPaymentImportsItem187,
});
const inputLinks190 = z.strictObject({
	creditor: z.string().optional(),
	outbound_payment_import: z.string().optional(),
	recipient_bank_account: z.string(),
});
const inputOutboundPayments191 = z.strictObject({
	amount: z.number(),
	description: z.string().optional(),
	execution_date: z.string().optional(),
	links: inputLinks190,
	metadata: z.record(z.string(), z.string()).optional(),
	reference: z.string().optional(),
	scheme: z.literal(['faster_payments', 'bacs']),
});
const responseLinks192 = z
	.object({
		creditor: z.string().nullish(),
		customer: z.string().nullish(),
		outbound_payment_import: z.string().nullish(),
		recipient_bank_account: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus193 = z.literal([
	'verifying',
	'pending_approval',
	'scheduled',
	'executing',
	'executed',
	'cancelled',
	'failed',
]);
const responseRecipientBankAccountHolderVerification194 = z
	.object({
		result: responseResult8.nullish(),
		type: z.literal(['confirmation_of_payee']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseVerifications195 = z
	.object({
		recipient_bank_account_holder_verification:
			responseRecipientBankAccountHolderVerification194.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
const responseOutboundPayments196 = z.object({
	amount: z.number().nullish(),
	created_at: z.string().nullish(),
	currency: z.literal(['GBP']).nullish(),
	description: z.string().nullish(),
	execution_date: z.string().nullish(),
	id: z.string().min(1),
	is_withdrawal: z.boolean().nullish(),
	links: responseLinks192.nullish(),
	reference: z.string().nullish(),
	scheme: z.literal(['faster_payments', 'bacs']).nullish(),
	status: responseStatus193.nullish(),
	verifications: responseVerifications195.nullish(),
});
const args77 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ outbound_payments: inputOutboundPayments191 }),
});
const result77 = z.object({ outbound_payments: responseOutboundPayments196 });
const responseListResult197 = z.object({
	outbound_payments: z.array(responseOutboundPayments196),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args78 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_from: z.string().optional(),
	created_to: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
	status: responseStatus193.optional(),
});
const inputData198 = z.strictObject({
	amount: z.number(),
	description: z.string().optional(),
	execution_date: z.string().optional(),
	links: z.strictObject({ creditor: z.string().optional() }).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	reference: z.string().optional(),
	scheme: z.literal(['faster_payments', 'bacs']),
});
const args79 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData198 }).optional(),
});
const args83 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ outbound_payments: inputData70 }).optional(),
});
const args84 = z.strictObject({});
const responseBankAccount199 = z
	.object({
		account_number_suffix: z.string().nullable().nullish(),
		account_type: z.literal(['savings', 'checking']).nullish(),
		bank_name: z.string().nullable().nullish(),
		country_code: z.string().nullable().nullish(),
		currency: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCustomer200 = z
	.object({
		company_name: z.string().nullable().nullish(),
		country_code: z.string().nullable().nullish(),
		danish_identity_number: z.string().nullable().nullish(),
		locale: z.string().nullable().nullish(),
		region: z.string().nullable().nullish(),
		swedish_identity_number: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseIncompleteFieldsItem201 = z
	.object({
		field: z.string().nullish(),
		message: z.string().nullish(),
		request_pointer: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseLinks202 = z
	.object({
		bank_account: z.string().nullish(),
		customer: z.string().nullish(),
		mandate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseMandate203 = z
	.object({
		payer_ip_address: z.string().nullable().nullish(),
		reference: z.string().nullable().nullish(),
		scheme: responseAvailableDebitSchemesItem15.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus204 = z.literal([
	'created',
	'submitted',
	'confirmed',
	'completed',
	'failed',
]);
const responsePayerAuthorisations205 = z.object({
	bank_account: responseBankAccount199,
	created_at: z.string().nullable(),
	customer: responseCustomer200,
	id: z.string().min(1),
	incomplete_fields: z.array(responseIncompleteFieldsItem201),
	links: responseLinks202,
	mandate: responseMandate203,
	status: responseStatus204,
});
const responseFindResult206 = z.object({
	payer_authorisations: responsePayerAuthorisations205,
});
const inputBankAccount207 = z.strictObject({
	account_holder_name: z.string().optional(),
	account_number: z.string().nullable().optional(),
	account_number_ending: z.string().nullable().optional(),
	account_number_suffix: z.string().nullable().optional(),
	account_type: z.literal(['savings', 'checking']).optional(),
	bank_code: z.string().nullable().optional(),
	bank_name: z.string().nullable().optional(),
	branch_code: z.string().nullable().optional(),
	country_code: z.string().nullable().optional(),
	currency: z.string().nullable().optional(),
	iban: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
});
const inputCustomer208 = z.strictObject({
	address_line1: z.string().nullable().optional(),
	address_line2: z.string().nullable().optional(),
	address_line3: z.string().nullable().optional(),
	city: z.string().nullable().optional(),
	company_name: z.string().nullable().optional(),
	country_code: z.string().nullable().optional(),
	danish_identity_number: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	family_name: z.string().nullable().optional(),
	given_name: z.string().nullable().optional(),
	locale: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	postal_code: z.string().nullable().optional(),
	region: z.string().nullable().optional(),
	swedish_identity_number: z.string().nullable().optional(),
});
const inputMandate209 = z.strictObject({
	metadata: z.record(z.string(), z.string()).optional(),
	payer_ip_address: z.string().nullable().optional(),
	reference: z.string().nullable().optional(),
	scheme: responseAvailableDebitSchemesItem15.optional(),
});
const inputPayerAuthorisations210 = z.strictObject({
	bank_account: inputBankAccount207,
	customer: inputCustomer208,
	mandate: inputMandate209,
});
const inputUpdateBody211 = z.strictObject({
	payer_authorisations: inputPayerAuthorisations210,
});
const args86 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody211.optional(),
});
const args87 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputUpdateBody211,
});
const responsePaymentAccounts212 = z.object({
	account_balance: z.number().nullish(),
	bank_name: z.string().nullable().nullish(),
	currency: z.string().nullable().nullish(),
	id: z.string().min(1),
	links: responseLinks2.nullish(),
});
const result90 = z.object({ payment_accounts: responsePaymentAccounts212 });
const responseListResult213 = z.object({
	payment_accounts: z.array(responsePaymentAccounts212),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args91 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
});
const responseLinks214 = z
	.object({
		outbound_payment: z.string().nullish(),
		payment_bank_account: z.string().nullish(),
		payout: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentAccountTransactions215 = z.object({
	amount: z.number().nullish(),
	balance_after_transaction: z.number().nullish(),
	counterparty_name: z.string().nullish(),
	currency: z.literal(['GBP']).nullish(),
	description: z.string().nullish(),
	direction: z.literal(['credit', 'debit']).nullish(),
	id: z.string().min(1),
	links: responseLinks214.nullish(),
	reference: z.string().nullish(),
	value_date: z.string().nullish(),
});
const responseFindResult216 = z.object({
	payment_account_transactions: responsePaymentAccountTransactions215,
});
const responseListResult217 = z.object({
	payment_account_transactions: z.array(responsePaymentAccountTransactions215),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args93 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	after: z.string().optional(),
	before: z.string().optional(),
	direction: z.literal(['credit', 'debit']).optional(),
	limit: z.int().min(1).max(500).optional(),
	value_date_from: z.string().optional(),
	value_date_to: z.string().optional(),
});
const inputPayments218 = z.strictObject({
	amount: z.number(),
	app_fee: z.number().optional(),
	charge_date: z.string().optional(),
	currency: z.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD']),
	description: z.string().optional(),
	faster_ach: z.boolean().optional(),
	links: z.strictObject({ mandate: z.string() }),
	metadata: z.record(z.string(), z.string()).optional(),
	psu_interaction_type: z.literal(['in_session', 'off_session']).optional(),
	reference: z.string().optional(),
	retry_if_possible: z.boolean().optional(),
});
const responseFx219 = z
	.object({
		estimated_exchange_rate: z.string().nullable().nullish(),
		exchange_rate: z.string().nullable().nullish(),
		fx_amount: z.number().nullable().nullish(),
		fx_currency: z
			.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseLinks220 = z
	.object({
		creditor: z.string().nullish(),
		instalment_schedule: z.string().nullish(),
		mandate: z.string().nullish(),
		payout: z.string().nullish(),
		subscription: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus221 = z.literal([
	'pending_customer_approval',
	'pending_submission',
	'submitted',
	'confirmed',
	'paid_out',
	'cancelled',
	'customer_approval_denied',
	'failed',
	'charged_back',
]);
const responsePayments222 = z.object({
	amount: z.number(),
	amount_refunded: z.number(),
	app_fee: z.number().nullable().nullish(),
	charge_date: z.string().nullable(),
	created_at: z.string(),
	currency: z.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD']),
	description: z.string().nullable(),
	faster_ach: z.boolean().nullable().nullish(),
	fx: responseFx219,
	id: z.string().min(1),
	links: responseLinks220,
	reference: z.string().nullable(),
	retry_if_possible: z.boolean(),
	scheme: z.string().nullable(),
	status: responseStatus221,
});
const args94 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ payments: inputPayments218 }),
});
const result94 = z.object({ payments: responsePayments222 });
const responseListResult223 = z.object({
	payments: z.array(responsePayments222),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args95 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	charge_date: inputCreatedAt95.optional(),
	created_at: inputCreatedAt95.optional(),
	creditor: z.string().optional(),
	currency: z
		.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
		.optional(),
	customer: z.string().optional(),
	include: z.array(z.literal(['customer', 'mandate'])).optional(),
	limit: z.int().min(1).max(500).optional(),
	mandate: z.string().optional(),
	scheme: z.string().optional(),
	sort_direction: z.literal(['asc', 'desc']).optional(),
	sort_field: z.literal(['charge_date', 'amount']).optional(),
	status: responseStatus221.optional(),
	subscription: z.string().optional(),
});
const inputPayments224 = z.strictObject({
	metadata: z.record(z.string(), z.string()).optional(),
	retry_if_possible: z.boolean().optional(),
});
const args97 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ payments: inputPayments224 }).optional(),
});
const inputData225 = z.strictObject({
	charge_date: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
});
const args99 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData225 }).optional(),
});
const responseLinks226 = z
	.object({
		mandate: z.string().nullish(),
		payment: z.string().nullish(),
		refund: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTaxesItem227 = z
	.object({
		amount: z.string().nullish(),
		currency: z
			.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
			.nullish(),
		destination_amount: z.string().nullable().nullish(),
		destination_currency: z.string().nullish(),
		exchange_rate: z.string().nullable().nullish(),
		tax_rate_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseType228 = z.literal([
	'payment_paid_out',
	'payment_failed',
	'payment_charged_back',
	'payment_refunded',
	'refund',
	'gocardless_fee',
	'app_fee',
	'revenue_share',
	'surcharge_fee',
	'refund_funds_returned',
]);
const responsePayoutItemsItem229 = z.object({
	amount: z.string(),
	links: responseLinks226,
	taxes: z.array(responseTaxesItem227),
	type: responseType228,
});
const responseListResult230 = z.object({
	payout_items: z.array(responsePayoutItemsItem229),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args100 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	include_2020_tax_cutover: z.literal(['true', 'false']).optional(),
	limit: z.int().min(1).max(500).optional(),
	payout: z.string().optional(),
});
const responseLinks231 = z
	.object({
		creditor: z.string().nullish(),
		creditor_bank_account: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePayoutsItem232 = z.object({
	amount: z.number(),
	arrival_date: z.string().nullable(),
	created_at: z.string(),
	currency: z.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD']),
	deducted_fees: z.number(),
	fx: responseFx219,
	id: z.string().min(1),
	links: responseLinks231,
	payout_type: z.literal(['merchant', 'partner']),
	reference: z.string(),
	status: z.literal(['pending', 'paid', 'bounced']),
	tax_currency: z.string().nullable(),
});
const responseListResult233 = z.object({
	payouts: z.array(responsePayoutsItem232),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args101 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	creditor: z.string().optional(),
	creditor_bank_account: z.string().optional(),
	currency: z
		.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD'])
		.optional(),
	limit: z.int().min(1).max(500).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	payout_type: z.literal(['merchant', 'partner']).optional(),
	reference: z.string().optional(),
	status: z.literal(['pending', 'paid', 'bounced']).optional(),
});
const result102 = z.object({ payouts: responsePayoutsItem232 });
const args103 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ payouts: inputData70 }).optional(),
});
const responseLinks234 = z
	.object({
		billing_request: z.string().nullish(),
		creditor: z.string().nullish(),
		customer: z.string().nullish(),
		customer_bank_account: z.string().nullish(),
		mandate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseScheme235 = z.literal([
	'ach',
	'autogiro',
	'bacs',
	'becs',
	'becs_nz',
	'betalingsservice',
	'pad',
	'sepa_core',
]);
const responseRedirectFlows236 = z.object({
	confirmation_url: z.string().nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullable().nullish(),
	id: z.string().min(1),
	links: responseLinks234.nullish(),
	mandate_reference: z.string().nullish(),
	scheme: responseScheme235.nullish(),
	success_redirect_url: z.string().nullish(),
});
const result104 = z.object({ redirect_flows: responseRedirectFlows236 });
const inputCompleteBody237 = z.strictObject({
	data: z.strictObject({ session_token: z.string() }),
});
const args105 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCompleteBody237.optional(),
});
const inputLinks238 = z.strictObject({
	mandate: z.string().optional(),
	payment: z.string().optional(),
});
const inputRefunds239 = z.strictObject({
	amount: z.number(),
	links: inputLinks238,
	metadata: z.record(z.string(), z.string()).optional(),
	reference: z.string().optional(),
	total_amount_confirmation: z.number().optional(),
});
const responseLinks240 = z
	.object({ mandate: z.string().nullish(), payment: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus241 = z.literal([
	'created',
	'pending_submission',
	'submitted',
	'paid',
	'cancelled',
	'bounced',
	'funds_returned',
]);
const responseRefunds242 = z.object({
	amount: z.number(),
	created_at: z.string(),
	currency: z.string(),
	fx: responseFx219,
	id: z.string().min(1),
	links: responseLinks240,
	reference: z.string().nullable(),
	status: responseStatus241,
});
const args106 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ refunds: inputRefunds239 }),
});
const result106 = z.object({ refunds: responseRefunds242 });
const responseListResult243 = z.object({
	refunds: z.array(responseRefunds242),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args107 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	limit: z.int().min(1).max(500).optional(),
	mandate: z.string().optional(),
	payment: z.string().optional(),
	refund_type: z.literal(['mandate', 'payment']).optional(),
});
const args109 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ refunds: inputData70 }).optional(),
});
const inputSchemeIdentifiers244 = z.strictObject({
	links: z.strictObject({ creditor: z.string().optional() }).optional(),
	name: z.string(),
	scheme: responseScheme107,
});
const responseSchemeIdentifiers245 = z.object({
	can_specify_mandate_reference: z.boolean(),
	country_code: z.string().nullable(),
	created_at: z.string(),
	currency: z.literal(['AUD', 'CAD', 'DKK', 'EUR', 'GBP', 'NZD', 'SEK', 'USD']),
	id: z.string().min(1),
	minimum_advance_notice: z.number(),
	name: z.string(),
	reference: z.string().nullable(),
	region: z.string().nullable(),
	scheme: responseScheme107,
	status: z.literal(['pending', 'active']),
});
const args110 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ scheme_identifiers: inputSchemeIdentifiers244 }),
});
const result110 = z.object({
	scheme_identifiers: responseSchemeIdentifiers245,
});
const responseListResult246 = z.object({
	scheme_identifiers: z.array(responseSchemeIdentifiers245),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const inputSubscriptions247 = z.strictObject({
	amount: z.number(),
	app_fee: z.number().optional(),
	count: z.number().optional(),
	currency: z.string(),
	day_of_month: z.number().optional(),
	end_date: z.string().optional(),
	interval: z.number().optional(),
	interval_unit: z.literal(['weekly', 'monthly', 'yearly']),
	links: z.strictObject({ mandate: z.string() }),
	metadata: z.record(z.string(), z.string()).optional(),
	month: inputMonth33.optional(),
	name: z.string().optional(),
	payment_reference: z.string().optional(),
	retry_if_possible: z.boolean().optional(),
	start_date: z.string().optional(),
});
const responseStatus248 = z.literal([
	'pending_customer_approval',
	'customer_approval_denied',
	'active',
	'finished',
	'cancelled',
	'paused',
]);
const responseUpcomingPaymentsItem249 = z
	.object({ amount: z.number().nullish(), charge_date: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubscriptions250 = z.object({
	amount: z.number().nullish(),
	app_fee: z.number().nullable().nullish(),
	count: z.number().nullable().nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	day_of_month: z.number().nullable().nullish(),
	earliest_charge_date_after_resume: z.string().nullable().nullish(),
	end_date: z.string().nullable().nullish(),
	id: z.string().min(1),
	interval: z.number().nullish(),
	interval_unit: z.literal(['weekly', 'monthly', 'yearly']).nullish(),
	links: responseLinks50.nullish(),
	month: inputMonth33.nullish(),
	name: z.string().nullable().nullish(),
	parent_plan_paused: z.boolean().nullish(),
	payment_reference: z.string().nullable().nullish(),
	retry_if_possible: z.boolean().nullish(),
	start_date: z.string().nullable().nullish(),
	status: responseStatus248.nullish(),
	upcoming_payments: z.array(responseUpcomingPaymentsItem249).nullish(),
});
const args113 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ subscriptions: inputSubscriptions247 }),
});
const result113 = z.object({ subscriptions: responseSubscriptions250 });
const responseListResult251 = z.object({
	subscriptions: z.array(responseSubscriptions250),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args114 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	customer: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
	mandate: z.string().optional(),
	status: z.array(responseStatus248).optional(),
});
const inputSubscriptions252 = z.strictObject({
	amount: z.number().optional(),
	app_fee: z.number().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	name: z.string().optional(),
	payment_reference: z.string().optional(),
	retry_if_possible: z.boolean().optional(),
});
const args116 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ subscriptions: inputSubscriptions252 }).optional(),
});
const inputData253 = z.strictObject({
	metadata: z.record(z.string(), z.string()).optional(),
	pause_cycles: z.number().optional(),
});
const args117 = z.strictObject({
	identity: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: z.strictObject({ data: inputData253 }).optional(),
});
const responseTaxRatesItem254 = z.object({
	end_date: z.string().nullable(),
	id: z.string().min(1),
	jurisdiction: z.string(),
	percentage: z.string(),
	start_date: z.string(),
	type: z.string(),
});
const responseListResult255 = z.object({
	tax_rates: z.array(responseTaxRatesItem254),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args120 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	jurisdiction: z.string().optional(),
	limit: z.int().min(1).max(500).optional(),
});
const result121 = z.object({ tax_rates: responseTaxRatesItem254 });
const responseLinks256 = z
	.object({
		customer_bank_account: z.string().nullish(),
		mandate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTransferredMandates257 = z
	.object({
		encrypted_customer_bank_details: z.string().nullish(),
		encrypted_decryption_key: z.string().nullish(),
		links: responseLinks256.nullish(),
		public_key_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTransferredMandatesResult258 = z.object({
	transferred_mandates: responseTransferredMandates257,
});
const inputDirectorsItem259 = z.strictObject({
	city: z.string(),
	country_code: z.string(),
	date_of_birth: z.string(),
	family_name: z.string(),
	given_name: z.string(),
	postal_code: z.string(),
	street: z.string(),
});
const inputVerificationDetails260 = z.strictObject({
	address_line1: z.string(),
	address_line2: z.string().optional(),
	address_line3: z.string().optional(),
	city: z.string(),
	company_number: z.string(),
	description: z.string(),
	directors: z.array(inputDirectorsItem259),
	links: z.strictObject({ creditor: z.string() }),
	name: z.string(),
	postal_code: z.string(),
});
const inputCreateBody261 = z.strictObject({
	verification_details: inputVerificationDetails260,
});
const responseDirectorsItem262 = z.object({
	country_code: z.string(),
	date_of_birth: z.string(),
	street: z.string(),
});
const responseVerificationDetails263 = z.object({
	company_number: z.string(),
	country_code: z.string(),
	description: z.string(),
	directors: z.array(responseDirectorsItem262),
	links: responseLinks2,
	name: z.string(),
	region: z.string().nullable(),
});
const responseCreateResult264 = z.object({
	verification_details: responseVerificationDetails263,
});
const args123 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value))),
	body: inputCreateBody261,
});
const responseListResult265 = z.object({
	verification_details: z.array(responseVerificationDetails263),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const responseWebhooksItem266 = z.object({
	created_at: z.string().nullish(),
	id: z.string().min(1),
	is_test: z.boolean().nullish(),
	response_body_truncated: z.boolean().nullable().nullish(),
	response_code: z.number().nullable().nullish(),
	response_headers_content_truncated: z.boolean().nullable().nullish(),
	response_headers_count_truncated: z.boolean().nullable().nullish(),
	successful: z.boolean().nullish(),
});
const responseListResult267 = z.object({
	webhooks: z.array(responseWebhooksItem266),
	meta: z.object({ limit: z.number(), cursors: responseCursors4 }),
});
const args125 = z.strictObject({
	after: z.string().optional(),
	before: z.string().optional(),
	created_at: inputCreatedAt95.optional(),
	is_test: z.boolean().optional(),
	limit: z.int().min(1).max(500).optional(),
	successful: z.boolean().optional(),
});
const result126 = z.object({ webhooks: responseWebhooksItem266 });
const operations: {
	'balance.list': ReturnType<
		typeof operation<typeof args0, typeof responseListResult5>
	>;
	'bankAccountHolderVerification.create': ReturnType<
		typeof operation<typeof args1, typeof responseCreateResult10>
	>;
	'bankAccountHolderVerification.find': ReturnType<
		typeof operation<typeof args2, typeof responseCreateResult10>
	>;
	'bankAuthorisation.find': ReturnType<
		typeof operation<typeof args2, typeof result3>
	>;
	'bankDetailsLookup.create': ReturnType<
		typeof operation<typeof args4, typeof result4>
	>;
	'billingRequestFlow.initialise': ReturnType<
		typeof operation<typeof args5, typeof responseInitialiseResult21>
	>;
	'billingRequest.create': ReturnType<
		typeof operation<typeof args6, typeof result6>
	>;
	'billingRequest.list': ReturnType<
		typeof operation<typeof args7, typeof responseListResult64>
	>;
	'billingRequest.collectCustomerDetails': ReturnType<
		typeof operation<typeof args8, typeof result6>
	>;
	'billingRequest.collectBankAccount': ReturnType<
		typeof operation<typeof args9, typeof result6>
	>;
	'billingRequest.confirmPayerDetails': ReturnType<
		typeof operation<typeof args10, typeof result6>
	>;
	'billingRequest.fulfil': ReturnType<
		typeof operation<typeof args11, typeof result6>
	>;
	'billingRequest.cancel': ReturnType<
		typeof operation<typeof args11, typeof result6>
	>;
	'billingRequest.find': ReturnType<
		typeof operation<typeof args2, typeof result6>
	>;
	'billingRequest.notify': ReturnType<
		typeof operation<typeof args14, typeof result6>
	>;
	'billingRequest.fallback': ReturnType<
		typeof operation<typeof args5, typeof result6>
	>;
	'billingRequest.chooseCurrency': ReturnType<
		typeof operation<typeof args16, typeof result6>
	>;
	'billingRequest.selectInstitution': ReturnType<
		typeof operation<typeof args17, typeof result6>
	>;
	'billingRequestTemplate.list': ReturnType<
		typeof operation<typeof args18, typeof responseListResult76>
	>;
	'billingRequestTemplate.create': ReturnType<
		typeof operation<typeof args19, typeof responseCreateResult80>
	>;
	'billingRequestTemplate.find': ReturnType<
		typeof operation<typeof args2, typeof responseCreateResult80>
	>;
	'billingRequestTemplate.update': ReturnType<
		typeof operation<typeof args21, typeof responseCreateResult80>
	>;
	'billingRequestWithAction.createWithActions': ReturnType<
		typeof operation<typeof args22, typeof responseCreateWithActionsResult91>
	>;
	'block.create': ReturnType<typeof operation<typeof args23, typeof result23>>;
	'block.list': ReturnType<
		typeof operation<typeof args24, typeof responseListResult96>
	>;
	'block.find': ReturnType<typeof operation<typeof args2, typeof result23>>;
	'block.disable': ReturnType<typeof operation<typeof args5, typeof result23>>;
	'block.enable': ReturnType<typeof operation<typeof args5, typeof result23>>;
	'block.block_by_ref': ReturnType<
		typeof operation<typeof args28, typeof responseListResult96>
	>;
	'creditorBankAccount.create': ReturnType<
		typeof operation<typeof args29, typeof responseCreateResult102>
	>;
	'creditorBankAccount.list': ReturnType<
		typeof operation<typeof args30, typeof responseListResult103>
	>;
	'creditorBankAccount.find': ReturnType<
		typeof operation<typeof args2, typeof responseCreateResult102>
	>;
	'creditorBankAccount.disable': ReturnType<
		typeof operation<typeof args5, typeof responseCreateResult102>
	>;
	'creditor.create': ReturnType<
		typeof operation<typeof args33, typeof result33>
	>;
	'creditor.list': ReturnType<
		typeof operation<typeof args34, typeof responseListResult110>
	>;
	'creditor.find': ReturnType<typeof operation<typeof args2, typeof result33>>;
	'creditor.update': ReturnType<
		typeof operation<typeof args36, typeof result33>
	>;
	'currencyExchangeRate.list': ReturnType<
		typeof operation<typeof args37, typeof responseListResult114>
	>;
	'customerBankAccount.create': ReturnType<
		typeof operation<typeof args38, typeof responseCreateResult119>
	>;
	'customerBankAccount.list': ReturnType<
		typeof operation<typeof args39, typeof responseListResult120>
	>;
	'customerBankAccount.find': ReturnType<
		typeof operation<typeof args2, typeof responseCreateResult119>
	>;
	'customerBankAccount.update': ReturnType<
		typeof operation<typeof args41, typeof responseCreateResult119>
	>;
	'customerBankAccount.disable': ReturnType<
		typeof operation<typeof args5, typeof responseCreateResult119>
	>;
	'customerNotification.handle': ReturnType<
		typeof operation<typeof args5, typeof responseHandleResult124>
	>;
	'customer.create': ReturnType<
		typeof operation<typeof args44, typeof result44>
	>;
	'customer.list': ReturnType<
		typeof operation<typeof args45, typeof responseListResult127>
	>;
	'customer.find': ReturnType<typeof operation<typeof args2, typeof result44>>;
	'customer.update': ReturnType<
		typeof operation<typeof args47, typeof result44>
	>;
	'customer.remove': ReturnType<
		typeof operation<typeof args2, typeof result44>
	>;
	'customer.submitDateOfBirth': ReturnType<
		typeof operation<typeof args49, typeof result44>
	>;
	'event.list': ReturnType<
		typeof operation<typeof args50, typeof responseListResult138>
	>;
	'event.find': ReturnType<typeof operation<typeof args2, typeof result51>>;
	'fundsAvailability.check': ReturnType<
		typeof operation<typeof args52, typeof result52>
	>;
	'instalmentSchedule.createWithDates': ReturnType<
		typeof operation<typeof args53, typeof responseCreateWithDatesResult145>
	>;
	'instalmentSchedule.createWithSchedule': ReturnType<
		typeof operation<typeof args54, typeof responseCreateWithDatesResult145>
	>;
	'instalmentSchedule.list': ReturnType<
		typeof operation<typeof args55, typeof responseListResult149>
	>;
	'instalmentSchedule.find': ReturnType<
		typeof operation<typeof args2, typeof responseCreateWithDatesResult145>
	>;
	'instalmentSchedule.update': ReturnType<
		typeof operation<typeof args57, typeof responseCreateWithDatesResult145>
	>;
	'instalmentSchedule.cancel': ReturnType<
		typeof operation<typeof args5, typeof responseCreateWithDatesResult145>
	>;
	'institution.list': ReturnType<
		typeof operation<typeof args59, typeof responseListResult152>
	>;
	'institution.list_for_billing_request': ReturnType<
		typeof operation<typeof args60, typeof responseListResult152>
	>;
	'mandateImportEntry.create': ReturnType<
		typeof operation<typeof args61, typeof responseCreateResult161>
	>;
	'mandateImportEntry.list': ReturnType<
		typeof operation<typeof args62, typeof responseListResult162>
	>;
	'mandateImport.create': ReturnType<
		typeof operation<typeof args63, typeof result63>
	>;
	'mandateImport.find': ReturnType<
		typeof operation<typeof args2, typeof result63>
	>;
	'mandateImport.submit': ReturnType<
		typeof operation<typeof args5, typeof result63>
	>;
	'mandateImport.cancel': ReturnType<
		typeof operation<typeof args5, typeof result63>
	>;
	'mandate.create': ReturnType<
		typeof operation<typeof args67, typeof result67>
	>;
	'mandate.list': ReturnType<
		typeof operation<typeof args68, typeof responseListResult175>
	>;
	'mandate.find': ReturnType<typeof operation<typeof args2, typeof result67>>;
	'mandate.update': ReturnType<
		typeof operation<typeof args70, typeof result67>
	>;
	'mandate.cancel': ReturnType<
		typeof operation<typeof args11, typeof result67>
	>;
	'mandate.reinstate': ReturnType<
		typeof operation<typeof args11, typeof result67>
	>;
	'negativeBalanceLimit.list': ReturnType<
		typeof operation<typeof args73, typeof responseListResult178>
	>;
	'outboundPaymentImportEntry.list': ReturnType<
		typeof operation<typeof args74, typeof responseListResult184>
	>;
	'outboundPaymentImport.list': ReturnType<
		typeof operation<typeof args75, typeof responseListResult188>
	>;
	'outboundPaymentImport.find': ReturnType<
		typeof operation<typeof args2, typeof responseFindResult189>
	>;
	'outboundPayment.create': ReturnType<
		typeof operation<typeof args77, typeof result77>
	>;
	'outboundPayment.list': ReturnType<
		typeof operation<typeof args78, typeof responseListResult197>
	>;
	'outboundPayment.withdraw': ReturnType<
		typeof operation<typeof args79, typeof result77>
	>;
	'outboundPayment.cancel': ReturnType<
		typeof operation<typeof args11, typeof result77>
	>;
	'outboundPayment.approve': ReturnType<
		typeof operation<typeof args5, typeof result77>
	>;
	'outboundPayment.find': ReturnType<
		typeof operation<typeof args2, typeof result77>
	>;
	'outboundPayment.update': ReturnType<
		typeof operation<typeof args83, typeof result77>
	>;
	'outboundPayment.stats': ReturnType<
		typeof operation<typeof args84, typeof result77>
	>;
	'payerAuthorisation.find': ReturnType<
		typeof operation<typeof args2, typeof responseFindResult206>
	>;
	'payerAuthorisation.update': ReturnType<
		typeof operation<typeof args86, typeof responseFindResult206>
	>;
	'payerAuthorisation.create': ReturnType<
		typeof operation<typeof args87, typeof responseFindResult206>
	>;
	'payerAuthorisation.submit': ReturnType<
		typeof operation<typeof args5, typeof responseFindResult206>
	>;
	'payerAuthorisation.confirm': ReturnType<
		typeof operation<typeof args5, typeof responseFindResult206>
	>;
	'paymentAccount.find': ReturnType<
		typeof operation<typeof args2, typeof result90>
	>;
	'paymentAccount.list': ReturnType<
		typeof operation<typeof args91, typeof responseListResult213>
	>;
	'paymentAccountTransaction.find': ReturnType<
		typeof operation<typeof args2, typeof responseFindResult216>
	>;
	'paymentAccountTransaction.list': ReturnType<
		typeof operation<typeof args93, typeof responseListResult217>
	>;
	'payment.create': ReturnType<
		typeof operation<typeof args94, typeof result94>
	>;
	'payment.list': ReturnType<
		typeof operation<typeof args95, typeof responseListResult223>
	>;
	'payment.find': ReturnType<typeof operation<typeof args2, typeof result94>>;
	'payment.update': ReturnType<
		typeof operation<typeof args97, typeof result94>
	>;
	'payment.cancel': ReturnType<
		typeof operation<typeof args11, typeof result94>
	>;
	'payment.retry': ReturnType<typeof operation<typeof args99, typeof result94>>;
	'payoutItem.list': ReturnType<
		typeof operation<typeof args100, typeof responseListResult230>
	>;
	'payout.list': ReturnType<
		typeof operation<typeof args101, typeof responseListResult233>
	>;
	'payout.find': ReturnType<typeof operation<typeof args2, typeof result102>>;
	'payout.update': ReturnType<
		typeof operation<typeof args103, typeof result102>
	>;
	'redirectFlow.find': ReturnType<
		typeof operation<typeof args2, typeof result104>
	>;
	'redirectFlow.complete': ReturnType<
		typeof operation<typeof args105, typeof result104>
	>;
	'refund.create': ReturnType<
		typeof operation<typeof args106, typeof result106>
	>;
	'refund.list': ReturnType<
		typeof operation<typeof args107, typeof responseListResult243>
	>;
	'refund.find': ReturnType<typeof operation<typeof args2, typeof result106>>;
	'refund.update': ReturnType<
		typeof operation<typeof args109, typeof result106>
	>;
	'schemeIdentifier.create': ReturnType<
		typeof operation<typeof args110, typeof result110>
	>;
	'schemeIdentifier.list': ReturnType<
		typeof operation<typeof args0, typeof responseListResult246>
	>;
	'schemeIdentifier.find': ReturnType<
		typeof operation<typeof args2, typeof result110>
	>;
	'subscription.create': ReturnType<
		typeof operation<typeof args113, typeof result113>
	>;
	'subscription.list': ReturnType<
		typeof operation<typeof args114, typeof responseListResult251>
	>;
	'subscription.find': ReturnType<
		typeof operation<typeof args2, typeof result113>
	>;
	'subscription.update': ReturnType<
		typeof operation<typeof args116, typeof result113>
	>;
	'subscription.pause': ReturnType<
		typeof operation<typeof args117, typeof result113>
	>;
	'subscription.resume': ReturnType<
		typeof operation<typeof args11, typeof result113>
	>;
	'subscription.cancel': ReturnType<
		typeof operation<typeof args11, typeof result113>
	>;
	'taxRate.list': ReturnType<
		typeof operation<typeof args120, typeof responseListResult255>
	>;
	'taxRate.find': ReturnType<typeof operation<typeof args2, typeof result121>>;
	'transferredMandate.transferredMandates': ReturnType<
		typeof operation<typeof args2, typeof responseTransferredMandatesResult258>
	>;
	'verificationDetail.create': ReturnType<
		typeof operation<typeof args123, typeof responseCreateResult264>
	>;
	'verificationDetail.list': ReturnType<
		typeof operation<typeof args0, typeof responseListResult265>
	>;
	'webhook.list': ReturnType<
		typeof operation<typeof args125, typeof responseListResult267>
	>;
	'webhook.find': ReturnType<typeof operation<typeof args2, typeof result126>>;
	'webhook.retry': ReturnType<typeof operation<typeof args5, typeof result126>>;
} = {
	'balance.list': operation(
		'balance.list',
		'read',
		'List balance',
		args0,
		responseListResult5,
		{
			path: '/balances',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				creditor: ['query', 'creditor'],
				limit: ['query', 'limit'],
			},
		},
	),
	'bankAccountHolderVerification.create': operation(
		'bankAccountHolderVerification.create',
		'destructive',
		'Create bank account holder verification',
		args1,
		responseCreateResult10,
		{
			path: '/bank_account_holder_verifications',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'bankAccountHolderVerification.find': operation(
		'bankAccountHolderVerification.find',
		'read',
		'Find bank account holder verification',
		args2,
		responseCreateResult10,
		{
			path: '/bank_account_holder_verifications/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'bankAuthorisation.find': operation(
		'bankAuthorisation.find',
		'read',
		'Find bank authorisation',
		args2,
		result3,
		{
			path: '/bank_authorisations/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'bankDetailsLookup.create': operation(
		'bankDetailsLookup.create',
		'destructive',
		'Create bank details lookup',
		args4,
		result4,
		{
			path: '/bank_details_lookups',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'billingRequestFlow.initialise': operation(
		'billingRequestFlow.initialise',
		'destructive',
		'Initialise billing request flow',
		args5,
		responseInitialiseResult21,
		{
			path: '/billing_request_flows/{identity}/actions/initialise',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequest.create': operation(
		'billingRequest.create',
		'destructive',
		'Create billing request',
		args6,
		result6,
		{
			path: '/billing_requests',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'billingRequest.list': operation(
		'billingRequest.list',
		'read',
		'List billing request',
		args7,
		responseListResult64,
		{
			path: '/billing_requests',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				customer: ['query', 'customer'],
				limit: ['query', 'limit'],
				status: ['query', 'status'],
			},
		},
	),
	'billingRequest.collectCustomerDetails': operation(
		'billingRequest.collectCustomerDetails',
		'write',
		'Collect customer details billing request',
		args8,
		result6,
		{
			path: '/billing_requests/{identity}/actions/collect_customer_details',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequest.collectBankAccount': operation(
		'billingRequest.collectBankAccount',
		'destructive',
		'Collect bank account billing request',
		args9,
		result6,
		{
			path: '/billing_requests/{identity}/actions/collect_bank_account',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequest.confirmPayerDetails': operation(
		'billingRequest.confirmPayerDetails',
		'destructive',
		'Confirm payer details billing request',
		args10,
		result6,
		{
			path: '/billing_requests/{identity}/actions/confirm_payer_details',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequest.fulfil': operation(
		'billingRequest.fulfil',
		'destructive',
		'Fulfil billing request',
		args11,
		result6,
		{
			path: '/billing_requests/{identity}/actions/fulfil',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequest.cancel': operation(
		'billingRequest.cancel',
		'destructive',
		'Cancel billing request',
		args11,
		result6,
		{
			path: '/billing_requests/{identity}/actions/cancel',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequest.find': operation(
		'billingRequest.find',
		'read',
		'Find billing request',
		args2,
		result6,
		{
			path: '/billing_requests/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'billingRequest.notify': operation(
		'billingRequest.notify',
		'destructive',
		'Notify billing request',
		args14,
		result6,
		{
			path: '/billing_requests/{identity}/actions/notify',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequest.fallback': operation(
		'billingRequest.fallback',
		'destructive',
		'Fallback billing request',
		args5,
		result6,
		{
			path: '/billing_requests/{identity}/actions/fallback',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequest.chooseCurrency': operation(
		'billingRequest.chooseCurrency',
		'destructive',
		'Choose currency billing request',
		args16,
		result6,
		{
			path: '/billing_requests/{identity}/actions/choose_currency',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequest.selectInstitution': operation(
		'billingRequest.selectInstitution',
		'destructive',
		'Select institution billing request',
		args17,
		result6,
		{
			path: '/billing_requests/{identity}/actions/select_institution',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingRequestTemplate.list': operation(
		'billingRequestTemplate.list',
		'read',
		'List billing request template',
		args18,
		responseListResult76,
		{
			path: '/billing_request_templates',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				limit: ['query', 'limit'],
				payment_request_scheme: ['query', 'payment_request_scheme'],
			},
		},
	),
	'billingRequestTemplate.create': operation(
		'billingRequestTemplate.create',
		'write',
		'Create billing request template',
		args19,
		responseCreateResult80,
		{
			path: '/billing_request_templates',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'billingRequestTemplate.find': operation(
		'billingRequestTemplate.find',
		'read',
		'Find billing request template',
		args2,
		responseCreateResult80,
		{
			path: '/billing_request_templates/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'billingRequestTemplate.update': operation(
		'billingRequestTemplate.update',
		'write',
		'Update billing request template',
		args21,
		responseCreateResult80,
		{
			path: '/billing_request_templates/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'billingRequestWithAction.createWithActions': operation(
		'billingRequestWithAction.createWithActions',
		'destructive',
		'Create with actions billing request with action',
		args22,
		responseCreateWithActionsResult91,
		{
			path: '/billing_requests/create_with_actions',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'block.create': operation(
		'block.create',
		'destructive',
		'Create block',
		args23,
		result23,
		{
			path: '/blocks',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'block.list': operation(
		'block.list',
		'read',
		'List block',
		args24,
		responseListResult96,
		{
			path: '/blocks',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				block_type: ['query', 'block_type'],
				created_at: ['query', 'created_at'],
				limit: ['query', 'limit'],
				reason_type: ['query', 'reason_type'],
			},
		},
	),
	'block.find': operation('block.find', 'read', 'Find block', args2, result23, {
		path: '/blocks/{identity}',
		method: 'GET',
		fields: { identity: ['path', 'identity'] },
	}),
	'block.disable': operation(
		'block.disable',
		'destructive',
		'Disable block',
		args5,
		result23,
		{
			path: '/blocks/{identity}/actions/disable',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'block.enable': operation(
		'block.enable',
		'destructive',
		'Enable block',
		args5,
		result23,
		{
			path: '/blocks/{identity}/actions/enable',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'block.block_by_ref': operation(
		'block.block_by_ref',
		'destructive',
		'Block_by_ref block',
		args28,
		responseListResult96,
		{
			path: '/blocks/block_by_ref',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditorBankAccount.create': operation(
		'creditorBankAccount.create',
		'destructive',
		'Create creditor bank account',
		args29,
		responseCreateResult102,
		{
			path: '/creditor_bank_accounts',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditorBankAccount.list': operation(
		'creditorBankAccount.list',
		'read',
		'List creditor bank account',
		args30,
		responseListResult103,
		{
			path: '/creditor_bank_accounts',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				creditor: ['query', 'creditor'],
				enabled: ['query', 'enabled'],
				limit: ['query', 'limit'],
			},
		},
	),
	'creditorBankAccount.find': operation(
		'creditorBankAccount.find',
		'read',
		'Find creditor bank account',
		args2,
		responseCreateResult102,
		{
			path: '/creditor_bank_accounts/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'creditorBankAccount.disable': operation(
		'creditorBankAccount.disable',
		'destructive',
		'Disable creditor bank account',
		args5,
		responseCreateResult102,
		{
			path: '/creditor_bank_accounts/{identity}/actions/disable',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'creditor.create': operation(
		'creditor.create',
		'destructive',
		'Create creditor',
		args33,
		result33,
		{
			path: '/creditors',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditor.list': operation(
		'creditor.list',
		'read',
		'List creditor',
		args34,
		responseListResult110,
		{
			path: '/creditors',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				limit: ['query', 'limit'],
			},
		},
	),
	'creditor.find': operation(
		'creditor.find',
		'read',
		'Find creditor',
		args2,
		result33,
		{
			path: '/creditors/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'creditor.update': operation(
		'creditor.update',
		'destructive',
		'Update creditor',
		args36,
		result33,
		{
			path: '/creditors/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'currencyExchangeRate.list': operation(
		'currencyExchangeRate.list',
		'read',
		'List currency exchange rate',
		args37,
		responseListResult114,
		{
			path: '/currency_exchange_rates',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				limit: ['query', 'limit'],
				source: ['query', 'source'],
				target: ['query', 'target'],
			},
		},
	),
	'customerBankAccount.create': operation(
		'customerBankAccount.create',
		'destructive',
		'Create customer bank account',
		args38,
		responseCreateResult119,
		{
			path: '/customer_bank_accounts',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customerBankAccount.list': operation(
		'customerBankAccount.list',
		'read',
		'List customer bank account',
		args39,
		responseListResult120,
		{
			path: '/customer_bank_accounts',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				customer: ['query', 'customer'],
				enabled: ['query', 'enabled'],
				limit: ['query', 'limit'],
			},
		},
	),
	'customerBankAccount.find': operation(
		'customerBankAccount.find',
		'read',
		'Find customer bank account',
		args2,
		responseCreateResult119,
		{
			path: '/customer_bank_accounts/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'customerBankAccount.update': operation(
		'customerBankAccount.update',
		'destructive',
		'Update customer bank account',
		args41,
		responseCreateResult119,
		{
			path: '/customer_bank_accounts/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'customerBankAccount.disable': operation(
		'customerBankAccount.disable',
		'destructive',
		'Disable customer bank account',
		args5,
		responseCreateResult119,
		{
			path: '/customer_bank_accounts/{identity}/actions/disable',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'customerNotification.handle': operation(
		'customerNotification.handle',
		'destructive',
		'Handle customer notification',
		args5,
		responseHandleResult124,
		{
			path: '/customer_notifications/{identity}/actions/handle',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'customer.create': operation(
		'customer.create',
		'write',
		'Create customer',
		args44,
		result44,
		{
			path: '/customers',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customer.list': operation(
		'customer.list',
		'read',
		'List customer',
		args45,
		responseListResult127,
		{
			path: '/customers',
			method: 'GET',
			fields: {
				action_required: ['query', 'action_required'],
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				currency: ['query', 'currency'],
				limit: ['query', 'limit'],
				sort_direction: ['query', 'sort_direction'],
				sort_field: ['query', 'sort_field'],
			},
		},
	),
	'customer.find': operation(
		'customer.find',
		'read',
		'Find customer',
		args2,
		result44,
		{
			path: '/customers/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'customer.update': operation(
		'customer.update',
		'write',
		'Update customer',
		args47,
		result44,
		{
			path: '/customers/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'customer.remove': operation(
		'customer.remove',
		'destructive',
		'Remove customer',
		args2,
		result44,
		{
			path: '/customers/{identity}',
			method: 'DELETE',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'customer.submitDateOfBirth': operation(
		'customer.submitDateOfBirth',
		'destructive',
		'Submit date of birth customer',
		args49,
		result44,
		{
			path: '/customers/{identity}/date_of_birth',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'event.list': operation(
		'event.list',
		'read',
		'List event',
		args50,
		responseListResult138,
		{
			path: '/events',
			method: 'GET',
			fields: {
				action: ['query', 'action'],
				after: ['query', 'after'],
				before: ['query', 'before'],
				billing_request: ['query', 'billing_request'],
				created_at: ['query', 'created_at'],
				creditor: ['query', 'creditor'],
				export: ['query', 'export'],
				include: ['query', 'include'],
				instalment_schedule: ['query', 'instalment_schedule'],
				limit: ['query', 'limit'],
				mandate: ['query', 'mandate'],
				outbound_payment: ['query', 'outbound_payment'],
				parent_event: ['query', 'parent_event'],
				payer_authorisation: ['query', 'payer_authorisation'],
				payment: ['query', 'payment'],
				payment_account_transaction: ['query', 'payment_account_transaction'],
				payout: ['query', 'payout'],
				refund: ['query', 'refund'],
				resource_type: ['query', 'resource_type'],
				scheme_identifier: ['query', 'scheme_identifier'],
				subscription: ['query', 'subscription'],
			},
		},
	),
	'event.find': operation('event.find', 'read', 'Find event', args2, result51, {
		path: '/events/{identity}',
		method: 'GET',
		fields: { identity: ['path', 'identity'] },
	}),
	'fundsAvailability.check': operation(
		'fundsAvailability.check',
		'read',
		'Check funds availability',
		args52,
		result52,
		{
			path: '/funds_availability/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'], amount: ['query', 'amount'] },
		},
	),
	'instalmentSchedule.createWithDates': operation(
		'instalmentSchedule.createWithDates',
		'destructive',
		'Create with dates instalment schedule',
		args53,
		responseCreateWithDatesResult145,
		{
			path: '/instalment_schedules/create_with_dates',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'instalmentSchedule.createWithSchedule': operation(
		'instalmentSchedule.createWithSchedule',
		'destructive',
		'Create with schedule instalment schedule',
		args54,
		responseCreateWithDatesResult145,
		{
			path: '/instalment_schedules/create_with_schedule',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'instalmentSchedule.list': operation(
		'instalmentSchedule.list',
		'read',
		'List instalment schedule',
		args55,
		responseListResult149,
		{
			path: '/instalment_schedules',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				customer: ['query', 'customer'],
				limit: ['query', 'limit'],
				mandate: ['query', 'mandate'],
				status: ['query', 'status'],
			},
		},
	),
	'instalmentSchedule.find': operation(
		'instalmentSchedule.find',
		'read',
		'Find instalment schedule',
		args2,
		responseCreateWithDatesResult145,
		{
			path: '/instalment_schedules/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'instalmentSchedule.update': operation(
		'instalmentSchedule.update',
		'destructive',
		'Update instalment schedule',
		args57,
		responseCreateWithDatesResult145,
		{
			path: '/instalment_schedules/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'instalmentSchedule.cancel': operation(
		'instalmentSchedule.cancel',
		'destructive',
		'Cancel instalment schedule',
		args5,
		responseCreateWithDatesResult145,
		{
			path: '/instalment_schedules/{identity}/actions/cancel',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'institution.list': operation(
		'institution.list',
		'read',
		'List institution',
		args59,
		responseListResult152,
		{
			path: '/institutions',
			method: 'GET',
			fields: {
				branch_code: ['query', 'branch_code'],
				country_code: ['query', 'country_code'],
				feature: ['query', 'feature'],
				include_disabled: ['query', 'include_disabled'],
				scheme: ['query', 'scheme'],
			},
		},
	),
	'institution.list_for_billing_request': operation(
		'institution.list_for_billing_request',
		'read',
		'List_for_billing_request institution',
		args60,
		responseListResult152,
		{
			path: '/billing_requests/{identity}/institutions',
			method: 'GET',
			fields: {
				identity: ['path', 'identity'],
				country_code: ['query', 'country_code'],
				ids: ['query', 'ids'],
				include_disabled: ['query', 'include_disabled'],
				search: ['query', 'search'],
			},
		},
	),
	'mandateImportEntry.create': operation(
		'mandateImportEntry.create',
		'destructive',
		'Create mandate import entry',
		args61,
		responseCreateResult161,
		{
			path: '/mandate_import_entries',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'mandateImportEntry.list': operation(
		'mandateImportEntry.list',
		'read',
		'List mandate import entry',
		args62,
		responseListResult162,
		{
			path: '/mandate_import_entries',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				limit: ['query', 'limit'],
				mandate_import: ['query', 'mandate_import'],
				status: ['query', 'status'],
			},
		},
	),
	'mandateImport.create': operation(
		'mandateImport.create',
		'destructive',
		'Create mandate import',
		args63,
		result63,
		{
			path: '/mandate_imports',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'mandateImport.find': operation(
		'mandateImport.find',
		'read',
		'Find mandate import',
		args2,
		result63,
		{
			path: '/mandate_imports/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'mandateImport.submit': operation(
		'mandateImport.submit',
		'destructive',
		'Submit mandate import',
		args5,
		result63,
		{
			path: '/mandate_imports/{identity}/actions/submit',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'mandateImport.cancel': operation(
		'mandateImport.cancel',
		'destructive',
		'Cancel mandate import',
		args5,
		result63,
		{
			path: '/mandate_imports/{identity}/actions/cancel',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'mandate.create': operation(
		'mandate.create',
		'destructive',
		'Create mandate',
		args67,
		result67,
		{
			path: '/mandates',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'mandate.list': operation(
		'mandate.list',
		'read',
		'List mandate',
		args68,
		responseListResult175,
		{
			path: '/mandates',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				creditor: ['query', 'creditor'],
				customer: ['query', 'customer'],
				customer_bank_account: ['query', 'customer_bank_account'],
				include: ['query', 'include'],
				limit: ['query', 'limit'],
				mandate_type: ['query', 'mandate_type'],
				reference: ['query', 'reference'],
				scheme: ['query', 'scheme'],
				status: ['query', 'status'],
			},
		},
	),
	'mandate.find': operation(
		'mandate.find',
		'read',
		'Find mandate',
		args2,
		result67,
		{
			path: '/mandates/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'mandate.update': operation(
		'mandate.update',
		'destructive',
		'Update mandate',
		args70,
		result67,
		{
			path: '/mandates/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'mandate.cancel': operation(
		'mandate.cancel',
		'destructive',
		'Cancel mandate',
		args11,
		result67,
		{
			path: '/mandates/{identity}/actions/cancel',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'mandate.reinstate': operation(
		'mandate.reinstate',
		'destructive',
		'Reinstate mandate',
		args11,
		result67,
		{
			path: '/mandates/{identity}/actions/reinstate',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'negativeBalanceLimit.list': operation(
		'negativeBalanceLimit.list',
		'read',
		'List negative balance limit',
		args73,
		responseListResult178,
		{
			path: '/negative_balance_limits',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				creditor: ['query', 'creditor'],
				currency: ['query', 'currency'],
				limit: ['query', 'limit'],
			},
		},
	),
	'outboundPaymentImportEntry.list': operation(
		'outboundPaymentImportEntry.list',
		'read',
		'List outbound payment import entry',
		args74,
		responseListResult184,
		{
			path: '/outbound_payment_import_entries',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				limit: ['query', 'limit'],
				outbound_payment_import: ['query', 'outbound_payment_import'],
			},
		},
	),
	'outboundPaymentImport.list': operation(
		'outboundPaymentImport.list',
		'read',
		'List outbound payment import',
		args75,
		responseListResult188,
		{
			path: '/outbound_payment_imports',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				limit: ['query', 'limit'],
				status: ['query', 'status'],
			},
		},
	),
	'outboundPaymentImport.find': operation(
		'outboundPaymentImport.find',
		'read',
		'Find outbound payment import',
		args2,
		responseFindResult189,
		{
			path: '/outbound_payment_imports/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'outboundPayment.create': operation(
		'outboundPayment.create',
		'destructive',
		'Create outbound payment',
		args77,
		result77,
		{
			path: '/outbound_payments',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'outboundPayment.list': operation(
		'outboundPayment.list',
		'read',
		'List outbound payment',
		args78,
		responseListResult197,
		{
			path: '/outbound_payments',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_from: ['query', 'created_from'],
				created_to: ['query', 'created_to'],
				limit: ['query', 'limit'],
				status: ['query', 'status'],
			},
		},
	),
	'outboundPayment.withdraw': operation(
		'outboundPayment.withdraw',
		'destructive',
		'Withdraw outbound payment',
		args79,
		result77,
		{
			path: '/outbound_payments/withdrawal',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'outboundPayment.cancel': operation(
		'outboundPayment.cancel',
		'destructive',
		'Cancel outbound payment',
		args11,
		result77,
		{
			path: '/outbound_payments/{identity}/actions/cancel',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'outboundPayment.approve': operation(
		'outboundPayment.approve',
		'destructive',
		'Approve outbound payment',
		args5,
		result77,
		{
			path: '/outbound_payments/{identity}/actions/approve',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'outboundPayment.find': operation(
		'outboundPayment.find',
		'read',
		'Find outbound payment',
		args2,
		result77,
		{
			path: '/outbound_payments/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'outboundPayment.update': operation(
		'outboundPayment.update',
		'destructive',
		'Update outbound payment',
		args83,
		result77,
		{
			path: '/outbound_payments/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'outboundPayment.stats': operation(
		'outboundPayment.stats',
		'read',
		'Stats outbound payment',
		args84,
		result77,
		{ path: '/outbound_payments/stats', method: 'GET', fields: {} },
	),
	'payerAuthorisation.find': operation(
		'payerAuthorisation.find',
		'read',
		'Find payer authorisation',
		args2,
		responseFindResult206,
		{
			path: '/payer_authorisations/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'payerAuthorisation.update': operation(
		'payerAuthorisation.update',
		'destructive',
		'Update payer authorisation',
		args86,
		responseFindResult206,
		{
			path: '/payer_authorisations/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'payerAuthorisation.create': operation(
		'payerAuthorisation.create',
		'destructive',
		'Create payer authorisation',
		args87,
		responseFindResult206,
		{
			path: '/payer_authorisations',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'payerAuthorisation.submit': operation(
		'payerAuthorisation.submit',
		'destructive',
		'Submit payer authorisation',
		args5,
		responseFindResult206,
		{
			path: '/payer_authorisations/{identity}/actions/submit',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'payerAuthorisation.confirm': operation(
		'payerAuthorisation.confirm',
		'destructive',
		'Confirm payer authorisation',
		args5,
		responseFindResult206,
		{
			path: '/payer_authorisations/{identity}/actions/confirm',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'paymentAccount.find': operation(
		'paymentAccount.find',
		'read',
		'Find payment account',
		args2,
		result90,
		{
			path: '/payment_accounts/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'paymentAccount.list': operation(
		'paymentAccount.list',
		'read',
		'List payment account',
		args91,
		responseListResult213,
		{
			path: '/payment_accounts',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				limit: ['query', 'limit'],
			},
		},
	),
	'paymentAccountTransaction.find': operation(
		'paymentAccountTransaction.find',
		'read',
		'Find payment account transaction',
		args2,
		responseFindResult216,
		{
			path: '/payment_account_transactions/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'paymentAccountTransaction.list': operation(
		'paymentAccountTransaction.list',
		'read',
		'List payment account transaction',
		args93,
		responseListResult217,
		{
			path: '/payment_accounts/{identity}/transactions',
			method: 'GET',
			fields: {
				identity: ['path', 'identity'],
				after: ['query', 'after'],
				before: ['query', 'before'],
				direction: ['query', 'direction'],
				limit: ['query', 'limit'],
				value_date_from: ['query', 'value_date_from'],
				value_date_to: ['query', 'value_date_to'],
			},
		},
	),
	'payment.create': operation(
		'payment.create',
		'destructive',
		'Create payment',
		args94,
		result94,
		{
			path: '/payments',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'payment.list': operation(
		'payment.list',
		'read',
		'List payment',
		args95,
		responseListResult223,
		{
			path: '/payments',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				charge_date: ['query', 'charge_date'],
				created_at: ['query', 'created_at'],
				creditor: ['query', 'creditor'],
				currency: ['query', 'currency'],
				customer: ['query', 'customer'],
				include: ['query', 'include'],
				limit: ['query', 'limit'],
				mandate: ['query', 'mandate'],
				scheme: ['query', 'scheme'],
				sort_direction: ['query', 'sort_direction'],
				sort_field: ['query', 'sort_field'],
				status: ['query', 'status'],
				subscription: ['query', 'subscription'],
			},
		},
	),
	'payment.find': operation(
		'payment.find',
		'read',
		'Find payment',
		args2,
		result94,
		{
			path: '/payments/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'payment.update': operation(
		'payment.update',
		'destructive',
		'Update payment',
		args97,
		result94,
		{
			path: '/payments/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'payment.cancel': operation(
		'payment.cancel',
		'destructive',
		'Cancel payment',
		args11,
		result94,
		{
			path: '/payments/{identity}/actions/cancel',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'payment.retry': operation(
		'payment.retry',
		'destructive',
		'Retry payment',
		args99,
		result94,
		{
			path: '/payments/{identity}/actions/retry',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'payoutItem.list': operation(
		'payoutItem.list',
		'read',
		'List payout item',
		args100,
		responseListResult230,
		{
			path: '/payout_items',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				include_2020_tax_cutover: ['query', 'include_2020_tax_cutover'],
				limit: ['query', 'limit'],
				payout: ['query', 'payout'],
			},
		},
	),
	'payout.list': operation(
		'payout.list',
		'read',
		'List payout',
		args101,
		responseListResult233,
		{
			path: '/payouts',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				creditor: ['query', 'creditor'],
				creditor_bank_account: ['query', 'creditor_bank_account'],
				currency: ['query', 'currency'],
				limit: ['query', 'limit'],
				metadata: ['query', 'metadata'],
				payout_type: ['query', 'payout_type'],
				reference: ['query', 'reference'],
				status: ['query', 'status'],
			},
		},
	),
	'payout.find': operation(
		'payout.find',
		'read',
		'Find payout',
		args2,
		result102,
		{
			path: '/payouts/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'payout.update': operation(
		'payout.update',
		'destructive',
		'Update payout',
		args103,
		result102,
		{
			path: '/payouts/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'redirectFlow.find': operation(
		'redirectFlow.find',
		'read',
		'Find redirect flow',
		args2,
		result104,
		{
			path: '/redirect_flows/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'redirectFlow.complete': operation(
		'redirectFlow.complete',
		'destructive',
		'Complete redirect flow',
		args105,
		result104,
		{
			path: '/redirect_flows/{identity}/actions/complete',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'refund.create': operation(
		'refund.create',
		'destructive',
		'Create refund',
		args106,
		result106,
		{
			path: '/refunds',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'refund.list': operation(
		'refund.list',
		'read',
		'List refund',
		args107,
		responseListResult243,
		{
			path: '/refunds',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				limit: ['query', 'limit'],
				mandate: ['query', 'mandate'],
				payment: ['query', 'payment'],
				refund_type: ['query', 'refund_type'],
			},
		},
	),
	'refund.find': operation(
		'refund.find',
		'read',
		'Find refund',
		args2,
		result106,
		{
			path: '/refunds/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'refund.update': operation(
		'refund.update',
		'destructive',
		'Update refund',
		args109,
		result106,
		{
			path: '/refunds/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'schemeIdentifier.create': operation(
		'schemeIdentifier.create',
		'destructive',
		'Create scheme identifier',
		args110,
		result110,
		{
			path: '/scheme_identifiers',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'schemeIdentifier.list': operation(
		'schemeIdentifier.list',
		'read',
		'List scheme identifier',
		args0,
		responseListResult246,
		{
			path: '/scheme_identifiers',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				creditor: ['query', 'creditor'],
				limit: ['query', 'limit'],
			},
		},
	),
	'schemeIdentifier.find': operation(
		'schemeIdentifier.find',
		'read',
		'Find scheme identifier',
		args2,
		result110,
		{
			path: '/scheme_identifiers/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'subscription.create': operation(
		'subscription.create',
		'destructive',
		'Create subscription',
		args113,
		result113,
		{
			path: '/subscriptions',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'subscription.list': operation(
		'subscription.list',
		'read',
		'List subscription',
		args114,
		responseListResult251,
		{
			path: '/subscriptions',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				customer: ['query', 'customer'],
				limit: ['query', 'limit'],
				mandate: ['query', 'mandate'],
				status: ['query', 'status'],
			},
		},
	),
	'subscription.find': operation(
		'subscription.find',
		'read',
		'Find subscription',
		args2,
		result113,
		{
			path: '/subscriptions/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'subscription.update': operation(
		'subscription.update',
		'destructive',
		'Update subscription',
		args116,
		result113,
		{
			path: '/subscriptions/{identity}',
			method: 'PUT',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'subscription.pause': operation(
		'subscription.pause',
		'destructive',
		'Pause subscription',
		args117,
		result113,
		{
			path: '/subscriptions/{identity}/actions/pause',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.resume': operation(
		'subscription.resume',
		'destructive',
		'Resume subscription',
		args11,
		result113,
		{
			path: '/subscriptions/{identity}/actions/resume',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.cancel': operation(
		'subscription.cancel',
		'destructive',
		'Cancel subscription',
		args11,
		result113,
		{
			path: '/subscriptions/{identity}/actions/cancel',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'taxRate.list': operation(
		'taxRate.list',
		'read',
		'List tax rate',
		args120,
		responseListResult255,
		{
			path: '/tax_rates',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				jurisdiction: ['query', 'jurisdiction'],
				limit: ['query', 'limit'],
			},
		},
	),
	'taxRate.find': operation(
		'taxRate.find',
		'read',
		'Find tax rate',
		args2,
		result121,
		{
			path: '/tax_rates/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'transferredMandate.transferredMandates': operation(
		'transferredMandate.transferredMandates',
		'read',
		'Transferred mandates transferred mandate',
		args2,
		responseTransferredMandatesResult258,
		{
			path: '/transferred_mandates/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'verificationDetail.create': operation(
		'verificationDetail.create',
		'destructive',
		'Create verification detail',
		args123,
		responseCreateResult264,
		{
			path: '/verification_details',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'verificationDetail.list': operation(
		'verificationDetail.list',
		'read',
		'List verification detail',
		args0,
		responseListResult265,
		{
			path: '/verification_details',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				creditor: ['query', 'creditor'],
				limit: ['query', 'limit'],
			},
		},
	),
	'webhook.list': operation(
		'webhook.list',
		'read',
		'List webhook',
		args125,
		responseListResult267,
		{
			path: '/webhooks',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				before: ['query', 'before'],
				created_at: ['query', 'created_at'],
				is_test: ['query', 'is_test'],
				limit: ['query', 'limit'],
				successful: ['query', 'successful'],
			},
		},
	),
	'webhook.find': operation(
		'webhook.find',
		'read',
		'Find webhook',
		args2,
		result126,
		{
			path: '/webhooks/{identity}',
			method: 'GET',
			fields: { identity: ['path', 'identity'] },
		},
	),
	'webhook.retry': operation(
		'webhook.retry',
		'destructive',
		'Retry webhook',
		args5,
		result126,
		{
			path: '/webhooks/{identity}/actions/retry',
			method: 'POST',
			fields: {
				identity: ['path', 'identity'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
} as const;
export const gocardlessEndpoints: {
	balance: { list: Operations['balance.list']['endpoint'] };
	bankAccountHolderVerification: {
		create: Operations['bankAccountHolderVerification.create']['endpoint'];
		find: Operations['bankAccountHolderVerification.find']['endpoint'];
	};
	bankAuthorisation: { find: Operations['bankAuthorisation.find']['endpoint'] };
	bankDetailsLookup: {
		create: Operations['bankDetailsLookup.create']['endpoint'];
	};
	billingRequestFlow: {
		initialise: Operations['billingRequestFlow.initialise']['endpoint'];
	};
	billingRequest: {
		create: Operations['billingRequest.create']['endpoint'];
		list: Operations['billingRequest.list']['endpoint'];
		collectCustomerDetails: Operations['billingRequest.collectCustomerDetails']['endpoint'];
		collectBankAccount: Operations['billingRequest.collectBankAccount']['endpoint'];
		confirmPayerDetails: Operations['billingRequest.confirmPayerDetails']['endpoint'];
		fulfil: Operations['billingRequest.fulfil']['endpoint'];
		cancel: Operations['billingRequest.cancel']['endpoint'];
		find: Operations['billingRequest.find']['endpoint'];
		notify: Operations['billingRequest.notify']['endpoint'];
		fallback: Operations['billingRequest.fallback']['endpoint'];
		chooseCurrency: Operations['billingRequest.chooseCurrency']['endpoint'];
		selectInstitution: Operations['billingRequest.selectInstitution']['endpoint'];
	};
	billingRequestTemplate: {
		list: Operations['billingRequestTemplate.list']['endpoint'];
		create: Operations['billingRequestTemplate.create']['endpoint'];
		find: Operations['billingRequestTemplate.find']['endpoint'];
		update: Operations['billingRequestTemplate.update']['endpoint'];
	};
	billingRequestWithAction: {
		createWithActions: Operations['billingRequestWithAction.createWithActions']['endpoint'];
	};
	block: {
		create: Operations['block.create']['endpoint'];
		list: Operations['block.list']['endpoint'];
		find: Operations['block.find']['endpoint'];
		disable: Operations['block.disable']['endpoint'];
		enable: Operations['block.enable']['endpoint'];
		block_by_ref: Operations['block.block_by_ref']['endpoint'];
	};
	creditorBankAccount: {
		create: Operations['creditorBankAccount.create']['endpoint'];
		list: Operations['creditorBankAccount.list']['endpoint'];
		find: Operations['creditorBankAccount.find']['endpoint'];
		disable: Operations['creditorBankAccount.disable']['endpoint'];
	};
	creditor: {
		create: Operations['creditor.create']['endpoint'];
		list: Operations['creditor.list']['endpoint'];
		find: Operations['creditor.find']['endpoint'];
		update: Operations['creditor.update']['endpoint'];
	};
	currencyExchangeRate: {
		list: Operations['currencyExchangeRate.list']['endpoint'];
	};
	customerBankAccount: {
		create: Operations['customerBankAccount.create']['endpoint'];
		list: Operations['customerBankAccount.list']['endpoint'];
		find: Operations['customerBankAccount.find']['endpoint'];
		update: Operations['customerBankAccount.update']['endpoint'];
		disable: Operations['customerBankAccount.disable']['endpoint'];
	};
	customerNotification: {
		handle: Operations['customerNotification.handle']['endpoint'];
	};
	customer: {
		create: Operations['customer.create']['endpoint'];
		list: Operations['customer.list']['endpoint'];
		find: Operations['customer.find']['endpoint'];
		update: Operations['customer.update']['endpoint'];
		remove: Operations['customer.remove']['endpoint'];
		submitDateOfBirth: Operations['customer.submitDateOfBirth']['endpoint'];
	};
	event: {
		list: Operations['event.list']['endpoint'];
		find: Operations['event.find']['endpoint'];
	};
	fundsAvailability: {
		check: Operations['fundsAvailability.check']['endpoint'];
	};
	instalmentSchedule: {
		createWithDates: Operations['instalmentSchedule.createWithDates']['endpoint'];
		createWithSchedule: Operations['instalmentSchedule.createWithSchedule']['endpoint'];
		list: Operations['instalmentSchedule.list']['endpoint'];
		find: Operations['instalmentSchedule.find']['endpoint'];
		update: Operations['instalmentSchedule.update']['endpoint'];
		cancel: Operations['instalmentSchedule.cancel']['endpoint'];
	};
	institution: {
		list: Operations['institution.list']['endpoint'];
		list_for_billing_request: Operations['institution.list_for_billing_request']['endpoint'];
	};
	mandateImportEntry: {
		create: Operations['mandateImportEntry.create']['endpoint'];
		list: Operations['mandateImportEntry.list']['endpoint'];
	};
	mandateImport: {
		create: Operations['mandateImport.create']['endpoint'];
		find: Operations['mandateImport.find']['endpoint'];
		submit: Operations['mandateImport.submit']['endpoint'];
		cancel: Operations['mandateImport.cancel']['endpoint'];
	};
	mandate: {
		create: Operations['mandate.create']['endpoint'];
		list: Operations['mandate.list']['endpoint'];
		find: Operations['mandate.find']['endpoint'];
		update: Operations['mandate.update']['endpoint'];
		cancel: Operations['mandate.cancel']['endpoint'];
		reinstate: Operations['mandate.reinstate']['endpoint'];
	};
	negativeBalanceLimit: {
		list: Operations['negativeBalanceLimit.list']['endpoint'];
	};
	outboundPaymentImportEntry: {
		list: Operations['outboundPaymentImportEntry.list']['endpoint'];
	};
	outboundPaymentImport: {
		list: Operations['outboundPaymentImport.list']['endpoint'];
		find: Operations['outboundPaymentImport.find']['endpoint'];
	};
	outboundPayment: {
		create: Operations['outboundPayment.create']['endpoint'];
		list: Operations['outboundPayment.list']['endpoint'];
		withdraw: Operations['outboundPayment.withdraw']['endpoint'];
		cancel: Operations['outboundPayment.cancel']['endpoint'];
		approve: Operations['outboundPayment.approve']['endpoint'];
		find: Operations['outboundPayment.find']['endpoint'];
		update: Operations['outboundPayment.update']['endpoint'];
		stats: Operations['outboundPayment.stats']['endpoint'];
	};
	payerAuthorisation: {
		find: Operations['payerAuthorisation.find']['endpoint'];
		update: Operations['payerAuthorisation.update']['endpoint'];
		create: Operations['payerAuthorisation.create']['endpoint'];
		submit: Operations['payerAuthorisation.submit']['endpoint'];
		confirm: Operations['payerAuthorisation.confirm']['endpoint'];
	};
	paymentAccount: {
		find: Operations['paymentAccount.find']['endpoint'];
		list: Operations['paymentAccount.list']['endpoint'];
	};
	paymentAccountTransaction: {
		find: Operations['paymentAccountTransaction.find']['endpoint'];
		list: Operations['paymentAccountTransaction.list']['endpoint'];
	};
	payment: {
		create: Operations['payment.create']['endpoint'];
		list: Operations['payment.list']['endpoint'];
		find: Operations['payment.find']['endpoint'];
		update: Operations['payment.update']['endpoint'];
		cancel: Operations['payment.cancel']['endpoint'];
		retry: Operations['payment.retry']['endpoint'];
	};
	payoutItem: { list: Operations['payoutItem.list']['endpoint'] };
	payout: {
		list: Operations['payout.list']['endpoint'];
		find: Operations['payout.find']['endpoint'];
		update: Operations['payout.update']['endpoint'];
	};
	redirectFlow: {
		find: Operations['redirectFlow.find']['endpoint'];
		complete: Operations['redirectFlow.complete']['endpoint'];
	};
	refund: {
		create: Operations['refund.create']['endpoint'];
		list: Operations['refund.list']['endpoint'];
		find: Operations['refund.find']['endpoint'];
		update: Operations['refund.update']['endpoint'];
	};
	schemeIdentifier: {
		create: Operations['schemeIdentifier.create']['endpoint'];
		list: Operations['schemeIdentifier.list']['endpoint'];
		find: Operations['schemeIdentifier.find']['endpoint'];
	};
	subscription: {
		create: Operations['subscription.create']['endpoint'];
		list: Operations['subscription.list']['endpoint'];
		find: Operations['subscription.find']['endpoint'];
		update: Operations['subscription.update']['endpoint'];
		pause: Operations['subscription.pause']['endpoint'];
		resume: Operations['subscription.resume']['endpoint'];
		cancel: Operations['subscription.cancel']['endpoint'];
	};
	taxRate: {
		list: Operations['taxRate.list']['endpoint'];
		find: Operations['taxRate.find']['endpoint'];
	};
	transferredMandate: {
		transferredMandates: Operations['transferredMandate.transferredMandates']['endpoint'];
	};
	verificationDetail: {
		create: Operations['verificationDetail.create']['endpoint'];
		list: Operations['verificationDetail.list']['endpoint'];
	};
	webhook: {
		list: Operations['webhook.list']['endpoint'];
		find: Operations['webhook.find']['endpoint'];
		retry: Operations['webhook.retry']['endpoint'];
	};
} = {
	balance: { list: operations['balance.list'].endpoint },
	bankAccountHolderVerification: {
		create: operations['bankAccountHolderVerification.create'].endpoint,
		find: operations['bankAccountHolderVerification.find'].endpoint,
	},
	bankAuthorisation: { find: operations['bankAuthorisation.find'].endpoint },
	bankDetailsLookup: {
		create: operations['bankDetailsLookup.create'].endpoint,
	},
	billingRequestFlow: {
		initialise: operations['billingRequestFlow.initialise'].endpoint,
	},
	billingRequest: {
		create: operations['billingRequest.create'].endpoint,
		list: operations['billingRequest.list'].endpoint,
		collectCustomerDetails:
			operations['billingRequest.collectCustomerDetails'].endpoint,
		collectBankAccount:
			operations['billingRequest.collectBankAccount'].endpoint,
		confirmPayerDetails:
			operations['billingRequest.confirmPayerDetails'].endpoint,
		fulfil: operations['billingRequest.fulfil'].endpoint,
		cancel: operations['billingRequest.cancel'].endpoint,
		find: operations['billingRequest.find'].endpoint,
		notify: operations['billingRequest.notify'].endpoint,
		fallback: operations['billingRequest.fallback'].endpoint,
		chooseCurrency: operations['billingRequest.chooseCurrency'].endpoint,
		selectInstitution: operations['billingRequest.selectInstitution'].endpoint,
	},
	billingRequestTemplate: {
		list: operations['billingRequestTemplate.list'].endpoint,
		create: operations['billingRequestTemplate.create'].endpoint,
		find: operations['billingRequestTemplate.find'].endpoint,
		update: operations['billingRequestTemplate.update'].endpoint,
	},
	billingRequestWithAction: {
		createWithActions:
			operations['billingRequestWithAction.createWithActions'].endpoint,
	},
	block: {
		create: operations['block.create'].endpoint,
		list: operations['block.list'].endpoint,
		find: operations['block.find'].endpoint,
		disable: operations['block.disable'].endpoint,
		enable: operations['block.enable'].endpoint,
		block_by_ref: operations['block.block_by_ref'].endpoint,
	},
	creditorBankAccount: {
		create: operations['creditorBankAccount.create'].endpoint,
		list: operations['creditorBankAccount.list'].endpoint,
		find: operations['creditorBankAccount.find'].endpoint,
		disable: operations['creditorBankAccount.disable'].endpoint,
	},
	creditor: {
		create: operations['creditor.create'].endpoint,
		list: operations['creditor.list'].endpoint,
		find: operations['creditor.find'].endpoint,
		update: operations['creditor.update'].endpoint,
	},
	currencyExchangeRate: {
		list: operations['currencyExchangeRate.list'].endpoint,
	},
	customerBankAccount: {
		create: operations['customerBankAccount.create'].endpoint,
		list: operations['customerBankAccount.list'].endpoint,
		find: operations['customerBankAccount.find'].endpoint,
		update: operations['customerBankAccount.update'].endpoint,
		disable: operations['customerBankAccount.disable'].endpoint,
	},
	customerNotification: {
		handle: operations['customerNotification.handle'].endpoint,
	},
	customer: {
		create: operations['customer.create'].endpoint,
		list: operations['customer.list'].endpoint,
		find: operations['customer.find'].endpoint,
		update: operations['customer.update'].endpoint,
		remove: operations['customer.remove'].endpoint,
		submitDateOfBirth: operations['customer.submitDateOfBirth'].endpoint,
	},
	event: {
		list: operations['event.list'].endpoint,
		find: operations['event.find'].endpoint,
	},
	fundsAvailability: { check: operations['fundsAvailability.check'].endpoint },
	instalmentSchedule: {
		createWithDates: operations['instalmentSchedule.createWithDates'].endpoint,
		createWithSchedule:
			operations['instalmentSchedule.createWithSchedule'].endpoint,
		list: operations['instalmentSchedule.list'].endpoint,
		find: operations['instalmentSchedule.find'].endpoint,
		update: operations['instalmentSchedule.update'].endpoint,
		cancel: operations['instalmentSchedule.cancel'].endpoint,
	},
	institution: {
		list: operations['institution.list'].endpoint,
		list_for_billing_request:
			operations['institution.list_for_billing_request'].endpoint,
	},
	mandateImportEntry: {
		create: operations['mandateImportEntry.create'].endpoint,
		list: operations['mandateImportEntry.list'].endpoint,
	},
	mandateImport: {
		create: operations['mandateImport.create'].endpoint,
		find: operations['mandateImport.find'].endpoint,
		submit: operations['mandateImport.submit'].endpoint,
		cancel: operations['mandateImport.cancel'].endpoint,
	},
	mandate: {
		create: operations['mandate.create'].endpoint,
		list: operations['mandate.list'].endpoint,
		find: operations['mandate.find'].endpoint,
		update: operations['mandate.update'].endpoint,
		cancel: operations['mandate.cancel'].endpoint,
		reinstate: operations['mandate.reinstate'].endpoint,
	},
	negativeBalanceLimit: {
		list: operations['negativeBalanceLimit.list'].endpoint,
	},
	outboundPaymentImportEntry: {
		list: operations['outboundPaymentImportEntry.list'].endpoint,
	},
	outboundPaymentImport: {
		list: operations['outboundPaymentImport.list'].endpoint,
		find: operations['outboundPaymentImport.find'].endpoint,
	},
	outboundPayment: {
		create: operations['outboundPayment.create'].endpoint,
		list: operations['outboundPayment.list'].endpoint,
		withdraw: operations['outboundPayment.withdraw'].endpoint,
		cancel: operations['outboundPayment.cancel'].endpoint,
		approve: operations['outboundPayment.approve'].endpoint,
		find: operations['outboundPayment.find'].endpoint,
		update: operations['outboundPayment.update'].endpoint,
		stats: operations['outboundPayment.stats'].endpoint,
	},
	payerAuthorisation: {
		find: operations['payerAuthorisation.find'].endpoint,
		update: operations['payerAuthorisation.update'].endpoint,
		create: operations['payerAuthorisation.create'].endpoint,
		submit: operations['payerAuthorisation.submit'].endpoint,
		confirm: operations['payerAuthorisation.confirm'].endpoint,
	},
	paymentAccount: {
		find: operations['paymentAccount.find'].endpoint,
		list: operations['paymentAccount.list'].endpoint,
	},
	paymentAccountTransaction: {
		find: operations['paymentAccountTransaction.find'].endpoint,
		list: operations['paymentAccountTransaction.list'].endpoint,
	},
	payment: {
		create: operations['payment.create'].endpoint,
		list: operations['payment.list'].endpoint,
		find: operations['payment.find'].endpoint,
		update: operations['payment.update'].endpoint,
		cancel: operations['payment.cancel'].endpoint,
		retry: operations['payment.retry'].endpoint,
	},
	payoutItem: { list: operations['payoutItem.list'].endpoint },
	payout: {
		list: operations['payout.list'].endpoint,
		find: operations['payout.find'].endpoint,
		update: operations['payout.update'].endpoint,
	},
	redirectFlow: {
		find: operations['redirectFlow.find'].endpoint,
		complete: operations['redirectFlow.complete'].endpoint,
	},
	refund: {
		create: operations['refund.create'].endpoint,
		list: operations['refund.list'].endpoint,
		find: operations['refund.find'].endpoint,
		update: operations['refund.update'].endpoint,
	},
	schemeIdentifier: {
		create: operations['schemeIdentifier.create'].endpoint,
		list: operations['schemeIdentifier.list'].endpoint,
		find: operations['schemeIdentifier.find'].endpoint,
	},
	subscription: {
		create: operations['subscription.create'].endpoint,
		list: operations['subscription.list'].endpoint,
		find: operations['subscription.find'].endpoint,
		update: operations['subscription.update'].endpoint,
		pause: operations['subscription.pause'].endpoint,
		resume: operations['subscription.resume'].endpoint,
		cancel: operations['subscription.cancel'].endpoint,
	},
	taxRate: {
		list: operations['taxRate.list'].endpoint,
		find: operations['taxRate.find'].endpoint,
	},
	transferredMandate: {
		transferredMandates:
			operations['transferredMandate.transferredMandates'].endpoint,
	},
	verificationDetail: {
		create: operations['verificationDetail.create'].endpoint,
		list: operations['verificationDetail.list'].endpoint,
	},
	webhook: {
		list: operations['webhook.list'].endpoint,
		find: operations['webhook.find'].endpoint,
		retry: operations['webhook.retry'].endpoint,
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
export const gocardlessEndpointSchemas = Object.fromEntries(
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
export const gocardlessEndpointMeta = Object.fromEntries(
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
export const gocardlessEndpointInputSchemas: {
	[Id in OperationId]: Operations[Id]['input'];
} = project('input');
export const gocardlessEndpointOutputSchemas: {
	[Id in OperationId]: Operations[Id]['output'];
} = project('output');
