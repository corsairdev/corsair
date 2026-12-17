// Generated from https://docs.withorb.com/api-reference/orb-openapi.json
import { z } from 'zod';
import { responseObject } from './response';

export const responseAddress1 = responseObject({
	line1: z.string().nullable(),
	line2: z.string().nullable(),
	city: z.string().nullable(),
	state: z.string().nullable(),
	postal_code: z.string().nullable(),
	country: z.string().nullable(),
});
export const responseTaxRegistrationsItem2 = responseObject({
	code: z.string(),
	value: z.string(),
	applies_to: z.string().nullable(),
});
export const responsePaymentGatewayConnectionsItem3 = responseObject({
	payment_provider_type: z.literal(['stripe', 'adyen']),
	payment_gateway_connection_id: z.string(),
	is_default: z.boolean(),
});
export const responseDataItem4 = responseObject({
	id: z.string().min(1),
	external_billing_entity_id: z.string().nullable(),
	is_default: z.boolean(),
	status: z.literal(['active', 'archived']),
	name: z.string(),
	legal_name: z.string(),
	address: responseAddress1.nullable(),
	tax_registrations: z.array(responseTaxRegistrationsItem2),
	invoice_settings: responseObject({ memo: z.string().nullable() }),
	payment_gateway_connections: z.array(responsePaymentGatewayConnectionsItem3),
	default_payment_gateway_connection_id: z.string().nullable(),
	created_at: z.string(),
});
export const responsePaginationMetadata5 = responseObject({
	has_more: z.boolean(),
	next_cursor: z.string().nullable(),
});
export const responseListBillingEntitiesResult6 = responseObject({
	data: z.array(responseDataItem4),
	pagination_metadata: responsePaginationMetadata5,
});
export const args0 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	status: z.literal(['active', 'archived']).nullable().optional(),
});
export const inputAddress7 = z.strictObject({
	line1: z.string().nullable().optional(),
	line2: z.string().nullable().optional(),
	city: z.string().nullable().optional(),
	state: z.string().nullable().optional(),
	postal_code: z.string().nullable().optional(),
	country: z.string().min(1),
});
export const inputTaxRegistrationsItem8 = z.strictObject({
	code: z.string().min(1),
	value: z.string().min(1),
	applies_to: z.string().nullable().optional(),
});
export const inputInvoiceSettings9 = z
	.strictObject({ memo: z.string().nullable().optional() })
	.nullable();
export const inputCreateBillingEntityBody10 = z.strictObject({
	name: z.string().min(1),
	legal_name: z.string().min(1),
	address: inputAddress7,
	external_billing_entity_id: z.string().min(1).nullable().optional(),
	tax_registrations: z.array(inputTaxRegistrationsItem8).max(50).optional(),
	invoice_settings: inputInvoiceSettings9.optional(),
});
export const args1 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateBillingEntityBody10,
});
export const args2 = z.strictObject({
	external_billing_entity_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputPaymentGatewayConnectionsItem11 = z.strictObject({
	payment_provider_type: z.literal(['stripe', 'adyen']),
	payment_gateway_connection_id: z.string(),
});
export const inputUpdateBillingEntityExternalIdBody12 = z.strictObject({
	name: z.string().min(1).nullable().optional(),
	legal_name: z.string().min(1).nullable().optional(),
	address: inputAddress7.nullable().optional(),
	tax_registrations: z
		.array(inputTaxRegistrationsItem8)
		.max(50)
		.nullable()
		.optional(),
	invoice_settings: inputInvoiceSettings9.optional(),
	payment_gateway_connections: z
		.array(inputPaymentGatewayConnectionsItem11)
		.min(1)
		.nullable()
		.optional(),
	default_payment_gateway_connection_id: z.string().nullable().optional(),
});
export const args3 = z.strictObject({
	external_billing_entity_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBillingEntityExternalIdBody12,
});
export const args4 = z.strictObject({
	external_billing_entity_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args6 = z.strictObject({
	billing_entity_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args7 = z.strictObject({
	billing_entity_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBillingEntityExternalIdBody12,
});
export const args8 = z.strictObject({
	billing_entity_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseDataItem13 = responseObject({
	id: z.string().min(1),
	provider_type: z.literal(['stripe', 'adyen']),
	external_account_id: z.string().nullable(),
	is_default: z.boolean(),
	billing_entity_id: z.string(),
	created_at: z.string(),
});
export const responseListPaymentGatewayConnectionsResult14 = responseObject({
	data: z.array(responseDataItem13),
	pagination_metadata: responsePaginationMetadata5,
});
export const args10 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	provider_type: z.literal(['stripe', 'adyen']).nullable().optional(),
	billing_entity_id: z.string().nullable().optional(),
});
export const args11 = z.strictObject({
	payment_gateway_connection_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseType15 = z.literal([
	'credit_balance_depleted',
	'credit_balance_dropped',
	'credit_balance_recovered',
]);
export const responseType16 = z.union([
	responseType15,
	z.literal(['usage_exceeded', 'cost_exceeded', 'spend_exceeded']),
	z.literal(['license_balance_threshold_reached']),
]);
export const responseCustomer17 = responseObject({
	id: z.string().min(1),
	external_customer_id: z.string().nullable(),
});
export const responsePlan18 = responseObject({
	id: z.string().min(1).nullable(),
	external_plan_id: z.string().nullable(),
	name: z.string().nullable(),
	billing_entity_id: z.string().nullable().nullish(),
	plan_version: z.string(),
});
export const responseField19 = z.literal([
	'price_id',
	'item_id',
	'price_type',
	'currency',
	'pricing_unit_id',
]);
export const responsePriceFiltersItem20 = responseObject({
	field: responseField19,
	operator: z.literal(['includes', 'excludes']),
	values: z.array(z.string()),
});
export const responseThresholdOverridesItem21 = responseObject({
	group_keys: z.array(z.string()).nullable().nullish(),
	group_values: z.array(z.string()),
	thresholds: z.array(responseObject({ value: z.number() })),
});
export const responseBalanceAlertStatus22 = z.array(
	responseObject({ threshold_value: z.number(), in_alert: z.boolean() }),
);
export const responseDataItem23 = responseObject({
	id: z.string().min(1),
	type: responseType16,
	created_at: z.string(),
	enabled: z.boolean(),
	thresholds: z.array(responseObject({ value: z.number() })).nullable(),
	customer: responseCustomer17.nullable(),
	plan: responsePlan18.nullable(),
	subscription: responseObject({ id: z.string().min(1) }).nullable(),
	metric: responseObject({ id: z.string().min(1) }).nullable(),
	license_type: responseObject({ id: z.string().min(1) })
		.nullable()
		.nullish(),
	currency: z.string().nullable(),
	grouping_keys: z.array(z.string()).nullable().nullish(),
	price_filters: z.array(responsePriceFiltersItem20).nullable().nullish(),
	threshold_overrides: z
		.array(responseThresholdOverridesItem21)
		.nullable()
		.nullish(),
	balance_alert_status: responseBalanceAlertStatus22.nullable().nullish(),
});
export const responseListAlertsResult24 = responseObject({
	data: z.array(responseDataItem23),
	pagination_metadata: responsePaginationMetadata5,
});
export const args12 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	customer_id: z.string().nullable().optional(),
	external_customer_id: z.string().nullable().optional(),
	subscription_id: z.string().nullable().optional(),
	'created_at[gte]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[gt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lte]': z.iso.datetime({ offset: true }).nullable().optional(),
});
export const inputCreateCustomerAlertBody25 = z.strictObject({
	thresholds: z
		.array(z.strictObject({ value: z.number() }))
		.nullable()
		.optional(),
	type: responseType15,
	currency: z.string(),
});
export const args13 = z.strictObject({
	customer_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCustomerAlertBody25,
});
export const args14 = z.strictObject({
	external_customer_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCustomerAlertBody25,
});
export const inputPriceFiltersItem26 = z.strictObject({
	field: responseField19,
	operator: z.literal(['includes', 'excludes']),
	values: z.array(z.string()),
});
export const inputCreatePlanAlertBody27 = z.strictObject({
	thresholds: z.array(z.strictObject({ value: z.number() })),
	type: z.literal(['usage_exceeded', 'cost_exceeded', 'spend_exceeded']),
	metric_id: z.string().nullable().optional(),
	plan_version: z.int().nullable().optional(),
	grouping_keys: z.array(z.string()).nullable().optional(),
	currency: z.string().nullable().optional(),
	price_filters: z.array(inputPriceFiltersItem26).nullable().optional(),
});
export const args15 = z.strictObject({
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
	body: inputCreatePlanAlertBody27,
});
export const inputThresholdOverridesItem28 = z.strictObject({
	group_keys: z.array(z.string()).nullable().optional(),
	group_values: z.array(z.string()),
	thresholds: z.array(z.strictObject({ value: z.number() })),
});
export const inputCreateSubscriptionAlertBody29 = z.strictObject({
	thresholds: z.array(z.strictObject({ value: z.number() })),
	type: z.literal(['usage_exceeded', 'cost_exceeded', 'spend_exceeded']),
	metric_id: z.string().nullable().optional(),
	grouping_keys: z.array(z.string()).nullable().optional(),
	currency: z.string().nullable().optional(),
	price_filters: z.array(inputPriceFiltersItem26).nullable().optional(),
	threshold_overrides: z
		.array(inputThresholdOverridesItem28)
		.nullable()
		.optional(),
});
export const args16 = z.strictObject({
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
	body: inputCreateSubscriptionAlertBody29,
});
export const inputUpdateAlertBody30 = z.strictObject({
	thresholds: z.array(z.strictObject({ value: z.number() })),
	price_filters: z.array(inputPriceFiltersItem26).nullable().optional(),
	threshold_overrides: z
		.array(inputThresholdOverridesItem28)
		.nullable()
		.optional(),
});
export const args17 = z.strictObject({
	alert_configuration_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateAlertBody30,
});
export const args18 = z.strictObject({
	alert_configuration_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const result18 = responseObject({ status: z.literal(204) });
export const args19 = z.strictObject({
	alert_configuration_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	subscription_id: z.string().nullable().optional(),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args21 = z.strictObject({
	alert_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseDiscount31 = responseObject({
	discount_type: z.literal(['percentage']),
	applies_to_price_ids: z.array(z.string()).nullable().nullish(),
	filters: z.array(responsePriceFiltersItem20).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	percentage_discount: z.number(),
});
export const responseDiscount32 = responseObject({
	discount_type: z.literal(['amount']),
	applies_to_price_ids: z.array(z.string()).nullable().nullish(),
	filters: z.array(responsePriceFiltersItem20).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	amount_discount: z.string(),
});
export const responseDataItem33 = responseObject({
	id: z.string().min(1),
	redemption_code: z.string(),
	discount: z.union([responseDiscount31, responseDiscount32]),
	times_redeemed: z.int(),
	duration_in_months: z.int().nullable(),
	max_redemptions: z.int().nullable(),
	archived_at: z.string().nullable(),
});
export const responseListCouponsResult34 = responseObject({
	data: z.array(responseDataItem33),
	pagination_metadata: responsePaginationMetadata5,
});
export const args22 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	show_archived: z.boolean().nullable().optional(),
	redemption_code: z.string().nullable().optional(),
});
export const inputDiscount35 = z.strictObject({
	discount_type: z.literal(['percentage']),
	percentage_discount: z.number(),
});
export const inputDiscount36 = z.strictObject({
	discount_type: z.literal(['amount']),
	amount_discount: z.string(),
});
export const inputCreateCouponBody37 = z.strictObject({
	redemption_code: z.string(),
	discount: z.union([inputDiscount35, inputDiscount36]),
	duration_in_months: z.int().min(1.0).max(120.0).nullable().optional(),
	max_redemptions: z.int().min(1.0).max(1000000000.0).nullable().optional(),
});
export const args23 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCouponBody37,
});
export const args24 = z.strictObject({
	coupon_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args25 = z.strictObject({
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
export const responsePaymentProvider38 = z.literal([
	'quickbooks',
	'bill.com',
	'stripe_charge',
	'stripe_invoice',
	'netsuite',
	'adyen',
]);
export const responseAccountingProvidersItem39 = responseObject({
	provider_type: z.literal(['quickbooks', 'netsuite']),
	external_provider_id: z.string().nullable(),
});
export const responseAccountingSyncConfiguration40 = responseObject({
	excluded: z.boolean(),
	accounting_providers: z.array(responseAccountingProvidersItem39),
});
export const responseHierarchy41 = responseObject({
	parent: responseCustomer17.nullable(),
	children: z.array(responseCustomer17),
});
export const responseCustomer42 = responseObject({
	id: z.string().min(1),
	external_customer_id: z.string().nullable(),
	name: z.string(),
	timezone: z.string(),
	payment_provider_id: z.string().nullable(),
	payment_provider: responsePaymentProvider38.nullable(),
	created_at: z.string(),
	balance: z.string(),
	currency: z.string().nullable(),
	auto_collection: z.boolean(),
	exempt_from_automated_tax: z.boolean().nullable(),
	email_delivery: z.boolean(),
	auto_issuance: z.boolean().nullable(),
	accounting_sync_configuration: responseAccountingSyncConfiguration40
		.nullable()
		.nullish(),
	reporting_configuration: responseObject({ exempt: z.boolean() })
		.nullable()
		.nullish(),
	hierarchy: responseHierarchy41,
	automatic_tax_enabled: z.boolean().nullable().nullish(),
	billing_entity_id: z.string().nullable().nullish(),
});
export const responseMaximum43 = responseObject({
	maximum_amount: z.string(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_ids: z.array(z.string()),
});
export const responseMinimum44 = responseObject({
	minimum_amount: z.string(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_ids: z.array(z.string()),
});
export const responseFiltersItem45 = responseObject({
	field: z.json(),
	operator: z.json(),
	values: z.json(),
});
export const responseDiscount46 = responseObject({
	discount_type: z.literal(['percentage']),
	applies_to_price_ids: z.array(z.string()).nullable().nullish(),
	filters: z.array(responseFiltersItem45).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	percentage_discount: z.number(),
});
export const responseDiscount47 = responseObject({
	discount_type: z.literal(['trial']),
	applies_to_price_ids: z.array(z.string()).nullable().nullish(),
	filters: z.array(responseFiltersItem45).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	trial_amount_discount: z.string().nullable().nullish(),
	trial_percentage_discount: z.number().nullable().nullish(),
});
export const responseDiscount48 = responseObject({
	discount_type: z.literal(['usage']),
	applies_to_price_ids: z.array(z.string()).nullable().nullish(),
	filters: z.array(responseFiltersItem45).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	usage_discount: z.number(),
});
export const responseDiscount49 = responseObject({
	discount_type: z.literal(['amount']),
	applies_to_price_ids: z.array(z.string()).nullable().nullish(),
	filters: z.array(responseFiltersItem45).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	amount_discount: z.string(),
});
export const responseTiersItem50 = responseObject({
	lower_bound: z.number(),
	upper_bound: z.json().nullable().nullish(),
	percentage: z.number(),
});
export const responseDiscount51 = responseObject({
	discount_type: z.literal(['tiered_percentage']),
	applies_to_price_ids: z.array(z.string()).nullable().nullish(),
	filters: z.array(responseFiltersItem45).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	tiers: z.array(responseTiersItem50),
});
export const responseDiscount52 = z.union([
	responseDiscount46,
	responseDiscount47,
	responseDiscount48,
	responseDiscount49,
	responseDiscount51,
]);
export const responseProduct53 = responseObject({
	created_at: z.string(),
	id: z.string().min(1),
	name: z.string(),
});
export const responseTrialConfig54 = responseObject({
	trial_period: z.int().nullable(),
	trial_period_unit: z.literal(['days']),
});
export const responseDurationUnit55 = z.literal([
	'daily',
	'monthly',
	'quarterly',
	'semi_annual',
	'annual',
]);
export const responseMinimum56 = responseObject({
	minimum_amount: z.string(),
	filters: z.array(z.json()),
	applies_to_price_ids: z.array(z.json()),
});
export const responseMaximum57 = responseObject({
	maximum_amount: z.string(),
	filters: z.array(z.json()),
	applies_to_price_ids: z.array(z.json()),
});
export const responseDiscount58 = responseObject({
	discount_type: z.json(),
	applies_to_price_ids: z.json().nullish(),
	filters: z.json().nullish(),
	reason: z.json().nullish(),
	percentage_discount: z.json(),
});
export const responseDiscount59 = responseObject({
	discount_type: z.json(),
	applies_to_price_ids: z.json().nullish(),
	filters: z.json().nullish(),
	reason: z.json().nullish(),
	trial_amount_discount: z.json().nullish(),
	trial_percentage_discount: z.json().nullish(),
});
export const responseDiscount60 = responseObject({
	discount_type: z.json(),
	applies_to_price_ids: z.json().nullish(),
	filters: z.json().nullish(),
	reason: z.json().nullish(),
	usage_discount: z.json(),
});
export const responseDiscount61 = responseObject({
	discount_type: z.json(),
	applies_to_price_ids: z.json().nullish(),
	filters: z.json().nullish(),
	reason: z.json().nullish(),
	amount_discount: z.json(),
});
export const responseDiscount62 = responseObject({
	discount_type: z.json(),
	applies_to_price_ids: z.json().nullish(),
	filters: z.json().nullish(),
	reason: z.json().nullish(),
	tiers: z.json(),
});
export const responseDiscount63 = z.union([
	responseDiscount58,
	responseDiscount59,
	responseDiscount60,
	responseDiscount61,
	responseDiscount62,
]);
export const responsePlanPhasesItem64 = responseObject({
	id: z.string().min(1),
	description: z.string().nullable(),
	duration: z.int().nullable(),
	duration_unit: responseDurationUnit55.nullable(),
	name: z.string(),
	order: z.int(),
	price_ids: z.array(z.string()),
	minimum: responseMinimum56.nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
	minimum_amount: z.string().nullable(),
	discount: responseDiscount63.nullable(),
});
export const responseBasePlan65 = responseObject({
	id: z.string().min(1).nullable(),
	external_plan_id: z.string().nullable(),
	name: z.string().nullable(),
	billing_entity_id: z.string().nullable().nullish(),
});
export const responseUnitConfig66 = responseObject({
	unit_amount: z.string(),
	scaling_factor: z.number().nullable().nullish(),
	prorated: z.boolean().nullish(),
});
export const responseCadence67 = z.literal([
	'one_time',
	'monthly',
	'quarterly',
	'semi_annual',
	'annual',
	'custom',
]);
export const responseBillingCycleConfiguration68 = responseObject({
	duration: z.int(),
	duration_unit: z.literal(['day', 'month']),
});
export const responseDimensionalPriceConfiguration69 = responseObject({
	dimensional_price_group_id: z.string(),
	dimension_values: z.array(z.json()),
});
export const responseConversionRateConfig70 = responseObject({
	conversion_rate_type: z.json(),
	unit_config: z.json(),
});
export const responseConversionRateConfig71 = responseObject({
	conversion_rate_type: z.json(),
	tiered_config: z.json(),
});
export const responseConversionRateConfig72 = z.union([
	responseConversionRateConfig70,
	responseConversionRateConfig71,
]);
export const responseCreditAllocation73 = responseObject({
	currency: z.string(),
	allows_rollover: z.boolean(),
	custom_expiration: z.json().nullable(),
	filters: z.array(z.json()).nullish(),
	license_type_id: z.json().nullable().nullish(),
});
export const responseLicenseType74 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	grouping_key: z.string(),
});
export const responsePricesItem75 = responseObject({
	model_type: z.literal(['unit']),
	unit_config: responseUnitConfig66,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem76 = responseObject({
	first_unit: z.json(),
	last_unit: z.json().nullish(),
	unit_amount: z.json(),
});
export const responseTieredConfig77 = responseObject({
	tiers: z.array(responseTiersItem76),
	prorated: z.boolean().nullish(),
});
export const responsePricesItem78 = responseObject({
	model_type: z.literal(['tiered']),
	tiered_config: responseTieredConfig77,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem79 = responseObject({
	maximum_units: z.json().nullish(),
	unit_amount: z.json(),
});
export const responsePricesItem80 = responseObject({
	model_type: z.literal(['bulk']),
	bulk_config: responseObject({ tiers: z.array(responseTiersItem79) }),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem81 = responseObject({
	tier_lower_bound: z.json().nullish(),
	unit_amount: z.json(),
});
export const responseFilters82 = z.array(
	responseObject({ property_key: z.json(), property_value: z.json() }),
);
export const responseBulkWithFiltersConfig83 = responseObject({
	tiers: z.array(responseTiersItem81),
	filters: responseFilters82,
});
export const responsePricesItem84 = responseObject({
	model_type: z.literal(['bulk_with_filters']),
	bulk_with_filters_config: responseBulkWithFiltersConfig83,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem85 = responseObject({
	model_type: z.literal(['package']),
	package_config: responseObject({
		package_amount: z.string(),
		package_size: z.int(),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixValuesItem86 = responseObject({
	unit_amount: z.json(),
	scaling_factor: z.json().nullish(),
	dimension_values: z.json(),
});
export const responseMatrixConfig87 = responseObject({
	dimensions: z.array(z.json().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.number().nullable().nullish(),
	matrix_values: z.array(responseMatrixValuesItem86),
});
export const responsePricesItem88 = responseObject({
	model_type: z.literal(['matrix']),
	matrix_config: responseMatrixConfig87,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseConsumptionTable89 = z.array(
	responseObject({ threshold: z.json(), total_amount: z.json() }),
);
export const responseThresholdTotalAmountConfig90 = responseObject({
	consumption_table: responseConsumptionTable89,
	prorate: z.boolean().nullable().nullish(),
});
export const responsePricesItem91 = responseObject({
	model_type: z.literal(['threshold_total_amount']),
	threshold_total_amount_config: responseThresholdTotalAmountConfig90,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiers92 = z.array(
	responseObject({ tier_lower_bound: z.json(), per_unit: z.json() }),
);
export const responsePricesItem93 = responseObject({
	model_type: z.literal(['tiered_package']),
	tiered_package_config: responseObject({
		tiers: responseTiers92,
		package_size: z.string(),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem94 = responseObject({
	tier_lower_bound: z.json(),
	unit_amount: z.json(),
	minimum_amount: z.json(),
});
export const responseTieredWithMinimumConfig95 = responseObject({
	tiers: z.array(responseTiersItem94),
	hide_zero_amount_tiers: z.boolean().nullish(),
	prorate: z.boolean().nullish(),
});
export const responsePricesItem96 = responseObject({
	model_type: z.literal(['tiered_with_minimum']),
	tiered_with_minimum_config: responseTieredWithMinimumConfig95,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiers97 = z.array(
	responseObject({ tier_lower_bound: z.json(), unit_amount: z.json() }),
);
export const responsePricesItem98 = responseObject({
	model_type: z.literal(['grouped_tiered']),
	grouped_tiered_config: responseObject({
		tiers: responseTiers97,
		grouping_key: z.string(),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem99 = responseObject({
	dimension_value: z.json(),
	tier_lower_bound: z.json(),
	unit_amount: z.json(),
});
export const responseGroupedTieredMatrixConfig100 = responseObject({
	dimension: z.string(),
	default_unit_amount: z.string(),
	tiers: z.array(responseTiersItem99),
});
export const responsePricesItem101 = responseObject({
	model_type: z.literal(['grouped_tiered_matrix']),
	grouped_tiered_matrix_config: responseGroupedTieredMatrixConfig100,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem102 = responseObject({
	tier_lower_bound: z.json(),
	per_unit: z.json(),
	minimum_amount: z.json(),
});
export const responseTieredPackageWithMinimumConfig103 = responseObject({
	tiers: z.array(responseTiersItem102),
	package_size: z.number(),
});
export const responsePricesItem104 = responseObject({
	model_type: z.literal(['tiered_package_with_minimum']),
	tiered_package_with_minimum_config: responseTieredPackageWithMinimumConfig103,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePackageWithAllocationConfig105 = responseObject({
	package_amount: z.string(),
	package_size: z.string(),
	allocation: z.string(),
});
export const responsePricesItem106 = responseObject({
	model_type: z.literal(['package_with_allocation']),
	package_with_allocation_config: responsePackageWithAllocationConfig105,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem107 = responseObject({
	model_type: z.literal(['unit_with_percent']),
	unit_with_percent_config: responseObject({
		unit_amount: z.string(),
		percent: z.string(),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixWithAllocationConfig108 = responseObject({
	dimensions: z.array(z.json().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.string().nullable().nullish(),
	allocation: z.string(),
	matrix_values: z.array(responseMatrixValuesItem86),
});
export const responsePricesItem109 = responseObject({
	model_type: z.literal(['matrix_with_allocation']),
	matrix_with_allocation_config: responseMatrixWithAllocationConfig108,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem110 = responseObject({
	dimension_values: z.json(),
	tier_lower_bound: z.json(),
	unit_amount: z.json(),
});
export const responseTieredMatrixWithAllocationConfig111 = responseObject({
	dimensions: z.array(z.string()),
	allocation: z.string(),
	default_unit_amount: z.string(),
	tiers: z.array(responseTiersItem110),
});
export const responsePricesItem112 = responseObject({
	model_type: z.literal(['tiered_matrix_with_allocation']),
	tiered_matrix_with_allocation_config:
		responseTieredMatrixWithAllocationConfig111,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixValuesItem113 = responseObject({
	first_dimension_value: z.json(),
	second_dimension_value: z.json().nullish(),
	unit_amount: z.json(),
});
export const responseThresholdDiscountGroupsItem114 = responseObject({
	description: z.json().nullish(),
	cell_coordinates: z.json(),
	threshold_amount: z.json(),
	below_threshold_discount_percentage: z.json(),
	above_threshold_discount_percentage: z.json(),
});
export const responseMatrixWithThresholdDiscountsConfig115 = responseObject({
	first_dimension: z.string(),
	second_dimension: z.string().nullable().nullish(),
	default_unit_amount: z.string(),
	matrix_values: z.array(responseMatrixValuesItem113),
	threshold_discount_groups: z
		.array(responseThresholdDiscountGroupsItem114)
		.nullish(),
});
export const responsePricesItem116 = responseObject({
	model_type: z.literal(['matrix_with_threshold_discounts']),
	matrix_with_threshold_discounts_config:
		responseMatrixWithThresholdDiscountsConfig115,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem117 = responseObject({
	model_type: z.literal(['tiered_with_proration']),
	tiered_with_proration_config: responseObject({ tiers: responseTiers97 }),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem118 = responseObject({
	model_type: z.literal(['unit_with_proration']),
	unit_with_proration_config: responseObject({ unit_amount: z.string() }),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseGroupedAllocationConfig119 = responseObject({
	grouping_key: z.string(),
	overage_unit_rate: z.string(),
	allocation: z.string(),
});
export const responsePricesItem120 = responseObject({
	model_type: z.literal(['grouped_allocation']),
	grouped_allocation_config: responseGroupedAllocationConfig119,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem121 = responseObject({
	model_type: z.literal(['bulk_with_proration']),
	bulk_with_proration_config: responseObject({
		tiers: z.array(responseTiersItem81),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseGroupedWithProratedMinimumConfig122 = responseObject({
	grouping_key: z.string(),
	unit_rate: z.string(),
	minimum: z.string(),
});
export const responsePricesItem123 = responseObject({
	model_type: z.literal(['grouped_with_prorated_minimum']),
	grouped_with_prorated_minimum_config:
		responseGroupedWithProratedMinimumConfig122,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseScalingFactors124 = z.array(
	responseObject({ scaling_value: z.json(), scaling_factor: z.json() }),
);
export const responseUnitAmounts125 = z.array(
	responseObject({ pricing_value: z.json(), unit_amount: z.json() }),
);
export const responseGroupedWithMeteredMinimumConfig126 = responseObject({
	grouping_key: z.string(),
	pricing_key: z.string(),
	scaling_key: z.string(),
	scaling_factors: responseScalingFactors124,
	unit_amounts: responseUnitAmounts125,
	minimum_unit_amount: z.string(),
});
export const responsePricesItem127 = responseObject({
	model_type: z.literal(['grouped_with_metered_minimum']),
	grouped_with_metered_minimum_config:
		responseGroupedWithMeteredMinimumConfig126,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseGroupedWithMinMaxThresholdsConfig128 = responseObject({
	grouping_key: z.string(),
	per_unit_rate: z.string(),
	minimum_charge: z.string(),
	maximum_charge: z.string(),
});
export const responsePricesItem129 = responseObject({
	model_type: z.literal(['grouped_with_min_max_thresholds']),
	grouped_with_min_max_thresholds_config:
		responseGroupedWithMinMaxThresholdsConfig128,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseUnitAmountsItem130 = responseObject({
	display_name: z.json(),
	dimension_value: z.json(),
	unit_amount: z.json(),
});
export const responseMatrixWithDisplayNameConfig131 = responseObject({
	dimension: z.string(),
	unit_amounts: z.array(responseUnitAmountsItem130),
});
export const responsePricesItem132 = responseObject({
	model_type: z.literal(['matrix_with_display_name']),
	matrix_with_display_name_config: responseMatrixWithDisplayNameConfig131,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseGroupedTieredPackageConfig133 = responseObject({
	tiers: responseTiers92,
	package_size: z.string(),
	grouping_key: z.string(),
});
export const responsePricesItem134 = responseObject({
	model_type: z.literal(['grouped_tiered_package']),
	grouped_tiered_package_config: responseGroupedTieredPackageConfig133,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMaxGroupTieredPackageConfig135 = responseObject({
	tiers: responseTiers97,
	package_size: z.string(),
	grouping_key: z.string(),
});
export const responsePricesItem136 = responseObject({
	model_type: z.literal(['max_group_tiered_package']),
	max_group_tiered_package_config: responseMaxGroupTieredPackageConfig135,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixScalingFactorsItem137 = responseObject({
	first_dimension_value: z.json(),
	second_dimension_value: z.json().nullish(),
	scaling_factor: z.json(),
});
export const responseScalableMatrixWithUnitPricingConfig138 = responseObject({
	grouping_key: z.string().nullable().nullish(),
	unit_price: z.string(),
	first_dimension: z.string(),
	second_dimension: z.string().nullable().nullish(),
	matrix_scaling_factors: z.array(responseMatrixScalingFactorsItem137),
	prorate: z.boolean().nullable().nullish(),
});
export const responsePricesItem139 = responseObject({
	model_type: z.literal(['scalable_matrix_with_unit_pricing']),
	scalable_matrix_with_unit_pricing_config:
		responseScalableMatrixWithUnitPricingConfig138,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseScalableMatrixWithTieredPricingConfig140 = responseObject({
	tiers: responseTiers97,
	first_dimension: z.string(),
	second_dimension: z.string().nullable().nullish(),
	matrix_scaling_factors: z.array(responseMatrixScalingFactorsItem137),
});
export const responsePricesItem141 = responseObject({
	model_type: z.literal(['scalable_matrix_with_tiered_pricing']),
	scalable_matrix_with_tiered_pricing_config:
		responseScalableMatrixWithTieredPricingConfig140,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseDimensionValuesItem142 = responseObject({
	tier_lower_bound: z.json(),
	grouping_key: z.json(),
	unit_amount: z.json(),
});
export const responseCumulativeGroupedBulkConfig143 = responseObject({
	group: z.string(),
	dimension_values: z.array(responseDimensionValuesItem142),
});
export const responsePricesItem144 = responseObject({
	model_type: z.literal(['cumulative_grouped_bulk']),
	cumulative_grouped_bulk_config: responseCumulativeGroupedBulkConfig143,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseCumulativeGroupedAllocationConfig145 = responseObject({
	grouping_key: z.string(),
	group_allocation: z.string(),
	cumulative_allocation: z.string(),
	unit_amount: z.string(),
});
export const responsePricesItem146 = responseObject({
	model_type: z.literal(['cumulative_grouped_allocation']),
	cumulative_grouped_allocation_config:
		responseCumulativeGroupedAllocationConfig145,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixValues147 = z.array(
	responseObject({ unit_amount: z.json(), dimension_values: z.json() }),
);
export const responseDailyCreditAllowanceConfig148 = responseObject({
	event_day_property: z.string(),
	dimensions: z.array(z.json().nullable()),
	default_unit_amount: z.string(),
	daily_allowance: z.string(),
	matrix_values: responseMatrixValues147,
});
export const responsePricesItem149 = responseObject({
	model_type: z.literal(['daily_credit_allowance']),
	daily_credit_allowance_config: responseDailyCreditAllowanceConfig148,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMeteredAllowanceConfig150 = responseObject({
	grouping_key: z.string(),
	consumption_grouping_value: z.string(),
	allowance_grouping_value: z.string(),
	unit_amount: z.string(),
	consumption_display_name: z.string().nullish(),
	allowance_display_name: z.string().nullish(),
});
export const responsePricesItem151 = responseObject({
	model_type: z.literal(['metered_allowance']),
	metered_allowance_config: responseMeteredAllowanceConfig150,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMinimumCompositeConfig152 = responseObject({
	minimum_amount: z.string(),
	prorated: z.boolean().nullish(),
});
export const responsePricesItem153 = responseObject({
	model_type: z.literal(['minimum_composite']),
	minimum_composite_config: responseMinimumCompositeConfig152,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePercentConfig154 = responseObject({
	percent: z.number(),
	minimum_amount: z.string().nullable().nullish(),
	maximum_amount: z.string().nullable().nullish(),
	prorated: z.boolean().nullish(),
});
export const responsePricesItem155 = responseObject({
	model_type: z.literal(['percent']),
	percent_config: responsePercentConfig154,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseEventOutputConfig156 = responseObject({
	unit_rating_key: z.string(),
	grouping_key: z.string().nullable().nullish(),
	default_unit_rate: z.string().nullable().nullish(),
});
export const responsePricesItem157 = responseObject({
	model_type: z.literal(['event_output']),
	event_output_config: responseEventOutputConfig156,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseUnitWithMultiplierConfig158 = responseObject({
	unit_amount: z.string(),
	multiplier_key: z.string(),
	display_name_key: z.string(),
	default_display_name: z.string(),
});
export const responsePricesItem159 = responseObject({
	model_type: z.literal(['unit_with_multiplier']),
	unit_with_multiplier_config: responseUnitWithMultiplierConfig158,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration69
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig72.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation73.nullable(),
	composite_price_filters: z.array(responseFiltersItem45).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount63.nullable(),
	minimum: responseMinimum56.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum57.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem160 = z.union([
	responsePricesItem75,
	responsePricesItem78,
	responsePricesItem80,
	responsePricesItem84,
	responsePricesItem85,
	responsePricesItem88,
	responsePricesItem91,
	responsePricesItem93,
	responsePricesItem96,
	responsePricesItem98,
	responsePricesItem101,
	responsePricesItem104,
	responsePricesItem106,
	responsePricesItem107,
	responsePricesItem109,
	responsePricesItem112,
	responsePricesItem116,
	responsePricesItem117,
	responsePricesItem118,
	responsePricesItem120,
	responsePricesItem121,
	responsePricesItem123,
	responsePricesItem127,
	responsePricesItem129,
	responsePricesItem132,
	responsePricesItem134,
	responsePricesItem136,
	responsePricesItem139,
	responsePricesItem141,
	responsePricesItem144,
	responsePricesItem146,
	responsePricesItem149,
	responsePricesItem151,
	responsePricesItem153,
	responsePricesItem155,
	responsePricesItem157,
	responsePricesItem159,
]);
export const responseFiltersItem161 = responseObject({
	field: responseField19,
	operator: z.literal(['includes', 'excludes']),
	values: z.array(z.json()),
});
export const responseAdjustmentsItem162 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responseFiltersItem161),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['usage_discount']),
	usage_discount: z.number(),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustmentsItem163 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responseFiltersItem161),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['amount_discount']),
	amount_discount: z.string(),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustmentsItem164 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responseFiltersItem161),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['percentage_discount']),
	percentage_discount: z.number(),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustmentsItem165 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responseFiltersItem161),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['tiered_percentage_discount']),
	tiers: z.array(responseTiersItem50),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustmentsItem166 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responseFiltersItem161),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['minimum']),
	minimum_amount: z.string(),
	item_id: z.string(),
	prorated: z.boolean().nullish(),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustmentsItem167 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responseFiltersItem161),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['maximum']),
	maximum_amount: z.string(),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustmentsItem168 = z.union([
	responseAdjustmentsItem162,
	responseAdjustmentsItem163,
	responseAdjustmentsItem164,
	responseAdjustmentsItem165,
	responseAdjustmentsItem166,
	responseAdjustmentsItem167,
]);
export const responsePlan169 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	description: z.string(),
	maximum_amount: z.string().nullable(),
	minimum_amount: z.string().nullable(),
	created_at: z.string(),
	status: z.literal(['active', 'archived', 'draft']),
	maximum: responseMaximum43.nullable(),
	minimum: responseMinimum44.nullable(),
	discount: responseDiscount52.nullable(),
	product: responseProduct53,
	version: z.int(),
	has_draft: z.boolean(),
	trial_config: responseTrialConfig54,
	plan_phases: z.array(responsePlanPhasesItem64).nullable(),
	base_plan: responseBasePlan65.nullable(),
	base_plan_id: z.string().nullable(),
	external_plan_id: z.string().nullable(),
	currency: z.string(),
	invoicing_currency: z.string(),
	net_terms: z.int().nullable(),
	default_invoice_memo: z.string().nullable(),
	billing_entity_id: z.string().nullable(),
	prices: z.array(responsePricesItem160),
	adjustments: z.array(responseAdjustmentsItem168),
});
export const responseFixedFeeQuantityScheduleItem170 = responseObject({
	price_id: z.string(),
	start_date: z.string(),
	end_date: z.string().nullable(),
	quantity: z.number(),
});
export const responseRedeemedCoupon171 = responseObject({
	coupon_id: z.string(),
	start_date: z.string(),
	end_date: z.string().nullable(),
});
export const responseBillingCycleAnchorConfiguration172 = responseObject({
	day: z.int(),
	month: z.int().nullable().nullish(),
	year: z.int().nullable().nullish(),
});
export const responseDimensionalPriceConfiguration173 = responseObject({
	dimensional_price_group_id: z.string(),
	dimension_values: z.array(z.string()),
});
export const responseConversionRateConfig174 = responseObject({
	conversion_rate_type: z.literal(['unit']),
	unit_config: responseObject({ unit_amount: z.json() }),
});
export const responseConversionRateConfig175 = responseObject({
	conversion_rate_type: z.literal(['tiered']),
	tiered_config: responseObject({ tiers: z.json() }),
});
export const responseConversionRateConfig176 = z.union([
	responseConversionRateConfig174,
	responseConversionRateConfig175,
]);
export const responseCustomExpiration177 = responseObject({
	duration: z.json(),
	duration_unit: z.json(),
}).nullable();
export const responseCreditAllocation178 = responseObject({
	currency: z.string(),
	allows_rollover: z.boolean(),
	custom_expiration: responseCustomExpiration177,
	filters: z.array(responseFiltersItem45).nullish(),
	license_type_id: z.string().nullable().nullish(),
});
export const responseDiscount179 = responseObject({
	discount_type: z.literal(['percentage']),
	applies_to_price_ids: z.json().nullable().nullish(),
	filters: z.json().nullable().nullish(),
	reason: z.json().nullable().nullish(),
	percentage_discount: z.number(),
});
export const responseDiscount180 = responseObject({
	discount_type: z.literal(['trial']),
	applies_to_price_ids: z.json().nullable().nullish(),
	filters: z.json().nullable().nullish(),
	reason: z.json().nullable().nullish(),
	trial_amount_discount: z.json().nullable().nullish(),
	trial_percentage_discount: z.json().nullable().nullish(),
});
export const responseDiscount181 = responseObject({
	discount_type: z.literal(['usage']),
	applies_to_price_ids: z.json().nullable().nullish(),
	filters: z.json().nullable().nullish(),
	reason: z.json().nullable().nullish(),
	usage_discount: z.number(),
});
export const responseDiscount182 = responseObject({
	discount_type: z.literal(['amount']),
	applies_to_price_ids: z.json().nullable().nullish(),
	filters: z.json().nullable().nullish(),
	reason: z.json().nullable().nullish(),
	amount_discount: z.string(),
});
export const responseDiscount183 = responseObject({
	discount_type: z.literal(['tiered_percentage']),
	applies_to_price_ids: z.json().nullable().nullish(),
	filters: z.json().nullable().nullish(),
	reason: z.json().nullable().nullish(),
	tiers: z.array(z.json()),
});
export const responseDiscount184 = z.union([
	responseDiscount179,
	responseDiscount180,
	responseDiscount181,
	responseDiscount182,
	responseDiscount183,
]);
export const responseMinimum185 = responseObject({
	minimum_amount: z.string(),
	filters: z.array(responseFiltersItem45),
	applies_to_price_ids: z.array(z.string()),
});
export const responseMaximum186 = responseObject({
	maximum_amount: z.string(),
	filters: z.array(responseFiltersItem45),
	applies_to_price_ids: z.array(z.string()),
});
export const responsePrice187 = responseObject({
	model_type: z.literal(['unit']),
	unit_config: responseUnitConfig66,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem188 = responseObject({
	first_unit: z.number(),
	last_unit: z.json().nullable().nullish(),
	unit_amount: z.string(),
});
export const responseTieredConfig189 = responseObject({
	tiers: z.array(responseTiersItem188),
	prorated: z.boolean().nullish(),
});
export const responsePrice190 = responseObject({
	model_type: z.literal(['tiered']),
	tiered_config: responseTieredConfig189,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem191 = responseObject({
	maximum_units: z.json().nullable().nullish(),
	unit_amount: z.string(),
});
export const responsePrice192 = responseObject({
	model_type: z.literal(['bulk']),
	bulk_config: responseObject({ tiers: z.array(responseTiersItem191) }),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem193 = responseObject({
	tier_lower_bound: z.json().nullable().nullish(),
	unit_amount: z.string(),
});
export const responseFiltersItem194 = responseObject({
	property_key: z.string(),
	property_value: z.string(),
});
export const responseBulkWithFiltersConfig195 = responseObject({
	tiers: z.array(responseTiersItem193),
	filters: z.array(responseFiltersItem194),
});
export const responsePrice196 = responseObject({
	model_type: z.literal(['bulk_with_filters']),
	bulk_with_filters_config: responseBulkWithFiltersConfig195,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice197 = responseObject({
	model_type: z.literal(['package']),
	package_config: responseObject({
		package_amount: z.string(),
		package_size: z.int(),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixValuesItem198 = responseObject({
	unit_amount: z.string(),
	scaling_factor: z.json().nullable().nullish(),
	dimension_values: z.array(z.json()),
});
export const responseMatrixConfig199 = responseObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.number().nullable().nullish(),
	matrix_values: z.array(responseMatrixValuesItem198),
});
export const responsePrice200 = responseObject({
	model_type: z.literal(['matrix']),
	matrix_config: responseMatrixConfig199,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseConsumptionTable201 = z.array(
	responseObject({ threshold: z.string(), total_amount: z.string() }),
);
export const responseThresholdTotalAmountConfig202 = responseObject({
	consumption_table: responseConsumptionTable201,
	prorate: z.boolean().nullable().nullish(),
});
export const responsePrice203 = responseObject({
	model_type: z.literal(['threshold_total_amount']),
	threshold_total_amount_config: responseThresholdTotalAmountConfig202,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiers204 = z.array(
	responseObject({ tier_lower_bound: z.string(), per_unit: z.string() }),
);
export const responsePrice205 = responseObject({
	model_type: z.literal(['tiered_package']),
	tiered_package_config: responseObject({
		tiers: responseTiers204,
		package_size: z.string(),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem206 = responseObject({
	tier_lower_bound: z.string(),
	unit_amount: z.string(),
	minimum_amount: z.string(),
});
export const responseTieredWithMinimumConfig207 = responseObject({
	tiers: z.array(responseTiersItem206),
	hide_zero_amount_tiers: z.boolean().nullish(),
	prorate: z.boolean().nullish(),
});
export const responsePrice208 = responseObject({
	model_type: z.literal(['tiered_with_minimum']),
	tiered_with_minimum_config: responseTieredWithMinimumConfig207,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem209 = responseObject({
	tier_lower_bound: z.string(),
	unit_amount: z.string(),
});
export const responseGroupedTieredConfig210 = responseObject({
	tiers: z.array(responseTiersItem209),
	grouping_key: z.string(),
});
export const responsePrice211 = responseObject({
	model_type: z.literal(['grouped_tiered']),
	grouped_tiered_config: responseGroupedTieredConfig210,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem212 = responseObject({
	dimension_value: z.string(),
	tier_lower_bound: z.string(),
	unit_amount: z.string(),
});
export const responseGroupedTieredMatrixConfig213 = responseObject({
	dimension: z.string(),
	default_unit_amount: z.string(),
	tiers: z.array(responseTiersItem212),
});
export const responsePrice214 = responseObject({
	model_type: z.literal(['grouped_tiered_matrix']),
	grouped_tiered_matrix_config: responseGroupedTieredMatrixConfig213,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem215 = responseObject({
	tier_lower_bound: z.string(),
	per_unit: z.string(),
	minimum_amount: z.string(),
});
export const responseTieredPackageWithMinimumConfig216 = responseObject({
	tiers: z.array(responseTiersItem215),
	package_size: z.number(),
});
export const responsePrice217 = responseObject({
	model_type: z.literal(['tiered_package_with_minimum']),
	tiered_package_with_minimum_config: responseTieredPackageWithMinimumConfig216,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice218 = responseObject({
	model_type: z.literal(['package_with_allocation']),
	package_with_allocation_config: responsePackageWithAllocationConfig105,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice219 = responseObject({
	model_type: z.literal(['unit_with_percent']),
	unit_with_percent_config: responseObject({
		unit_amount: z.string(),
		percent: z.string(),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixWithAllocationConfig220 = responseObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.string().nullable().nullish(),
	allocation: z.string(),
	matrix_values: z.array(responseMatrixValuesItem198),
});
export const responsePrice221 = responseObject({
	model_type: z.literal(['matrix_with_allocation']),
	matrix_with_allocation_config: responseMatrixWithAllocationConfig220,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseTiersItem222 = responseObject({
	dimension_values: z.array(z.json()),
	tier_lower_bound: z.string(),
	unit_amount: z.string(),
});
export const responseTieredMatrixWithAllocationConfig223 = responseObject({
	dimensions: z.array(z.string()),
	allocation: z.string(),
	default_unit_amount: z.string(),
	tiers: z.array(responseTiersItem222),
});
export const responsePrice224 = responseObject({
	model_type: z.literal(['tiered_matrix_with_allocation']),
	tiered_matrix_with_allocation_config:
		responseTieredMatrixWithAllocationConfig223,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixValuesItem225 = responseObject({
	first_dimension_value: z.string(),
	second_dimension_value: z.json().nullable().nullish(),
	unit_amount: z.string(),
});
export const responseThresholdDiscountGroupsItem226 = responseObject({
	description: z.json().nullable().nullish(),
	cell_coordinates: z.string(),
	threshold_amount: z.string(),
	below_threshold_discount_percentage: z.string(),
	above_threshold_discount_percentage: z.string(),
});
export const responseMatrixWithThresholdDiscountsConfig227 = responseObject({
	first_dimension: z.string(),
	second_dimension: z.string().nullable().nullish(),
	default_unit_amount: z.string(),
	matrix_values: z.array(responseMatrixValuesItem225),
	threshold_discount_groups: z
		.array(responseThresholdDiscountGroupsItem226)
		.nullish(),
});
export const responsePrice228 = responseObject({
	model_type: z.literal(['matrix_with_threshold_discounts']),
	matrix_with_threshold_discounts_config:
		responseMatrixWithThresholdDiscountsConfig227,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice229 = responseObject({
	model_type: z.literal(['tiered_with_proration']),
	tiered_with_proration_config: responseObject({
		tiers: z.array(responseTiersItem209),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice230 = responseObject({
	model_type: z.literal(['unit_with_proration']),
	unit_with_proration_config: responseObject({ unit_amount: z.string() }),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice231 = responseObject({
	model_type: z.literal(['grouped_allocation']),
	grouped_allocation_config: responseGroupedAllocationConfig119,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice232 = responseObject({
	model_type: z.literal(['bulk_with_proration']),
	bulk_with_proration_config: responseObject({
		tiers: z.array(responseTiersItem193),
	}),
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice233 = responseObject({
	model_type: z.literal(['grouped_with_prorated_minimum']),
	grouped_with_prorated_minimum_config:
		responseGroupedWithProratedMinimumConfig122,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseScalingFactorsItem234 = responseObject({
	scaling_value: z.string(),
	scaling_factor: z.string(),
});
export const responseUnitAmounts235 = z.array(
	responseObject({ pricing_value: z.string(), unit_amount: z.string() }),
);
export const responseGroupedWithMeteredMinimumConfig236 = responseObject({
	grouping_key: z.string(),
	pricing_key: z.string(),
	scaling_key: z.string(),
	scaling_factors: z.array(responseScalingFactorsItem234),
	unit_amounts: responseUnitAmounts235,
	minimum_unit_amount: z.string(),
});
export const responsePrice237 = responseObject({
	model_type: z.literal(['grouped_with_metered_minimum']),
	grouped_with_metered_minimum_config:
		responseGroupedWithMeteredMinimumConfig236,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice238 = responseObject({
	model_type: z.literal(['grouped_with_min_max_thresholds']),
	grouped_with_min_max_thresholds_config:
		responseGroupedWithMinMaxThresholdsConfig128,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseUnitAmountsItem239 = responseObject({
	display_name: z.string(),
	dimension_value: z.string(),
	unit_amount: z.string(),
});
export const responseMatrixWithDisplayNameConfig240 = responseObject({
	dimension: z.string(),
	unit_amounts: z.array(responseUnitAmountsItem239),
});
export const responsePrice241 = responseObject({
	model_type: z.literal(['matrix_with_display_name']),
	matrix_with_display_name_config: responseMatrixWithDisplayNameConfig240,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseGroupedTieredPackageConfig242 = responseObject({
	tiers: responseTiers204,
	package_size: z.string(),
	grouping_key: z.string(),
});
export const responsePrice243 = responseObject({
	model_type: z.literal(['grouped_tiered_package']),
	grouped_tiered_package_config: responseGroupedTieredPackageConfig242,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMaxGroupTieredPackageConfig244 = responseObject({
	tiers: z.array(responseTiersItem209),
	package_size: z.string(),
	grouping_key: z.string(),
});
export const responsePrice245 = responseObject({
	model_type: z.literal(['max_group_tiered_package']),
	max_group_tiered_package_config: responseMaxGroupTieredPackageConfig244,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixScalingFactorsItem246 = responseObject({
	first_dimension_value: z.string(),
	second_dimension_value: z.json().nullable().nullish(),
	scaling_factor: z.string(),
});
export const responseScalableMatrixWithUnitPricingConfig247 = responseObject({
	grouping_key: z.string().nullable().nullish(),
	unit_price: z.string(),
	first_dimension: z.string(),
	second_dimension: z.string().nullable().nullish(),
	matrix_scaling_factors: z.array(responseMatrixScalingFactorsItem246),
	prorate: z.boolean().nullable().nullish(),
});
export const responsePrice248 = responseObject({
	model_type: z.literal(['scalable_matrix_with_unit_pricing']),
	scalable_matrix_with_unit_pricing_config:
		responseScalableMatrixWithUnitPricingConfig247,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseScalableMatrixWithTieredPricingConfig249 = responseObject({
	tiers: z.array(responseTiersItem209),
	first_dimension: z.string(),
	second_dimension: z.string().nullable().nullish(),
	matrix_scaling_factors: z.array(responseMatrixScalingFactorsItem246),
});
export const responsePrice250 = responseObject({
	model_type: z.literal(['scalable_matrix_with_tiered_pricing']),
	scalable_matrix_with_tiered_pricing_config:
		responseScalableMatrixWithTieredPricingConfig249,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseDimensionValuesItem251 = responseObject({
	tier_lower_bound: z.string(),
	grouping_key: z.string(),
	unit_amount: z.string(),
});
export const responseCumulativeGroupedBulkConfig252 = responseObject({
	group: z.string(),
	dimension_values: z.array(responseDimensionValuesItem251),
});
export const responsePrice253 = responseObject({
	model_type: z.literal(['cumulative_grouped_bulk']),
	cumulative_grouped_bulk_config: responseCumulativeGroupedBulkConfig252,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice254 = responseObject({
	model_type: z.literal(['cumulative_grouped_allocation']),
	cumulative_grouped_allocation_config:
		responseCumulativeGroupedAllocationConfig145,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixValuesItem255 = responseObject({
	unit_amount: z.string(),
	dimension_values: z.array(z.json()),
});
export const responseDailyCreditAllowanceConfig256 = responseObject({
	event_day_property: z.string(),
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	daily_allowance: z.string(),
	matrix_values: z.array(responseMatrixValuesItem255),
});
export const responsePrice257 = responseObject({
	model_type: z.literal(['daily_credit_allowance']),
	daily_credit_allowance_config: responseDailyCreditAllowanceConfig256,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice258 = responseObject({
	model_type: z.literal(['metered_allowance']),
	metered_allowance_config: responseMeteredAllowanceConfig150,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice259 = responseObject({
	model_type: z.literal(['minimum_composite']),
	minimum_composite_config: responseMinimumCompositeConfig152,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice260 = responseObject({
	model_type: z.literal(['percent']),
	percent_config: responsePercentConfig154,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice261 = responseObject({
	model_type: z.literal(['event_output']),
	event_output_config: responseEventOutputConfig156,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice262 = responseObject({
	model_type: z.literal(['unit_with_multiplier']),
	unit_with_multiplier_config: responseUnitWithMultiplierConfig158,
	id: z.string().min(1),
	name: z.string(),
	external_price_id: z.string().nullable(),
	replaces_price_id: z.string().nullable(),
	price_type: z.literal(['usage_price', 'fixed_price', 'composite_price']),
	created_at: z.string(),
	cadence: responseCadence67,
	billing_mode: z.literal(['in_advance', 'in_arrear']),
	billing_cycle_configuration: responseBillingCycleConfiguration68,
	invoicing_cycle_configuration: responseBillingCycleConfiguration68.nullable(),
	billable_metric: responseObject({ id: z.string().min(1) }).nullable(),
	dimensional_price_configuration: responseDimensionalPriceConfiguration173
		.nullable()
		.nullish(),
	fixed_price_quantity: z.number().nullable(),
	plan_phase_order: z.int().nullable(),
	currency: z.string(),
	conversion_rate: z.number().nullable(),
	conversion_rate_config: responseConversionRateConfig176.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation178.nullable(),
	composite_price_filters: z.array(responseFiltersItem161).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount184.nullable(),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice263 = z.union([
	responsePrice187,
	responsePrice190,
	responsePrice192,
	responsePrice196,
	responsePrice197,
	responsePrice200,
	responsePrice203,
	responsePrice205,
	responsePrice208,
	responsePrice211,
	responsePrice214,
	responsePrice217,
	responsePrice218,
	responsePrice219,
	responsePrice221,
	responsePrice224,
	responsePrice228,
	responsePrice229,
	responsePrice230,
	responsePrice231,
	responsePrice232,
	responsePrice233,
	responsePrice237,
	responsePrice238,
	responsePrice241,
	responsePrice243,
	responsePrice245,
	responsePrice248,
	responsePrice250,
	responsePrice253,
	responsePrice254,
	responsePrice257,
	responsePrice258,
	responsePrice259,
	responsePrice260,
	responsePrice261,
	responsePrice262,
]);
export const responseFixedFeeQuantityTransitionsItem264 = responseObject({
	price_id: z.string(),
	effective_date: z.string(),
	quantity: z.number(),
});
export const responsePriceIntervalsItem265 = responseObject({
	id: z.string().min(1),
	start_date: z.string(),
	end_date: z.string().nullable(),
	price: responsePrice263,
	billing_cycle_day: z.int(),
	can_defer_billing: z.boolean(),
	fixed_fee_quantity_transitions: z
		.array(responseFixedFeeQuantityTransitionsItem264)
		.nullable(),
	current_billing_period_start_date: z.string().nullable(),
	current_billing_period_end_date: z.string().nullable(),
	filter: z.string().nullable(),
	usage_customer_ids: z.array(z.string()).nullable(),
	metric_parameter_overrides: z
		.record(z.string(), z.json())
		.nullable()
		.nullish(),
});
export const responseAdjustment266 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['usage_discount']),
	usage_discount: z.number(),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustment267 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['amount_discount']),
	amount_discount: z.string(),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustment268 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['percentage_discount']),
	percentage_discount: z.number(),
	plan_phase_order: z.int().nullable(),
});
export const responseTiersItem269 = responseObject({
	lower_bound: z.number(),
	upper_bound: z.number().nullable().nullish(),
	percentage: z.number(),
});
export const responseAdjustment270 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['tiered_percentage_discount']),
	tiers: z.array(responseTiersItem269),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustment271 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['minimum']),
	minimum_amount: z.string(),
	item_id: z.string(),
	prorated: z.boolean().nullish(),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustment272 = responseObject({
	id: z.string().min(1),
	is_invoice_level: z.boolean(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_ids: z.array(z.string()),
	reason: z.string().nullable(),
	replaces_adjustment_id: z.string().nullable(),
	adjustment_type: z.literal(['maximum']),
	maximum_amount: z.string(),
	plan_phase_order: z.int().nullable(),
});
export const responseAdjustment273 = z.union([
	responseAdjustment266,
	responseAdjustment267,
	responseAdjustment268,
	responseAdjustment270,
	responseAdjustment271,
	responseAdjustment272,
]);
export const responseAdjustmentIntervalsItem274 = responseObject({
	id: z.string().min(1),
	adjustment: responseAdjustment273,
	start_date: z.string(),
	end_date: z.string().nullable(),
	applies_to_price_interval_ids: z.array(z.string()),
});
export const responseDiscountIntervalsItem275 = responseObject({
	discount_type: z.literal(['amount']),
	amount_discount: z.string(),
	start_date: z.string(),
	end_date: z.string().nullable(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_interval_ids: z.array(z.string()),
});
export const responseDiscountIntervalsItem276 = responseObject({
	discount_type: z.literal(['percentage']),
	percentage_discount: z.number(),
	start_date: z.string(),
	end_date: z.string().nullable(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_interval_ids: z.array(z.string()),
});
export const responseDiscountIntervalsItem277 = responseObject({
	discount_type: z.literal(['usage']),
	usage_discount: z.number(),
	start_date: z.string(),
	end_date: z.string().nullable(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_interval_ids: z.array(z.string()),
});
export const responseDiscountIntervalsItem278 = responseObject({
	discount_type: z.literal(['tiered_percentage']),
	tiers: z.array(responseTiersItem269),
	start_date: z.string(),
	end_date: z.string().nullable(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_interval_ids: z.array(z.string()),
});
export const responseDiscountIntervalsItem279 = z.union([
	responseDiscountIntervalsItem275,
	responseDiscountIntervalsItem276,
	responseDiscountIntervalsItem277,
	responseDiscountIntervalsItem278,
]);
export const responseMinimumIntervalsItem280 = responseObject({
	start_date: z.string(),
	end_date: z.string().nullable(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_interval_ids: z.array(z.string()),
	minimum_amount: z.string(),
});
export const responseMaximumIntervalsItem281 = responseObject({
	start_date: z.string(),
	end_date: z.string().nullable(),
	filters: z.array(responsePriceFiltersItem20),
	applies_to_price_interval_ids: z.array(z.string()),
	maximum_amount: z.string(),
});
export const responseDataItem282 = responseObject({
	id: z.string().min(1),
	customer: responseCustomer42,
	plan: responsePlan169.nullable(),
	name: z.string(),
	start_date: z.string(),
	end_date: z.string().nullable(),
	created_at: z.string(),
	current_billing_period_start_date: z.string().nullable(),
	current_billing_period_end_date: z.string().nullable(),
	status: z.literal(['active', 'ended', 'upcoming']),
	trial_info: responseObject({ end_date: z.string().nullable() }),
	active_plan_phase_order: z.int().nullable(),
	fixed_fee_quantity_schedule: z.array(responseFixedFeeQuantityScheduleItem170),
	default_invoice_memo: z.string().nullable(),
	auto_collection: z.boolean().nullable(),
	auto_issuance: z.boolean().nullable(),
	net_terms: z.int(),
	redeemed_coupon: responseRedeemedCoupon171.nullable(),
	billing_cycle_day: z.int(),
	billing_cycle_anchor_configuration:
		responseBillingCycleAnchorConfiguration172,
	invoicing_threshold: z.string().nullable(),
	price_intervals: z.array(responsePriceIntervalsItem265),
	adjustment_intervals: z.array(responseAdjustmentIntervalsItem274),
	discount_intervals: z.array(responseDiscountIntervalsItem279),
	minimum_intervals: z.array(responseMinimumIntervalsItem280),
	maximum_intervals: z.array(responseMaximumIntervalsItem281),
	pending_subscription_change: responseObject({
		id: z.string().min(1),
	}).nullable(),
	billing_entity_id: z.string().nullable(),
});
export const responseListCouponSubscriptionsResult283 = responseObject({
	data: z.array(responseDataItem282),
	pagination_metadata: responsePaginationMetadata5,
});
export const args26 = z.strictObject({
	coupon_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
});
export const responseCreditAllocation284 = responseObject({
	currency: z.string(),
	allows_rollover: z.boolean(),
	custom_expiration: responseBillingCycleConfiguration68.nullable(),
	filters: z.array(responsePriceFiltersItem20).nullish(),
	license_type_id: z.string().nullable().nullish(),
	item_id: z.string(),
});
export const responseCreditCommitment285 = responseObject({
	id: z.string().min(1),
	subscription_id: z.string().nullable().nullish(),
});
export const responseFetchCreditBlockResult286 = responseObject({
	id: z.string().min(1),
	balance: z.number(),
	effective_date: z.string().nullable(),
	expiry_date: z.string().nullable(),
	per_unit_cost_basis: z.string().nullable(),
	status: z.literal(['active', 'pending_payment', 'deleted']),
	maximum_initial_balance: z.number().nullable(),
	filters: z.array(responsePriceFiltersItem20),
	credit_block_source: z.literal([
		'allocation',
		'top_up',
		'commitment',
		'manual',
	]),
	credit_allocation: responseCreditAllocation284.nullable().nullish(),
	credit_commitment: responseCreditCommitment285.nullable().nullish(),
});
export const args27 = z.strictObject({
	block_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputUpdateCreditBlockBody287 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
});
export const args28 = z.strictObject({
	block_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCreditBlockBody287,
});
export const responseInvoicesItem288 = responseObject({
	id: z.string().min(1),
	invoice_number: z.string(),
	status: z.literal(['issued', 'paid', 'synced', 'void', 'draft']),
	customer: responseCustomer17,
	subscription: responseObject({ id: z.string().min(1) }).nullable(),
});
export const responseListCreditBlockInvoicesResult289 = responseObject({
	block: responseFetchCreditBlockResult286,
	invoices: z.array(responseInvoicesItem288),
});
export const responseReason290 = z.literal([
	'Duplicate',
	'Fraudulent',
	'Order change',
	'Product unsatisfactory',
]);
export const responseAppliesToPrices291 = z
	.array(responseObject({ id: z.string().min(1), name: z.string() }))
	.nullable();
export const responseDiscountsItem292 = responseObject({
	discount_type: z.literal(['percentage']),
	percentage_discount: z.number(),
	amount_applied: z.string(),
	reason: z.string().nullable().nullish(),
	applies_to_prices: responseAppliesToPrices291.nullish(),
});
export const responseDiscountsItem293 = responseObject({
	id: z.string().min(1),
	discount_type: z.literal(['percentage', 'amount']),
	percentage_discount: z.number(),
	amount_discount: z.string().nullable().nullish(),
	amount_applied: z.string(),
	reason: z.string().nullable().nullish(),
	applies_to_price_ids: z.array(z.string()),
});
export const responseTaxReason294 = z.literal([
	'taxed',
	'reverse_charge',
	'customer_exempt',
	'product_exempt',
	'not_registered',
	'zero_rated',
	'not_taxed_other',
]);
export const responseTaxAmountsItem295 = responseObject({
	tax_rate_description: z.string(),
	tax_rate_percentage: z.string().nullable(),
	amount: z.string(),
	tax_reason: responseTaxReason294.nullable().nullish(),
});
export const responseLineItemsItem296 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	subtotal: z.string(),
	amount: z.string(),
	quantity: z.number().nullable(),
	discounts: z.array(responseDiscountsItem293).nullish(),
	tax_amounts: z.array(responseTaxAmountsItem295),
	item_id: z.string(),
	start_time_inclusive: z.string().nullable().nullish(),
	end_time_exclusive: z.string().nullable().nullish(),
});
export const responseDataItem297 = responseObject({
	id: z.string().min(1),
	created_at: z.string(),
	voided_at: z.string().nullable(),
	credit_note_number: z.string(),
	invoice_id: z.string(),
	billing_entity_id: z.string().nullable(),
	memo: z.string().nullable(),
	reason: responseReason290.nullable(),
	type: z.literal(['refund', 'adjustment']),
	subtotal: z.string(),
	total: z.string(),
	customer: responseCustomer17,
	credit_note_pdf: z.string().nullable(),
	minimum_amount_refunded: z.string().nullable(),
	discounts: z.array(responseDiscountsItem292).nullish(),
	maximum_amount_adjustment: responseDiscountsItem292.nullable(),
	line_items: z.array(responseLineItemsItem296),
});
export const responseListCreditNotesResult298 = responseObject({
	data: z.array(responseDataItem297),
	pagination_metadata: responsePaginationMetadata5,
});
export const args31 = z.strictObject({
	billing_entity_id: z.string().nullable().optional(),
	'billing_entity_id[]': z.array(z.string()).nullable().optional(),
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	'created_at[gte]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[gt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lte]': z.iso.datetime({ offset: true }).nullable().optional(),
});
export const inputLineItemsItem299 = z.strictObject({
	invoice_line_item_id: z.string(),
	amount: z.string(),
	start_date: z.iso.date().nullable().optional(),
	end_date: z.iso.date().nullable().optional(),
});
export const inputReason300 = z.literal([
	'duplicate',
	'fraudulent',
	'order_change',
	'product_unsatisfactory',
]);
export const inputCreateCreditNoteBody301 = z.strictObject({
	line_items: z.array(inputLineItemsItem299).min(1),
	reason: inputReason300,
	memo: z.string().nullable().optional(),
	start_date: z.iso.date().nullable().optional(),
	end_date: z.iso.date().nullable().optional(),
});
export const args32 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCreditNoteBody301,
});
export const args33 = z.strictObject({
	credit_note_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseListCustomersResult302 = responseObject({
	data: z.array(responseCustomer42),
	pagination_metadata: responsePaginationMetadata5,
});
export const args34 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	'created_at[gte]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[gt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lte]': z.iso.datetime({ offset: true }).nullable().optional(),
});
export const inputCountry303 = z.literal([
	'AD',
	'AE',
	'AL',
	'AM',
	'AO',
	'AR',
	'AT',
	'AU',
	'AW',
	'AZ',
	'BA',
	'BB',
	'BD',
	'BE',
	'BF',
	'BG',
	'BH',
	'BJ',
	'BO',
	'BR',
	'BS',
	'BY',
	'CA',
	'CD',
	'CH',
	'CL',
	'CM',
	'CN',
	'CO',
	'CR',
	'CV',
	'CY',
	'CZ',
	'DE',
	'DK',
	'DO',
	'EC',
	'EE',
	'EG',
	'ES',
	'ET',
	'EU',
	'FI',
	'FO',
	'FR',
	'GB',
	'GE',
	'GI',
	'GN',
	'GR',
	'HK',
	'HR',
	'HU',
	'ID',
	'IE',
	'IL',
	'IN',
	'IS',
	'IT',
	'JP',
	'KE',
	'KG',
	'KH',
	'KR',
	'KZ',
	'LA',
	'LI',
	'LK',
	'LT',
	'LU',
	'LV',
	'MA',
	'MD',
	'ME',
	'MK',
	'MR',
	'MT',
	'MX',
	'MY',
	'NG',
	'NL',
	'NO',
	'NP',
	'NZ',
	'OM',
	'PE',
	'PH',
	'PL',
	'PT',
	'PY',
	'RO',
	'RS',
	'RU',
	'SA',
	'SE',
	'SG',
	'SI',
	'SK',
	'SN',
	'SR',
	'SV',
	'TH',
	'TJ',
	'TR',
	'TW',
	'TZ',
	'UA',
	'UG',
	'US',
	'UY',
	'UZ',
	'VE',
	'VN',
	'ZA',
	'ZM',
	'ZW',
]);
export const inputType304 = z.literal([
	'ad_nrt',
	'ae_trn',
	'al_tin',
	'am_tin',
	'ao_tin',
	'ar_cuit',
	'eu_vat',
	'au_abn',
	'au_arn',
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
	'cl_tin',
	'cm_niu',
	'cn_tin',
	'co_nit',
	'cr_tin',
	'cv_nif',
	'de_stn',
	'do_rcn',
	'ec_ruc',
	'eg_tin',
	'es_cif',
	'et_tin',
	'eu_oss_vat',
	'fo_vat',
	'gb_vat',
	'ge_vat',
	'gi_tin',
	'gn_nif',
	'hk_br',
	'hr_oib',
	'hu_tin',
	'id_npwp',
	'il_vat',
	'in_gst',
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
	'md_vat',
	'me_pib',
	'mk_vat',
	'mr_nif',
	'mx_rfc',
	'my_frp',
	'my_itn',
	'my_sst',
	'ng_tin',
	'no_vat',
	'no_voec',
	'np_pan',
	'nz_gst',
	'om_vat',
	'pe_ruc',
	'ph_tin',
	'pl_nip',
	'py_ruc',
	'ro_tin',
	'rs_pib',
	'ru_inn',
	'ru_kpp',
	'sa_vat',
	'sg_gst',
	'sg_uen',
	'si_tin',
	'sn_ninea',
	'sr_fin',
	'sv_nit',
	'th_vat',
	'tj_tin',
	'tr_tin',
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
]);
export const inputTaxId305 = z.strictObject({
	country: inputCountry303,
	type: inputType304,
	value: z.string(),
});
export const inputTaxConfiguration306 = z.strictObject({
	tax_exempt: z.boolean(),
	automatic_tax_enabled: z.boolean().nullable().optional(),
	tax_provider: z.literal(['avalara']),
	tax_exemption_code: z.string().nullable().optional(),
});
export const inputTaxConfiguration307 = z.strictObject({
	tax_exempt: z.boolean(),
	automatic_tax_enabled: z.boolean().nullable().optional(),
	tax_provider: z.literal(['taxjar']),
});
export const inputTaxConfiguration308 = z.strictObject({
	tax_exempt: z.boolean(),
	automatic_tax_enabled: z.boolean().nullable().optional(),
	tax_provider: z.literal(['sphere']),
});
export const inputTaxConfiguration309 = z.strictObject({
	tax_exempt: z.boolean(),
	automatic_tax_enabled: z.boolean().nullable().optional(),
	tax_provider: z.literal(['numeral']),
});
export const inputTaxConfiguration310 = z.strictObject({
	tax_exempt: z.boolean(),
	automatic_tax_enabled: z.boolean().nullable().optional(),
	tax_provider: z.literal(['anrok']),
});
export const inputTaxConfiguration311 = z.strictObject({
	tax_exempt: z.boolean(),
	automatic_tax_enabled: z.boolean().nullable().optional(),
	tax_provider: z.literal(['stripe']),
});
export const inputTaxConfiguration312 = z.union([
	inputTaxConfiguration306,
	inputTaxConfiguration307,
	inputTaxConfiguration308,
	inputTaxConfiguration309,
	inputTaxConfiguration310,
	inputTaxConfiguration311,
]);
export const inputAccountingProvidersItem313 = z.strictObject({
	provider_type: z.literal(['quickbooks', 'netsuite']),
	external_provider_id: z.string(),
});
export const inputAccountingSyncConfiguration314 = z.strictObject({
	excluded: z.boolean().nullable().optional(),
	accounting_providers: z
		.array(inputAccountingProvidersItem313)
		.nullable()
		.optional(),
});
export const inputHierarchy315 = z.strictObject({
	parent_customer_id: z.string().nullable().optional(),
	child_customer_ids: z.array(z.string()).optional(),
});
export const inputPaymentProvidersItem316 = z.strictObject({
	provider_type: z.literal(['stripe']),
	excluded_payment_method_types: z.array(z.string()).optional(),
	default_shared_payment_token: z.string().nullable().optional(),
});
export const inputPaymentConfiguration317 = z.strictObject({
	payment_providers: z.array(inputPaymentProvidersItem316).optional(),
});
export const inputCreateCustomerBody318 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	name: z.string().min(1).max(500),
	email: z.email().max(500),
	timezone: z.string().nullable().optional(),
	external_customer_id: z.string().nullable().optional(),
	payment_provider_id: z.string().nullable().optional(),
	payment_provider: responsePaymentProvider38.nullable().optional(),
	shipping_address: inputAddress7.nullable().optional(),
	billing_address: inputAddress7.nullable().optional(),
	currency: z.string().nullable().optional(),
	tax_id: inputTaxId305.nullable().optional(),
	tax_ids: z.array(inputTaxId305).nullable().optional(),
	auto_collection: z.boolean().nullable().optional(),
	auto_issuance: z.boolean().nullable().optional(),
	email_delivery: z.boolean().nullable().optional(),
	tax_configuration: inputTaxConfiguration312.nullable().optional(),
	reporting_configuration: z
		.strictObject({ exempt: z.boolean() })
		.nullable()
		.optional(),
	accounting_sync_configuration: inputAccountingSyncConfiguration314
		.nullable()
		.optional(),
	additional_emails: z.array(z.email()).nullable().optional(),
	hierarchy: inputHierarchy315.nullable().optional(),
	payment_configuration: inputPaymentConfiguration317.nullable().optional(),
	billing_entity_id: z.string().nullable().optional(),
});
export const args35 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateCustomerBody318,
});
export const args36 = z.strictObject({
	external_customer_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputUpdateCustomerExternalIdBody319 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	name: z.string().nullable().optional(),
	email: z.email().nullable().optional(),
	payment_provider_id: z.string().nullable().optional(),
	payment_provider: responsePaymentProvider38.nullable().optional(),
	shipping_address: inputAddress7.nullable().optional(),
	billing_address: inputAddress7.nullable().optional(),
	currency: z.string().nullable().optional(),
	tax_id: inputTaxId305.nullable().optional(),
	tax_ids: z.array(inputTaxId305).nullable().optional(),
	auto_collection: z.boolean().nullable().optional(),
	auto_issuance: z.boolean().nullable().optional(),
	additional_emails: z.array(z.string()).nullable().optional(),
	email_delivery: z.boolean().nullable().optional(),
	tax_configuration: inputTaxConfiguration312.nullable().optional(),
	reporting_configuration: z
		.strictObject({ exempt: z.boolean() })
		.nullable()
		.optional(),
	accounting_sync_configuration: inputAccountingSyncConfiguration314
		.nullable()
		.optional(),
	external_customer_id: z.string().nullable().optional(),
	hierarchy: inputHierarchy315.nullable().optional(),
	payment_configuration: inputPaymentConfiguration317.nullable().optional(),
	billing_entity_id: z.string().nullable().optional(),
	default_payment_method_id: z.string().nullable().optional(),
});
export const args37 = z.strictObject({
	external_customer_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCustomerExternalIdBody319,
});
export const responsePerPriceCostsItem320 = responseObject({
	quantity: z.number().nullable().nullish(),
	subtotal: z.string(),
	total: z.string(),
	price: responsePrice263,
	price_id: z.string(),
});
export const responseDataItem321 = responseObject({
	subtotal: z.string(),
	total: z.string(),
	timeframe_start: z.string(),
	timeframe_end: z.string(),
	per_price_costs: z.array(responsePerPriceCostsItem320),
});
export const args38 = z.strictObject({
	external_customer_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	timeframe_start: z.iso.datetime({ offset: true }).nullable().optional(),
	timeframe_end: z.iso.datetime({ offset: true }).nullable().optional(),
	view_mode: z.literal(['periodic', 'cumulative']).nullable().optional(),
	currency: z.string().nullable().optional(),
});
export const result38 = responseObject({ data: z.array(responseDataItem321) });
export const responseFiltersItem322 = responseObject({
	field: z.literal(['item_id']),
	operator: z.literal(['includes', 'excludes']),
	values: z.array(z.string()),
});
export const responseDataItem323 = responseObject({
	id: z.string().min(1),
	balance: z.number(),
	effective_date: z.string().nullable(),
	expiry_date: z.string().nullable(),
	per_unit_cost_basis: z.string().nullable(),
	status: z.literal(['active', 'pending_payment']),
	maximum_initial_balance: z.number().nullable(),
	filters: z.array(responseFiltersItem322),
	credit_block_source: z.literal([
		'allocation',
		'top_up',
		'commitment',
		'manual',
	]),
	credit_allocation: responseCreditAllocation284.nullable().nullish(),
	credit_commitment: responseCreditCommitment285.nullable().nullish(),
});
export const responseFetchCustomerCreditsExternalIdResult324 = responseObject({
	data: z.array(responseDataItem323),
	pagination_metadata: responsePaginationMetadata5,
});
export const args39 = z.strictObject({
	external_customer_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	currency: z.string().nullable().optional(),
	include_all_blocks: z.boolean().optional(),
	'effective_date[gte]': z.iso.datetime({ offset: true }).nullable().optional(),
	'effective_date[gt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'effective_date[lt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'effective_date[lte]': z.iso.datetime({ offset: true }).nullable().optional(),
});
export const responseFetchCustomerCreditBalanceSummaryExternalIdResult325 =
	responseObject({
		currency: z.string().nullable(),
		balance: z.number(),
		pending_payment_balance: z.number(),
		next_expiry_date: z.string().nullable(),
		next_expiry_balance: z.number().nullable(),
	});
export const args40 = z.strictObject({
	external_customer_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	currency: z.string().nullable().optional(),
});
export const inputEntryType326 = z.literal([
	'increment',
	'decrement',
	'expiration_change',
	'credit_block_expiry',
	'void',
	'void_initiated',
	'amendment',
]);
export const responseCreditBlock327 = responseObject({
	id: z.string().min(1),
	expiry_date: z.string().nullable(),
	per_unit_cost_basis: z.string().nullable(),
	filters: z.array(responsePriceFiltersItem20),
});
export const responseActor328 = responseObject({
	type: z.literal(['user']),
	id: z.string().min(1),
	name: z.string().nullable(),
});
export const responseActor329 = responseObject({
	type: z.literal(['api_key']),
	id: z.string().min(1),
	name: z.string().nullable(),
});
export const responseAutoCollection330 = responseObject({
	next_attempt_at: z.string().nullable(),
	previously_attempted_at: z.string().nullable(),
	enabled: z.boolean().nullable(),
	num_attempts: z.int().nullable(),
});
export const responseAction331 = z.literal([
	'applied_to_invoice',
	'manual_adjustment',
	'prorated_refund',
	'revert_prorated_refund',
	'return_from_voiding',
	'credit_note_applied',
	'credit_note_voided',
	'overpayment_refund',
	'external_payment',
	'small_invoice_carryover',
	'prepaid_commit_cancel',
]);
export const responseCustomerBalanceTransactionsItem332 = responseObject({
	id: z.string().min(1),
	created_at: z.string(),
	starting_balance: z.string(),
	ending_balance: z.string(),
	amount: z.string(),
	action: responseAction331,
	description: z.string().nullable(),
	invoice: responseObject({ id: z.json() }).nullable(),
	type: z.literal(['increment', 'decrement']),
	credit_note: responseObject({ id: z.json() }).nullable(),
});
export const responseCreditNotesItem333 = responseObject({
	id: z.string().min(1),
	credit_note_number: z.string(),
	reason: z.string(),
	total: z.string(),
	voided_at: z.string().nullable(),
	type: z.string(),
	memo: z.string().nullable(),
});
export const responsePaymentAttemptsItem334 = responseObject({
	id: z.string().min(1),
	payment_provider: z.literal(['stripe', 'adyen']).nullable(),
	payment_provider_id: z.string().nullable(),
	amount: z.string(),
	succeeded: z.boolean(),
	created_at: z.string(),
});
export const responseDiscountsItem335 = z.union([
	responseDiscount179,
	responseDiscount182,
	responseDiscount180,
	responseDiscount183,
]);
export const responseTaxAmountsItem336 = responseObject({
	tax_rate_description: z.json(),
	tax_rate_percentage: z.json(),
	amount: z.json(),
	tax_reason: z.json().nullish(),
});
export const responsePrice337 = responseObject({
	model_type: z.json(),
	unit_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice338 = responseObject({
	model_type: z.json(),
	tiered_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice339 = responseObject({
	model_type: z.json(),
	bulk_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice340 = responseObject({
	model_type: z.json(),
	bulk_with_filters_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice341 = responseObject({
	model_type: z.json(),
	package_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice342 = responseObject({
	model_type: z.json(),
	matrix_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice343 = responseObject({
	model_type: z.json(),
	threshold_total_amount_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice344 = responseObject({
	model_type: z.json(),
	tiered_package_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice345 = responseObject({
	model_type: z.json(),
	tiered_with_minimum_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice346 = responseObject({
	model_type: z.json(),
	grouped_tiered_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice347 = responseObject({
	model_type: z.json(),
	grouped_tiered_matrix_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice348 = responseObject({
	model_type: z.json(),
	tiered_package_with_minimum_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice349 = responseObject({
	model_type: z.json(),
	package_with_allocation_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice350 = responseObject({
	model_type: z.json(),
	unit_with_percent_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice351 = responseObject({
	model_type: z.json(),
	matrix_with_allocation_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
export const responsePrice352 = responseObject({
	model_type: z.json(),
	tiered_matrix_with_allocation_config: z.json(),
	id: z.json(),
	name: z.json(),
	external_price_id: z.json(),
	replaces_price_id: z.json(),
	price_type: z.json(),
	created_at: z.json(),
	cadence: z.json(),
	billing_mode: z.json(),
	billing_cycle_configuration: z.json(),
	invoicing_cycle_configuration: z.json(),
	billable_metric: z.json(),
	dimensional_price_configuration: z.json().nullish(),
	fixed_price_quantity: z.json(),
	plan_phase_order: z.json(),
	currency: z.json(),
	conversion_rate: z.json(),
	conversion_rate_config: z.json(),
	item: z.json(),
	credit_allocation: z.json(),
	composite_price_filters: z.json(),
	invoice_grouping_key: z.json(),
	license_type: z.json().nullish(),
	discount: z.json(),
	minimum: z.json(),
	minimum_amount: z.json(),
	maximum: z.json(),
	maximum_amount: z.json(),
});
