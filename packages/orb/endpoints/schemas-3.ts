// Generated from https://docs.withorb.com/api-reference/orb-openapi.json
import { z } from 'zod';
import { responseObject } from './response';
import {
	inputPriceFiltersItem26,
	responseAdjustment273,
	responseAutoCollection330,
	responseBasePlan65,
	responseBillingCycleConfiguration68,
	responseCadence67,
	responseCreditNotesItem333,
	responseCumulativeGroupedAllocationConfig145,
	responseCumulativeGroupedBulkConfig252,
	responseCustomer17,
	responseDimensionalPriceConfiguration173,
	responseDiscount52,
	responseDurationUnit55,
	responseEventOutputConfig156,
	responseFiltersItem161,
	responseGroupedAllocationConfig119,
	responseGroupedTieredConfig210,
	responseGroupedTieredMatrixConfig213,
	responseGroupedTieredPackageConfig242,
	responseGroupedWithMeteredMinimumConfig236,
	responseGroupedWithMinMaxThresholdsConfig128,
	responseGroupedWithProratedMinimumConfig122,
	responseLicenseType74,
	responseMatrixWithDisplayNameConfig240,
	responseMaxGroupTieredPackageConfig244,
	responseMaximum43,
	responseMeteredAllowanceConfig150,
	responseMinimum44,
	responseMinimumCompositeConfig152,
	responsePackageWithAllocationConfig105,
	responsePaginationMetadata5,
	responsePaymentAttemptsItem334,
	responsePercentConfig154,
	responsePriceFiltersItem20,
	responseProduct53,
	responseTaxAmountsItem295,
	responseThresholdTotalAmountConfig202,
	responseTieredPackageWithMinimumConfig216,
	responseTieredWithMinimumConfig207,
	responseTiers204,
	responseTiersItem209,
	responseTrialConfig54,
	responseUnitConfig66,
	responseUnitWithMultiplierConfig158,
} from './schemas-1';
import {
	inputCadence559,
	inputCreateInvoiceBody659,
	inputFiltersItem387,
	inputStatus633,
	inputUnitConfig650,
	responseAdjustmentsItem581,
	responseBulkWithFiltersConfig508,
	responseConversionRateConfig491,
	responseConversionRateConfig661,
	responseCreditAllocation494,
	responseCustomerBalanceTransactionsItem394,
	responseDailyCreditAllowanceConfig550,
	responseDataItem557,
	responseDiscount500,
	responseDiscount593,
	responseDiscountsItem634,
	responseMatrixWithThresholdDiscountsConfig530,
	responsePrice662,
	responsePrice663,
	responsePrice664,
	responsePrice665,
	responsePrice666,
	responsePrice667,
	responsePrice668,
	responsePrice669,
	responsePrice670,
	responsePrice671,
	responsePrice672,
	responsePrice673,
	responsePrice674,
	responsePrice675,
	responsePrice676,
	responsePrice677,
	responsePrice678,
	responsePrice679,
	responsePrice680,
	responsePrice681,
	responsePrice682,
	responsePrice683,
	responsePrice684,
	responsePrice685,
	responsePrice686,
	responsePrice687,
	responsePrice688,
	responsePrice689,
	responseScalableMatrixWithTieredPricingConfig545,
	responseScalableMatrixWithUnitPricingConfig543,
	responseSubLineItemsItem587,
	responseTieredConfig503,
	responseTieredMatrixWithAllocationConfig526,
	responseTiersItem505,
	responseTiersItem507,
} from './schemas-2';
export const responsePrice690 = responseObject({
	model_type: z.literal(['scalable_matrix_with_tiered_pricing']),
	scalable_matrix_with_tiered_pricing_config:
		responseScalableMatrixWithTieredPricingConfig545,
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
	conversion_rate_config: responseConversionRateConfig661.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation494.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount52.nullable(),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice691 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig661.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation494.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount52.nullable(),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice692 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig661.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation494.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount52.nullable(),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice693 = responseObject({
	model_type: z.literal(['daily_credit_allowance']),
	daily_credit_allowance_config: responseDailyCreditAllowanceConfig550,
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
	conversion_rate_config: responseConversionRateConfig661.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation494.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount52.nullable(),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice694 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig661.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation494.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount52.nullable(),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice695 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig661.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation494.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount52.nullable(),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice696 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig661.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation494.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount52.nullable(),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice697 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig661.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation494.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount52.nullable(),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice698 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig661.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation494.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount52.nullable(),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePrice699 = z.union([
	responsePrice662,
	responsePrice663,
	responsePrice664,
	responsePrice665,
	responsePrice666,
	responsePrice667,
	responsePrice668,
	responsePrice669,
	responsePrice670,
	responsePrice671,
	responsePrice672,
	responsePrice673,
	responsePrice674,
	responsePrice675,
	responsePrice676,
	responsePrice677,
	responsePrice678,
	responsePrice679,
	responsePrice680,
	responsePrice681,
	responsePrice682,
	responsePrice683,
	responsePrice684,
	responsePrice685,
	responsePrice686,
	responsePrice687,
	responsePrice688,
	responsePrice689,
	responsePrice690,
	responsePrice691,
	responsePrice692,
	responsePrice693,
	responsePrice694,
	responsePrice695,
	responsePrice696,
	responsePrice697,
	responsePrice698,
]);
export const responseLineItemsItem700 = responseObject({
	amount: z.string(),
	end_date: z.string(),
	grouping: z.string().nullable(),
	adjustments: z.array(responseAdjustmentsItem581),
	name: z.string(),
	quantity: z.number(),
	start_date: z.string(),
	subtotal: z.string(),
	adjusted_subtotal: z.string(),
	credits_applied: z.string(),
	partially_invoiced_amount: z.string(),
	sub_line_items: z.array(responseSubLineItemsItem587),
	tax_amounts: z.array(responseTaxAmountsItem295),
	id: z.string().min(1),
	price: responsePrice699,
	usage_customer_ids: z.array(z.string()).nullable(),
	filter: z.string().nullable(),
});
export const responseCreateInvoiceResult701 = responseObject({
	voided_at: z.string().nullable(),
	paid_at: z.string().nullable(),
	issued_at: z.string().nullable(),
	scheduled_issue_at: z.string().nullable(),
	auto_collection: responseAutoCollection330,
	issue_failed_at: z.string().nullable(),
	sync_failed_at: z.string().nullable(),
	payment_failed_at: z.string().nullable(),
	payment_started_at: z.string().nullable(),
	amount_due: z.string(),
	created_at: z.string(),
	currency: z.string(),
	customer: responseCustomer17,
	billing_entity_id: z.string().nullable(),
	due_date: z.string().nullable(),
	service_period_start: z.string().nullable(),
	service_period_end: z.string().nullable(),
	id: z.string().min(1),
	invoice_number: z.string(),
	subscription: responseObject({ id: z.string().min(1) }).nullable(),
	total: z.string(),
	customer_balance_transactions: z.array(
		responseCustomerBalanceTransactionsItem394,
	),
	status: z.literal(['issued', 'paid', 'synced', 'void', 'draft']),
	invoice_source: z.literal(['subscription', 'partial', 'one_off']),
	will_auto_issue: z.boolean(),
	eligible_to_issue_at: z.string().nullable(),
	memo: z.string().nullable(),
	credit_notes: z.array(responseCreditNotesItem333),
	payment_received_at: z.string().nullable(),
	payment_attempts: z.array(responsePaymentAttemptsItem334),
	discount: z.json().nullable(),
	discounts: z.array(responseDiscountsItem634),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
	line_items: z.array(responseLineItemsItem700),
	hidden_line_item_count: z.int(),
	subtotal: z.string(),
	invoice_date: z.string(),
});
export const args91 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateInvoiceBody659,
});
export const responseDataItem702 = responseObject({
	voided_at: z.string().nullable(),
	paid_at: z.string().nullable(),
	issued_at: z.string().nullable(),
	scheduled_issue_at: z.string().nullable(),
	auto_collection: responseAutoCollection330,
	issue_failed_at: z.string().nullable(),
	sync_failed_at: z.string().nullable(),
	payment_failed_at: z.string().nullable(),
	payment_started_at: z.string().nullable(),
	amount_due: z.string(),
	created_at: z.string(),
	currency: z.string(),
	customer: responseCustomer17,
	billing_entity_id: z.string().nullable(),
	due_date: z.string().nullable(),
	service_period_start: z.string().nullable(),
	service_period_end: z.string().nullable(),
	id: z.string().min(1),
	invoice_number: z.string(),
	subscription: responseObject({ id: z.string().min(1) }).nullable(),
	total: z.string(),
	customer_balance_transactions: z.array(
		responseCustomerBalanceTransactionsItem394,
	),
	status: z.literal(['issued', 'paid', 'synced', 'void', 'draft']),
	invoice_source: z.literal(['subscription', 'partial', 'one_off']),
	will_auto_issue: z.boolean(),
	eligible_to_issue_at: z.string().nullable(),
	memo: z.string().nullable(),
	credit_notes: z.array(responseCreditNotesItem333),
	payment_received_at: z.string().nullable(),
	payment_attempts: z.array(responsePaymentAttemptsItem334),
	invoice_date: z.string(),
});
export const responseListInvoicesSummaryResult703 = responseObject({
	data: z.array(responseDataItem702),
	pagination_metadata: responsePaginationMetadata5,
});
export const args92 = z.strictObject({
	billing_entity_id: z.string().nullable().optional(),
	'billing_entity_id[]': z.array(z.string()).nullable().optional(),
	customer_id: z.string().nullable().optional(),
	external_customer_id: z.string().nullable().optional(),
	subscription_id: z.string().nullable().optional(),
	status: z
		.literal(['draft', 'issued', 'paid', 'synced', 'void'])
		.nullable()
		.optional(),
	'status[]': inputStatus633.optional(),
	due_date_window: z.string().nullable().optional(),
	date_type: z.literal(['due_date', 'invoice_date']).nullable().optional(),
	due_date: z.iso.date().nullable().optional(),
	'due_date[gt]': z.iso.date().nullable().optional(),
	'due_date[lt]': z.iso.date().nullable().optional(),
	amount: z.string().nullable().optional(),
	'amount[gt]': z.string().nullable().optional(),
	'amount[lt]': z.string().nullable().optional(),
	is_recurring: z.boolean().nullable().optional(),
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	'invoice_date[gte]': z.iso.datetime({ offset: true }).nullable().optional(),
	'invoice_date[gt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'invoice_date[lt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'invoice_date[lte]': z.iso.datetime({ offset: true }).nullable().optional(),
});
export const args93 = z.strictObject({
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
	body: z.strictObject({ synchronous: z.boolean().optional() }).optional(),
});
export const responseFetchUpcomingInvoiceResult704 = responseObject({
	voided_at: z.string().nullable(),
	paid_at: z.string().nullable(),
	issued_at: z.string().nullable(),
	scheduled_issue_at: z.string().nullable(),
	auto_collection: responseAutoCollection330,
	issue_failed_at: z.string().nullable(),
	sync_failed_at: z.string().nullable(),
	payment_failed_at: z.string().nullable(),
	payment_started_at: z.string().nullable(),
	amount_due: z.string(),
	created_at: z.string(),
	currency: z.string(),
	customer: responseCustomer17,
	billing_entity_id: z.string().nullable(),
	due_date: z.string().nullable(),
	service_period_start: z.string().nullable(),
	service_period_end: z.string().nullable(),
	id: z.string().min(1),
	invoice_number: z.string(),
	subscription: responseObject({ id: z.string().min(1) }).nullable(),
	total: z.string(),
	customer_balance_transactions: z.array(
		responseCustomerBalanceTransactionsItem394,
	),
	status: z.literal(['issued', 'paid', 'synced', 'void', 'draft']),
	invoice_source: z.literal(['subscription', 'partial', 'one_off']),
	will_auto_issue: z.boolean(),
	eligible_to_issue_at: z.string().nullable(),
	memo: z.string().nullable(),
	credit_notes: z.array(responseCreditNotesItem333),
	payment_received_at: z.string().nullable(),
	payment_attempts: z.array(responsePaymentAttemptsItem334),
	discount: z.json().nullable(),
	discounts: z.array(responseDiscountsItem634),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
	line_items: z.array(responseLineItemsItem700),
	hidden_line_item_count: z.int(),
	subtotal: z.string(),
	target_date: z.string(),
});
export const args94 = z.strictObject({
	include_zero_quantity_line_items: z.boolean().nullable().optional(),
	subscription_id: z.string(),
});
export const args95 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	include_zero_quantity_line_items: z.boolean().nullable().optional(),
});
export const inputUpdateInvoiceBody705 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	net_terms: z.int().min(0.0).nullable().optional(),
	due_date: z
		.union([z.iso.date(), z.iso.datetime({ offset: true })])
		.nullable()
		.optional(),
	invoice_date: z
		.union([z.iso.date(), z.iso.datetime({ offset: true })])
		.nullable()
		.optional(),
	auto_collection: z.boolean().nullable().optional(),
});
export const args96 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateInvoiceBody705,
});
export const args97 = z.strictObject({
	invoice_id: z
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
export const inputMarkInvoiceAsPaidBody706 = z.strictObject({
	payment_received_date: z.iso.date(),
	external_id: z.string().nullable().optional(),
	notes: z.string().nullable().optional(),
});
export const args99 = z.strictObject({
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
	body: inputMarkInvoiceAsPaidBody706,
});
export const inputPayInvoiceBody707 = z.strictObject({
	shared_payment_token_id: z.string().nullable().optional(),
});
export const args100 = z.strictObject({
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
	body: inputPayInvoiceBody707.optional(),
});
export const args101 = z.strictObject({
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
export const responseExternalConnectionName708 = z.union([
	z.literal(['stripe', 'quickbooks', 'bill.com', 'netsuite']),
	z.literal(['taxjar', 'avalara', 'anrok', 'numeral', 'stripe_tax']),
]);
export const responseExternalConnectionsItem709 = responseObject({
	external_connection_name: responseExternalConnectionName708,
	external_entity_id: z.string(),
});
export const responseDataItem710 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	created_at: z.string(),
	external_connections: z.array(responseExternalConnectionsItem709),
	archived_at: z.string().nullable().nullish(),
});
export const responseListItemsResult711 = responseObject({
	data: z.array(responseDataItem710),
	pagination_metadata: responsePaginationMetadata5,
});
export const args104 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
});
export const inputCreateItemBody712 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	name: z.string(),
});
export const args105 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateItemBody712,
});
export const args106 = z.strictObject({
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputExternalConnectionsItem713 = z.strictObject({
	external_connection_name: responseExternalConnectionName708,
	external_entity_id: z.string(),
});
export const inputUpdateItemBody714 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	name: z.string().nullable().optional(),
	external_connections: z
		.array(inputExternalConnectionsItem713)
		.nullable()
		.optional(),
});
export const args107 = z.strictObject({
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateItemBody714,
});
export const args108 = z.strictObject({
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
export const responseListLicenseTypesResult715 = responseObject({
	data: z.array(responseLicenseType74),
	pagination_metadata: responsePaginationMetadata5,
});
export const inputCreateLicenseTypeBody716 = z.strictObject({
	name: z.string().min(1),
	grouping_key: z.string().min(1),
});
export const args110 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateLicenseTypeBody716,
});
export const args111 = z.strictObject({
	license_type_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseDataItem717 = responseObject({
	id: z.string().min(1),
	subscription_id: z.string(),
	license_type_id: z.string(),
	external_license_id: z.string(),
	status: z.literal(['active', 'inactive']),
	start_date: z.string(),
	end_date: z.string().nullable(),
});
export const responseListLicensesResult718 = responseObject({
	data: z.array(responseDataItem717),
	pagination_metadata: responsePaginationMetadata5,
});
export const args112 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	subscription_id: z.string(),
	license_type_id: z.string().nullable().optional(),
	external_license_id: z.string().nullable().optional(),
	status: z.literal(['active', 'inactive']).nullable().optional(),
});
export const inputCreateLicenseBody719 = z.strictObject({
	subscription_id: z.string(),
	license_type_id: z.string(),
	external_license_id: z.string().min(1),
	start_date: z.iso.date().nullable().optional(),
	end_date: z.iso.date().nullable().optional(),
});
export const args113 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateLicenseBody719,
});
export const inputOperationsItem720 = z.strictObject({
	license_type_id: z.string(),
	external_license_id: z.string().min(1),
	active: z.boolean(),
	date: z.iso.date().nullable().optional(),
});
export const inputBulkSetLicenseStateBody721 = z.strictObject({
	subscription_id: z.string(),
	operations: z.array(inputOperationsItem720).min(1),
});
export const responseDataItem722 = responseObject({
	license_type_id: z.string(),
	external_license_id: z.string(),
	result: z.literal(['created', 'reactivated', 'deactivated', 'unchanged']),
	license: responseDataItem717.nullable(),
});
export const args114 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputBulkSetLicenseStateBody721,
});
export const result114 = responseObject({ data: z.array(responseDataItem722) });
export const args115 = z.strictObject({
	external_license_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	subscription_id: z.string(),
	license_type_id: z.string(),
});
export const responseDataItem723 = responseObject({
	license_id: z.string().nullable().nullish(),
	subscription_id: z.string(),
	license_type_id: z.string(),
	external_license_id: z.string().nullable().nullish(),
	start_date: z.string(),
	end_date: z.string(),
	allocated_credits: z.number(),
	consumed_credits: z.number(),
	remaining_credits: z.number(),
	pricing_unit: z.string(),
	allocation_eligible_credits: z.number().nullable().nullish(),
	shared_pool_credits: z.number().nullable().nullish(),
});
export const responseGetLicenseUsageByExternalIdResult724 = responseObject({
	data: z.array(responseDataItem723),
	pagination_metadata: responsePaginationMetadata5,
});
export const args116 = z.strictObject({
	external_license_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	start_date: z.iso.date().nullable().optional(),
	end_date: z.iso.date().nullable().optional(),
	group_by: z.string().nullable().optional(),
	cursor: z.string().nullable().optional(),
	limit: z.int().min(1.0).max(100.0).optional(),
	subscription_id: z.string(),
	license_type_id: z.string(),
});
export const args117 = z.strictObject({
	start_date: z.iso.date().nullable().optional(),
	end_date: z.iso.date().nullable().optional(),
	group_by: z.string().nullable().optional(),
	cursor: z.string().nullable().optional(),
	limit: z.int().min(1.0).max(100.0).optional(),
	subscription_id: z.string(),
	license_type_id: z.string(),
});
export const args118 = z.strictObject({
	license_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args119 = z.strictObject({
	license_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ end_date: z.iso.date().nullable().optional() }),
});
export const args120 = z.strictObject({
	license_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	start_date: z.iso.date().nullable().optional(),
	end_date: z.iso.date().nullable().optional(),
	group_by: z.string().nullable().optional(),
	cursor: z.string().nullable().optional(),
	limit: z.int().min(1.0).max(100.0).optional(),
});
export const responseDataItem725 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	description: z.string().nullable(),
	status: z.literal(['active', 'draft', 'archived']),
	item: responseDataItem710,
	parameter_definitions: z
		.array(z.record(z.string(), z.json()))
		.nullable()
		.nullish(),
	sql: z.string(),
});
export const responseListMetricsResult726 = responseObject({
	data: z.array(responseDataItem725),
	pagination_metadata: responsePaginationMetadata5,
});
export const args121 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	status: z.literal(['active', 'draft', 'archived']).nullable().optional(),
	'created_at[gte]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[gt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lte]': z.iso.datetime({ offset: true }).nullable().optional(),
});
export const inputCreateMetricBody727 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	sql: z.string(),
	name: z.string(),
	item_id: z.string(),
	description: z.string().nullable(),
	status: z.literal(['active', 'draft']).optional(),
});
export const args122 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateMetricBody727,
});
export const args123 = z.strictObject({
	metric_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputUpdateMetricBody728 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	name: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	sql: z.string().nullable().optional(),
	item_id: z.string().nullable().optional(),
});
export const args124 = z.strictObject({
	metric_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateMetricBody728,
});
export const args125 = z.strictObject({
	metric_id: z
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
export const responseEffectiveTime729 = z.literal([
	'start_of_term',
	'end_of_term',
	'start_of_invoice',
	'end_of_invoice',
]);
export const responseStatus730 = z.literal([
	'not_started',
	'in_progress',
	'completed',
	'action_needed',
	'canceled',
]);
export const responseDataItem731 = responseObject({
	id: z.string().min(1),
	plan_id: z.string(),
	effective_time: z.union([z.string(), responseEffectiveTime729]).nullable(),
	status: responseStatus730,
	started_at: z.string().nullable(),
	ended_at: z.string().nullable(),
	target_plan_version_number: z.int(),
});
export const responseListAllMigrationsResult732 = responseObject({
	data: z.array(responseDataItem731),
	pagination_metadata: responsePaginationMetadata5,
});
export const args128 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	plan_id: z.string().nullable().optional(),
	external_plan_id: z.string().nullable().optional(),
});
export const inputEffectiveTime733 = z.literal([
	'immediately',
	'requested_date',
	'start_of_term',
	'end_of_term',
	'start_of_invoice',
	'end_of_invoice',
]);
export const inputCreateMigrationBody734 = z.strictObject({
	plan_id: z.string().nullable().optional(),
	external_plan_id: z.string().nullable().optional(),
	target_plan_version_number: z.int(),
	effective_time: inputEffectiveTime733,
	effective_date: z.iso.date().nullable().optional(),
	included_subscription_ids: z
		.array(z.string())
		.min(1)
		.max(250)
		.nullable()
		.optional(),
	excluded_subscription_ids: z
		.array(z.string())
		.min(1)
		.max(250)
		.nullable()
		.optional(),
	statuses: z
		.array(z.literal(['active', 'upcoming']))
		.min(1)
		.optional(),
	plan_version_numbers: z.array(z.int()).min(1).nullable().optional(),
	in_trial: z.boolean().nullable().optional(),
	allow_invoice_credit_or_void: z.boolean().optional(),
	can_defer_billing: z.boolean().optional(),
	reason: z.string().max(500).nullable().optional(),
	skip_grace_period: z.boolean().optional(),
});
export const args129 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateMigrationBody734,
});
export const args130 = z.strictObject({
	migration_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args131 = z.strictObject({
	migration_id: z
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
export const inputStatusItem735 = z.literal([
	'scheduling',
	'scheduled',
	'completed',
	'skipped',
	'failed',
]);
export const responseDataItem736 = responseObject({
	subscription_id: z.string(),
	customer: responseCustomer17,
	status: inputStatusItem735,
	effective_date: z.string().nullable(),
	failure_reason: z.string().nullable(),
});
export const responseListMigrationSubscriptionsResult737 = responseObject({
	data: z.array(responseDataItem736),
	pagination_metadata: responsePaginationMetadata5,
});
export const args132 = z.strictObject({
	migration_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	'subscription_id[]': z.array(z.string()).max(100).nullable().optional(),
	'status[]': z.array(inputStatusItem735).nullable().optional(),
});
export const args133 = z.strictObject({});
export const result133 = responseObject({ response: z.string() });
export const responseMinimum738 = responseObject({
	minimum_amount: z.string(),
	filters: z.array(responseFiltersItem161),
	applies_to_price_ids: z.array(z.string()),
});
export const responseMaximum739 = responseObject({
	maximum_amount: z.string(),
	filters: z.array(responseFiltersItem161),
	applies_to_price_ids: z.array(z.string()),
});
export const responseDiscount740 = responseObject({
	discount_type: z.literal(['percentage']),
	applies_to_price_ids: z.array(z.json()).nullable().nullish(),
	filters: z.array(z.json()).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	percentage_discount: z.number(),
});
export const responseDiscount741 = responseObject({
	discount_type: z.literal(['trial']),
	applies_to_price_ids: z.array(z.json()).nullable().nullish(),
	filters: z.array(z.json()).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	trial_amount_discount: z.string().nullable().nullish(),
	trial_percentage_discount: z.number().nullable().nullish(),
});
export const responseDiscount742 = responseObject({
	discount_type: z.literal(['usage']),
	applies_to_price_ids: z.array(z.json()).nullable().nullish(),
	filters: z.array(z.json()).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	usage_discount: z.number(),
});
export const responseDiscount743 = responseObject({
	discount_type: z.literal(['amount']),
	applies_to_price_ids: z.array(z.json()).nullable().nullish(),
	filters: z.array(z.json()).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	amount_discount: z.string(),
});
export const responseTiersItem744 = responseObject({
	lower_bound: z.json(),
	upper_bound: z.json().nullish(),
	percentage: z.json(),
});
export const responseDiscount745 = responseObject({
	discount_type: z.literal(['tiered_percentage']),
	applies_to_price_ids: z.array(z.json()).nullable().nullish(),
	filters: z.array(z.json()).nullable().nullish(),
	reason: z.string().nullable().nullish(),
	tiers: z.array(responseTiersItem744),
});
export const responseDiscount746 = z.union([
	responseDiscount740,
	responseDiscount741,
	responseDiscount742,
	responseDiscount743,
	responseDiscount745,
]);
export const responsePlanPhasesItem747 = responseObject({
	id: z.string().min(1),
	description: z.string().nullable(),
	duration: z.int().nullable(),
	duration_unit: responseDurationUnit55.nullable(),
	name: z.string(),
	order: z.int(),
	price_ids: z.array(z.string()),
	minimum: responseMinimum738.nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
	minimum_amount: z.string().nullable(),
	discount: responseDiscount746.nullable(),
});
export const responseConversionRateConfig748 = responseObject({
	conversion_rate_type: z.literal(['tiered']),
	tiered_config: responseObject({ tiers: z.array(z.json()) }),
});
export const responseConversionRateConfig749 = z.union([
	responseConversionRateConfig491,
	responseConversionRateConfig748,
]);
export const responseCreditAllocation750 = responseObject({
	currency: z.string(),
	allows_rollover: z.boolean(),
	custom_expiration: responseBillingCycleConfiguration68.nullable(),
	filters: z.array(responseFiltersItem161).nullish(),
	license_type_id: z.string().nullable().nullish(),
});
export const responsePricesItem751 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem752 = responseObject({
	model_type: z.literal(['tiered']),
	tiered_config: responseTieredConfig503,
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem753 = responseObject({
	model_type: z.literal(['bulk']),
	bulk_config: responseObject({ tiers: z.array(responseTiersItem505) }),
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem754 = responseObject({
	model_type: z.literal(['bulk_with_filters']),
	bulk_with_filters_config: responseBulkWithFiltersConfig508,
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem755 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixValuesItem756 = responseObject({
	unit_amount: z.string(),
	scaling_factor: z.number().nullable().nullish(),
	dimension_values: z.array(z.json().nullable()),
});
export const responseMatrixConfig757 = responseObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.number().nullable().nullish(),
	matrix_values: z.array(responseMatrixValuesItem756),
});
export const responsePricesItem758 = responseObject({
	model_type: z.literal(['matrix']),
	matrix_config: responseMatrixConfig757,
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem759 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem760 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem761 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem762 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem763 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem764 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem765 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem766 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixValuesItem767 = responseObject({
	unit_amount: z.string(),
	scaling_factor: z.string().nullable().nullish(),
	dimension_values: z.array(z.json().nullable()),
});
export const responseMatrixWithAllocationConfig768 = responseObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.string().nullable().nullish(),
	allocation: z.string(),
	matrix_values: z.array(responseMatrixValuesItem767),
});
export const responsePricesItem769 = responseObject({
	model_type: z.literal(['matrix_with_allocation']),
	matrix_with_allocation_config: responseMatrixWithAllocationConfig768,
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem770 = responseObject({
	model_type: z.literal(['tiered_matrix_with_allocation']),
	tiered_matrix_with_allocation_config:
		responseTieredMatrixWithAllocationConfig526,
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem771 = responseObject({
	model_type: z.literal(['matrix_with_threshold_discounts']),
	matrix_with_threshold_discounts_config:
		responseMatrixWithThresholdDiscountsConfig530,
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem772 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem773 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem774 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem775 = responseObject({
	model_type: z.literal(['bulk_with_proration']),
	bulk_with_proration_config: responseObject({
		tiers: z.array(responseTiersItem507),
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem776 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem777 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem778 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem779 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem780 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem781 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem782 = responseObject({
	model_type: z.literal(['scalable_matrix_with_unit_pricing']),
	scalable_matrix_with_unit_pricing_config:
		responseScalableMatrixWithUnitPricingConfig543,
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem783 = responseObject({
	model_type: z.literal(['scalable_matrix_with_tiered_pricing']),
	scalable_matrix_with_tiered_pricing_config:
		responseScalableMatrixWithTieredPricingConfig545,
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem784 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem785 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responseMatrixValuesItem786 = responseObject({
	unit_amount: z.string(),
	dimension_values: z.array(z.json().nullable()),
});
export const responseDailyCreditAllowanceConfig787 = responseObject({
	event_day_property: z.string(),
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	daily_allowance: z.string(),
	matrix_values: z.array(responseMatrixValuesItem786),
});
export const responsePricesItem788 = responseObject({
	model_type: z.literal(['daily_credit_allowance']),
	daily_credit_allowance_config: responseDailyCreditAllowanceConfig787,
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem789 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem790 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem791 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem792 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem793 = responseObject({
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
	conversion_rate_config: responseConversionRateConfig749.nullable(),
	item: responseObject({ id: z.string().min(1), name: z.string() }),
	credit_allocation: responseCreditAllocation750.nullable(),
	composite_price_filters: z.array(responsePriceFiltersItem20).nullable(),
	invoice_grouping_key: z.string().nullable(),
	license_type: responseLicenseType74.nullable().nullish(),
	discount: responseDiscount746.nullable(),
	minimum: responseMinimum738.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum739.nullable(),
	maximum_amount: z.string().nullable(),
});
export const responsePricesItem794 = z.union([
	responsePricesItem751,
	responsePricesItem752,
	responsePricesItem753,
	responsePricesItem754,
	responsePricesItem755,
	responsePricesItem758,
	responsePricesItem759,
	responsePricesItem760,
	responsePricesItem761,
	responsePricesItem762,
	responsePricesItem763,
	responsePricesItem764,
	responsePricesItem765,
	responsePricesItem766,
	responsePricesItem769,
	responsePricesItem770,
	responsePricesItem771,
	responsePricesItem772,
	responsePricesItem773,
	responsePricesItem774,
	responsePricesItem775,
	responsePricesItem776,
	responsePricesItem777,
	responsePricesItem778,
	responsePricesItem779,
	responsePricesItem780,
	responsePricesItem781,
	responsePricesItem782,
	responsePricesItem783,
	responsePricesItem784,
	responsePricesItem785,
	responsePricesItem788,
	responsePricesItem789,
	responsePricesItem790,
	responsePricesItem791,
	responsePricesItem792,
	responsePricesItem793,
]);
export const responseDataItem795 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	description: z.string(),
	maximum_amount: z.string().nullable(),
	minimum_amount: z.string().nullable(),
	created_at: z.string(),
	status: z.literal(['active', 'archived', 'draft']),
	maximum: responseMaximum43.nullable(),
	minimum: responseMinimum44.nullable(),
	discount: responseDiscount593.nullable(),
	product: responseProduct53,
	version: z.int(),
	has_draft: z.boolean(),
	trial_config: responseTrialConfig54,
	plan_phases: z.array(responsePlanPhasesItem747).nullable(),
	base_plan: responseBasePlan65.nullable(),
	base_plan_id: z.string().nullable(),
	external_plan_id: z.string().nullable(),
	currency: z.string(),
	invoicing_currency: z.string(),
	net_terms: z.int().nullable(),
	default_invoice_memo: z.string().nullable(),
	billing_entity_id: z.string().nullable(),
	prices: z.array(responsePricesItem794),
	adjustments: z.array(responseAdjustment273),
});
export const responseListPlansResult796 = responseObject({
	data: z.array(responseDataItem795),
	pagination_metadata: responsePaginationMetadata5,
});
export const args134 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	status: z.literal(['active', 'archived', 'draft']).optional(),
	'created_at[gte]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[gt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lte]': z.iso.datetime({ offset: true }).nullable().optional(),
});
export const inputDimensionalPriceConfiguration797 = z.strictObject({
	dimensional_price_group_id: z.string().nullable().optional(),
	external_dimensional_price_group_id: z.string().nullable().optional(),
	dimension_values: z.array(z.string().min(1)).min(1),
});
export const inputBillingCycleConfiguration798 = z.strictObject({
	duration: z.int(),
	duration_unit: z.literal(['day', 'month']),
});
export const inputConversionRateConfig799 = z.strictObject({
	conversion_rate_type: z.literal(['unit']),
	unit_config: z.strictObject({ unit_amount: z.string() }),
});
export const inputConversionRateConfig800 = z.strictObject({
	conversion_rate_type: z.literal(['tiered']),
	tiered_config: z.strictObject({ tiers: z.array(z.json()) }),
});
export const inputConversionRateConfig801 = z.union([
	inputConversionRateConfig799,
	inputConversionRateConfig800,
]);
export const inputPrice802 = z.strictObject({
	model_type: z.literal(['unit']),
	unit_config: inputUnitConfig650,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem803 = z.strictObject({
	first_unit: z.number(),
	last_unit: z.number().nullable().optional(),
	unit_amount: z.string(),
});
export const inputTieredConfig804 = z.strictObject({
	tiers: z.array(inputTiersItem803).min(1),
	prorated: z.boolean().optional(),
});
export const inputPrice805 = z.strictObject({
	model_type: z.literal(['tiered']),
	tiered_config: inputTieredConfig804,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem806 = z.strictObject({
	maximum_units: z.number().nullable().optional(),
	unit_amount: z.string(),
});
export const inputPrice807 = z.strictObject({
	model_type: z.literal(['bulk']),
	bulk_config: z.strictObject({ tiers: z.array(inputTiersItem806).min(1) }),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem808 = z.strictObject({
	tier_lower_bound: z.string().nullable().optional(),
	unit_amount: z.string(),
});
export const inputFiltersItem809 = z.strictObject({
	property_key: z.string().min(1),
	property_value: z.string().min(1),
});
export const inputBulkWithFiltersConfig810 = z.strictObject({
	tiers: z.array(inputTiersItem808).min(2),
	filters: z.array(inputFiltersItem809).min(1),
});
export const inputPrice811 = z.strictObject({
	model_type: z.literal(['bulk_with_filters']),
	bulk_with_filters_config: inputBulkWithFiltersConfig810,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPackageConfig812 = z.strictObject({
	package_amount: z.string(),
	package_size: z.int().min(1.0),
});
export const inputPrice813 = z.strictObject({
	model_type: z.literal(['package']),
	package_config: inputPackageConfig812,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixValuesItem814 = z.strictObject({
	unit_amount: z.string(),
	scaling_factor: z.number().nullable().optional(),
	dimension_values: z.array(z.json().nullable()),
});
export const inputMatrixConfig815 = z.strictObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.number().nullable().optional(),
	matrix_values: z.array(inputMatrixValuesItem814).min(1),
});
export const inputPrice816 = z.strictObject({
	model_type: z.literal(['matrix']),
	matrix_config: inputMatrixConfig815,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputConsumptionTableItem817 = z.strictObject({
	threshold: z.string(),
	total_amount: z.string(),
});
export const inputThresholdTotalAmountConfig818 = z.strictObject({
	consumption_table: z.array(inputConsumptionTableItem817).min(2),
	prorate: z.boolean().nullable().optional(),
});
export const inputPrice819 = z.strictObject({
	model_type: z.literal(['threshold_total_amount']),
	threshold_total_amount_config: inputThresholdTotalAmountConfig818,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem820 = z.strictObject({
	tier_lower_bound: z.string(),
	per_unit: z.string(),
});
export const inputTieredPackageConfig821 = z.strictObject({
	tiers: z.array(inputTiersItem820).min(2),
	package_size: z.string(),
});
export const inputPrice822 = z.strictObject({
	model_type: z.literal(['tiered_package']),
	tiered_package_config: inputTieredPackageConfig821,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem823 = z.strictObject({
	tier_lower_bound: z.string(),
	unit_amount: z.string(),
	minimum_amount: z.string(),
});
export const inputTieredWithMinimumConfig824 = z.strictObject({
	tiers: z.array(inputTiersItem823).min(2),
	hide_zero_amount_tiers: z.boolean().optional(),
	prorate: z.boolean().optional(),
});
export const inputPrice825 = z.strictObject({
	model_type: z.literal(['tiered_with_minimum']),
	tiered_with_minimum_config: inputTieredWithMinimumConfig824,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem826 = z.strictObject({
	tier_lower_bound: z.string(),
	unit_amount: z.string(),
});
export const inputGroupedTieredConfig827 = z.strictObject({
	tiers: z.array(inputTiersItem826).min(2),
	grouping_key: z.string().min(1),
});
export const inputPrice828 = z.strictObject({
	model_type: z.literal(['grouped_tiered']),
	grouped_tiered_config: inputGroupedTieredConfig827,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem829 = z.strictObject({
	dimension_value: z.string(),
	tier_lower_bound: z.string(),
	unit_amount: z.string(),
});
export const inputGroupedTieredMatrixConfig830 = z.strictObject({
	dimension: z.string().min(1),
	default_unit_amount: z.string(),
	tiers: z.array(inputTiersItem829).min(1),
});
export const inputPrice831 = z.strictObject({
	model_type: z.literal(['grouped_tiered_matrix']),
	grouped_tiered_matrix_config: inputGroupedTieredMatrixConfig830,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem832 = z.strictObject({
	tier_lower_bound: z.string(),
	per_unit: z.string(),
	minimum_amount: z.string(),
});
export const inputTieredPackageWithMinimumConfig833 = z.strictObject({
	tiers: z.array(inputTiersItem832).min(2),
	package_size: z.number(),
});
export const inputPrice834 = z.strictObject({
	model_type: z.literal(['tiered_package_with_minimum']),
	tiered_package_with_minimum_config: inputTieredPackageWithMinimumConfig833,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPackageWithAllocationConfig835 = z.strictObject({
	package_amount: z.string(),
	package_size: z.string(),
	allocation: z.string(),
});
export const inputPrice836 = z.strictObject({
	model_type: z.literal(['package_with_allocation']),
	package_with_allocation_config: inputPackageWithAllocationConfig835,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice837 = z.strictObject({
	model_type: z.literal(['unit_with_percent']),
	unit_with_percent_config: z.strictObject({
		unit_amount: z.string(),
		percent: z.string(),
	}),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixValuesItem838 = z.strictObject({
	unit_amount: z.string(),
	scaling_factor: z.string().nullable().optional(),
	dimension_values: z.array(z.json().nullable()),
});
export const inputMatrixWithAllocationConfig839 = z.strictObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.string().nullable().optional(),
	allocation: z.string(),
	matrix_values: z.array(inputMatrixValuesItem838).min(1),
});
export const inputPrice840 = z.strictObject({
	model_type: z.literal(['matrix_with_allocation']),
	matrix_with_allocation_config: inputMatrixWithAllocationConfig839,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem841 = z.strictObject({
	dimension_values: z.array(z.string().min(1)).min(1).max(2),
	tier_lower_bound: z.string(),
	unit_amount: z.string(),
});
export const inputTieredMatrixWithAllocationConfig842 = z.strictObject({
	dimensions: z.array(z.string().min(1)).min(1).max(2),
	allocation: z.string(),
	default_unit_amount: z.string(),
	tiers: z.array(inputTiersItem841).min(1),
});
export const inputPrice843 = z.strictObject({
	model_type: z.literal(['tiered_matrix_with_allocation']),
	tiered_matrix_with_allocation_config:
		inputTieredMatrixWithAllocationConfig842,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixValuesItem844 = z.strictObject({
	first_dimension_value: z.string(),
	second_dimension_value: z.string().nullable().optional(),
	unit_amount: z.string(),
});
export const inputThresholdDiscountGroupsItem845 = z.strictObject({
	description: z.string().nullable().optional(),
	cell_coordinates: z.string(),
	threshold_amount: z.string(),
	below_threshold_discount_percentage: z.string(),
	above_threshold_discount_percentage: z.string(),
});
export const inputMatrixWithThresholdDiscountsConfig846 = z.strictObject({
	first_dimension: z.string(),
	second_dimension: z.string().nullable().optional(),
	default_unit_amount: z.string(),
	matrix_values: z.array(inputMatrixValuesItem844).min(1),
	threshold_discount_groups: z
		.array(inputThresholdDiscountGroupsItem845)
		.optional(),
});
export const inputPrice847 = z.strictObject({
	model_type: z.literal(['matrix_with_threshold_discounts']),
	matrix_with_threshold_discounts_config:
		inputMatrixWithThresholdDiscountsConfig846,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice848 = z.strictObject({
	model_type: z.literal(['tiered_with_proration']),
	tiered_with_proration_config: z.strictObject({
		tiers: z.array(inputTiersItem826).min(1),
	}),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice849 = z.strictObject({
	model_type: z.literal(['unit_with_proration']),
	unit_with_proration_config: z.strictObject({ unit_amount: z.string() }),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputGroupedAllocationConfig850 = z.strictObject({
	grouping_key: z.string().min(1),
	overage_unit_rate: z.string(),
	allocation: z.string(),
});
export const inputPrice851 = z.strictObject({
	model_type: z.literal(['grouped_allocation']),
	grouped_allocation_config: inputGroupedAllocationConfig850,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice852 = z.strictObject({
	model_type: z.literal(['bulk_with_proration']),
	bulk_with_proration_config: z.strictObject({
		tiers: z.array(inputTiersItem808).min(2),
	}),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputGroupedWithProratedMinimumConfig853 = z.strictObject({
	grouping_key: z.string().min(1),
	unit_rate: z.string(),
	minimum: z.string(),
});
export const inputPrice854 = z.strictObject({
	model_type: z.literal(['grouped_with_prorated_minimum']),
	grouped_with_prorated_minimum_config:
		inputGroupedWithProratedMinimumConfig853,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputScalingFactorsItem855 = z.strictObject({
	scaling_value: z.string(),
	scaling_factor: z.string(),
});
export const inputUnitAmountsItem856 = z.strictObject({
	pricing_value: z.string(),
	unit_amount: z.string(),
});
export const inputGroupedWithMeteredMinimumConfig857 = z.strictObject({
	grouping_key: z.string().min(1),
	pricing_key: z.string(),
	scaling_key: z.string(),
	scaling_factors: z.array(inputScalingFactorsItem855).min(1),
	unit_amounts: z.array(inputUnitAmountsItem856).min(1),
	minimum_unit_amount: z.string(),
});
export const inputPrice858 = z.strictObject({
	model_type: z.literal(['grouped_with_metered_minimum']),
	grouped_with_metered_minimum_config: inputGroupedWithMeteredMinimumConfig857,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputGroupedWithMinMaxThresholdsConfig859 = z.strictObject({
	grouping_key: z.string().min(1),
	per_unit_rate: z.string(),
	minimum_charge: z.string(),
	maximum_charge: z.string(),
});
export const inputPrice860 = z.strictObject({
	model_type: z.literal(['grouped_with_min_max_thresholds']),
	grouped_with_min_max_thresholds_config:
		inputGroupedWithMinMaxThresholdsConfig859,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputUnitAmountsItem861 = z.strictObject({
	display_name: z.string(),
	dimension_value: z.string(),
	unit_amount: z.string(),
});
export const inputMatrixWithDisplayNameConfig862 = z.strictObject({
	dimension: z.string(),
	unit_amounts: z.array(inputUnitAmountsItem861).min(1),
});
export const inputPrice863 = z.strictObject({
	model_type: z.literal(['matrix_with_display_name']),
	matrix_with_display_name_config: inputMatrixWithDisplayNameConfig862,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputGroupedTieredPackageConfig864 = z.strictObject({
	tiers: z.array(inputTiersItem820).min(2),
	package_size: z.string(),
	grouping_key: z.string().min(1),
});
export const inputPrice865 = z.strictObject({
	model_type: z.literal(['grouped_tiered_package']),
	grouped_tiered_package_config: inputGroupedTieredPackageConfig864,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMaxGroupTieredPackageConfig866 = z.strictObject({
	tiers: z.array(inputTiersItem826).min(2),
	package_size: z.string(),
	grouping_key: z.string().min(1),
});
export const inputPrice867 = z.strictObject({
	model_type: z.literal(['max_group_tiered_package']),
	max_group_tiered_package_config: inputMaxGroupTieredPackageConfig866,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixScalingFactorsItem868 = z.strictObject({
	first_dimension_value: z.string(),
	second_dimension_value: z.string().nullable().optional(),
	scaling_factor: z.string(),
});
export const inputScalableMatrixWithUnitPricingConfig869 = z.strictObject({
	grouping_key: z.string().min(1).nullable().optional(),
	unit_price: z.string(),
	first_dimension: z.string(),
	second_dimension: z.string().nullable().optional(),
	matrix_scaling_factors: z.array(inputMatrixScalingFactorsItem868).min(1),
	prorate: z.boolean().nullable().optional(),
});
export const inputPrice870 = z.strictObject({
	model_type: z.literal(['scalable_matrix_with_unit_pricing']),
	scalable_matrix_with_unit_pricing_config:
		inputScalableMatrixWithUnitPricingConfig869,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputScalableMatrixWithTieredPricingConfig871 = z.strictObject({
	tiers: z.array(inputTiersItem826).min(2),
	first_dimension: z.string(),
	second_dimension: z.string().nullable().optional(),
	matrix_scaling_factors: z.array(inputMatrixScalingFactorsItem868).min(1),
});
export const inputPrice872 = z.strictObject({
	model_type: z.literal(['scalable_matrix_with_tiered_pricing']),
	scalable_matrix_with_tiered_pricing_config:
		inputScalableMatrixWithTieredPricingConfig871,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputDimensionValuesItem873 = z.strictObject({
	tier_lower_bound: z.string(),
	grouping_key: z.string().min(1),
	unit_amount: z.string(),
});
export const inputCumulativeGroupedBulkConfig874 = z.strictObject({
	group: z.string(),
	dimension_values: z.array(inputDimensionValuesItem873).min(1),
});
export const inputPrice875 = z.strictObject({
	model_type: z.literal(['cumulative_grouped_bulk']),
	cumulative_grouped_bulk_config: inputCumulativeGroupedBulkConfig874,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputCumulativeGroupedAllocationConfig876 = z.strictObject({
	grouping_key: z.string().min(1),
	group_allocation: z.string(),
	cumulative_allocation: z.string(),
	unit_amount: z.string(),
});
export const inputPrice877 = z.strictObject({
	model_type: z.literal(['cumulative_grouped_allocation']),
	cumulative_grouped_allocation_config:
		inputCumulativeGroupedAllocationConfig876,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixValuesItem878 = z.strictObject({
	unit_amount: z.string(),
	dimension_values: z.array(z.json().nullable()),
});
export const inputDailyCreditAllowanceConfig879 = z.strictObject({
	event_day_property: z.string().min(1),
	dimensions: z.array(z.string().nullable()).min(1).max(2),
	default_unit_amount: z.string(),
	daily_allowance: z.string(),
	matrix_values: z.array(inputMatrixValuesItem878).min(1),
});
export const inputPrice880 = z.strictObject({
	model_type: z.literal(['daily_credit_allowance']),
	daily_credit_allowance_config: inputDailyCreditAllowanceConfig879,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMeteredAllowanceConfig881 = z.strictObject({
	grouping_key: z.string().min(1),
	consumption_grouping_value: z.string().min(1),
	allowance_grouping_value: z.string().min(1),
	unit_amount: z.string(),
	consumption_display_name: z.string().min(1).optional(),
	allowance_display_name: z.string().min(1).optional(),
});
export const inputPrice882 = z.strictObject({
	model_type: z.literal(['metered_allowance']),
	metered_allowance_config: inputMeteredAllowanceConfig881,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMinimumCompositeConfig883 = z.strictObject({
	minimum_amount: z.string(),
	prorated: z.boolean().optional(),
});
export const inputPrice884 = z.strictObject({
	model_type: z.literal(['minimum_composite']),
	minimum_composite_config: inputMinimumCompositeConfig883,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPercentConfig885 = z.strictObject({
	percent: z.number().max(1.0),
	minimum_amount: z.string().nullable().optional(),
	maximum_amount: z.string().nullable().optional(),
	prorated: z.boolean().optional(),
});
export const inputPrice886 = z.strictObject({
	model_type: z.literal(['percent']),
	percent_config: inputPercentConfig885,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputEventOutputConfig887 = z.strictObject({
	unit_rating_key: z.string().min(1),
	grouping_key: z.string().nullable().optional(),
	default_unit_rate: z.string().nullable().optional(),
});
export const inputPrice888 = z.strictObject({
	model_type: z.literal(['event_output']),
	event_output_config: inputEventOutputConfig887,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputUnitWithMultiplierConfig889 = z.strictObject({
	unit_amount: z.string(),
	multiplier_key: z.string().min(1),
	display_name_key: z.string().min(1),
	default_display_name: z.string().min(1),
});
export const inputPrice890 = z.strictObject({
	model_type: z.literal(['unit_with_multiplier']),
	unit_with_multiplier_config: inputUnitWithMultiplierConfig889,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice891 = z.union([
	inputPrice802,
	inputPrice805,
	inputPrice807,
	inputPrice811,
	inputPrice813,
	inputPrice816,
	inputPrice819,
	inputPrice822,
	inputPrice825,
	inputPrice828,
	inputPrice831,
	inputPrice834,
	inputPrice836,
	inputPrice837,
	inputPrice840,
	inputPrice843,
	inputPrice847,
	inputPrice848,
	inputPrice849,
	inputPrice851,
	inputPrice852,
	inputPrice854,
	inputPrice858,
	inputPrice860,
	inputPrice863,
	inputPrice865,
	inputPrice867,
	inputPrice870,
	inputPrice872,
	inputPrice875,
	inputPrice877,
	inputPrice880,
	inputPrice882,
	inputPrice884,
	inputPrice886,
	inputPrice888,
	inputPrice890,
]);
export const inputAllocationPrice892 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	currency: z.string(),
	amount: z.string(),
	cadence: inputCadence559,
	expires_at_end_of_cadence: z.boolean().nullable().optional(),
	custom_expiration: inputBillingCycleConfiguration798.nullable().optional(),
	filters: z.array(inputFiltersItem387).nullable().optional(),
	per_unit_cost_basis: z.string().optional(),
	item_id: z.string().nullable().optional(),
	license_type_id: z.string().nullable().optional(),
});
export const inputLicenseAllocationsItem893 = z.strictObject({
	currency: z.string(),
	amount: z.string(),
	write_off_overage: z.boolean().nullable().optional(),
});
export const inputLicenseAllocationPrice894 = z.strictObject({
	model_type: z.literal(['unit']),
	unit_config: inputUnitConfig650,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig801.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
	license_allocations: z.array(inputLicenseAllocationsItem893),
});
export const inputPricesItem895 = z.strictObject({
	price: inputPrice891.nullable().optional(),
	allocation_price: inputAllocationPrice892.nullable().optional(),
	license_allocation_price: inputLicenseAllocationPrice894
		.nullable()
		.optional(),
	plan_phase_order: z.int().nullable().optional(),
});
export const inputPlanPhasesItem896 = z.strictObject({
	order: z.int(),
	duration: z.int().nullable().optional(),
	duration_unit: responseDurationUnit55.nullable().optional(),
	align_billing_with_phase_start_date: z.boolean().nullable().optional(),
});
export const inputPriceType897 = z.literal([
	'usage',
	'fixed_in_advance',
	'fixed_in_arrears',
	'fixed',
	'in_arrears',
]);
export const inputAdjustment898 = z.strictObject({
	applies_to_price_ids: z.array(z.string()).nullable().optional(),
	applies_to_item_ids: z.array(z.string()).nullable().optional(),
	applies_to_all: z.literal([true]).nullable().optional(),
	filters: z.array(inputPriceFiltersItem26).nullable().optional(),
	currency: z.string().nullable().optional(),
	price_type: inputPriceType897.nullable().optional(),
	is_invoice_level: z.boolean().optional(),
	adjustment_type: z.literal(['percentage_discount']),
	percentage_discount: z.number(),
});
export const inputAdjustment899 = z.strictObject({
	applies_to_price_ids: z.array(z.string()).nullable().optional(),
	applies_to_item_ids: z.array(z.string()).nullable().optional(),
	applies_to_all: z.literal([true]).nullable().optional(),
	filters: z.array(inputPriceFiltersItem26).nullable().optional(),
	currency: z.string().nullable().optional(),
	price_type: inputPriceType897.nullable().optional(),
	is_invoice_level: z.boolean().optional(),
	adjustment_type: z.literal(['usage_discount']),
	usage_discount: z.number(),
});
export const inputAdjustment900 = z.strictObject({
	applies_to_price_ids: z.array(z.string()).nullable().optional(),
	applies_to_item_ids: z.array(z.string()).nullable().optional(),
	applies_to_all: z.literal([true]).nullable().optional(),
	filters: z.array(inputPriceFiltersItem26).nullable().optional(),
	currency: z.string().nullable().optional(),
	price_type: inputPriceType897.nullable().optional(),
	is_invoice_level: z.boolean().optional(),
	adjustment_type: z.literal(['amount_discount']),
	amount_discount: z.string(),
});
export const inputAdjustment901 = z.strictObject({
	applies_to_price_ids: z.array(z.string()).nullable().optional(),
	applies_to_item_ids: z.array(z.string()).nullable().optional(),
	applies_to_all: z.literal([true]).nullable().optional(),
	filters: z.array(inputPriceFiltersItem26).nullable().optional(),
	currency: z.string().nullable().optional(),
	price_type: inputPriceType897.nullable().optional(),
	is_invoice_level: z.boolean().optional(),
	adjustment_type: z.literal(['minimum']),
	minimum_amount: z.string(),
	item_id: z.string(),
	prorated: z.boolean().optional(),
});
export const inputAdjustment902 = z.strictObject({
	applies_to_price_ids: z.array(z.string()).nullable().optional(),
	applies_to_item_ids: z.array(z.string()).nullable().optional(),
	applies_to_all: z.literal([true]).nullable().optional(),
	filters: z.array(inputPriceFiltersItem26).nullable().optional(),
	currency: z.string().nullable().optional(),
	price_type: inputPriceType897.nullable().optional(),
	is_invoice_level: z.boolean().optional(),
	adjustment_type: z.literal(['maximum']),
	maximum_amount: z.string(),
});
export const inputTiersItem903 = z.strictObject({
	lower_bound: z.number().min(0.0),
	upper_bound: z.number().nullable().optional(),
	percentage: z.number(),
});
export const inputAdjustment904 = z.strictObject({
	applies_to_price_ids: z.array(z.string()).nullable().optional(),
	applies_to_item_ids: z.array(z.string()).nullable().optional(),
	applies_to_all: z.literal([true]).nullable().optional(),
	filters: z.array(inputPriceFiltersItem26).nullable().optional(),
	currency: z.string().nullable().optional(),
	price_type: inputPriceType897.nullable().optional(),
	is_invoice_level: z.boolean().optional(),
	adjustment_type: z.literal(['tiered_percentage_discount']),
	tiers: z.array(inputTiersItem903).min(2),
});
export const inputAdjustment905 = z.union([
	inputAdjustment898,
	inputAdjustment899,
	inputAdjustment900,
	inputAdjustment901,
	inputAdjustment902,
	inputAdjustment904,
]);
export const inputAdjustmentsItem906 = z.strictObject({
	adjustment: inputAdjustment905,
	plan_phase_order: z.int().nullable().optional(),
});
export const inputCreatePlanBody907 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	name: z.string(),
	description: z.string().nullable().optional(),
	default_invoice_memo: z.string().nullable().optional(),
	net_terms: z.int().min(0.0).max(365.0).nullable().optional(),
	currency: z.string(),
	prices: z.array(inputPricesItem895),
	external_plan_id: z.string().nullable().optional(),
	status: z.literal(['active', 'draft']).optional(),
	billing_entity_id: z.string().nullable().optional(),
	plan_phases: z.array(inputPlanPhasesItem896).nullable().optional(),
	adjustments: z.array(inputAdjustmentsItem906).nullable().optional(),
});
export const responsePlanPhasesItem908 = responseObject({
	id: z.string().min(1),
	description: z.string().nullable(),
	duration: z.int().nullable(),
	duration_unit: responseDurationUnit55.nullable(),
	name: z.string(),
	order: z.int(),
	price_ids: z.array(z.string()),
	minimum: responseMinimum44.nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
	minimum_amount: z.string().nullable(),
	discount: responseDiscount500.nullable(),
});
export const responseCreatePlanResult909 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	description: z.string(),
	maximum_amount: z.string().nullable(),
	minimum_amount: z.string().nullable(),
	created_at: z.string(),
	status: z.literal(['active', 'archived', 'draft']),
	maximum: responseMaximum43.nullable(),
	minimum: responseMinimum44.nullable(),
	discount: responseDiscount593.nullable(),
	product: responseProduct53,
	version: z.int(),
	has_draft: z.boolean(),
	trial_config: responseTrialConfig54,
	plan_phases: z.array(responsePlanPhasesItem908).nullable(),
	base_plan: responseBasePlan65.nullable(),
	base_plan_id: z.string().nullable(),
	external_plan_id: z.string().nullable(),
	currency: z.string(),
	invoicing_currency: z.string(),
	net_terms: z.int().nullable(),
	default_invoice_memo: z.string().nullable(),
	billing_entity_id: z.string().nullable(),
	prices: z.array(responseDataItem557),
	adjustments: z.array(responseAdjustment273),
});
export const args135 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreatePlanBody907,
});
export const args136 = z.strictObject({
	external_plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputUpdatePlanExternalBody910 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	name: z.string().nullable().optional(),
	external_plan_id: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	billing_entity_id: z.string().nullable().optional(),
});
export const args137 = z.strictObject({
	external_plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdatePlanExternalBody910,
});
export const responsePlanPhasesItem911 = responseObject({
	id: z.string().min(1),
	description: z.string().nullable(),
	duration: z.int().nullable(),
	duration_unit: responseDurationUnit55.nullable(),
	name: z.string(),
	order: z.int(),
	price_ids: z.array(z.string()),
});
export const responseFetchPlanVersionDraftExternalIdResult912 = responseObject({
	plan_id: z.string(),
	description: z.string().nullable(),
	base_version: z.int(),
	created_at: z.string(),
	plan_phases: z.array(responsePlanPhasesItem911).nullable(),
	prices: z.array(responseDataItem557),
	adjustments: z.array(responseAdjustment273),
});
export const args138 = z.strictObject({
	external_plan_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputConversionRateConfig913 = z.strictObject({
	conversion_rate_type: z.literal(['unit']),
	unit_config: z.strictObject({ unit_amount: z.json() }),
});
export const inputConversionRateConfig914 = z.strictObject({
	conversion_rate_type: z.literal(['tiered']),
	tiered_config: z.strictObject({ tiers: z.json() }),
});
export const inputConversionRateConfig915 = z.union([
	inputConversionRateConfig913,
	inputConversionRateConfig914,
]);
export const inputPrice916 = z.strictObject({
	model_type: z.literal(['unit']),
	unit_config: inputUnitConfig650,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem917 = z.strictObject({
	first_unit: z.number(),
	last_unit: z.json().nullable().optional(),
	unit_amount: z.string(),
});
export const inputTieredConfig918 = z.strictObject({
	tiers: z.array(inputTiersItem917).min(1),
	prorated: z.boolean().optional(),
});
export const inputPrice919 = z.strictObject({
	model_type: z.literal(['tiered']),
	tiered_config: inputTieredConfig918,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem920 = z.strictObject({
	maximum_units: z.json().nullable().optional(),
	unit_amount: z.string(),
});
export const inputPrice921 = z.strictObject({
	model_type: z.literal(['bulk']),
	bulk_config: z.strictObject({ tiers: z.array(inputTiersItem920).min(1) }),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem922 = z.strictObject({
	tier_lower_bound: z.json().nullable().optional(),
	unit_amount: z.string(),
});
export const inputBulkWithFiltersConfig923 = z.strictObject({
	tiers: z.array(inputTiersItem922).min(2),
	filters: z.array(inputFiltersItem809).min(1),
});
export const inputPrice924 = z.strictObject({
	model_type: z.literal(['bulk_with_filters']),
	bulk_with_filters_config: inputBulkWithFiltersConfig923,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice925 = z.strictObject({
	model_type: z.literal(['package']),
	package_config: inputPackageConfig812,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixValuesItem926 = z.strictObject({
	unit_amount: z.string(),
	scaling_factor: z.json().nullable().optional(),
	dimension_values: z.array(z.json()),
});
export const inputMatrixConfig927 = z.strictObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.number().nullable().optional(),
	matrix_values: z.array(inputMatrixValuesItem926).min(1),
});
export const inputPrice928 = z.strictObject({
	model_type: z.literal(['matrix']),
	matrix_config: inputMatrixConfig927,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice929 = z.strictObject({
	model_type: z.literal(['threshold_total_amount']),
	threshold_total_amount_config: inputThresholdTotalAmountConfig818,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice930 = z.strictObject({
	model_type: z.literal(['tiered_package']),
	tiered_package_config: inputTieredPackageConfig821,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice931 = z.strictObject({
	model_type: z.literal(['tiered_with_minimum']),
	tiered_with_minimum_config: inputTieredWithMinimumConfig824,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice932 = z.strictObject({
	model_type: z.literal(['grouped_tiered']),
	grouped_tiered_config: inputGroupedTieredConfig827,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice933 = z.strictObject({
	model_type: z.literal(['grouped_tiered_matrix']),
	grouped_tiered_matrix_config: inputGroupedTieredMatrixConfig830,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice934 = z.strictObject({
	model_type: z.literal(['tiered_package_with_minimum']),
	tiered_package_with_minimum_config: inputTieredPackageWithMinimumConfig833,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice935 = z.strictObject({
	model_type: z.literal(['package_with_allocation']),
	package_with_allocation_config: inputPackageWithAllocationConfig835,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice936 = z.strictObject({
	model_type: z.literal(['unit_with_percent']),
	unit_with_percent_config: z.strictObject({
		unit_amount: z.string(),
		percent: z.string(),
	}),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixWithAllocationConfig937 = z.strictObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.string().nullable().optional(),
	allocation: z.string(),
	matrix_values: z.array(inputMatrixValuesItem926).min(1),
});
export const inputPrice938 = z.strictObject({
	model_type: z.literal(['matrix_with_allocation']),
	matrix_with_allocation_config: inputMatrixWithAllocationConfig937,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputTiersItem939 = z.strictObject({
	dimension_values: z.array(z.json()).min(1).max(2),
	tier_lower_bound: z.string(),
	unit_amount: z.string(),
});
export const inputTieredMatrixWithAllocationConfig940 = z.strictObject({
	dimensions: z.array(z.string().min(1)).min(1).max(2),
	allocation: z.string(),
	default_unit_amount: z.string(),
	tiers: z.array(inputTiersItem939).min(1),
});
export const inputPrice941 = z.strictObject({
	model_type: z.literal(['tiered_matrix_with_allocation']),
	tiered_matrix_with_allocation_config:
		inputTieredMatrixWithAllocationConfig940,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixValuesItem942 = z.strictObject({
	first_dimension_value: z.string(),
	second_dimension_value: z.json().nullable().optional(),
	unit_amount: z.string(),
});
export const inputThresholdDiscountGroupsItem943 = z.strictObject({
	description: z.json().nullable().optional(),
	cell_coordinates: z.string(),
	threshold_amount: z.string(),
	below_threshold_discount_percentage: z.string(),
	above_threshold_discount_percentage: z.string(),
});
export const inputMatrixWithThresholdDiscountsConfig944 = z.strictObject({
	first_dimension: z.string(),
	second_dimension: z.string().nullable().optional(),
	default_unit_amount: z.string(),
	matrix_values: z.array(inputMatrixValuesItem942).min(1),
	threshold_discount_groups: z
		.array(inputThresholdDiscountGroupsItem943)
		.optional(),
});
export const inputPrice945 = z.strictObject({
	model_type: z.literal(['matrix_with_threshold_discounts']),
	matrix_with_threshold_discounts_config:
		inputMatrixWithThresholdDiscountsConfig944,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice946 = z.strictObject({
	model_type: z.literal(['tiered_with_proration']),
	tiered_with_proration_config: z.strictObject({
		tiers: z.array(inputTiersItem826).min(1),
	}),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice947 = z.strictObject({
	model_type: z.literal(['unit_with_proration']),
	unit_with_proration_config: z.strictObject({ unit_amount: z.string() }),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice948 = z.strictObject({
	model_type: z.literal(['grouped_allocation']),
	grouped_allocation_config: inputGroupedAllocationConfig850,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice949 = z.strictObject({
	model_type: z.literal(['bulk_with_proration']),
	bulk_with_proration_config: z.strictObject({
		tiers: z.array(inputTiersItem922).min(2),
	}),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice950 = z.strictObject({
	model_type: z.literal(['grouped_with_prorated_minimum']),
	grouped_with_prorated_minimum_config:
		inputGroupedWithProratedMinimumConfig853,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice951 = z.strictObject({
	model_type: z.literal(['grouped_with_metered_minimum']),
	grouped_with_metered_minimum_config: inputGroupedWithMeteredMinimumConfig857,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice952 = z.strictObject({
	model_type: z.literal(['grouped_with_min_max_thresholds']),
	grouped_with_min_max_thresholds_config:
		inputGroupedWithMinMaxThresholdsConfig859,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice953 = z.strictObject({
	model_type: z.literal(['matrix_with_display_name']),
	matrix_with_display_name_config: inputMatrixWithDisplayNameConfig862,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice954 = z.strictObject({
	model_type: z.literal(['grouped_tiered_package']),
	grouped_tiered_package_config: inputGroupedTieredPackageConfig864,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice955 = z.strictObject({
	model_type: z.literal(['max_group_tiered_package']),
	max_group_tiered_package_config: inputMaxGroupTieredPackageConfig866,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixScalingFactorsItem956 = z.strictObject({
	first_dimension_value: z.string(),
	second_dimension_value: z.json().nullable().optional(),
	scaling_factor: z.string(),
});
export const inputScalableMatrixWithUnitPricingConfig957 = z.strictObject({
	grouping_key: z.string().min(1).nullable().optional(),
	unit_price: z.string(),
	first_dimension: z.string(),
	second_dimension: z.string().nullable().optional(),
	matrix_scaling_factors: z.array(inputMatrixScalingFactorsItem956).min(1),
	prorate: z.boolean().nullable().optional(),
});
export const inputPrice958 = z.strictObject({
	model_type: z.literal(['scalable_matrix_with_unit_pricing']),
	scalable_matrix_with_unit_pricing_config:
		inputScalableMatrixWithUnitPricingConfig957,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputScalableMatrixWithTieredPricingConfig959 = z.strictObject({
	tiers: z.array(inputTiersItem826).min(2),
	first_dimension: z.string(),
	second_dimension: z.string().nullable().optional(),
	matrix_scaling_factors: z.array(inputMatrixScalingFactorsItem956).min(1),
});
export const inputPrice960 = z.strictObject({
	model_type: z.literal(['scalable_matrix_with_tiered_pricing']),
	scalable_matrix_with_tiered_pricing_config:
		inputScalableMatrixWithTieredPricingConfig959,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice961 = z.strictObject({
	model_type: z.literal(['cumulative_grouped_bulk']),
	cumulative_grouped_bulk_config: inputCumulativeGroupedBulkConfig874,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice962 = z.strictObject({
	model_type: z.literal(['cumulative_grouped_allocation']),
	cumulative_grouped_allocation_config:
		inputCumulativeGroupedAllocationConfig876,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputMatrixValuesItem963 = z.strictObject({
	unit_amount: z.string(),
	dimension_values: z.array(z.json()),
});
export const inputDailyCreditAllowanceConfig964 = z.strictObject({
	event_day_property: z.string().min(1),
	dimensions: z.array(z.string().nullable()).min(1).max(2),
	default_unit_amount: z.string(),
	daily_allowance: z.string(),
	matrix_values: z.array(inputMatrixValuesItem963).min(1),
});
export const inputPrice965 = z.strictObject({
	model_type: z.literal(['daily_credit_allowance']),
	daily_credit_allowance_config: inputDailyCreditAllowanceConfig964,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice966 = z.strictObject({
	model_type: z.literal(['metered_allowance']),
	metered_allowance_config: inputMeteredAllowanceConfig881,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice967 = z.strictObject({
	model_type: z.literal(['minimum_composite']),
	minimum_composite_config: inputMinimumCompositeConfig883,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice968 = z.strictObject({
	model_type: z.literal(['percent']),
	percent_config: inputPercentConfig885,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice969 = z.strictObject({
	model_type: z.literal(['event_output']),
	event_output_config: inputEventOutputConfig887,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice970 = z.strictObject({
	model_type: z.literal(['unit_with_multiplier']),
	unit_with_multiplier_config: inputUnitWithMultiplierConfig889,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
});
export const inputPrice971 = z.union([
	inputPrice916,
	inputPrice919,
	inputPrice921,
	inputPrice924,
	inputPrice925,
	inputPrice928,
	inputPrice929,
	inputPrice930,
	inputPrice931,
	inputPrice932,
	inputPrice933,
	inputPrice934,
	inputPrice935,
	inputPrice936,
	inputPrice938,
	inputPrice941,
	inputPrice945,
	inputPrice946,
	inputPrice947,
	inputPrice948,
	inputPrice949,
	inputPrice950,
	inputPrice951,
	inputPrice952,
	inputPrice953,
	inputPrice954,
	inputPrice955,
	inputPrice958,
	inputPrice960,
	inputPrice961,
	inputPrice962,
	inputPrice965,
	inputPrice966,
	inputPrice967,
	inputPrice968,
	inputPrice969,
	inputPrice970,
]);
export const inputLicenseAllocationPrice972 = z.strictObject({
	model_type: z.literal(['unit']),
	unit_config: inputUnitConfig650,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig915.nullable().optional(),
	currency: z.string().nullable().optional(),
	reference_id: z.string().nullable().optional(),
	license_allocations: z.array(inputLicenseAllocationsItem893),
});
export const inputAddPricesItem973 = z.strictObject({
	price: inputPrice971.nullable().optional(),
	allocation_price: inputAllocationPrice892.nullable().optional(),
	license_allocation_price: inputLicenseAllocationPrice972
		.nullable()
		.optional(),
	plan_phase_order: z.int().nullable().optional(),
});
export const inputRemovePricesItem974 = z.strictObject({
	price_id: z.string(),
	plan_phase_order: z.int().nullable().optional(),
});
export const inputReplacePricesItem975 = z.strictObject({
	price: inputPrice971.nullable().optional(),
	allocation_price: inputAllocationPrice892.nullable().optional(),
	license_allocation_price: inputLicenseAllocationPrice972
		.nullable()
		.optional(),
	replaces_price_id: z.string(),
	plan_phase_order: z.int().nullable().optional(),
});
export const inputRemoveAdjustmentsItem976 = z.strictObject({
	adjustment_id: z.string(),
	plan_phase_order: z.int().nullable().optional(),
});
export const inputReplaceAdjustmentsItem977 = z.strictObject({
	adjustment: inputAdjustment905,
	replaces_adjustment_id: z.string(),
	plan_phase_order: z.int().nullable().optional(),
});
export const inputSavePlanVersionDraftExternalIdBody978 = z.strictObject({
	add_prices: z.array(inputAddPricesItem973).nullable().optional(),
	remove_prices: z.array(inputRemovePricesItem974).nullable().optional(),
	replace_prices: z.array(inputReplacePricesItem975).nullable().optional(),
	add_adjustments: z.array(inputAdjustmentsItem906).nullable().optional(),
	remove_adjustments: z
		.array(inputRemoveAdjustmentsItem976)
		.nullable()
		.optional(),
	replace_adjustments: z
		.array(inputReplaceAdjustmentsItem977)
		.nullable()
		.optional(),
	description: z.string().max(500).nullable().optional(),
});
export const args139 = z.strictObject({
	external_plan_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSavePlanVersionDraftExternalIdBody978,
});
export const responsePublishPlanVersionDraftExternalIdResult979 =
	responseObject({
		created_at: z.string(),
		version: z.int(),
		plan_phases: z.array(responsePlanPhasesItem911).nullable(),
		prices: z.array(responseDataItem557),
		adjustments: z.array(responseAdjustment273),
	});
export const args141 = z.strictObject({
	external_plan_id: z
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
	body: z.strictObject({ set_as_default: z.boolean().optional() }).optional(),
});
export const args142 = z.strictObject({
	external_plan_id: z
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
	body: z.strictObject({ version: z.int() }),
});
export const inputCreatePlanVersionExternalIdBody980 = z.strictObject({
	add_prices: z.array(inputAddPricesItem973).nullable().optional(),
	remove_prices: z.array(inputRemovePricesItem974).nullable().optional(),
	replace_prices: z.array(inputReplacePricesItem975).nullable().optional(),
	add_adjustments: z.array(inputAdjustmentsItem906).nullable().optional(),
	remove_adjustments: z
		.array(inputRemoveAdjustmentsItem976)
		.nullable()
		.optional(),
	replace_adjustments: z
		.array(inputReplaceAdjustmentsItem977)
		.nullable()
		.optional(),
	set_as_default: z.boolean().nullable().optional(),
	version: z.int(),
});
export const args143 = z.strictObject({
	external_plan_id: z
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
	body: inputCreatePlanVersionExternalIdBody980,
});
export const args144 = z.strictObject({
	version: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	external_plan_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args145 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args146 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdatePlanExternalBody910,
});
export const args147 = z.strictObject({
	plan_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args148 = z.strictObject({
	plan_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSavePlanVersionDraftExternalIdBody978,
});
export const args150 = z.strictObject({
	plan_id: z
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
	body: z.strictObject({ set_as_default: z.boolean().optional() }).optional(),
});
export const args151 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
});
export const args152 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	migration_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args153 = z.strictObject({
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	migration_id: z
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
export const args154 = z.strictObject({
	plan_id: z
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
	body: z.strictObject({ version: z.int() }),
});
export const args155 = z.strictObject({
	plan_id: z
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
	body: inputCreatePlanVersionExternalIdBody980,
});
export const args156 = z.strictObject({
	version: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	plan_id: z
		.string()
		.nullable()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputConversionRateConfig981 = z.strictObject({
	conversion_rate_type: z.literal(['tiered']),
	tiered_config: z.strictObject({ tiers: z.array(inputTiersItem803) }),
});
export const inputConversionRateConfig982 = z.union([
	inputConversionRateConfig799,
	inputConversionRateConfig981,
]);
export const inputCreatePriceBody983 = z.strictObject({
	model_type: z.literal(['unit']),
	unit_config: inputUnitConfig650,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody984 = z.strictObject({
	model_type: z.literal(['tiered']),
	tiered_config: inputTieredConfig804,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody985 = z.strictObject({
	model_type: z.literal(['bulk']),
	bulk_config: z.strictObject({ tiers: z.array(inputTiersItem806).min(1) }),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody986 = z.strictObject({
	model_type: z.literal(['bulk_with_filters']),
	bulk_with_filters_config: inputBulkWithFiltersConfig810,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody987 = z.strictObject({
	model_type: z.literal(['package']),
	package_config: inputPackageConfig812,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputMatrixValuesItem988 = z.strictObject({
	unit_amount: z.string(),
	scaling_factor: z.number().nullable().optional(),
	dimension_values: z.array(z.string().nullable()),
});
export const inputMatrixConfig989 = z.strictObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.number().nullable().optional(),
	matrix_values: z.array(inputMatrixValuesItem988).min(1),
});
export const inputCreatePriceBody990 = z.strictObject({
	model_type: z.literal(['matrix']),
	matrix_config: inputMatrixConfig989,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody991 = z.strictObject({
	model_type: z.literal(['threshold_total_amount']),
	threshold_total_amount_config: inputThresholdTotalAmountConfig818,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody992 = z.strictObject({
	model_type: z.literal(['tiered_package']),
	tiered_package_config: inputTieredPackageConfig821,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody993 = z.strictObject({
	model_type: z.literal(['tiered_with_minimum']),
	tiered_with_minimum_config: inputTieredWithMinimumConfig824,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody994 = z.strictObject({
	model_type: z.literal(['grouped_tiered']),
	grouped_tiered_config: inputGroupedTieredConfig827,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody995 = z.strictObject({
	model_type: z.literal(['grouped_tiered_matrix']),
	grouped_tiered_matrix_config: inputGroupedTieredMatrixConfig830,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody996 = z.strictObject({
	model_type: z.literal(['tiered_package_with_minimum']),
	tiered_package_with_minimum_config: inputTieredPackageWithMinimumConfig833,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody997 = z.strictObject({
	model_type: z.literal(['package_with_allocation']),
	package_with_allocation_config: inputPackageWithAllocationConfig835,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody998 = z.strictObject({
	model_type: z.literal(['unit_with_percent']),
	unit_with_percent_config: z.strictObject({
		unit_amount: z.string(),
		percent: z.string(),
	}),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputMatrixValuesItem999 = z.strictObject({
	unit_amount: z.string(),
	scaling_factor: z.string().nullable().optional(),
	dimension_values: z.array(z.string().nullable()),
});
export const inputMatrixWithAllocationConfig1000 = z.strictObject({
	dimensions: z.array(z.string().nullable()),
	default_unit_amount: z.string(),
	scaling_factor: z.string().nullable().optional(),
	allocation: z.string(),
	matrix_values: z.array(inputMatrixValuesItem999).min(1),
});
export const inputCreatePriceBody1001 = z.strictObject({
	model_type: z.literal(['matrix_with_allocation']),
	matrix_with_allocation_config: inputMatrixWithAllocationConfig1000,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1002 = z.strictObject({
	model_type: z.literal(['tiered_matrix_with_allocation']),
	tiered_matrix_with_allocation_config:
		inputTieredMatrixWithAllocationConfig842,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1003 = z.strictObject({
	model_type: z.literal(['matrix_with_threshold_discounts']),
	matrix_with_threshold_discounts_config:
		inputMatrixWithThresholdDiscountsConfig846,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1004 = z.strictObject({
	model_type: z.literal(['tiered_with_proration']),
	tiered_with_proration_config: z.strictObject({
		tiers: z.array(inputTiersItem826).min(1),
	}),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1005 = z.strictObject({
	model_type: z.literal(['unit_with_proration']),
	unit_with_proration_config: z.strictObject({ unit_amount: z.string() }),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1006 = z.strictObject({
	model_type: z.literal(['grouped_allocation']),
	grouped_allocation_config: inputGroupedAllocationConfig850,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1007 = z.strictObject({
	model_type: z.literal(['bulk_with_proration']),
	bulk_with_proration_config: z.strictObject({
		tiers: z.array(inputTiersItem808).min(2),
	}),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1008 = z.strictObject({
	model_type: z.literal(['grouped_with_prorated_minimum']),
	grouped_with_prorated_minimum_config:
		inputGroupedWithProratedMinimumConfig853,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1009 = z.strictObject({
	model_type: z.literal(['grouped_with_metered_minimum']),
	grouped_with_metered_minimum_config: inputGroupedWithMeteredMinimumConfig857,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1010 = z.strictObject({
	model_type: z.literal(['grouped_with_min_max_thresholds']),
	grouped_with_min_max_thresholds_config:
		inputGroupedWithMinMaxThresholdsConfig859,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1011 = z.strictObject({
	model_type: z.literal(['matrix_with_display_name']),
	matrix_with_display_name_config: inputMatrixWithDisplayNameConfig862,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1012 = z.strictObject({
	model_type: z.literal(['grouped_tiered_package']),
	grouped_tiered_package_config: inputGroupedTieredPackageConfig864,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1013 = z.strictObject({
	model_type: z.literal(['max_group_tiered_package']),
	max_group_tiered_package_config: inputMaxGroupTieredPackageConfig866,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1014 = z.strictObject({
	model_type: z.literal(['scalable_matrix_with_unit_pricing']),
	scalable_matrix_with_unit_pricing_config:
		inputScalableMatrixWithUnitPricingConfig869,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1015 = z.strictObject({
	model_type: z.literal(['scalable_matrix_with_tiered_pricing']),
	scalable_matrix_with_tiered_pricing_config:
		inputScalableMatrixWithTieredPricingConfig871,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1016 = z.strictObject({
	model_type: z.literal(['cumulative_grouped_bulk']),
	cumulative_grouped_bulk_config: inputCumulativeGroupedBulkConfig874,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1017 = z.strictObject({
	model_type: z.literal(['cumulative_grouped_allocation']),
	cumulative_grouped_allocation_config:
		inputCumulativeGroupedAllocationConfig876,
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	name: z.string(),
	dimensional_price_configuration: inputDimensionalPriceConfiguration797
		.nullable()
		.optional(),
	license_type_id: z.string().nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	item_id: z.string(),
	billed_in_advance: z.boolean().nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	invoice_grouping_key: z.string().min(1).nullable().optional(),
	cadence: responseCadence67,
	billing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	invoicing_cycle_configuration: inputBillingCycleConfiguration798
		.nullable()
		.optional(),
	conversion_rate: z.number().nullable().optional(),
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputMatrixValuesItem1018 = z.strictObject({
	unit_amount: z.string(),
	dimension_values: z.array(z.string().nullable()),
});
export const inputDailyCreditAllowanceConfig1019 = z.strictObject({
	event_day_property: z.string().min(1),
	dimensions: z.array(z.string().nullable()).min(1).max(2),
	default_unit_amount: z.string(),
	daily_allowance: z.string(),
	matrix_values: z.array(inputMatrixValuesItem1018).min(1),
});
