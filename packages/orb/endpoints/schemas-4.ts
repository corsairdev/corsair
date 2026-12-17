// Generated from https://docs.withorb.com/api-reference/orb-openapi.json
import { z } from 'zod';
import { responseObject } from './response';
import {
	inputDiscount35,
	inputUpdateCreditBlockBody287,
	responseAdjustmentIntervalsItem274,
	responseAutoCollection330,
	responseBasePlan65,
	responseBillingCycleAnchorConfiguration172,
	responseCadence67,
	responseCreditNotesItem333,
	responseCustomer17,
	responseCustomer42,
	responseCustomerBalanceTransactionsItem332,
	responseDataItem297,
	responseDiscountIntervalsItem279,
	responseDiscountsItem335,
	responseFiltersItem194,
	responseFixedFeeQuantityScheduleItem170,
	responseFixedFeeQuantityTransitionsItem264,
	responseMaximum43,
	responseMaximum186,
	responseMaximumIntervalsItem281,
	responseMinimum44,
	responseMinimum185,
	responseMinimumIntervalsItem280,
	responsePaginationMetadata5,
	responsePaymentAttemptsItem334,
	responsePlan169,
	responsePriceIntervalsItem265,
	responseReason290,
	responseRedeemedCoupon171,
	responseTaxAmountsItem336,
} from './schemas-1';
import {
	inputAmendEventBody570,
	inputUnitConfig650,
	responseCreatedInvoicesItem376,
	responseCreatedInvoicesItem471,
	responseCustomerBalanceTransactionsItem394,
	responseDiscountsItem395,
	responseLineItemsItem375,
	responseLineItemsItem470,
} from './schemas-2';
import {
	inputAdjustment905,
	inputAllocationPrice892,
	inputBillingCycleConfiguration798,
	inputBulkWithFiltersConfig810,
	inputConversionRateConfig801,
	inputConversionRateConfig982,
	inputCreatePriceBody983,
	inputCreatePriceBody984,
	inputCreatePriceBody985,
	inputCreatePriceBody986,
	inputCreatePriceBody987,
	inputCreatePriceBody990,
	inputCreatePriceBody991,
	inputCreatePriceBody992,
	inputCreatePriceBody993,
	inputCreatePriceBody994,
	inputCreatePriceBody995,
	inputCreatePriceBody996,
	inputCreatePriceBody997,
	inputCreatePriceBody998,
	inputCreatePriceBody1001,
	inputCreatePriceBody1002,
	inputCreatePriceBody1003,
	inputCreatePriceBody1004,
	inputCreatePriceBody1005,
	inputCreatePriceBody1006,
	inputCreatePriceBody1007,
	inputCreatePriceBody1008,
	inputCreatePriceBody1009,
	inputCreatePriceBody1010,
	inputCreatePriceBody1011,
	inputCreatePriceBody1012,
	inputCreatePriceBody1013,
	inputCreatePriceBody1014,
	inputCreatePriceBody1015,
	inputCreatePriceBody1016,
	inputCreatePriceBody1017,
	inputCumulativeGroupedAllocationConfig876,
	inputCumulativeGroupedBulkConfig874,
	inputDailyCreditAllowanceConfig879,
	inputDailyCreditAllowanceConfig1019,
	inputDimensionalPriceConfiguration797,
	inputEventOutputConfig887,
	inputGroupedAllocationConfig850,
	inputGroupedTieredConfig827,
	inputGroupedTieredMatrixConfig830,
	inputGroupedTieredPackageConfig864,
	inputGroupedWithMeteredMinimumConfig857,
	inputGroupedWithMinMaxThresholdsConfig859,
	inputGroupedWithProratedMinimumConfig853,
	inputMatrixConfig815,
	inputMatrixWithAllocationConfig839,
	inputMatrixWithDisplayNameConfig862,
	inputMatrixWithThresholdDiscountsConfig846,
	inputMaxGroupTieredPackageConfig866,
	inputMeteredAllowanceConfig881,
	inputMinimumCompositeConfig883,
	inputPackageConfig812,
	inputPackageWithAllocationConfig835,
	inputPercentConfig885,
	inputPrice971,
	inputScalableMatrixWithTieredPricingConfig871,
	inputScalableMatrixWithUnitPricingConfig869,
	inputThresholdTotalAmountConfig818,
	inputTieredConfig804,
	inputTieredMatrixWithAllocationConfig842,
	inputTieredPackageConfig821,
	inputTieredPackageWithMinimumConfig833,
	inputTieredWithMinimumConfig824,
	inputTiersItem806,
	inputTiersItem808,
	inputTiersItem826,
	inputUnitWithMultiplierConfig889,
	responseDataItem795,
	responsePrice699,
} from './schemas-3';
export const inputCreatePriceBody1020 = z.strictObject({
	model_type: z.literal(['daily_credit_allowance']),
	daily_credit_allowance_config: inputDailyCreditAllowanceConfig1019,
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
export const inputCreatePriceBody1021 = z.strictObject({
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
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1022 = z.strictObject({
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
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1023 = z.strictObject({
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
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1024 = z.strictObject({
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
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1025 = z.strictObject({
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
	conversion_rate_config: inputConversionRateConfig982.nullable().optional(),
	currency: z.string(),
});
export const inputCreatePriceBody1026 = z.union([
	inputCreatePriceBody983,
	inputCreatePriceBody984,
	inputCreatePriceBody985,
	inputCreatePriceBody986,
	inputCreatePriceBody987,
	inputCreatePriceBody990,
	inputCreatePriceBody991,
	inputCreatePriceBody992,
	inputCreatePriceBody993,
	inputCreatePriceBody994,
	inputCreatePriceBody995,
	inputCreatePriceBody996,
	inputCreatePriceBody997,
	inputCreatePriceBody998,
	inputCreatePriceBody1001,
	inputCreatePriceBody1002,
	inputCreatePriceBody1003,
	inputCreatePriceBody1004,
	inputCreatePriceBody1005,
	inputCreatePriceBody1006,
	inputCreatePriceBody1007,
	inputCreatePriceBody1008,
	inputCreatePriceBody1009,
	inputCreatePriceBody1010,
	inputCreatePriceBody1011,
	inputCreatePriceBody1012,
	inputCreatePriceBody1013,
	inputCreatePriceBody1014,
	inputCreatePriceBody1015,
	inputCreatePriceBody1016,
	inputCreatePriceBody1017,
	inputCreatePriceBody1020,
	inputCreatePriceBody1021,
	inputCreatePriceBody1022,
	inputCreatePriceBody1023,
	inputCreatePriceBody1024,
	inputCreatePriceBody1025,
]);
export const args158 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreatePriceBody1026,
});
export const inputPrice1027 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1028 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1029 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1030 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1031 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1032 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1033 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1034 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1035 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1036 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1037 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1038 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1039 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1040 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1041 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1042 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1043 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1044 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1045 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1046 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1047 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1048 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1049 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1050 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1051 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1052 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1053 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1054 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1055 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1056 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1057 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1058 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1059 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1060 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1061 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1062 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1063 = z.strictObject({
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
	currency: z.string(),
});
export const inputPrice1064 = z.union([
	inputPrice1027,
	inputPrice1028,
	inputPrice1029,
	inputPrice1030,
	inputPrice1031,
	inputPrice1032,
	inputPrice1033,
	inputPrice1034,
	inputPrice1035,
	inputPrice1036,
	inputPrice1037,
	inputPrice1038,
	inputPrice1039,
	inputPrice1040,
	inputPrice1041,
	inputPrice1042,
	inputPrice1043,
	inputPrice1044,
	inputPrice1045,
	inputPrice1046,
	inputPrice1047,
	inputPrice1048,
	inputPrice1049,
	inputPrice1050,
	inputPrice1051,
	inputPrice1052,
	inputPrice1053,
	inputPrice1054,
	inputPrice1055,
	inputPrice1056,
	inputPrice1057,
	inputPrice1058,
	inputPrice1059,
	inputPrice1060,
	inputPrice1061,
	inputPrice1062,
	inputPrice1063,
]);
export const inputPriceEvaluationsItem1065 = z.strictObject({
	price_id: z.string().nullable().optional(),
	price: inputPrice1064.nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	filter: z.string().nullable().optional(),
	grouping_keys: z.array(z.string()).optional(),
	metric_parameter_overrides: z
		.record(z.string(), z.json())
		.nullable()
		.optional(),
});
export const inputEvaluateMultiplePricesBody1066 = z.strictObject({
	customer_id: z.string().nullable().optional(),
	external_customer_id: z.string().nullable().optional(),
	timeframe_start: z.iso.datetime({ offset: true }),
	timeframe_end: z.iso.datetime({ offset: true }),
	price_evaluations: z
		.array(inputPriceEvaluationsItem1065)
		.min(1)
		.max(100)
		.optional(),
});
export const responsePriceGroupsItem1067 = responseObject({
	grouping_values: z.array(z.union([z.string(), z.number(), z.boolean()])),
	quantity: z.number(),
	amount: z.string(),
});
export const responseDataItem1068 = responseObject({
	price_groups: z.array(responsePriceGroupsItem1067),
	currency: z.string(),
	price_id: z.string().nullable().nullish(),
	external_price_id: z.string().nullable().nullish(),
	inline_price_index: z.int().nullable().nullish(),
});
export const args159 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputEvaluateMultiplePricesBody1066,
});
export const result159 = responseObject({
	data: z.array(responseDataItem1068),
});
export const inputEvaluatePreviewEventsBody1069 = z.strictObject({
	customer_id: z.string().nullable().optional(),
	external_customer_id: z.string().nullable().optional(),
	timeframe_start: z.iso.datetime({ offset: true }),
	timeframe_end: z.iso.datetime({ offset: true }),
	events: z.array(inputAmendEventBody570).min(1).max(500).optional(),
	price_evaluations: z
		.array(inputPriceEvaluationsItem1065)
		.min(1)
		.max(100)
		.optional(),
});
export const args160 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputEvaluatePreviewEventsBody1069,
});
export const args161 = z.strictObject({
	external_price_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args162 = z.strictObject({
	external_price_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCreditBlockBody287,
});
export const args163 = z.strictObject({
	price_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args164 = z.strictObject({
	price_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateCreditBlockBody287,
});
export const inputEvaluatePriceBody1070 = z.strictObject({
	customer_id: z.string().nullable().optional(),
	external_customer_id: z.string().nullable().optional(),
	timeframe_start: z.iso.datetime({ offset: true }),
	timeframe_end: z.iso.datetime({ offset: true }),
	filter: z.string().nullable().optional(),
	grouping_keys: z.array(z.string()).optional(),
	metric_parameter_overrides: z
		.record(z.string(), z.json())
		.nullable()
		.optional(),
});
export const args165 = z.strictObject({
	price_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputEvaluatePriceBody1070,
});
export const result165 = responseObject({
	data: z.array(responsePriceGroupsItem1067),
});
export const responseDataItem1071 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'applied', 'cancelled']),
	applied_at: z.string().nullable().nullish(),
	cancelled_at: z.string().nullable().nullish(),
	expiration_time: z.string(),
	subscription_id: z.string().nullable(),
});
export const responseListSubscriptionChangesResult1072 = responseObject({
	data: z.array(responseDataItem1071),
	pagination_metadata: responsePaginationMetadata5,
});
export const args166 = z.strictObject({
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	customer_id: z.string().nullable().optional(),
	external_customer_id: z.string().nullable().optional(),
	status: z.literal(['pending', 'applied', 'cancelled']).nullable().optional(),
});
export const responseDiscountsItem1073 = responseObject({
	discount_type: z.literal(['percentage']),
	percentage_discount: z.number(),
	amount_applied: z.string(),
	reason: z.string().nullable().nullish(),
	applies_to_prices: z.array(z.json()).nullable().nullish(),
});
export const responseDiscountsItem1074 = responseObject({
	id: z.json(),
	discount_type: z.json(),
	percentage_discount: z.json(),
	amount_discount: z.json().nullish(),
	amount_applied: z.json(),
	reason: z.json().nullish(),
	applies_to_price_ids: z.json(),
});
export const responseLineItemsItem1075 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	subtotal: z.string(),
	amount: z.string(),
	quantity: z.number().nullable(),
	discounts: z.array(responseDiscountsItem1074).nullish(),
	tax_amounts: z.array(responseTaxAmountsItem336),
	item_id: z.string(),
	start_time_inclusive: z.string().nullable().nullish(),
	end_time_exclusive: z.string().nullable().nullish(),
});
export const responseCreatedCreditNotesItem1076 = responseObject({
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
	discounts: z.array(responseDiscountsItem1073).nullish(),
	maximum_amount_adjustment: responseDiscountsItem1073.nullable(),
	line_items: z.array(responseLineItemsItem1075),
});
export const responseCreatedInvoicesItem1077 = responseObject({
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
		responseCustomerBalanceTransactionsItem332,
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
	discounts: z.array(responseDiscountsItem335),
	minimum: responseMinimum185.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum186.nullable(),
	maximum_amount: z.string().nullable(),
	line_items: z.array(responseLineItemsItem375),
	hidden_line_item_count: z.int(),
	subtotal: z.string(),
	invoice_date: z.string(),
	is_payable_now: z.boolean(),
});
export const responseChangedResources1078 = responseObject({
	created_credit_notes: z.array(responseCreatedCreditNotesItem1076),
	voided_credit_notes: z.array(responseCreatedCreditNotesItem1076),
	created_invoices: z.array(responseCreatedInvoicesItem1077),
	voided_invoices: z.array(responseCreatedInvoicesItem376),
});
export const responseSubscription1079 = responseObject({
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
	changed_resources: responseChangedResources1078.nullable().nullish(),
});
export const responseFetchSubscriptionChangeResult1080 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'applied', 'cancelled']),
	applied_at: z.string().nullable().nullish(),
	cancelled_at: z.string().nullable().nullish(),
	expiration_time: z.string(),
	subscription: responseSubscription1079.nullable(),
	change_type: z.string(),
	effective_date: z.string().nullable().nullish(),
	change_option: z.string().nullable().nullish(),
	plan_id: z.string().nullable().nullish(),
	billing_cycle_alignment: z.string().nullable().nullish(),
});
export const args167 = z.strictObject({
	subscription_change_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputApplySubscriptionChangeBody1081 = z.strictObject({
	previously_collected_amount: z.string().nullable().optional(),
	mark_as_paid: z.boolean().nullable().optional(),
	description: z.string().nullable().optional(),
	payment_received_date: z.iso.date().nullable().optional(),
	payment_external_id: z.string().nullable().optional(),
	payment_notes: z.string().nullable().optional(),
});
export const args168 = z.strictObject({
	subscription_change_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputApplySubscriptionChangeBody1081.optional(),
});
export const args169 = z.strictObject({
	subscription_change_id: z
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
export const args170 = z.strictObject({
	billing_entity_id: z.string().nullable().optional(),
	'billing_entity_id[]': z.array(z.string()).nullable().optional(),
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	customer_id: z.string().nullable().optional(),
	'customer_id[]': z.array(z.string()).nullable().optional(),
	external_customer_id: z.string().nullable().optional(),
	'external_customer_id[]': z.array(z.string()).nullable().optional(),
	plan_id: z.string().nullable().optional(),
	external_plan_id: z.string().nullable().optional(),
	status: z.literal(['active', 'ended', 'upcoming']).nullable().optional(),
	'status[]': z
		.array(z.literal(['active', 'ended', 'upcoming']))
		.nullable()
		.optional(),
	'created_at[gte]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[gt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'created_at[lte]': z.iso.datetime({ offset: true }).nullable().optional(),
});
export const inputDiscountsItem1082 = z.strictObject({
	discount_type: z.literal(['percentage', 'usage', 'amount']),
	percentage_discount: z.number().nullable().optional(),
	usage_discount: z.number().nullable().optional(),
	amount_discount: z.string().nullable().optional(),
});
export const inputAddPricesItem1083 = z.strictObject({
	price_id: z.string().nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	price: inputPrice971.nullable().optional(),
	allocation_price: inputAllocationPrice892.nullable().optional(),
	start_date: z.iso.datetime({ offset: true }).nullable().optional(),
	end_date: z.iso.datetime({ offset: true }).nullable().optional(),
	plan_phase_order: z.int().nullable().optional(),
	minimum_amount: z.string().nullable().optional(),
	maximum_amount: z.string().nullable().optional(),
	discounts: z.array(inputDiscountsItem1082).nullable().optional(),
	metric_parameter_overrides: z
		.record(z.string(), z.json())
		.nullable()
		.optional(),
});
export const inputRemovePricesItem1084 = z.strictObject({
	price_id: z.string().nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	plan_phase_order: z.int().nullable().optional(),
});
export const inputReplacePricesItem1085 = z.strictObject({
	price_id: z.string().nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	price: inputPrice971.nullable().optional(),
	allocation_price: inputAllocationPrice892.nullable().optional(),
	fixed_price_quantity: z.number().nullable().optional(),
	replaces_price_id: z.string(),
	plan_phase_order: z.int().nullable().optional(),
	minimum_amount: z.string().nullable().optional(),
	maximum_amount: z.string().nullable().optional(),
	discounts: z.array(inputDiscountsItem1082).nullable().optional(),
	metric_parameter_overrides: z
		.record(z.string(), z.json())
		.nullable()
		.optional(),
});
export const inputAddAdjustmentsItem1086 = z.strictObject({
	adjustment: inputAdjustment905,
	start_date: z.iso.datetime({ offset: true }).nullable().optional(),
	end_date: z.iso.datetime({ offset: true }).nullable().optional(),
	plan_phase_order: z.int().nullable().optional(),
});
export const inputReplaceAdjustmentsItem1087 = z.strictObject({
	adjustment: inputAdjustment905,
	replaces_adjustment_id: z.string(),
});
export const inputBillingCycleAnchorConfiguration1088 = z.strictObject({
	day: z.int().min(1.0).max(31.0),
	month: z.int().min(1.0).max(12.0).nullable().optional(),
	year: z.int().nullable().optional(),
});
export const inputCreateSubscriptionBody1089 = z.strictObject({
	usage_customer_ids: z.array(z.string()).nullable().optional(),
	filter: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	plan_id: z.string().nullable().optional(),
	external_plan_id: z.string().nullable().optional(),
	price_overrides: z.array(z.json()).nullable().optional(),
	per_credit_overage_amount: z.number().nullable().optional(),
	credits_overage_rate: z.number().nullable().optional(),
	trial_duration_days: z.int().min(0.0).nullable().optional(),
	net_terms: z.int().nullable().optional(),
	auto_collection: z.boolean().nullable().optional(),
	auto_issuance: z.boolean().nullable().optional(),
	default_invoice_memo: z.string().nullable().optional(),
	coupon_redemption_code: z.string().nullable().optional(),
	invoicing_threshold: z.string().nullable().optional(),
	initial_phase_order: z.int().nullable().optional(),
	add_prices: z.array(inputAddPricesItem1083).nullable().optional(),
	remove_prices: z.array(inputRemovePricesItem1084).nullable().optional(),
	replace_prices: z.array(inputReplacePricesItem1085).nullable().optional(),
	add_adjustments: z.array(inputAddAdjustmentsItem1086).nullable().optional(),
	remove_adjustments: z
		.array(z.strictObject({ adjustment_id: z.string() }))
		.nullable()
		.optional(),
	replace_adjustments: z
		.array(inputReplaceAdjustmentsItem1087)
		.nullable()
		.optional(),
	customer_id: z.string().nullable().optional(),
	external_customer_id: z.string().nullable().optional(),
	currency: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	start_date: z.iso.datetime({ offset: true }).nullable().optional(),
	end_date: z.iso.datetime({ offset: true }).nullable().optional(),
	plan_version_number: z.int().nullable().optional(),
	external_marketplace: z
		.literal(['google', 'aws', 'azure'])
		.nullable()
		.optional(),
	external_marketplace_reporting_id: z.string().nullable().optional(),
	aws_region: z.string().nullable().optional(),
	align_billing_with_subscription_start_date: z.boolean().optional(),
	billing_cycle_anchor_configuration: inputBillingCycleAnchorConfiguration1088
		.nullable()
		.optional(),
	billing_entity_id: z.string().nullable().optional(),
	external_billing_entity_id: z.string().nullable().optional(),
});
export const responsePriceIntervalsItem1090 = responseObject({
	id: z.string().min(1),
	start_date: z.string(),
	end_date: z.string().nullable(),
	price: responsePrice699,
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
export const responseCreatedInvoicesItem1091 = responseObject({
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
	discounts: z.array(responseDiscountsItem395),
	minimum: responseMinimum44.nullable(),
	minimum_amount: z.string().nullable(),
	maximum: responseMaximum43.nullable(),
	maximum_amount: z.string().nullable(),
	line_items: z.array(responseLineItemsItem470),
	hidden_line_item_count: z.int(),
	subtotal: z.string(),
	invoice_date: z.string(),
	is_payable_now: z.boolean(),
});
export const responseChangedResources1092 = responseObject({
	created_credit_notes: z.array(responseDataItem297),
	voided_credit_notes: z.array(responseDataItem297),
	created_invoices: z.array(responseCreatedInvoicesItem1091),
	voided_invoices: z.array(responseCreatedInvoicesItem471),
});
export const responseCreateSubscriptionResult1093 = responseObject({
	id: z.string().min(1),
	customer: responseCustomer42,
	plan: responseDataItem795.nullable(),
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
	price_intervals: z.array(responsePriceIntervalsItem1090),
	adjustment_intervals: z.array(responseAdjustmentIntervalsItem274),
	discount_intervals: z.array(responseDiscountIntervalsItem279),
	minimum_intervals: z.array(responseMinimumIntervalsItem280),
	maximum_intervals: z.array(responseMaximumIntervalsItem281),
	pending_subscription_change: responseObject({
		id: z.string().min(1),
	}).nullable(),
	billing_entity_id: z.string().nullable(),
	changed_resources: responseChangedResources1092.nullable().nullish(),
});
export const args171 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.min(1)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateSubscriptionBody1089,
});
export const responseDataItem1094 = responseObject({
	id: z.string().min(1),
	status: z.literal(['active', 'ended', 'upcoming']),
	name: z.string(),
	start_date: z.string(),
	end_date: z.string().nullable(),
	created_at: z.string(),
	plan: responseBasePlan65.nullable(),
	customer: responseCustomer17,
});
export const responseListSubscriptionsSummaryResult1095 = responseObject({
	data: z.array(responseDataItem1094),
	pagination_metadata: responsePaginationMetadata5,
});
export const responseFetchSubscriptionResult1096 = responseObject({
	id: z.string().min(1),
	customer: responseCustomer42,
	plan: responseDataItem795.nullable(),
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
	price_intervals: z.array(responsePriceIntervalsItem1090),
	adjustment_intervals: z.array(responseAdjustmentIntervalsItem274),
	discount_intervals: z.array(responseDiscountIntervalsItem279),
	minimum_intervals: z.array(responseMinimumIntervalsItem280),
	maximum_intervals: z.array(responseMaximumIntervalsItem281),
	pending_subscription_change: responseObject({
		id: z.string().min(1),
	}).nullable(),
	billing_entity_id: z.string().nullable(),
});
export const args173 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputUpdateSubscriptionBody1097 = z.strictObject({
	metadata: z.record(z.string(), z.string().nullable()).nullable().optional(),
	default_invoice_memo: z.string().nullable().optional(),
	auto_collection: z.boolean().nullable().optional(),
	auto_issuance: z.boolean().nullable().optional(),
	net_terms: z.int().nullable().optional(),
	invoicing_threshold: z.string().nullable().optional(),
});
export const args174 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateSubscriptionBody1097,
});
export const inputCancelOption1098 = z.literal([
	'end_of_subscription_term',
	'immediate',
	'requested_date',
]);
export const inputCancelSubscriptionBody1099 = z.strictObject({
	cancel_option: inputCancelOption1098,
	cancellation_date: z.iso.datetime({ offset: true }).nullable().optional(),
	allow_invoice_credit_or_void: z.boolean().nullable().optional(),
});
export const args175 = z.strictObject({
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
	body: inputCancelSubscriptionBody1099,
});
export const args176 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	timeframe_start: z.iso.datetime({ offset: true }).nullable().optional(),
	timeframe_end: z.iso.datetime({ offset: true }).nullable().optional(),
	view_mode: z.literal(['periodic', 'cumulative']).nullable().optional(),
	currency: z.string().nullable().optional(),
});
export const inputStartDate1100 = z.union([
	z.iso.date(),
	z.iso.datetime({ offset: true }),
	z.literal(['start_of_term']),
	z.literal(['end_of_term']),
]);
export const inputEndDate1101 = z
	.union([
		z.iso.date(),
		z.iso.datetime({ offset: true }),
		z.literal(['start_of_term']),
		z.literal(['end_of_term']),
	])
	.nullable();
export const inputFixedFeeQuantityTransitionsItem1102 = z.strictObject({
	quantity: z.number().min(0.0),
	effective_date: z.union([z.iso.date(), z.iso.datetime({ offset: true })]),
});
export const inputDiscountsItem1103 = z.strictObject({
	discount_type: z.literal(['amount']),
	amount_discount: z.number().min(0.0),
});
export const inputDiscountsItem1104 = z.strictObject({
	discount_type: z.literal(['usage']),
	usage_discount: z.number().min(0.0),
});
export const inputDiscountsItem1105 = z.union([
	inputDiscountsItem1103,
	inputDiscount35,
	inputDiscountsItem1104,
]);
export const inputAddItem1106 = z.strictObject({
	usage_customer_ids: z.array(z.string()).nullable().optional(),
	filter: z.string().nullable().optional(),
	price_id: z.string().nullable().optional(),
	external_price_id: z.string().nullable().optional(),
	price: inputPrice1064.nullable().optional(),
	allocation_price: inputAllocationPrice892.nullable().optional(),
	start_date: inputStartDate1100,
	end_date: inputEndDate1101.optional(),
	can_defer_billing: z.boolean().nullable().optional(),
	fixed_fee_quantity_transitions: z
		.array(inputFixedFeeQuantityTransitionsItem1102)
		.nullable()
		.optional(),
	discounts: z.array(inputDiscountsItem1105).nullable().optional(),
	minimum_amount: z.number().nullable().optional(),
	maximum_amount: z.number().nullable().optional(),
	metric_parameter_overrides: z
		.record(z.string(), z.json())
		.nullable()
		.optional(),
});
export const inputEditItem1107 = z.strictObject({
	usage_customer_ids: z.array(z.string()).nullable().optional(),
	filter: z.string().nullable().optional(),
	price_interval_id: z.string(),
	start_date: inputStartDate1100.optional(),
	end_date: inputEndDate1101.optional(),
	fixed_fee_quantity_transitions: z
		.array(inputFixedFeeQuantityTransitionsItem1102)
		.nullable()
		.optional(),
	billing_cycle_day: z.int().nullable().optional(),
	can_defer_billing: z.boolean().nullable().optional(),
	metric_parameter_overrides: z
		.record(z.string(), z.json())
		.nullable()
		.optional(),
});
export const inputAddAdjustmentsItem1108 = z.strictObject({
	adjustment_id: z.string().nullable().optional(),
	adjustment: inputAdjustment905.nullable().optional(),
	start_date: inputStartDate1100,
	end_date: inputEndDate1101.optional(),
});
export const inputEditAdjustmentsItem1109 = z.strictObject({
	adjustment_interval_id: z.string(),
	start_date: inputStartDate1100.optional(),
	end_date: inputEndDate1101.optional(),
});
export const inputAddEditPriceIntervalsBody1110 = z.strictObject({
	add: z.array(inputAddItem1106).optional(),
	edit: z.array(inputEditItem1107).optional(),
	add_adjustments: z.array(inputAddAdjustmentsItem1108).optional(),
	edit_adjustments: z.array(inputEditAdjustmentsItem1109).optional(),
	can_defer_billing: z.boolean().nullable().optional(),
	allow_invoice_credit_or_void: z.boolean().nullable().optional(),
});
export const args177 = z.strictObject({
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
	body: inputAddEditPriceIntervalsBody1110,
});
export const inputChangeOption1111 = z.literal([
	'requested_date',
	'end_of_subscription_term',
	'immediate',
]);
export const inputRedeemCouponBody1112 = z.strictObject({
	coupon_id: z.string().nullable().optional(),
	coupon_redemption_code: z.string().nullable().optional(),
	change_option: inputChangeOption1111,
	change_date: z.iso.datetime({ offset: true }).nullable().optional(),
	allow_invoice_credit_or_void: z.boolean().nullable().optional(),
});
export const args178 = z.strictObject({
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
	body: inputRedeemCouponBody1112,
});
export const responseDataItem1113 = responseObject({
	start_date: z.string(),
	end_date: z.string().nullable(),
	created_at: z.string(),
	plan: responseBasePlan65.nullable(),
});
export const responseFetchSubscriptionScheduleResult1114 = responseObject({
	data: z.array(responseDataItem1113),
	pagination_metadata: responsePaginationMetadata5,
});
export const args179 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	limit: z.int().min(1.0).max(100.0).optional(),
	cursor: z.string().nullable().optional(),
	'start_date[gte]': z.iso.datetime({ offset: true }).nullable().optional(),
	'start_date[gt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'start_date[lt]': z.iso.datetime({ offset: true }).nullable().optional(),
	'start_date[lte]': z.iso.datetime({ offset: true }).nullable().optional(),
});
export const inputBillingCycleAlignment1115 = z
	.literal(['unchanged', 'plan_change_date', 'start_of_month'])
	.nullable();
export const inputSchedulePlanChangeBody1116 = z.strictObject({
	usage_customer_ids: z.array(z.string()).nullable().optional(),
	filter: z.string().nullable().optional(),
	plan_id: z.string().nullable().optional(),
	external_plan_id: z.string().nullable().optional(),
	price_overrides: z.array(z.json()).nullable().optional(),
	per_credit_overage_amount: z.number().nullable().optional(),
	credits_overage_rate: z.number().nullable().optional(),
	trial_duration_days: z.int().min(0.0).nullable().optional(),
	net_terms: z.int().nullable().optional(),
	auto_collection: z.boolean().nullable().optional(),
	auto_issuance: z.boolean().nullable().optional(),
	default_invoice_memo: z.string().nullable().optional(),
	coupon_redemption_code: z.string().nullable().optional(),
	invoicing_threshold: z.string().nullable().optional(),
	initial_phase_order: z.int().nullable().optional(),
	add_prices: z.array(inputAddPricesItem1083).nullable().optional(),
	remove_prices: z.array(inputRemovePricesItem1084).nullable().optional(),
	replace_prices: z.array(inputReplacePricesItem1085).nullable().optional(),
	add_adjustments: z.array(inputAddAdjustmentsItem1086).nullable().optional(),
	remove_adjustments: z
		.array(z.strictObject({ adjustment_id: z.string() }))
		.nullable()
		.optional(),
	replace_adjustments: z
		.array(inputReplaceAdjustmentsItem1087)
		.nullable()
		.optional(),
	change_option: inputChangeOption1111,
	change_date: z.iso.datetime({ offset: true }).nullable().optional(),
	align_billing_with_plan_change_date: z.boolean().nullable().optional(),
	billing_cycle_alignment: inputBillingCycleAlignment1115.optional(),
	plan_version_number: z.int().nullable().optional(),
	billing_cycle_anchor_configuration: inputBillingCycleAnchorConfiguration1088
		.nullable()
		.optional(),
});
export const args180 = z.strictObject({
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
	body: inputSchedulePlanChangeBody1116,
});
export const inputTriggerPhaseBody1117 = z.strictObject({
	effective_date: z.iso.date().nullable().optional(),
	allow_invoice_credit_or_void: z.boolean().nullable().optional(),
});
export const args181 = z.strictObject({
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
	body: inputTriggerPhaseBody1117,
});
export const args182 = z.strictObject({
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
export const args183 = z.strictObject({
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
	body: z.strictObject({ price_id: z.string() }),
});
export const inputUpdateFixedFeeQuantityBody1118 = z.strictObject({
	price_id: z.string(),
	quantity: z.number(),
	effective_date: z.iso.date().nullable().optional(),
	change_option: z
		.literal(['immediate', 'upcoming_invoice', 'effective_date'])
		.optional(),
	allow_invoice_credit_or_void: z.boolean().nullable().optional(),
});
export const args185 = z.strictObject({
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
	body: inputUpdateFixedFeeQuantityBody1118,
});
export const inputTrialEndDate1119 = z.union([
	z.iso.datetime({ offset: true }),
	z.literal(['immediate']),
]);
export const inputUpdateTrialBody1120 = z.strictObject({
	trial_end_date: inputTrialEndDate1119,
	shift: z.boolean().optional(),
});
export const args186 = z.strictObject({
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
	body: inputUpdateTrialBody1120,
});
export const responseUsageItem1121 = responseObject({
	quantity: z.number(),
	timeframe_start: z.string(),
	timeframe_end: z.string(),
});
export const responseDataItem1122 = responseObject({
	usage: z.array(responseUsageItem1121),
	billable_metric: responseObject({ id: z.string().min(1), name: z.string() }),
	view_mode: z.literal(['periodic', 'cumulative']),
});
export const responseDataItem1123 = responseObject({
	usage: z.array(responseUsageItem1121),
	billable_metric: responseObject({ id: z.string().min(1), name: z.string() }),
	metric_group: responseFiltersItem194,
	view_mode: z.literal(['periodic', 'cumulative']),
});
export const responseFetchSubscriptionUsageResult1124 = responseObject({
	data: z.array(responseDataItem1123),
	pagination_metadata: responsePaginationMetadata5.nullable().nullish(),
});
export const responseFetchSubscriptionUsageResult1125 = z.union([
	responseObject({ data: z.array(responseDataItem1122) }),
	responseFetchSubscriptionUsageResult1124,
]);
export const args187 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	granularity: z.literal(['day']).nullable().optional(),
	timeframe_start: z.iso.datetime({ offset: true }).nullable().optional(),
	timeframe_end: z.iso.datetime({ offset: true }).nullable().optional(),
	billable_metric_id: z.string().nullable().optional(),
	group_by: z.string().nullable().optional(),
	view_mode: z.literal(['periodic', 'cumulative']).nullable().optional(),
	first_dimension_key: z.string().nullable().optional(),
	first_dimension_value: z.string().nullable().optional(),
	second_dimension_key: z.string().nullable().optional(),
	second_dimension_value: z.string().nullable().optional(),
});
export const responseDataItem1126 = responseObject({
	id: z.string().min(1),
	enabled: z.boolean(),
	enabled_event_types: z.array(z.string()).nullable(),
	payload_style: z.literal(['expanded', 'standard']),
	created_at: z.string(),
});
export const responseListWebhookEndpointsResult1127 = responseObject({
	data: z.array(responseDataItem1126),
	pagination_metadata: responsePaginationMetadata5,
});
export const args189 = z.strictObject({
	webhook_endpoint_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputUpdateWebhookEndpointBody1128 = z.strictObject({
	url: z.string().max(2048).nullable().optional(),
	enabled_event_types: z.array(z.string()).nullable().optional(),
	payload_style: z.literal(['expanded', 'standard']).nullable().optional(),
});
export const args190 = z.strictObject({
	webhook_endpoint_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateWebhookEndpointBody1128,
});
export const args192 = z.strictObject({
	webhook_endpoint_id: z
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

export const createWebhookArgs = z.strictObject({
	'Idempotency-Key': args192.shape['Idempotency-Key'],
	body: inputUpdateWebhookEndpointBody1128.extend({
		url: z.url({ protocol: /^https$/ }).max(2048),
	}),
});
export const createdWebhook = responseObject({
	...responseDataItem1126.shape,
	secret: z.string().min(1),
});
