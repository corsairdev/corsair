// Generated from https://developer.zuora.com/yaml/apis/zuora-openapi-full-compact.yaml
import { z } from 'zod';
import {
	inputPriceChangeOption65,
	inputType295,
	inputWeeklyBillCycleDay70,
	responseApplyDiscountTo40,
	responseApplyDiscountTo72,
	responseBillingPeriodAlignment41,
	responseChargeFunction15,
	responseListPriceBase18,
	responsePriceChangeOption50,
	responseRevenueRecognitionRuleName55,
	responseRevenueRecognitionTiming45,
	responseTriggerEvent56,
	responseValidityPeriodType24,
} from './schemas-1';
import {
	inputBillCycleType393,
	inputBillCycleType480,
	inputBillingPeriod481,
	inputBillingPeriodAlignment471,
	inputBillingRule386,
	inputBillToContact372,
	inputCardType445,
	inputChargeModel484,
	inputChargeModelConfiguration322,
	inputCommitmentsItem649,
	inputEffectivePolicy424,
	inputElectronicPaymentOptions685,
	inputEndDateCondition396,
	inputEndDatePolicy397,
	inputItemState387,
	inputOrderActionsItem682,
	inputProrationOption414,
	inputQuote497,
	inputRamp500,
	inputRatingGroup486,
	inputRevRecTriggerCondition416,
	inputSchedulingOptions656,
	inputStartDatePolicy437,
	inputStatus536,
	inputStatus657,
	inputSubscribeToRatePlansItem325,
	inputTiersItem323,
	inputTriggerEvent417,
	inputType470,
	inputUpToPeriodsType398,
	inputWeeklyBillCycleDay482,
	inputWriteOffBehavior654,
	responseBilling562,
	responseBillToContact358,
	responseBillToContact575,
	responseCancellationPolicyOverride545,
	responseCancelSubscription570,
	responseChargeMetricsItem505,
	responseChargeRemovalsItem622,
	responseCommitmentsItem553,
	responseConditionsItem542,
	responseConditionsItem543,
	responseCreditMemosItem509,
	responseEligibleAccountConditions544,
	responseEligibleAccountConditions691,
	responseEndDate563,
	responseExistingAccountDetails548,
	responseFundsItem511,
	responseInitialTerm597,
	responseIntervalMetricsItem530,
	responseIntervalsItem626,
	responseInvoicesItem513,
	responseOperator541,
	responseOrderDeltaMetrics517,
	responseOrderDeltaMrrItem514,
	responseOrderDeltaTcbItem515,
	responseOrderDeltaTcvItem516,
	responseOrderItemsItem518,
	responseOrderLineItemsItem549,
	responseOrderLineItemsItem554,
	responseOrderMetricsItem524,
	responseOrderMetricsItem605,
	responseOrdersItem630,
	responseOwnerTransfer608,
	responseQuote625,
	responseRamp627,
	responseRampMetricsItem532,
	responseRampsItem555,
	responseReAssociationResult329,
	responseRefundsItem556,
	responseRenewalTermsItem616,
	responseRenewSubscription611,
	responseResume612,
	responseScheduledOrderActivationResponse560,
	responseSchedulesItem540,
	responseSchedulingOptions550,
	responseShipToContact362,
	responseSoldToContact593,
	responseStartDate566,
	responseStatus546,
	responseStatus557,
	responseStatus561,
	responseSubscriptionOwnerAccountDetails628,
	responseSubscriptionProductFeaturesItem568,
	responseSubscriptionProductFeaturesItem572,
	responseSubscriptionsItem558,
	responseSuspend614,
	responseTaxInfo594,
	responseTermsAndConditions617,
	responseTriggerDatesItem618,
	responseWriteOffItem559,
} from './schemas-2';
export const responseCommitmentsItem692 = z.object({
	commitmentNumber: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	type: z.literal(['MinCommitment', 'MaxCommitment']).nullish(),
	prepaymentType: z.literal(['NotPrepaid', 'FullyPrepaid']).nullish(),
	priority: z.int().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	specificPeriodAlignmentDate: z.string().nullish(),
	periodAlignmentOption: z
		.literal(['CommitmentStartDate', 'SpecificDate'])
		.nullish(),
	schedules: z.array(responseSchedulesItem540).nullish(),
	accountReceivableAccountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.json().nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revenueAmortizationMethod: z.string().nullish(),
	revenueRecognitionRule: z.string().nullish(),
	revenueRecognitionTiming: z.string().nullish(),
	unbilledReceivablesAccountingCode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
	version: z.int().nullish(),
	currency: z.string().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	eligibleAccountConditions: responseEligibleAccountConditions691.nullish(),
	eligibleChargeConditions: responseEligibleAccountConditions691.nullish(),
	cancellationEffectiveDate: z.string().nullish(),
	cancellationPolicyOverride: responseCancellationPolicyOverride545.nullish(),
	status: responseStatus546.nullish(),
	action: z.literal(['create', 'update', 'cancel']).nullish(),
});
export const responseBilling693 = z
	.object({
		billCycleDay: z.int().nullish(),
		billCycleType: inputBillCycleType480.nullish(),
		billingPeriod: inputBillingPeriod481.nullish(),
		billingPeriodAlignment: inputBillingPeriodAlignment471.nullish(),
		billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).nullable().nullish(),
		specificBillingPeriod: z.int().nullable().nullish(),
		weeklyBillCycleDay: inputWeeklyBillCycleDay482.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseEndDate694 = z
	.object({
		endDateCondition: inputEndDateCondition396.nullish(),
		endDatePolicy: inputEndDatePolicy397.nullish(),
		specificEndDate: z.string().nullable().nullish(),
		upToPeriods: z.int().nullable().nullish(),
		upToPeriodsType: inputUpToPeriodsType398.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseNegotiatedPriceTableItem695 = z
	.object({ items: z.json().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeModelData696 = z
	.object({
		chargeModelConfiguration: z.json().nullish(),
		quantity: z.json().nullish(),
		tiers: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDiscount697 = z
	.object({
		applyDiscountTo: z.json().nullish(),
		applyToBillingPeriodPartially: z.json().nullish(),
		discountAmount: z.json().nullish(),
		discountApplyDetails: z.json().nullish(),
		discountClass: z.json().nullish(),
		discountLevel: z.json().nullish(),
		discountPercentage: z.json().nullish(),
		originalDiscountAmount: z.json().nullish(),
		originalDiscountPercentage: z.json().nullish(),
		originalListDiscountAmount: z.json().nullish(),
		originalListDiscountPercentage: z.json().nullish(),
		priceChangeOption: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOneTimeFlatFee698 = z.object({
	listPrice: z.json(),
	originalListPrice: z.json().nullish(),
});
export const responseOneTimePerUnit699 = z
	.object({
		listPrice: z.json().nullish(),
		originalListPrice: z.json().nullish(),
		quantity: z.json().nullish(),
		uom: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOneTimeTiered700 = z
	.object({
		quantity: z.json().nullish(),
		tiers: z.json().nullish(),
		uom: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringCalculated701 = z.object({
	clearingExistingMinimumAmount: z.json().nullish(),
	clearingExistingMaximumAmount: z.json().nullish(),
	eligibleAccountConditions: z.json().nullish(),
	eligibleChargeConditions: z.json().nullish(),
	minimumAmount: z.json().nullish(),
	maximumAmount: z.json().nullish(),
	percentage: z.json(),
});
export const responseRecurringDelivery702 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		deliverySchedule: z.json().nullish(),
		listPrice: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringFlatFee703 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		listPrice: z.json().nullish(),
		listPriceBase: z.json().nullish(),
		originalListPrice: z.json().nullish(),
		specificListPriceBase: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringPerUnit704 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		listPrice: z.json().nullish(),
		listPriceBase: z.json().nullish(),
		originalListPrice: z.json().nullish(),
		quantity: z.json().nullish(),
		specificListPriceBase: z.json().nullish(),
		uom: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringTiered705 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		listPriceBase: z.json().nullish(),
		quantity: z.json().nullish(),
		specificListPriceBase: z.json().nullish(),
		tiers: z.json().nullish(),
		uom: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageFlatFee706 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		listPrice: z.json().nullish(),
		originalListPrice: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageOverage707 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		includedUnits: z.json().nullish(),
		numberOfPeriods: z.json().nullish(),
		originalListPrice: z.json().nullish(),
		overagePrice: z.json().nullish(),
		overageUnusedUnitsCreditOption: z.json().nullish(),
		unusedUnitsCreditRates: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsagePerUnit708 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		listPrice: z.json().nullish(),
		originalListPrice: z.json().nullish(),
		ratingGroup: z.json().nullish(),
		uom: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageTiered709 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		ratingGroup: z.json().nullish(),
		tiers: z.json().nullish(),
		uom: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageTieredWithOverage710 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		numberOfPeriods: z.json().nullish(),
		originalListPrice: z.json().nullish(),
		overagePrice: z.json().nullish(),
		overageUnusedUnitsCreditOption: z.json().nullish(),
		tiers: z.json().nullish(),
		unusedUnitsCreditRates: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricing711 = z
	.object({
		chargeModelData: responseChargeModelData696.nullish(),
		discount: responseDiscount697.nullish(),
		oneTimeFlatFee: responseOneTimeFlatFee698.nullish(),
		oneTimePerUnit: responseOneTimePerUnit699.nullish(),
		oneTimeTiered: responseOneTimeTiered700.nullish(),
		oneTimeVolume: responseOneTimeTiered700.nullish(),
		recurringCalculated: responseRecurringCalculated701.nullish(),
		recurringDelivery: responseRecurringDelivery702.nullish(),
		recurringFlatFee: responseRecurringFlatFee703.nullish(),
		recurringPerUnit: responseRecurringPerUnit704.nullish(),
		recurringTiered: responseRecurringTiered705.nullish(),
		recurringVolume: responseRecurringTiered705.nullish(),
		usageFlatFee: responseUsageFlatFee706.nullish(),
		usageOverage: responseUsageOverage707.nullish(),
		usagePerUnit: responseUsagePerUnit708.nullish(),
		usageTiered: responseUsageTiered709.nullish(),
		usageTieredWithOverage: responseUsageTieredWithOverage710.nullish(),
		usageVolume: responseUsageTiered709.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRatingPropertiesOverride712 = z
	.object({
		isProratePartialMonth: z.boolean().nullish(),
		prepaymentChargeProrationRule: z
			.literal(['ProrateAmount', 'ChargeFullAmount'])
			.nullish(),
		prorationUnit: z.literal(['ProrateByDay', 'ProrateByMonthFirst']).nullish(),
		daysInMonth: z
			.literal(['UseActualDays', 'Assume30Days', 'Assume30DaysStrict'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStartDate713 = z
	.object({
		periodsAfterChargeStart: z.int().nullish(),
		specificTriggerDate: z.string().nullable().nullish(),
		startDatePolicy: inputStartDatePolicy437.nullish(),
		startPeriodsType: z.literal(['Days', 'Weeks', 'Months', 'Years']).nullish(),
		triggerEvent: inputTriggerEvent417.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeOverridesItem714 = z.object({
	accountReceivableAccountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	billing: responseBilling693.nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	chargeModel: inputChargeModel484.nullish(),
	chargeNumber: z.string().nullish(),
	chargeType: z.literal(['OneTime', 'Recurring', 'Usage', 'Others']).nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.string().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	drawdownPriority: z.int().nullish(),
	drawdownRate: z.number().nullish(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).nullish(),
	endDate: responseEndDate694.nullish(),
	estimatedStartDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	fundSupportAccountHierarchy: z.boolean().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	name: z.string().nullish(),
	negotiatedPriceTable: z.array(responseNegotiatedPriceTableItem695).nullish(),
	pobPolicy: z.string().nullish(),
	prepaidQuantity: z.number().nullish(),
	prepaymentUnitType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	pricing: responsePricing711.nullish(),
	pricingAttributes: z.record(z.string(), z.json()).nullish(),
	productCategory: z.string().nullish(),
	productClass: z.string().nullish(),
	productFamily: z.string().nullish(),
	productLine: z.string().nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	productRateplanChargeId: z.string(),
	prorationOption: inputProrationOption414.nullish(),
	ratingPropertiesOverride: responseRatingPropertiesOverride712.nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revRecCode: z.string().nullish(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.nullish(),
	revenueRecognitionRuleName: responseRevenueRecognitionRuleName55.nullish(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverEndDate: z.string().nullish(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.nullish(),
	rolloverFundPriority: z.int().nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.number().nullish(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.nullish(),
	startDate: responseStartDate713.nullish(),
	specificValidityPeriodLength: z.int().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	taxable: z.boolean().nullish(),
	unBilledReceivablesAccountingCode: z.string().nullish(),
	validityPeriodType: responseValidityPeriodType24.nullish(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.nullish(),
	validityPeriodAnchorDate: z.string().nullish(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.nullish(),
});
export const responseAddProduct715 = z.object({
	chargeOverrides: z.array(responseChargeOverridesItem714).nullish(),
	clearingExistingFeatures: z.boolean().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	externallyManagedPlanId: z.string().nullish(),
	isFromExternalCatalog: z.boolean().nullish(),
	newRatePlanId: z.string().nullish(),
	productRatePlanId: z.string(),
	productRatePlanNumber: z.string().nullish(),
	ratePlanName: z.string().nullish(),
	subscriptionProductFeatures: z
		.array(responseSubscriptionProductFeaturesItem568)
		.nullish(),
	subscriptionRatePlanNumber: z.string().nullish(),
});
export const responsePricing716 = z
	.object({
		chargeModelData: z.json().nullish(),
		discount: z.json().nullish(),
		oneTimeFlatFee: z.json().nullish(),
		oneTimePerUnit: z.json().nullish(),
		oneTimeTiered: z.json().nullish(),
		oneTimeVolume: z.json().nullish(),
		recurringCalculated: z.json().nullish(),
		recurringDeliveryBased: z.json().nullish(),
		recurringFlatFee: z.json().nullish(),
		recurringPerUnit: z.json().nullish(),
		recurringTiered: z.json().nullish(),
		recurringVolume: z.json().nullish(),
		usageFlatFee: z.json().nullish(),
		usageOverage: z.json().nullish(),
		usagePerUnit: z.json().nullish(),
		usageTiered: z.json().nullish(),
		usageTieredWithOverage: z.json().nullish(),
		usageVolume: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRatingPropertiesOverride717 = z
	.object({
		isProratePartialMonth: z.json().nullish(),
		prorationUnit: z.json().nullish(),
		prepaymentChargeProrationRule: z.json().nullish(),
		daysInMonth: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeOverridesItem718 = z.object({
	accountReceivableAccountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	billing: responseBilling562.nullish(),
	chargeFunction: z.literal(['CommitmentTrueUp', 'CreditCommitment']).nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	chargeModel: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	chargeType: z.string().nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.string().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	drawdownPriority: z.int().nullish(),
	drawdownRate: z.number().nullish(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).nullish(),
	endDate: responseEndDate563.nullish(),
	estimatedStartDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	fundSupportAccountHierarchy: z.boolean().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	name: z.string().nullish(),
	negotiatedPriceTable: z.array(z.json()).nullish(),
	pobPolicy: z.string().nullish(),
	prepaidQuantity: z.number().nullish(),
	prepaymentUnitType: z.literal(['UNIT']).nullish(),
	pricing: responsePricing716.nullish(),
	pricingAttributes: z.record(z.string(), z.json()).nullish(),
	productCategory: z.string().nullish(),
	productClass: z.string().nullish(),
	productFamily: z.string().nullish(),
	productLine: z.string().nullish(),
	productRatePlanChargeId: z.string(),
	productRatePlanChargeNumber: z.string().nullish(),
	prorationOption: inputProrationOption414.nullish(),
	ratingPropertiesOverride: responseRatingPropertiesOverride717.nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revRecCode: z.string().nullish(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverEndDate: z.string().nullish(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.nullish(),
	rolloverFundPriority: z.int().nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.number().nullish(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.nullish(),
	specificValidityPeriodLength: z.int().nullish(),
	startDate: responseStartDate566.nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.string().nullish(),
	unBilledReceivablesAccountingCode: z.string().nullish(),
	upsellOriginChargeNumber: z.string().nullish(),
	validityPeriodType: responseValidityPeriodType24.nullish(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.nullish(),
	validityPeriodAnchorDate: z.string().nullish(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.nullish(),
});
export const responseNewProductRatePlan719 = z
	.object({
		chargeOverrides: z.array(responseChargeOverridesItem718).nullish(),
		clearingExistingFeatures: z.boolean().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		externallyManagedPlanId: z.string().nullish(),
		productRatePlanId: z.string().nullish(),
		productRatePlanNumber: z.string().nullish(),
		subscriptionProductFeatures: z
			.array(responseSubscriptionProductFeaturesItem568)
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChangePlan720 = z
	.object({
		effectivePolicy: inputEffectivePolicy424.nullish(),
		newProductRatePlan: responseNewProductRatePlan719.nullish(),
		productRatePlanId: z.string().nullish(),
		productRatePlanNumber: z.string().nullish(),
		ratePlanId: z.string().nullish(),
		subType: z
			.literal(['Upgrade', 'Downgrade', 'Crossgrade', 'PlanChanged'])
			.nullish(),
		subscriptionRatePlanNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCardHolderInfo721 = z
	.object({
		addressLine1: z.string().nullish(),
		addressLine2: z.string().nullish(),
		cardHolderName: z.string().nullish(),
		city: z.string().nullish(),
		country: z.string().nullish(),
		phone: z.string().nullish(),
		state: z.string().nullish(),
		zipCode: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreditCard722 = z
	.object({
		cardHolderInfo: responseCardHolderInfo721.nullish(),
		cardType: inputCardType445.nullish(),
		expirationMonth: z.int().nullish(),
		expirationYear: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCardHolderInfo723 = z.object({
	addressLine1: z.json().nullish(),
	addressLine2: z.json().nullish(),
	cardHolderName: z.json(),
	city: z.json().nullish(),
	country: z.json().nullish(),
	phone: z.json().nullish(),
	state: z.json().nullish(),
	zipCode: z.json().nullish(),
});
export const responseMandateInfo724 = z
	.object({
		mandateId: z.json().nullish(),
		mandateReason: z.json().nullish(),
		mandateStatus: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseProcessingOptions725 = z
	.object({ checkDuplicated: z.json().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGatewayOptions726 = z
	.object({ key: z.json().nullish(), value: z.json().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePaymentMethod727 = z.object({
	type: inputType295,
	cardHolderInfo: responseCardHolderInfo723,
	cardMaskNumber: z.string().nullish(),
	cardType: z.string(),
	checkDuplicated: z.boolean().nullish(),
	expirationMonth: z.int(),
	expirationYear: z.int(),
	identityNumber: z.string().nullish(),
	mitConsentAgreementRef: z.string().nullish(),
	mitConsentAgreementSrc: z.literal(['External']).nullish(),
	mitNetworkTransactionId: z.string().nullish(),
	mitProfileAction: z.literal(['Activate', 'Persist']).nullish(),
	mitProfileAgreedOn: z.string().nullish(),
	mitProfileType: z.literal(['Recurring', 'Unscheduled']).nullish(),
	screeningAmount: z.number().nullish(),
	tokenize: z.boolean().nullish(),
	mandateInfo: responseMandateInfo724.nullish(),
	processingOptions: responseProcessingOptions725.nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod728 = z.object({
	type: inputType295,
	secondTokenId: z.string().nullish(),
	mandateInfo: responseMandateInfo724.nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod729 = z.object({
	type: inputType295,
	addressLine1: z.string().nullish(),
	addressLine2: z.string().nullish(),
	bankABACode: z.string(),
	bankAccountMaskNumber: z.string().nullish(),
	bankAccountName: z.string(),
	bankAccountType: z.literal(['BusinessChecking', 'Checking', 'Saving']),
	bankName: z.string(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	phone: z.string().nullish(),
	state: z.string().nullish(),
	zipCode: z.string().nullish(),
	mandateInfo: responseMandateInfo724.nullish(),
	processingOptions: responseProcessingOptions725.nullish(),
	tokenize: z.boolean().nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responseAccountHolderInfo730 = z.object({
	accountHolderName: z.json(),
	addressLine1: z.json().nullish(),
	addressLine2: z.json().nullish(),
	city: z.json().nullish(),
	country: z.json().nullish(),
	firstName: z.json().nullish(),
	lastName: z.json().nullish(),
	phone: z.json().nullish(),
	state: z.json().nullish(),
	zipCode: z.json().nullish(),
});
export const responsePaymentMethod731 = z.object({
	type: inputType295,
	IBAN: z.string(),
	accountHolderInfo: responseAccountHolderInfo730,
	accountMaskNumber: z.string().nullish(),
	businessIdentificationCode: z.string().nullish(),
	mandateInfo: responseMandateInfo724.nullish(),
	tokenize: z.boolean().nullish(),
	processingOptions: responseProcessingOptions725.nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responseAccountHolderInfo732 = z
	.object({
		accountHolderName: z.json().nullish(),
		addressLine1: z.json().nullish(),
		addressLine2: z.json().nullish(),
		city: z.json().nullish(),
		country: z.json().nullish(),
		firstName: z.json().nullish(),
		lastName: z.json().nullish(),
		phone: z.json().nullish(),
		state: z.json().nullish(),
		zipCode: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePaymentMethod733 = z.object({
	type: inputType295,
	accountHolderInfo: responseAccountHolderInfo732,
	accountNumber: z.string(),
	accountMaskNumber: z.string().nullish(),
	bankCode: z.string(),
	identityNumber: z.string(),
	mandateInfo: responseMandateInfo724.nullish(),
	processingOptions: responseProcessingOptions725.nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod734 = z.object({
	type: inputType295,
	accountHolderInfo: responseAccountHolderInfo732,
	accountNumber: z.string(),
	accountMaskNumber: z.string().nullish(),
	branchCode: z.string(),
	identityNumber: z.string(),
	mandateInfo: responseMandateInfo724.nullish(),
	processingOptions: responseProcessingOptions725.nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod735 = z.object({
	type: inputType295,
	accountHolderInfo: responseAccountHolderInfo732,
	accountNumber: z.string(),
	accountMaskNumber: z.string().nullish(),
	bankCode: z.string(),
	mandateInfo: responseMandateInfo724.nullish(),
	tokenize: z.boolean().nullish(),
	processingOptions: responseProcessingOptions725.nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod736 = z.object({
	type: inputType295,
	accountHolderInfo: responseAccountHolderInfo732.nullish(),
	accountNumber: z.string(),
	accountMaskNumber: z.string().nullish(),
	branchCode: z.string(),
	mandateInfo: responseMandateInfo724.nullish(),
	processingOptions: responseProcessingOptions725.nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod737 = z.object({
	type: inputType295,
	accountHolderInfo: responseAccountHolderInfo732,
	accountNumber: z.string(),
	accountMaskNumber: z.string().nullish(),
	branchCode: z.string(),
	bankCode: z.string(),
	mandateInfo: responseMandateInfo724.nullish(),
	processingOptions: responseProcessingOptions725.nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod738 = z.object({
	type: inputType295,
	BAID: z.string(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod739 = z.object({
	type: inputType295,
	BAID: z.string(),
	tokenize: z.boolean().nullish(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod740 = z.object({
	type: inputType295,
	preapprovalKey: z.string(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod741 = z.object({
	type: inputType295,
	applePaymentData: z.string(),
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod742 = z.object({
	type: inputType295,
	accountKey: z.string().nullish(),
	authGateway: z.string().nullish(),
	currencyCode: z.string().nullish(),
	gatewayOptions: responseGatewayOptions726.nullish(),
	ipAddress: z.string().nullish(),
	makeDefault: z.boolean().nullish(),
	skipValidation: z.boolean().nullish(),
});
export const responsePaymentMethod743 = z.union([
	responsePaymentMethod727,
	responsePaymentMethod728,
	responsePaymentMethod729,
	responsePaymentMethod731,
	responsePaymentMethod733,
	responsePaymentMethod734,
	responsePaymentMethod735,
	responsePaymentMethod736,
	responsePaymentMethod737,
	responsePaymentMethod738,
	responsePaymentMethod739,
	responsePaymentMethod740,
	responsePaymentMethod741,
	responsePaymentMethod742,
]);
export const responseNewSubscriptionOwnerAccount744 = z.object({
	accountNumber: z.string().nullish(),
	autoPay: z.boolean().nullish(),
	batch: z.string().nullish(),
	billCycleDay: z.int(),
	billToContact: responseBillToContact575,
	communicationProfileId: z.string().nullish(),
	creditCard: responseCreditCard722.nullish(),
	crmId: z.string().nullish(),
	currency: z.string(),
	customFields: z.record(z.string(), z.json()).nullish(),
	hpmCreditCardPaymentMethodId: z.string().nullish(),
	invoiceDeliveryPrefsEmail: z.boolean().nullish(),
	invoiceDeliveryPrefsPrint: z.boolean().nullish(),
	invoiceTemplateId: z.string().nullish(),
	name: z.string(),
	notes: z.string().nullish(),
	parentId: z.string().nullish(),
	paymentGateway: z.string().nullish(),
	paymentMethod: responsePaymentMethod743.nullish(),
	paymentTerm: z.string().nullish(),
	soldToContact: responseSoldToContact593.nullish(),
	taxInfo: responseTaxInfo594.nullish(),
});
export const responseChargeOverridesItem745 = z.object({
	accountReceivableAccountingCode: z.json().nullish(),
	adjustmentLiabilityAccountingCode: z.json().nullish(),
	adjustmentRevenueAccountingCode: z.json().nullish(),
	billing: z.json().nullish(),
	chargeFunction: z.json().nullish(),
	creditOption: z.json().nullish(),
	chargeModel: z.json().nullish(),
	chargeNumber: z.json().nullish(),
	chargeType: z.json().nullish(),
	contractAssetAccountingCode: z.json().nullish(),
	contractLiabilityAccountingCode: z.json().nullish(),
	contractRecognizedRevenueAccountingCode: z.json().nullish(),
	customFields: z.json().nullish(),
	deferredRevenueAccountingCode: z.json().nullish(),
	drawdownPriority: z.json().nullish(),
	drawdownRate: z.json().nullish(),
	drawdownScope: z.json().nullish(),
	endDate: z.json().nullish(),
	estimatedStartDate: z.json().nullish(),
	excludeItemBillingFromRevenueAccounting: z.json().nullish(),
	excludeItemBookingFromRevenueAccounting: z.json().nullish(),
	fundSupportAccountHierarchy: z.json().nullish(),
	isAllocationEligible: z.json().nullish(),
	isRollover: z.json().nullish(),
	isUnbilled: z.json().nullish(),
	name: z.json().nullish(),
	negotiatedPriceTable: z.json().nullish(),
	pobPolicy: z.json().nullish(),
	prepaidQuantity: z.json().nullish(),
	prepaymentUnitType: z.json().nullish(),
	pricing: z.json().nullish(),
	pricingAttributes: z.json().nullish(),
	productCategory: z.json().nullish(),
	productClass: z.json().nullish(),
	productFamily: z.json().nullish(),
	productLine: z.json().nullish(),
	productRatePlanChargeNumber: z.json().nullish(),
	productRateplanChargeId: z.json(),
	prorationOption: z.json().nullish(),
	ratingPropertiesOverride: z.json().nullish(),
	recognizedRevenueAccountingCode: z.json().nullish(),
	revRecCode: z.json().nullish(),
	revRecTriggerCondition: z.json().nullish(),
	revenueRecognitionRuleName: z.json().nullish(),
	revenueRecognitionTiming: z.json().nullish(),
	revenueAmortizationMethod: z.json().nullish(),
	rolloverApply: z.json().nullish(),
	rolloverEndDate: z.json().nullish(),
	rolloverEndDateType: z.json().nullish(),
	rolloverFundPriority: z.json().nullish(),
	rolloverPeriodLength: z.json().nullish(),
	rolloverPeriods: z.json().nullish(),
	rolloverPeriodType: z.json().nullish(),
	startDate: z.json().nullish(),
	specificValidityPeriodLength: z.json().nullish(),
	taxCode: z.json().nullish(),
	taxMode: z.json().nullish(),
	taxable: z.json().nullish(),
	unBilledReceivablesAccountingCode: z.json().nullish(),
	validityPeriodType: z.json().nullish(),
	validityPeriodAlignment: z.json().nullish(),
	validityPeriodAnchorDate: z.json().nullish(),
	validityPeriodProrationOption: z.json().nullish(),
});
export const responseSubscribeToRatePlansItem746 = z.object({
	chargeOverrides: z.array(responseChargeOverridesItem745).nullish(),
	clearingExistingFeatures: z.boolean().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	externallyManagedPlanId: z.string().nullish(),
	isFromExternalCatalog: z.boolean().nullish(),
	newRatePlanId: z.string().nullish(),
	productRatePlanId: z.string(),
	productRatePlanNumber: z.string().nullish(),
	ratePlanName: z.string().nullish(),
	subscriptionProductFeatures: z
		.array(responseSubscriptionProductFeaturesItem572)
		.nullish(),
	subscriptionRatePlanNumber: z.string().nullish(),
});
export const responseTerms747 = z.object({
	autoRenew: z.boolean().nullish(),
	initialTerm: responseInitialTerm597,
	renewalSetting: z
		.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
		.nullish(),
	renewalTerms: z.array(responseRenewalTermsItem616),
});
export const responseCreateSubscription748 = z
	.object({
		billToContactId: z.string().nullish(),
		currency: z.string().nullish(),
		invoiceGroupNumber: z.string().nullable().nullish(),
		invoiceSeparately: z.boolean().nullable().nullish(),
		invoiceTemplateId: z.string().nullish(),
		newSubscriptionOwnerAccount:
			responseNewSubscriptionOwnerAccount744.nullish(),
		notes: z.string().nullable().nullish(),
		paymentTerm: z.string().nullish(),
		sequenceSetId: z.string().nullable().nullish(),
		shipToContactId: z.string().nullish(),
		soldToContactId: z.string().nullish(),
		subscribeToRatePlans: z
			.array(responseSubscribeToRatePlansItem746)
			.nullish(),
		subscriptionNumber: z.string().nullish(),
		subscriptionOwnerAccountNumber: z.string().nullish(),
		invoiceOwnerAccountNumber: z.string().nullish(),
		terms: responseTerms747.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeUpdatesItem749 = z
	.object({
		chargeNumber: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		productRatePlanNumber: z.string().nullish(),
		customFields: z
			.record(z.string(), z.record(z.string(), z.json()))
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRemoveProduct750 = z
	.object({
		externalCatalogPlanId: z.string().nullish(),
		productRatePlanNumber: z.string().nullish(),
		ratePlanId: z.string().nullish(),
		subscriptionRatePlanNumber: z.string().nullish(),
		customFields: z
			.record(z.string(), z.record(z.string(), z.json()))
			.nullish(),
		chargeUpdates: z.array(responseChargeUpdatesItem749).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBilling751 = z
	.object({ billingPeriodAlignment: inputBillingPeriodAlignment471.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDiscountdiscount752 = z
	.object({
		applyDiscountTo: z.json().nullish(),
		discountLevel: z.json().nullish(),
		discountPercentage: z.json().nullish(),
		originalListDiscountPercentage: z.json().nullish(),
		priceChangeOption: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringCalculated753 = z.object({
	minimumAmount: z.json().nullish(),
	maximumAmount: z.json().nullish(),
	percentage: z.json(),
});
export const responseRecurringPerUnit754 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		listPrice: z.json().nullish(),
		originalListPrice: z.json().nullish(),
		quantity: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringTiered755 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		quantity: z.json().nullish(),
		tiers: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageOverage756 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		includedUnits: z.json().nullish(),
		overagePrice: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageTiered757 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		tiers: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageTieredWithOverage758 = z
	.object({
		priceChangeOption: z.json().nullish(),
		priceIncreasePercentage: z.json().nullish(),
		overagePrice: z.json().nullish(),
		tiers: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricing759 = z
	.object({
		chargeModelData: responseChargeModelData696.nullish(),
		discountdiscount: responseDiscountdiscount752.nullish(),
		recurringCalculated: responseRecurringCalculated753.nullish(),
		recurringDelivery: responseRecurringDelivery702.nullish(),
		recurringFlatFee: responseUsageFlatFee706.nullish(),
		recurringPerUnit: responseRecurringPerUnit754.nullish(),
		recurringTiered: responseRecurringTiered755.nullish(),
		recurringVolume: responseRecurringTiered755.nullish(),
		usageFlatFee: responseUsageFlatFee706.nullish(),
		usageOverage: responseUsageOverage756.nullish(),
		usagePerUnit: responseUsageFlatFee706.nullish(),
		usageTiered: responseUsageTiered757.nullish(),
		usageTieredWithOverage: responseUsageTieredWithOverage758.nullish(),
		usageVolume: responseUsageTiered757.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeUpdatesItem760 = z
	.object({
		billing: responseBilling751.nullish(),
		chargeNumber: z.string().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		effectiveDate: responseStartDate713.nullish(),
		estimatedStartDate: z.string().nullish(),
		pricing: responsePricing759.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUpdateProduct761 = z
	.object({
		chargeUpdates: z.array(responseChargeUpdatesItem760).nullish(),
		chargeOverrides: z.array(responseChargeOverridesItem714).nullish(),
		chargeRemovals: z.array(responseChargeRemovalsItem622).nullish(),
		clearingExistingFeatures: z.boolean().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		externallyManagedPlanId: z.string().nullish(),
		newRatePlanId: z.string().nullish(),
		productRatePlanNumber: z.string().nullish(),
		ratePlanId: z.string().nullish(),
		specificUpdateDate: z.string().nullable().nullish(),
		subscriptionProductFeatures: z
			.array(responseSubscriptionProductFeaturesItem568)
			.nullish(),
		subscriptionRatePlanNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderActionsItem762 = z.object({
	addProduct: responseAddProduct715.nullish(),
	cancelSubscription: responseCancelSubscription570.nullish(),
	changePlan: responseChangePlan720.nullish(),
	changeReason: z.string().nullish(),
	createSubscription: responseCreateSubscription748.nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	id: z.string().min(1),
	orderItems: z.array(responseOrderItemsItem518).nullish(),
	orderMetrics: z.array(responseOrderMetricsItem524).nullish(),
	ownerTransfer: responseOwnerTransfer608.nullish(),
	removeProduct: responseRemoveProduct750.nullish(),
	renewSubscription: responseRenewSubscription611.nullish(),
	resume: responseResume612.nullish(),
	sequence: z.int().nullish(),
	suspend: responseSuspend614.nullish(),
	termsAndConditions: responseTermsAndConditions617.nullish(),
	triggerDates: z.array(responseTriggerDatesItem618).nullish(),
	type: inputType470.nullish(),
	updateProduct: responseUpdateProduct761.nullish(),
});
export const responseSubscriptionsItem763 = z
	.object({
		baseVersion: z.int().nullable().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		externallyManagedBy: z
			.literal(['Amazon', 'Apple', 'Google', 'Roku'])
			.nullable()
			.nullish(),
		newVersion: z.int().nullish(),
		notes: z.string().nullish(),
		orderActions: z.array(responseOrderActionsItem762).nullish(),
		quote: responseQuote625.nullish(),
		ramp: responseRamp627.nullish(),
		sequence: z.int().nullish(),
		subscriptionNumber: z.string().nullish(),
		subscriptionOwnerAccountNumber: z.string().nullish(),
		subscriptionOwnerAccountDetails:
			responseSubscriptionOwnerAccountDetails628.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrder764 = z
	.object({
		category: z.literal(['NewSales', 'Return']).nullish(),
		commitments: z.array(responseCommitmentsItem692).nullish(),
		createdBy: z.string().nullish(),
		createdDate: z.string().nullish(),
		currency: z.string().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		existingAccountNumber: z.string().nullish(),
		existingAccountDetails: responseExistingAccountDetails548.nullish(),
		invoiceScheduleId: z.int().nullish(),
		orderDate: z.string().nullish(),
		orderLineItems: z.array(responseOrderLineItemsItem549).nullish(),
		orderNumber: z.string().nullish(),
		organizationLabel: z.string().nullish(),
		reasonCode: z.string().nullish(),
		schedulingOptions: responseSchedulingOptions550.nullish(),
		scheduledOrderActivationResponse:
			responseScheduledOrderActivationResponse560.nullish(),
		status: responseStatus561.nullish(),
		subscriptions: z.array(responseSubscriptionsItem763).nullish(),
		updatedBy: z.string().nullish(),
		updatedDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetOrderResult765 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	order: responseOrder764.nullish(),
});
export const args102 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	orderNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	getAccountDetails: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputBillingOptions766 = z.strictObject({
	creditMemoReasonCode: z.string().optional(),
	documentDate: z.iso.date().optional(),
	generateDraftInvoice: z.boolean().optional(),
	targetDate: z.iso.date().optional(),
});
export const inputProcessingOptions767 = z.strictObject({
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	billingOptions: inputBillingOptions766.optional(),
	collectPayment: z.boolean().optional(),
	electronicPaymentOptions: inputElectronicPaymentOptions685.optional(),
	refund: z.boolean().optional(),
	refundAmount: z.number().optional(),
	refundReasonCode: z.string().optional(),
	runBilling: z.boolean().optional(),
	writeOff: z.boolean().optional(),
	writeOffBehavior: inputWriteOffBehavior654.optional(),
});
export const inputSubscriptionsItem768 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	orderActions: z.array(inputOrderActionsItem682).optional(),
	quote: inputQuote497.optional(),
	ramp: inputRamp500.optional(),
	subscriptionNumber: z.string().optional(),
});
export const inputPutOrderBody769 = z.strictObject({
	category: z.literal(['NewSales', 'Return']).optional(),
	commitments: z.array(inputCommitmentsItem649).optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	existingAccountId: z.string().optional(),
	existingAccountNumber: z.string().max(70).optional(),
	orderDate: z.iso.date(),
	orderNumber: z.string().max(100).optional(),
	processingOptions: inputProcessingOptions767.optional(),
	reasonCode: z.string().max(255).optional(),
	schedulingOptions: inputSchedulingOptions656.optional(),
	status: inputStatus657.optional(),
	subscriptions: z.array(inputSubscriptionsItem768).optional(),
});
export const responseSubscriptionsItem770 = z
	.object({
		status: responseStatus557.nullish(),
		subscriptionId: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePutOrderResult771 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	creditMemoIds: z.array(z.string()).nullish(),
	creditMemoNumbers: z.array(z.string()).nullish(),
	invoiceIds: z.array(z.string()).nullish(),
	invoiceNumbers: z.array(z.string()).nullish(),
	orderId: z.string().nullish(),
	orderNumber: z.string().nullish(),
	paidAmount: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentNumber: z.string().nullish(),
	ramps: z.array(responseRampsItem555).nullish(),
	refunds: z.array(responseRefundsItem556).nullish(),
	status: z.literal(['Draft', 'Pending', 'Completed', 'Scheduled']).nullish(),
	subscriptionIds: z.array(z.string()).nullish(),
	subscriptionOwnerId: z.string().nullish(),
	subscriptionOwnerNumber: z.string().nullish(),
	subscriptions: z.array(responseSubscriptionsItem770).nullish(),
	writeOff: z.array(responseWriteOffItem559).nullish(),
	commitments: responseCommitmentsItem553.nullish(),
});
export const args103 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	orderNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutOrderBody769,
});
export const args104 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	orderNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseResult772 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	commitments: z.array(responseCommitmentsItem553).nullish(),
	creditMemoIds: z.array(z.string()).nullish(),
	creditMemoNumbers: z.array(z.string()).nullish(),
	invoiceIds: z.array(z.string()).nullish(),
	invoiceNumbers: z.array(z.string()).nullish(),
	orderId: z.string().nullish(),
	orderLineItems: z.array(responseOrderLineItemsItem554).nullish(),
	orderNumber: z.string().nullish(),
	paidAmount: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentNumber: z.string().nullish(),
	paymentStatus: z.literal(['Error', 'Processing', 'Failed']).nullish(),
	ramps: z.array(responseRampsItem555).nullish(),
	reAssociationResult: responseReAssociationResult329.nullish(),
	refunds: z.array(responseRefundsItem556).nullish(),
	status: z.literal(['Draft', 'Pending', 'Completed', 'Scheduled']).nullish(),
	subscriptionIds: z.array(z.string()).nullish(),
	subscriptions: z.array(responseSubscriptionsItem558).nullish(),
	writeOff: z.array(responseWriteOffItem559).nullish(),
	jobType: z.literal(['AsyncCreateOrder']).nullish(),
});
export const responseOrderActionsItem773 = z
	.object({
		orderItems: z.array(responseOrderItemsItem518).nullish(),
		orderMetrics: z.array(responseOrderMetricsItem605).nullish(),
		sequence: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderMetricsItem774 = z
	.object({
		orderActions: z.array(responseOrderActionsItem773).nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDeltaMrrItem775 = z
	.object({
		discount: z.json().nullish(),
		endDate: z.json().nullish(),
		gross: z.json().nullish(),
		net: z.json().nullish(),
		startDate: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDeltaQuantityItem776 = z
	.object({
		amount: z.json().nullish(),
		endDate: z.json().nullish(),
		startDate: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseIntervalDeltaMetricsItem777 = z
	.object({
		chargeNumber: z.string().nullish(),
		deltaDiscountTcb: z.number().nullish(),
		deltaDiscountTcv: z.number().nullish(),
		deltaGrossTcb: z.number().nullish(),
		deltaGrossTcv: z.number().nullish(),
		deltaMrr: z.array(responseDeltaMrrItem775).nullish(),
		deltaNetTcb: z.number().nullish(),
		deltaNetTcv: z.number().nullish(),
		deltaQuantity: z.array(responseDeltaQuantityItem776).nullish(),
		productRatePlanChargeId: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseIntervalMetricsItem778 = z
	.object({
		chargeNumber: z.string().nullish(),
		discountTcb: z.number().nullish(),
		discountTcv: z.number().nullish(),
		endDate: z.string().nullish(),
		grossTcb: z.number().nullish(),
		grossTcv: z.number().nullish(),
		mrr: z.array(responseDeltaMrrItem775).nullish(),
		netTcb: z.number().nullish(),
		netTcv: z.number().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		quantity: z.number().nullish(),
		ratePlanChargeId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseIntervalsItem779 = z
	.object({
		discountTcb: z.number().nullish(),
		discountTcv: z.number().nullish(),
		endDate: z.string().nullish(),
		grossTcb: z.number().nullish(),
		grossTcv: z.number().nullish(),
		intervalDeltaMetrics: z
			.array(responseIntervalDeltaMetricsItem777)
			.nullish(),
		intervalMetrics: z.array(responseIntervalMetricsItem778).nullish(),
		name: z.string().nullish(),
		netTcb: z.number().nullish(),
		netTcv: z.number().nullish(),
		startDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRampMetricsItem780 = z
	.object({
		discountTcb: z.number().nullish(),
		discountTcv: z.number().nullish(),
		grossTcb: z.number().nullish(),
		grossTcv: z.number().nullish(),
		intervals: z.array(responseIntervalsItem779).nullish(),
		name: z.string().nullish(),
		netTcb: z.number().nullish(),
		netTcv: z.number().nullish(),
		number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseResult781 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	chargeMetrics: z.array(responseChargeMetricsItem505).nullish(),
	creditMemos: z.array(responseCreditMemosItem509).nullish(),
	funds: z.array(responseFundsItem511).nullish(),
	invoices: z.array(responseInvoicesItem513).nullish(),
	orderDeltaMetrics: responseOrderDeltaMetrics517.nullish(),
	orderMetrics: z.array(responseOrderMetricsItem774).nullish(),
	rampMetrics: z.array(responseRampMetricsItem780).nullish(),
	jobType: z.literal(['AsyncPreviewOrder']).nullish(),
});
export const responseGetJobStatusAndResponseResult782 = z.object({
	result: z.union([responseResult772, responseResult781]).nullish(),
	status: z.literal(['Processing', 'Failed', 'Completed']).nullish(),
	success: z.boolean(),
});
export const args105 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	jobId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetOrdersBySubscriptionOwnerResult783 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	nextPage: z.string().nullish(),
	orders: z.array(responseOrdersItem630).nullish(),
});
export const args106 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	accountNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.int().min(1).optional(),
	pageSize: z.int().max(40).optional(),
	dateFilterOption: z.string().optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args107 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscriptionNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.int().min(1).optional(),
	pageSize: z.int().max(40).optional(),
	dateFilterOption: z.string().optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
	status: inputStatus536.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args108 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	accountNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.int().min(1).optional(),
	pageSize: z.int().max(40).optional(),
	dateFilterOption: z.string().optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
	status: inputStatus536.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputOrderActionsItem784 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	orderActionId: z.string().optional(),
	sequence: z.int().optional(),
});
export const inputSubscriptionsItem785 = z.strictObject({
	orderActions: z.array(inputOrderActionsItem784).optional(),
	subscriptionNumber: z.string().optional(),
});
export const inputPutUpdateOrderCustomFieldsBody786 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	subscriptions: z.array(inputSubscriptionsItem785).optional(),
});
export const args109 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	orderNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateOrderCustomFieldsBody786,
});
export const inputChargesItem787 = z.strictObject({
	chargeId: z.string().optional(),
	chargeNumber: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
});
export const inputRatePlansItem788 = z.strictObject({
	charges: z.array(inputChargesItem787).optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	ratePlanId: z.string().optional(),
});
export const inputPutUpdateSubscriptionCustomFieldsBody789 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	ratePlans: z.array(inputRatePlansItem788).optional(),
});
export const args110 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscriptionNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateSubscriptionCustomFieldsBody789,
});
export const inputChargesItem790 = z.strictObject({
	chargeNumber: z.string().optional(),
	specificTriggerDate: z.iso.date().optional(),
});
export const inputTriggerDatesItem791 = z.strictObject({
	name: z.literal(['ServiceActivation', 'CustomerAcceptance']).optional(),
	triggerDate: z.iso.date().optional(),
});
export const inputOrderActionsItem792 = z.strictObject({
	charges: z.array(inputChargesItem790).optional(),
	sequence: z.int(),
	triggerDates: z.array(inputTriggerDatesItem791).optional(),
});
export const inputSubscriptionsItem793 = z.strictObject({
	orderActions: z.array(inputOrderActionsItem792).optional(),
	subscriptionNumber: z.string().max(100),
});
export const inputPutOrderTriggerDatesBody794 = z.strictObject({
	subscriptions: z.array(inputSubscriptionsItem793).optional(),
});
export const responseSubscriptionsItem795 = z
	.object({
		status: z
			.literal(['Active', 'Pending Activation', 'Pending Acceptance'])
			.nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePutOrderTriggerDatesResult796 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	accountNumber: z.string().nullish(),
	orderNumber: z.string().nullish(),
	status: z.literal(['Completed', 'Pending']).nullish(),
	subscriptions: z.array(responseSubscriptionsItem795).nullish(),
});
export const args111 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	orderNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutOrderTriggerDatesBody794,
});
export const responsePutOrderCancelResult797 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	accountNumber: z.string().nullish(),
	cancelReason: z.string().nullish(),
	orderNumber: z.string().nullish(),
	status: z.literal(['Cancelled']).nullish(),
});
export const args113 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	orderNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ cancelReason: z.string().optional() }).optional(),
});
export const responseRescanCommitmentAccountAssociationsResult798 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	commitmentNumber: z.string().nullish(),
	accountsActivated: z.int().nullish(),
	accountsUnchanged: z.int().nullish(),
	activatedAccountNumbers: z.array(z.string()).nullish(),
});
export const args114 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	commitmentNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseOrderDeltaQtyItem799 = z
	.object({
		chargeNumber: z.string().nullish(),
		endDate: z.string().nullish(),
		quantity: z.number().nullish(),
		orderActionId: z.string().nullish(),
		orderActionSequence: z.string().nullish(),
		orderActionType: z.string().nullish(),
		orderLineItemNumber: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		ratePlanChargeId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
		orderLineItemId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderDeltaMetrics800 = z
	.object({
		orderDeltaMrr: z.array(responseOrderDeltaMrrItem514).nullish(),
		orderDeltaTcb: z.array(responseOrderDeltaTcbItem515).nullish(),
		orderDeltaTcv: z.array(responseOrderDeltaTcvItem516).nullish(),
		orderDeltaQty: z.array(responseOrderDeltaQtyItem799).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetOrderDeltaMetricsByOrderNumberResult801 = z.object({
	generationStatus: z.literal(['PROCESSING', 'COMPLETED', 'ERROR']).nullish(),
	orderDeltaMetrics: responseOrderDeltaMetrics800.nullish(),
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
});
export const args115 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	orderNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args116 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'subscription-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutOrderActionsBody802 = z.strictObject({
	changeReason: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
});
export const args117 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutOrderActionsBody802,
});
export const responseState803 = z.literal([
	'Executing',
	'Booked',
	'SentToBilling',
	'Complete',
	'Cancelled',
]);
export const responseFulfillmentsItem804 = z.object({
	fulfillmentNumber: z.string().nullish(),
	id: z.string().min(1),
	billTargetDate: z.string().nullish(),
	carrier: z.string().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	externalId: z.string().nullish(),
	fulfillmentDate: z.string().nullish(),
	fulfillmentLocation: z.string().nullish(),
	fulfillmentSystem: z.string().nullish(),
	fulfillmentType: z.literal(['Delivery', 'Return']).nullish(),
	orderLineItemId: z.string().nullish(),
	quantity: z.number().nullish(),
	state: responseState803.nullish(),
	trackingNumber: z.string().nullish(),
});
export const responseOrderLineItem805 = z.object({
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	id: z.string().min(1),
	invoiceGroupNumber: z.string().nullable().nullish(),
	quantityFulfilled: z.number().nullish(),
	quantityPendingFulfillment: z.number().nullish(),
	UOM: z.string().nullish(),
	accountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	amendedByOrderOn: z.string().nullish(),
	amountPerUnit: z.number().nullish(),
	billTargetDate: z.string().nullish(),
	billTo: z.string().nullish(),
	billToSnapshotId: z.string().nullish(),
	billingRule: inputBillingRule386.nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.string().nullish(),
	currency: z.string().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	discount: z.number().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	inlineDiscountPerUnit: z.number().nullish(),
	inlineDiscountType: z
		.literal(['Percentage', 'FixedAmount', 'None'])
		.nullish(),
	invoiceOwnerAccountId: z.string().nullish(),
	invoiceOwnerAccountName: z.string().nullish(),
	invoiceOwnerAccountNumber: z.string().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	itemCategory: z.literal(['Sales', 'Return']).nullish(),
	itemName: z.string().nullish(),
	itemNumber: z.string().nullish(),
	itemState: inputItemState387.nullish(),
	itemType: z.literal(['Product', 'Fee', 'Services']).nullish(),
	listPrice: z.number().nullish(),
	listPricePerUnit: z.number().nullish(),
	originalOrderDate: z.string().nullish(),
	originalOrderId: z.string().nullish(),
	originalOrderLineItemId: z.string().nullish(),
	originalOrderLineItemNumber: z.string().nullish(),
	originalOrderNumber: z.string().nullish(),
	ownerAccountId: z.string().nullish(),
	ownerAccountName: z.string().nullish(),
	ownerAccountNumber: z.string().nullish(),
	productCode: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	quantity: z.number().nullish(),
	quantityAvailableForReturn: z.number().nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	relatedSubscriptionNumber: z.string().nullish(),
	requiresFulfillment: z.boolean().nullish(),
	revenueRecognitionRule: z.string().nullish(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	shipTo: z.string().nullish(),
	shipToSnapshotId: z.string().nullish(),
	soldTo: z.string().nullish(),
	soldToSnapshotId: z.string().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
	transactionEndDate: z.string().nullish(),
	transactionStartDate: z.string().nullish(),
	unbilledReceivablesAccountingCode: z.string().nullish(),
	fulfillments: z.array(responseFulfillmentsItem804).nullish(),
});
export const responseGetOrderLineItemResult806 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	orderLineItem: responseOrderLineItem805.nullish(),
});
export const args118 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	itemId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	fulfillment: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputItemState807 = z.literal([
	'Draft',
	'Executing',
	'Booked',
	'SentToBilling',
	'Complete',
	'Canceled',
]);
export const inputPutOrderLineItemBody808 = z.strictObject({
	UOM: z.string().optional(),
	accountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	amountPerUnit: z.number().optional(),
	billTargetDate: z.iso.date().optional(),
	billTo: z.string().optional(),
	billingRule: inputBillingRule386.optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	inlineDiscountPerUnit: z.number().optional(),
	inlineDiscountType: z
		.literal(['Percentage', 'FixedAmount', 'None'])
		.optional(),
	isAllocationEligible: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	itemName: z.string().optional(),
	itemState: inputItemState807.optional(),
	itemType: z.literal(['Product', 'Fee', 'Services']).optional(),
	listPricePerUnit: z.number().optional(),
	ownerAccountNumber: z.string().optional(),
	productCode: z.string().optional(),
	purchaseOrderNumber: z.string().optional(),
	quantity: z.number().optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	relatedSubscriptionNumber: z.string().optional(),
	revenueRecognitionRule: z.string().optional(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	invoiceGroupNumber: z.string().max(255).nullable().optional(),
	sequenceSetId: z.string().optional(),
	paymentTerm: z.string().optional(),
	invoiceTemplateId: z.string().optional(),
	shipTo: z.string().optional(),
	soldTo: z.string().optional(),
	taxCode: z.string().optional(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).optional(),
	transactionEndDate: z.iso.date().optional(),
	transactionStartDate: z.iso.date().optional(),
	unbilledReceivablesAccountingCode: z.string().optional(),
});
export const args119 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	itemId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutOrderLineItemBody808,
});
export const inputOrderLineItemsItem809 = z.strictObject({
	id: z.string(),
	UOM: z.string().optional(),
	accountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	amountPerUnit: z.number().optional(),
	billTargetDate: z.iso.date().optional(),
	billTo: z.string().optional(),
	billingRule: inputBillingRule386.optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	inlineDiscountPerUnit: z.number().optional(),
	inlineDiscountType: z
		.literal(['Percentage', 'FixedAmount', 'None'])
		.optional(),
	isAllocationEligible: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	itemName: z.string().optional(),
	itemState: inputItemState807.optional(),
	itemType: z.literal(['Product', 'Fee', 'Services']).optional(),
	listPricePerUnit: z.number().optional(),
	ownerAccountNumber: z.string().optional(),
	productCode: z.string().optional(),
	purchaseOrderNumber: z.string().optional(),
	quantity: z.number().optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	relatedSubscriptionNumber: z.string().optional(),
	revenueRecognitionRule: z.string().optional(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	invoiceGroupNumber: z.string().max(255).nullable().optional(),
	sequenceSetId: z.string().optional(),
	paymentTerm: z.string().optional(),
	invoiceTemplateId: z.string().optional(),
	shipTo: z.string().optional(),
	soldTo: z.string().optional(),
	taxCode: z.string().optional(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).optional(),
	transactionEndDate: z.iso.date().optional(),
	transactionStartDate: z.iso.date().optional(),
	unbilledReceivablesAccountingCode: z.string().optional(),
});
export const inputBillingOptions810 = z.strictObject({
	documentDate: z.iso.date().optional(),
	targetDate: z.iso.date().optional(),
});
export const inputProcessingOptions811 = z.strictObject({
	billingOptions: inputBillingOptions810.optional(),
	runBilling: z.boolean().optional(),
});
export const inputPostOrderLineItemsBody812 = z.strictObject({
	orderLineItems: z.array(inputOrderLineItemsItem809).optional(),
	processingOptions: inputProcessingOptions811.optional(),
});
export const args120 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostOrderLineItemsBody812,
});
export const inputFulfillmentItemsItem813 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	itemIdentifier: z.string().optional(),
});
export const inputFulfillmentsItem814 = z.strictObject({
	orderLineItemId: z.string().optional(),
	billTargetDate: z.iso.date().optional(),
	carrier: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	externalId: z.string().optional(),
	fulfillmentDate: z.iso.date().optional(),
	fulfillmentLocation: z.string().optional(),
	fulfillmentSystem: z.string().optional(),
	fulfillmentType: z.literal(['Delivery', 'Return']).optional(),
	quantity: z.number().optional(),
	state: responseState803.optional(),
	trackingNumber: z.string().optional(),
	fulfillmentItems: z.array(inputFulfillmentItemsItem813).optional(),
});
export const inputCreateFulfillmentBody815 = z.strictObject({
	fulfillments: z.array(inputFulfillmentsItem814).optional(),
	processingOptions: inputProcessingOptions811.optional(),
});
export const responseFulfillmentsItem816 = z.object({
	fulfillmentItems: z.array(z.object({ id: z.string().min(1) })).nullish(),
	fulfillmentNumber: z.string().nullish(),
	id: z.string().min(1),
});
export const responseCreateFulfillmentResult817 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	creditMemoNumbers: z.array(z.string()).nullable().nullish(),
	fulfillments: z.array(responseFulfillmentsItem816).nullish(),
	invoiceNumbers: z.array(z.string()).nullish(),
	paidAmount: z.number().nullish(),
	paymentNumber: z.string().nullish(),
});
export const args121 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateFulfillmentBody815,
});
export const args122 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetFulfillmentResult818 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	fulfillment: responseFulfillmentsItem804.nullish(),
});
export const args123 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'fulfillment-items': z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutFulfillmentBody819 = z.strictObject({
	billTargetDate: z.iso.date().optional(),
	carrier: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	externalId: z.string().optional(),
	fulfillmentDate: z.iso.date().optional(),
	fulfillmentLocation: z.string().optional(),
	fulfillmentSystem: z.string().optional(),
	quantity: z.number().optional(),
	state: responseState803.optional(),
	trackingNumber: z.string().optional(),
});
export const args124 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutFulfillmentBody819,
});
export const inputFulfillmentItemsItem820 = z.strictObject({
	fulfillmentNumber: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	itemIdentifier: z.string().optional(),
});
export const inputCreateFulfillmentItemBody821 = z.strictObject({
	fulfillmentItems: z.array(inputFulfillmentItemsItem820).optional(),
});
export const responseCreateFulfillmentItemResult822 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	fulfillmentItems: z.array(z.object({ id: z.string().min(1) })).nullish(),
});
export const args125 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputCreateFulfillmentItemBody821,
});
export const responseFulfillmentItem823 = z.object({
	fulfillmentId: z.string().nullish(),
	id: z.string().min(1),
	customFields: z.record(z.string(), z.json()).nullish(),
	itemIdentifier: z.string().nullish(),
});
export const responseGetFulfillmentItemResult824 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	fulfillmentItem: responseFulfillmentItem823.nullish(),
});
export const args128 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputFulfillmentItemsItem813,
});
export const responseGetRampByRampNumberResult825 = z.object({
	ramp: responseRamp627.nullish(),
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
});
export const args129 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	rampNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseIntervalsItem826 = z
	.object({
		discountTcb: z.number().nullish(),
		discountTcv: z.number().nullish(),
		endDate: z.string().nullish(),
		grossTcb: z.number().nullish(),
		grossTcv: z.number().nullish(),
		intervalMetrics: z.array(responseIntervalMetricsItem530).nullish(),
		name: z.string().nullish(),
		netTcb: z.number().nullish(),
		netTcv: z.number().nullish(),
		startDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRampMetrics827 = z
	.object({
		discountTcb: z.number().nullish(),
		discountTcv: z.number().nullish(),
		grossTcb: z.number().nullish(),
		grossTcv: z.number().nullish(),
		intervals: z.array(responseIntervalsItem826).nullish(),
		name: z.string().nullish(),
		netTcb: z.number().nullish(),
		netTcv: z.number().nullish(),
		number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetRampMetricsByRampNumberResult828 = z.object({
	rampMetrics: responseRampMetrics827.nullish(),
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
});
export const responseGetRampsBySubscriptionKeyResult829 = z.object({
	ramps: z.array(responseRamp627).nullish(),
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
});
export const args131 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscriptionKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetRampMetricsByOrderNumberResult830 = z.object({
	rampMetrics: z.array(responseRampMetricsItem532).nullish(),
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
});
export const inputBillToContact831 = z.strictObject({
	city: z.string().optional(),
	country: z.string().optional(),
	county: z.string().optional(),
	state: z.string().optional(),
	taxRegion: z.string().nullable().optional(),
	zipCode: z.string().optional(),
});
export const inputPreviewAccountInfo832 = z.strictObject({
	billCycleDay: z.int(),
	billToContact: inputBillToContact831,
	currency: z.string(),
	Class__NS: z.string().max(255).optional(),
	CustomerType__NS: z.literal(['Company', 'Individual']).optional(),
	Department__NS: z.string().max(255).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Location__NS: z.string().max(255).optional(),
	Subsidiary__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	SynctoNetSuite__NS: z.literal(['Yes', 'No']).optional(),
});
export const inputPostPreviewSubscriptionBody833 = z.strictObject({
	accountKey: z.string().optional(),
	contractEffectiveDate: z.iso.date(),
	customerAcceptanceDate: z.iso.date().optional(),
	documentDate: z.iso.date().optional(),
	includeExistingDraftDocItems: z.boolean().optional(),
	initialTerm: z.int().optional(),
	initialTermPeriodType: z.string().optional(),
	invoiceOwnerAccountKey: z.string().optional(),
	notes: z.string().max(1000).optional(),
	previewAccountInfo: inputPreviewAccountInfo832.optional(),
	previewType: z
		.literal(['LegalDoc', 'ChargeMetrics', 'LegalDocChargeMetrics'])
		.optional(),
	serviceActivationDate: z.iso.date().optional(),
	skipTax: z.boolean().optional(),
	subscribeToRatePlans: z.array(inputSubscribeToRatePlansItem325),
	targetDate: z.iso.date().optional(),
	termStartDate: z.iso.date().optional(),
	termType: z.string(),
});
export const responseChargeMetrics834 = z
	.object({
		dmrr: z.string().nullish(),
		dtcv: z.string().nullish(),
		mrr: z.string().nullish(),
		number: z.string().nullish(),
		originRatePlanId: z.string().nullish(),
		originalId: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		productRatePlanId: z.string().nullish(),
		tcv: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTaxationItemsItem835 = z
	.object({
		exemptAmount: z.number().nullish(),
		jurisdiction: z.string().nullish(),
		locationCode: z.string().nullish(),
		name: z.string().nullish(),
		taxAmount: z.number().nullish(),
		taxCode: z.string().nullish(),
		taxCodeDescription: z.string().nullish(),
		taxDate: z.string().nullish(),
		taxRate: z.number().nullish(),
		taxRateDescription: z.string().nullish(),
		taxRateType: z.literal(['Percentage', 'FlatFee']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreditMemoItemsItem836 = z
	.object({
		amountWithoutTax: z.number().nullish(),
		chargeAmount: z.number().nullish(),
		chargeDescription: z.string().nullish(),
		chargeName: z.string().nullish(),
		productName: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		quantity: z.int().nullish(),
		serviceEndDate: z.string().nullish(),
		serviceStartDate: z.string().nullish(),
		taxAmount: z.number().nullish(),
		taxationItems: z.array(responseTaxationItemsItem835).nullish(),
		unitOfMeasure: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreditMemo837 = z
	.object({
		amount: z.number().nullish(),
		amountWithoutTax: z.number().nullish(),
		creditMemoItems: z.array(responseCreditMemoItemsItem836).nullish(),
		taxAmount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoiceItemsItem838 = z
	.object({
		chargeAmount: z.number().nullish(),
		chargeDescription: z.string().nullish(),
		chargeName: z.string().nullish(),
		productName: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		quantity: z.number().nullish(),
		serviceEndDate: z.string().nullish(),
		serviceStartDate: z.string().nullish(),
		taxAmount: z.number().nullish(),
		taxationItems: z.array(responseTaxationItemsItem835).nullish(),
		unitOfMeasure: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoice839 = z
	.object({
		amount: z.number().nullish(),
		amountWithoutTax: z.number().nullish(),
		invoiceItems: z.array(responseInvoiceItemsItem838).nullish(),
		targetDate: z.string().nullish(),
		taxAmount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePostPreviewSubscriptionResult840 = z.object({
	chargeMetrics: responseChargeMetrics834.nullish(),
	contractedMrr: z.number().nullish(),
	creditMemo: responseCreditMemo837.nullish(),
	documentDate: z.string().nullish(),
	invoice: responseInvoice839.nullish(),
	success: z.boolean(),
	targetDate: z.string().nullish(),
	taxAmount: z.number().nullish(),
	totalContractedValue: z.number().nullish(),
});
export const args134 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostPreviewSubscriptionBody833,
});
export const inputPreviewStartDate841 = z.strictObject({
	previewStartDatePolicy: z
		.literal(['startOfTerm', 'today', 'specificDate'])
		.optional(),
	specificDate: z.string().optional(),
});
export const inputPreviewThroughDate842 = z.strictObject({
	previewThruDatePolicy: z
		.literal(['nextBillingPeriods', 'endOfTerm', 'specificDate'])
		.optional(),
	nextBillingPeriods: z.number().optional(),
	specificDate: z.string().optional(),
});
export const inputQuantityForUsageChargesItem843 = z.strictObject({
	chargeId: z.string().optional(),
	quantity: z.number().optional(),
});
export const inputPreviewExistingSubscriptionBody844 = z.strictObject({
	previewStartDate: inputPreviewStartDate841.optional(),
	previewThroughDate: inputPreviewThroughDate842.optional(),
	quantityForUsageCharges: z
		.array(inputQuantityForUsageChargesItem843)
		.optional(),
	skipTax: z.boolean().optional(),
});
export const responseDiscountDetailsItem845 = z
	.object({
		discountChargeName: z.string().nullish(),
		discountChargeNumber: z.string().nullish(),
		discountRate: z.number().nullish(),
		serviceStartDate: z.string().nullish(),
		serviceEndDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoiceItemsItem846 = z
	.object({
		serviceStartDate: z.string().nullish(),
		serviceEndDate: z.string().nullish(),
		amountWithoutTax: z.number().nullish(),
		taxAmount: z.number().nullish(),
		chargeDescription: z.string().nullish(),
		chargeName: z.string().nullish(),
		chargeNumber: z.string().nullish(),
		productName: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		processingType: z.literal(['Charge', 'Discount', 'Tax']).nullish(),
		unitPrice: z.number().nullish(),
		quantity: z.number().nullish(),
		unitOfMeasure: z.string().nullable().nullish(),
		discountDetails: z.array(responseDiscountDetailsItem845).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoicesItem847 = z
	.object({
		invoiceNumber: z.string().nullish(),
		amount: z.number().nullish(),
		amountWithoutTax: z.number().nullish(),
		taxAmount: z.number().nullish(),
		targetDate: z.string().nullish(),
		invoiceItems: z.array(responseInvoiceItemsItem846).nullish(),
		status: z.literal(['Draft', 'Posted', null]).nullable().nullish(),
		isFromExistingInvoice: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreditMemosItem848 = z
	.object({
		creditMemoNumber: z.string().nullish(),
		amount: z.number().nullish(),
		amountWithoutTax: z.number().nullish(),
		taxAmount: z.number().nullish(),
		targetDate: z.string().nullish(),
		creditMemoItems: z.array(responseInvoiceItemsItem846).nullish(),
		status: z.string().nullable().nullish(),
		isFromExistingCreditMemo: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePreviewExistingSubscriptionResult849 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	invoices: z.array(responseInvoicesItem847).nullish(),
	creditMemos: z.array(responseCreditMemosItem848).nullish(),
});
export const args135 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'subscription-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPreviewExistingSubscriptionBody844,
});
export const inputPostSubscriptionBody850 = z.strictObject({
	accountKey: z.string(),
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	autoRenew: z.boolean().optional(),
	collect: z.boolean().optional(),
	contractEffectiveDate: z.iso.date(),
	creditMemoReasonCode: z.string().optional(),
	customerAcceptanceDate: z.iso.date().optional(),
	documentDate: z.iso.date().optional(),
	externallyManagedBy: z
		.literal(['Amazon', 'Apple', 'Google', 'Roku'])
		.optional(),
	gatewayId: z.string().optional(),
	initialTerm: z.int().optional(),
	initialTermPeriodType: z.string().optional(),
	invoiceOwnerAccountKey: z.string().optional(),
	invoiceSeparately: z.boolean().optional(),
	lastBookingDate: z.iso.date().optional(),
	notes: z.string().max(1000).optional(),
	paymentMethodId: z.string().optional(),
	prepayment: z.boolean().optional(),
	renewalSetting: z.string().optional(),
	renewalTerm: z.int(),
	renewalTermPeriodType: z.string().optional(),
	runBilling: z.boolean().optional(),
	serviceActivationDate: z.iso.date().optional(),
	subscribeToRatePlans: z.array(inputSubscribeToRatePlansItem325),
	subscriptionNumber: z.string().optional(),
	targetDate: z.iso.date().optional(),
	termStartDate: z.iso.date().optional(),
	termType: z.string(),
	CpqBundleJsonId__QT: z.string().max(32).optional(),
	OpportunityCloseDate__QT: z.iso.date().optional(),
	OpportunityName__QT: z.string().max(100).optional(),
	QuoteBusinessType__QT: z.string().max(32).optional(),
	QuoteNumber__QT: z.string().max(32).optional(),
	QuoteType__QT: z.string().max(32).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Project__NS: z.string().max(255).optional(),
	SalesOrder__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const responsePostSubscriptionResult851 = z.object({
	contractedMrr: z.number().nullish(),
	creditMemoId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	paidAmount: z.number().nullish(),
	paymentId: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	success: z.boolean(),
	totalContractedValue: z.number().nullish(),
});
export const args136 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostSubscriptionBody850,
});
export const responseChargeModelConfiguration852 = z
	.object({
		customFieldPerUnitRate: z.string().nullish(),
		customFieldTotalAmount: z.string().nullish(),
		formula: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
export const responseCreditOption853 = z
	.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack', null])
	.nullable();
export const responseDeliverySchedule854 = z
	.object({
		frequency: z.literal(['Weekly']).nullish(),
		friday: z.boolean().nullish(),
		monday: z.boolean().nullish(),
		saturday: z.boolean().nullish(),
		sunday: z.boolean().nullish(),
		thursday: z.boolean().nullish(),
		tuesday: z.boolean().nullish(),
		wednesday: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDiscountApplyDetailsItem855 = z
	.object({
		appliedProductName: z.json().nullish(),
		appliedProductRatePlanChargeId: z.json().nullish(),
		appliedProductRatePlanChargeName: z.json().nullish(),
		appliedProductRatePlanId: z.json().nullish(),
		appliedProductRatePlanName: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseEndDateCondition856 = z.literal([
	'Subscription_End',
	'Fixed_Period',
	'Specific_End_Date',
	'One_Time',
]);
export const responseSubscriptionChargeIntervalPricingItem857 = z
	.object({
		duration: z.json().nullish(),
		price: z.json().nullish(),
		sequence: z.json().nullish(),
		subscriptionChargeIntervalPriceTiers: z.json().nullish(),
		type: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTiersItem858 = z
	.object({
		tier: z.json().nullish(),
		startingUnit: z.json().nullish(),
		endingUnit: z.json().nullish(),
		price: z.json().nullish(),
		priceFormat: z.json().nullish(),
		originalListPrice: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUpToPeriodsType859 = z
	.literal(['Days', 'Weeks', 'Months', 'Years', 'Billing_Periods', null])
	.nullable();
export const responseValidityPeriodType860 = z
	.literal([
		'SUBSCRIPTION_TERM',
		'ANNUAL',
		'SEMI_ANNUAL',
		'QUARTER',
		'MONTH',
		null,
	])
	.nullable();
export const responseChargeSegmentsItem861 = z.object({
	id: z.string().min(1),
	amendedByOrderOn: z.string().nullish(),
	applyDiscountTo: responseApplyDiscountTo40.nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	chargeModelConfiguration: responseChargeModelConfiguration852.nullish(),
	chargedThroughDate: z.string().nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	prepaidCommittedAmount: z.string().nullable().nullish(),
	creditOption: responseCreditOption853.nullish(),
	currency: z.string().nullish(),
	deliverySchedule: responseDeliverySchedule854.nullish(),
	numberOfDeliveries: z.number().nullable().nullish(),
	discountAmount: z.number().nullable().nullish(),
	discountApplyDetails: z
		.array(responseDiscountApplyDetailsItem855)
		.nullable()
		.nullish(),
	discountClass: z.string().nullable().nullish(),
	discountLevel: z.literal(['rateplan', 'subscription', 'account']).nullish(),
	discountPercentage: z.number().nullable().nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	dmrc: z.number().nullish(),
	done: z.boolean().nullish(),
	drawdownRate: z.number().nullish(),
	drawdownUom: z.string().nullish(),
	dtcv: z.number().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	endDateCondition: responseEndDateCondition856.nullish(),
	includedUnits: z.number().nullish(),
	inputArgumentId: z.string().nullish(),
	isCommitted: z.boolean().nullish(),
	isPrepaid: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	mrr: z.number().nullish(),
	originalOrderDate: z.string().nullish(),
	overagePrice: z.number().nullish(),
	prepaidOperationType: z.literal(['topup', 'drawdown']).nullish(),
	prepaidQuantity: z.number().nullish(),
	prepaidTotalQuantity: z.number().nullish(),
	prepaidUOM: z.string().nullish(),
	quantity: z.number().nullish(),
	price: z.number().nullish(),
	priceChangeOption: responsePriceChangeOption50.nullish(),
	priceIncreasePercentage: z.number().nullable().nullish(),
	pricingSummary: z.string().nullish(),
	originalListPrice: z.number().nullable().nullish(),
	processedThroughDate: z.string().nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.int().nullish(),
	prorationOption: z.string().nullish(),
	segment: z.int().nullish(),
	specificEndDate: z.string().nullish(),
	subscriptionChargeIntervalPricing: z
		.array(responseSubscriptionChargeIntervalPricingItem857)
		.nullish(),
	tcv: z.number().nullish(),
	tiers: z.array(responseTiersItem858).nullable().nullish(),
	triggerDate: z.string().nullable().nullish(),
	billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
	triggerEvent: inputTriggerEvent417.nullish(),
	upToPeriods: z.int().nullable().nullish(),
	upToPeriodsType: responseUpToPeriodsType859.nullish(),
	validityPeriodType: responseValidityPeriodType860.nullish(),
	salesPrice: z.number().nullish(),
	accountingCode: z.string().nullable().nullish(),
	revenueRecognitionCode: z.string().nullable().nullish(),
	revRecTriggerCondition: z.string().nullable().nullish(),
	estimatedEndDate: z.string().nullish(),
	estimatedStartDate: z.string().nullish(),
	taxable: z.boolean().nullable().nullish(),
	taxCode: z.string().nullable().nullish(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.nullish(),
});
export const responseDiscountApplyDetailsItem862 = z
	.object({
		appliedProductName: z.string().nullish(),
		appliedProductRatePlanChargeId: z.string().nullish(),
		appliedProductRatePlanChargeName: z.string().nullish(),
		appliedProductRatePlanId: z.string().nullish(),
		appliedProductRatePlanName: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSubscriptionChargeIntervalPriceTiersItem863 = z
	.object({
		endingUnit: z.json().nullish(),
		isOveragePrice: z.json().nullish(),
		price: z.json().nullish(),
		priceFormat: z.json().nullish(),
		startingUnit: z.json().nullish(),
		tier: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSubscriptionChargeIntervalPricingItem864 = z
	.object({
		duration: z.int().nullable().nullish(),
		price: z.number().nullish(),
		sequence: z.int().nullish(),
		subscriptionChargeIntervalPriceTiers: z
			.array(responseSubscriptionChargeIntervalPriceTiersItem863)
			.nullish(),
		type: z.literal(['Day', 'Month', 'Infinity']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTiersItem865 = z
	.object({
		endingUnit: z.number().nullable().nullish(),
		originalListPrice: z.number().nullish(),
		price: z.number().nullish(),
		priceFormat: z.string().nullish(),
		startingUnit: z.number().nullish(),
		tier: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRatePlanChargesItem866 = z.object({
	amendedByOrderOn: z.string().nullable().nullish(),
	applyDiscountTo: z.string().nullable().nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	billingDay: z.string().nullable().nullish(),
	billingPeriod: z.string().nullable().nullish(),
	billingPeriodAlignment: z.string().nullable().nullish(),
	billingTiming: z.string().nullable().nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	chargeModelConfiguration: responseChargeModelConfiguration852.nullish(),
	chargeSegments: z.array(responseChargeSegmentsItem861).nullish(),
	chargedThroughDate: z.string().nullable().nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	currency: z.string().nullish(),
	discountAmount: z.number().nullable().nullish(),
	discountApplyDetails: z
		.array(responseDiscountApplyDetailsItem862)
		.nullable()
		.nullish(),
	discountClass: z.string().nullable().nullish(),
	discountLevel: z.string().nullable().nullish(),
	discountPercentage: z.number().nullable().nullish(),
	dmrc: z.number().nullable().nullish(),
	done: z.boolean().nullish(),
	drawdownRate: z.number().nullish(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).nullish(),
	drawdownPriority: z.int().nullish(),
	drawdownUom: z.string().nullish(),
	dtcv: z.number().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	eligibleAccountConditions: z.record(z.string(), z.json()).nullish(),
	eligibleChargeConditions: z.record(z.string(), z.json()).nullish(),
	endDateCondition: z.string().nullish(),
	estimatedStartDate: z.string().nullish(),
	estimatedEndDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	fundSupportAccountHierarchy: z.boolean().nullish(),
	id: z.string().min(1),
	includedUnits: z.number().nullable().nullish(),
	invoiceScheduleId: z.string().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isDimensionalPrice: z.boolean().nullish(),
	isPrepaid: z.boolean().nullish(),
	isPriceNegotiated: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	isStackedDiscount: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	listPriceBase: z.string().nullable().nullish(),
	maximumAmount: z.number().nullish(),
	minimumAmount: z.number().nullish(),
	model: z.string().nullish(),
	mrr: z.number().nullable().nullish(),
	name: z.string().nullish(),
	number: z.string().nullish(),
	numberOfDeliveries: z.number().nullish(),
	numberOfPeriods: z.int().nullable().nullish(),
	optional: z.boolean().nullable().nullish(),
	originalChargeId: z.string().nullish(),
	originalListDiscountAmount: z.number().nullish(),
	originalListDiscountPercentage: z.number().nullish(),
	originalListPrice: z.number().nullish(),
	originalOrderDate: z.string().nullish(),
	overageCalculationOption: z.string().nullable().nullish(),
	overagePrice: z.number().nullable().nullish(),
	overageUnusedUnitsCreditOption: z.string().nullable().nullish(),
	percentage: z.number().nullish(),
	prepaidOperationType: z.literal(['topup', 'drawdown']).nullish(),
	prepaidQuantity: z.number().nullish(),
	prepaidTotalQuantity: z.number().nullish(),
	prepaidUom: z.string().nullish(),
	prepaymentUnitType: z.literal(['UNIT']).nullish(),
	price: z.number().nullable().nullish(),
	pricingAttributes: z.record(z.string(), z.json()).nullish(),
	salesPrice: z.number().nullish(),
	priceChangeOption: z.string().nullable().nullish(),
	priceIncreasePercentage: z.number().nullable().nullish(),
	pricingSummary: z.string().nullish(),
	processedThroughDate: z.string().nullable().nullish(),
	productCategory: z.string().nullish(),
	productClass: z.string().nullish(),
	productFamily: z.string().nullish(),
	productLine: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	quantity: z.number().nullable().nullish(),
	ratingGroup: z.string().nullable().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverEndDate: z.string().nullish(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.nullish(),
	rolloverFundPriority: z.int().nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.number().nullish(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.nullish(),
	segment: z.int().nullish(),
	smoothingModel: z.string().nullable().nullish(),
	specificBillingPeriod: z.int().nullable().nullish(),
	specificEndDate: z.string().nullable().nullish(),
	specificListPriceBase: z.json().nullish(),
	specificValidityPeriodLength: z.int().nullish(),
	status: z
		.literal(['removedDirectly', 'removedWithRatePlan'])
		.nullable()
		.nullish(),
	subscriptionChargeDeliverySchedule: responseDeliverySchedule854.nullish(),
	subscriptionChargeIntervalPricing: z
		.array(responseSubscriptionChargeIntervalPricingItem864)
		.nullish(),
	tcv: z.number().nullish(),
	tiers: z.array(responseTiersItem865).nullable().nullish(),
	triggerDate: z.string().nullable().nullish(),
	triggerEvent: z.string().nullish(),
	type: z.string().nullish(),
	unusedUnitsCreditRates: z.number().nullable().nullish(),
	upsellOriginChargeNumber: z.string().nullish(),
	uom: z.string().nullable().nullish(),
	upToPeriods: z.string().nullable().nullish(),
	upToPeriodsType: z.string().nullable().nullish(),
	usageRecordRatingOption: z.string().nullable().nullish(),
	validityPeriodType: responseValidityPeriodType24.nullish(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.nullish(),
	validityPeriodAnchorDate: z.string().nullish(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.nullish(),
	version: z.int().nullish(),
});
export const responseSubscriptionProductFeaturesItem867 = z.object({
	featureCode: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
});
export const responseRatePlansItem868 = z.object({
	externallyManagedPlanId: z.string().nullish(),
	id: z.string().min(1),
	lastChangeType: z.string().nullish(),
	productId: z.string().nullish(),
	productName: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	productSku: z.string().nullish(),
	productRatePlanType: z
		.literal(['Standalone', 'RatePlanHardBundle'])
		.nullable()
		.nullish(),
	contractedMrr: z.number().nullish(),
	contractedNetMrr: z.number().nullish(),
	asOfDayGrossMrr: z.number().nullish(),
	asOfDayNetMrr: z.number().nullish(),
	ratePlanCharges: z.array(responseRatePlanChargesItem866).nullish(),
	ratePlanName: z.string().nullish(),
	subscriptionProductFeatures: z
		.array(responseSubscriptionProductFeaturesItem867)
		.nullish(),
});
export const responseRamp869 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	number: z.string().nullish(),
	intervals: z.array(responseIntervalsItem626).nullish(),
	charges: z.array(responseChargeRemovalsItem622).nullish(),
});
export const responseStatusHistoryItem870 = z
	.object({
		endDate: z.string().nullish(),
		startDate: z.string().nullish(),
		status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSubscriptionsItem871 = z.object({
	accountId: z.string().nullish(),
	accountName: z.string().nullish(),
	accountNumber: z.string().nullish(),
	autoRenew: z.boolean().nullable().nullish(),
	billToContact: responseBillToContact358.nullish(),
	cancelReason: z.string().nullable().nullish(),
	contractEffectiveDate: z.string().nullish(),
	contractedMrr: z.number().nullish(),
	contractedNetMrr: z.number().nullish(),
	asOfDayGrossMrr: z.number().nullish(),
	asOfDayNetMrr: z.number().nullish(),
	netTotalContractedValue: z.number().nullish(),
	currency: z.string().nullish(),
	currentTerm: z.int().nullish(),
	currentTermPeriodType: z.string().nullish(),
	customerAcceptanceDate: z.string().nullish(),
	externallyManagedBy: z
		.literal(['Amazon', 'Apple', 'Google', 'Roku'])
		.nullable()
		.nullish(),
	id: z.string().min(1),
	initialTerm: z.int().nullish(),
	initialTermPeriodType: z.string().nullish(),
	invoiceGroupNumber: z.string().nullable().nullish(),
	invoiceOwnerAccountId: z.string().nullish(),
	invoiceOwnerAccountName: z.string().nullish(),
	invoiceOwnerAccountNumber: z.string().nullish(),
	invoiceScheduleId: z.int().nullish(),
	invoiceSeparately: z.boolean().nullable().nullish(),
	invoiceTemplateId: z.string().nullable().nullish(),
	invoiceTemplateName: z.string().nullable().nullish(),
	isLatestVersion: z.boolean().nullish(),
	lastBookingDate: z.string().nullish(),
	notes: z.string().nullable().nullish(),
	orderNumber: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentTerm: z.string().nullable().nullish(),
	ratePlans: z.array(responseRatePlansItem868).nullish(),
	renewalSetting: z.string().nullable().nullish(),
	renewalTerm: z.int().nullish(),
	renewalTermPeriodType: z.string().nullish(),
	revision: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	ramp: responseRamp869.nullish(),
	sequenceSetName: z.string().nullable().nullish(),
	serviceActivationDate: z.string().nullish(),
	shipToContact: responseShipToContact362.nullish(),
	soldToContact: responseBillToContact358.nullish(),
	status: z.string().nullish(),
	statusHistory: z.array(responseStatusHistoryItem870).nullish(),
	subscriptionEndDate: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	subscriptionStartDate: z.string().nullish(),
	termEndDate: z.string().nullable().nullish(),
	termStartDate: z.string().nullish(),
	termType: z.string().nullable().nullish(),
	scheduledCancelDate: z.string().nullable().nullish(),
	scheduledSuspendDate: z.string().nullable().nullish(),
	scheduledResumeDate: z.string().nullable().nullish(),
	totalContractedValue: z.number().nullish(),
	totalNumberOfChargeSegments: z.int().nullish(),
	version: z.int().nullish(),
	CpqBundleJsonId__QT: z.string().nullish(),
	OpportunityCloseDate__QT: z.string().nullish(),
	OpportunityName__QT: z.string().nullish(),
	QuoteBusinessType__QT: z.string().nullish(),
	QuoteNumber__QT: z.string().nullish(),
	QuoteType__QT: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Project__NS: z.string().nullish(),
	SalesOrder__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const responseGetSubscriptionsByAccountResult872 = z.object({
	nextPage: z.string().nullish(),
	subscriptions: z.array(responseSubscriptionsItem871).nullish(),
	success: z.boolean(),
});
export const args137 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	page: z.int().min(1).optional(),
	pageSize: z.int().max(40).optional(),
	'account-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'charge-detail': z.string().optional(),
	'as-of-date': z.string().optional(),
	'exclude-rate-plans-with-no-charges': z.boolean().optional(),
	getDetailedMetrics: z.boolean().optional(),
	asOfDay: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseTiersItem873 = z
	.object({
		tier: z.int().nullish(),
		startingUnit: z.number().nullish(),
		endingUnit: z.number().nullish(),
		price: z.number().nullish(),
		priceFormat: z.literal(['FlatFee', 'PerUnit']).nullish(),
		originalListPrice: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeSegmentsItem874 = z.object({
	id: z.string().min(1),
	amendedByOrderOn: z.string().nullish(),
	applyDiscountTo: responseApplyDiscountTo40.nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	chargeModelConfiguration: responseChargeModelConfiguration852.nullish(),
	chargedThroughDate: z.string().nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	prepaidCommittedAmount: z.string().nullable().nullish(),
	creditOption: responseCreditOption853.nullish(),
	currency: z.string().nullish(),
	deliverySchedule: responseDeliverySchedule854.nullish(),
	numberOfDeliveries: z.number().nullable().nullish(),
	discountAmount: z.number().nullable().nullish(),
	discountApplyDetails: z
		.array(responseDiscountApplyDetailsItem862)
		.nullable()
		.nullish(),
	discountClass: z.string().nullable().nullish(),
	discountLevel: z.literal(['rateplan', 'subscription', 'account']).nullish(),
	discountPercentage: z.number().nullable().nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	dmrc: z.number().nullish(),
	done: z.boolean().nullish(),
	drawdownRate: z.number().nullish(),
	drawdownUom: z.string().nullish(),
	dtcv: z.number().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	endDateCondition: responseEndDateCondition856.nullish(),
	includedUnits: z.number().nullish(),
	inputArgumentId: z.string().nullish(),
	isCommitted: z.boolean().nullish(),
	isPrepaid: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	mrr: z.number().nullish(),
	originalOrderDate: z.string().nullish(),
	overagePrice: z.number().nullish(),
	prepaidOperationType: z.literal(['topup', 'drawdown']).nullish(),
	prepaidQuantity: z.number().nullish(),
	prepaidTotalQuantity: z.number().nullish(),
	prepaidUOM: z.string().nullish(),
	quantity: z.number().nullish(),
	price: z.number().nullish(),
	priceChangeOption: responsePriceChangeOption50.nullish(),
	priceIncreasePercentage: z.number().nullable().nullish(),
	pricingSummary: z.string().nullish(),
	originalListPrice: z.number().nullable().nullish(),
	processedThroughDate: z.string().nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.int().nullish(),
	prorationOption: z.string().nullish(),
	segment: z.int().nullish(),
	specificEndDate: z.string().nullish(),
	subscriptionChargeIntervalPricing: z
		.array(responseSubscriptionChargeIntervalPricingItem864)
		.nullish(),
	tcv: z.number().nullish(),
	tiers: z.array(responseTiersItem873).nullable().nullish(),
	triggerDate: z.string().nullable().nullish(),
	billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
	triggerEvent: inputTriggerEvent417.nullish(),
	upToPeriods: z.int().nullable().nullish(),
	upToPeriodsType: responseUpToPeriodsType859.nullish(),
	validityPeriodType: responseValidityPeriodType860.nullish(),
	salesPrice: z.number().nullish(),
	accountingCode: z.string().nullable().nullish(),
	revenueRecognitionCode: z.string().nullable().nullish(),
	revRecTriggerCondition: z.string().nullable().nullish(),
	estimatedEndDate: z.string().nullish(),
	estimatedStartDate: z.string().nullish(),
	taxable: z.boolean().nullable().nullish(),
	taxCode: z.string().nullable().nullish(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.nullish(),
});
export const responseSubscriptionChargeIntervalPriceTiersItem875 = z
	.object({
		endingUnit: z.number().nullish(),
		isOveragePrice: z.boolean().nullish(),
		price: z.number().nullish(),
		priceFormat: z.string().nullish(),
		startingUnit: z.number().nullish(),
		tier: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSubscriptionChargeIntervalPricingItem876 = z
	.object({
		duration: z.int().nullable().nullish(),
		price: z.number().nullish(),
		sequence: z.int().nullish(),
		subscriptionChargeIntervalPriceTiers: z
			.array(responseSubscriptionChargeIntervalPriceTiersItem875)
			.nullish(),
		type: z.literal(['Day', 'Month', 'Infinity']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRatePlanChargesItem877 = z.object({
	amendedByOrderOn: z.string().nullable().nullish(),
	applyDiscountTo: z.string().nullable().nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	billingDay: z.string().nullable().nullish(),
	billingPeriod: z.string().nullable().nullish(),
	billingPeriodAlignment: z.string().nullable().nullish(),
	billingTiming: z.string().nullable().nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	chargeModelConfiguration: responseChargeModelConfiguration852.nullish(),
	chargeSegments: z.array(responseChargeSegmentsItem874).nullish(),
	chargedThroughDate: z.string().nullable().nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	currency: z.string().nullish(),
	discountAmount: z.number().nullable().nullish(),
	discountApplyDetails: z
		.array(responseDiscountApplyDetailsItem862)
		.nullable()
		.nullish(),
	discountClass: z.string().nullable().nullish(),
	discountLevel: z.string().nullable().nullish(),
	discountPercentage: z.number().nullable().nullish(),
	dmrc: z.number().nullable().nullish(),
	done: z.boolean().nullish(),
	drawdownRate: z.number().nullish(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).nullish(),
	drawdownPriority: z.int().nullish(),
	drawdownUom: z.string().nullish(),
	dtcv: z.number().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	eligibleAccountConditions: z.record(z.string(), z.json()).nullish(),
	eligibleChargeConditions: z.record(z.string(), z.json()).nullish(),
	endDateCondition: z.string().nullish(),
	estimatedStartDate: z.string().nullish(),
	estimatedEndDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	fundSupportAccountHierarchy: z.boolean().nullish(),
	id: z.string().min(1),
	includedUnits: z.number().nullable().nullish(),
	invoiceScheduleId: z.string().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isDimensionalPrice: z.boolean().nullish(),
	isPrepaid: z.boolean().nullish(),
	isPriceNegotiated: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	isStackedDiscount: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	listPriceBase: z.string().nullable().nullish(),
	maximumAmount: z.number().nullish(),
	minimumAmount: z.number().nullish(),
	model: z.string().nullish(),
	mrr: z.number().nullable().nullish(),
	name: z.string().nullish(),
	number: z.string().nullish(),
	numberOfDeliveries: z.number().nullish(),
	numberOfPeriods: z.int().nullable().nullish(),
	optional: z.boolean().nullable().nullish(),
	originalChargeId: z.string().nullish(),
	originalListDiscountAmount: z.number().nullish(),
	originalListDiscountPercentage: z.number().nullish(),
	originalListPrice: z.number().nullish(),
	originalOrderDate: z.string().nullish(),
	overageCalculationOption: z.string().nullable().nullish(),
	overagePrice: z.number().nullable().nullish(),
	overageUnusedUnitsCreditOption: z.string().nullable().nullish(),
	percentage: z.number().nullish(),
	prepaidOperationType: z.literal(['topup', 'drawdown']).nullish(),
	prepaidQuantity: z.number().nullish(),
	prepaidTotalQuantity: z.number().nullish(),
	prepaidUom: z.string().nullish(),
	prepaymentUnitType: z.literal(['UNIT']).nullish(),
	price: z.number().nullable().nullish(),
	pricingAttributes: z.record(z.string(), z.json()).nullish(),
	salesPrice: z.number().nullish(),
	priceChangeOption: z.string().nullable().nullish(),
	priceIncreasePercentage: z.number().nullable().nullish(),
	pricingSummary: z.string().nullish(),
	processedThroughDate: z.string().nullable().nullish(),
	productCategory: z.string().nullish(),
	productClass: z.string().nullish(),
	productFamily: z.string().nullish(),
	productLine: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	quantity: z.number().nullable().nullish(),
	ratingGroup: z.string().nullable().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverEndDate: z.string().nullish(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.nullish(),
	rolloverFundPriority: z.int().nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.number().nullish(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.nullish(),
	segment: z.int().nullish(),
	smoothingModel: z.string().nullable().nullish(),
	specificBillingPeriod: z.int().nullable().nullish(),
	specificEndDate: z.string().nullable().nullish(),
	specificListPriceBase: z.json().nullish(),
	specificValidityPeriodLength: z.int().nullish(),
	status: z
		.literal(['removedDirectly', 'removedWithRatePlan'])
		.nullable()
		.nullish(),
	subscriptionChargeDeliverySchedule: responseDeliverySchedule854.nullish(),
	subscriptionChargeIntervalPricing: z
		.array(responseSubscriptionChargeIntervalPricingItem876)
		.nullish(),
	tcv: z.number().nullish(),
	tiers: z.array(responseTiersItem865).nullable().nullish(),
	triggerDate: z.string().nullable().nullish(),
	triggerEvent: z.string().nullish(),
	type: z.string().nullish(),
	unusedUnitsCreditRates: z.number().nullable().nullish(),
	upsellOriginChargeNumber: z.string().nullish(),
	uom: z.string().nullable().nullish(),
	upToPeriods: z.string().nullable().nullish(),
	upToPeriodsType: z.string().nullable().nullish(),
	usageRecordRatingOption: z.string().nullable().nullish(),
	validityPeriodType: responseValidityPeriodType24.nullish(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.nullish(),
	validityPeriodAnchorDate: z.string().nullish(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.nullish(),
	version: z.int().nullish(),
});
export const responseRatePlansItem878 = z.object({
	externallyManagedPlanId: z.string().nullish(),
	id: z.string().min(1),
	lastChangeType: z.string().nullish(),
	productId: z.string().nullish(),
	productName: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	productSku: z.string().nullish(),
	productRatePlanType: z
		.literal(['Standalone', 'RatePlanHardBundle'])
		.nullable()
		.nullish(),
	contractedMrr: z.number().nullish(),
	contractedNetMrr: z.number().nullish(),
	asOfDayGrossMrr: z.number().nullish(),
	asOfDayNetMrr: z.number().nullish(),
	ratePlanCharges: z.array(responseRatePlanChargesItem877).nullish(),
	ratePlanName: z.string().nullish(),
	subscriptionProductFeatures: z
		.array(responseSubscriptionProductFeaturesItem867)
		.nullish(),
});
export const responseAccountOwnerDetails879 = z.object({
	accountNumber: z.string().nullish(),
	batch: z.string().nullish(),
	communicationProfileId: z.string().nullish(),
	creditMemoTemplateId: z.string().nullish(),
	crmId: z.string().nullish(),
	customerServiceRepName: z.string().nullish(),
	debitMemoTemplateId: z.string().nullish(),
	defaultPaymentMethodId: z.string().nullable().nullish(),
	id: z.string().min(1),
	invoiceTemplateId: z.string().nullable().nullish(),
	lastMetricsUpdate: z.string().nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	parentId: z.string().nullish(),
	partnerAccount: z.boolean().nullish(),
	profileNumber: z.string().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	salesRep: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	summaryStatementTemplateId: z.string().nullable().nullish(),
	status: z.string().nullish(),
	tags: z.string().nullish(),
	Class__NS: z.string().nullish(),
	CustomerType__NS: z.literal(['Company', 'Individual']).nullish(),
	Department__NS: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Location__NS: z.string().nullish(),
	Subsidiary__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
	SynctoNetSuite__NS: z.literal(['Yes', 'No']).nullish(),
	autoPay: z.boolean().nullish(),
	backupPaymentMethodId: z.string().nullable().nullish(),
	bcdSettingOption: z.literal(['ManualSet', 'AutoSet']).nullish(),
	billCycleDay: z.int().nullish(),
	currency: z.string().nullish(),
	gatewayRoutingEligible: z.boolean().nullish(),
	invoiceDeliveryPrefsEmail: z.boolean().nullish(),
	invoiceDeliveryPrefsPrint: z.boolean().nullish(),
	paymentGateway: z.string().nullable().nullish(),
	paymentGatewayNumber: z.string().nullable().nullish(),
	paymentMethodCascadingConsent: z.boolean().nullish(),
	paymentTerm: z.string().nullish(),
	rollUpUsage: z.boolean().nullish(),
});
export const responseGetSubscriptionsByKeyResult880 = z.object({
	accountId: z.string().nullish(),
	accountName: z.string().nullish(),
	accountNumber: z.string().nullish(),
	autoRenew: z.boolean().nullish(),
	billToContact: responseBillToContact358.nullish(),
	cancelReason: z.string().nullish(),
	contractEffectiveDate: z.string().nullish(),
	contractedMrr: z.number().nullish(),
	contractedNetMrr: z.number().nullish(),
	asOfDayGrossMrr: z.number().nullish(),
	asOfDayNetMrr: z.number().nullish(),
	netTotalContractedValue: z.number().nullish(),
	currency: z.string().nullish(),
	currentTerm: z.int().nullish(),
	currentTermPeriodType: z.string().nullish(),
	customerAcceptanceDate: z.string().nullish(),
	externallyManagedBy: z
		.literal(['Amazon', 'Apple', 'Google', 'Roku'])
		.nullish(),
	id: z.string().min(1),
	initialTerm: z.int().nullish(),
	initialTermPeriodType: z.string().nullish(),
	invoiceGroupNumber: z.string().nullable().nullish(),
	invoiceOwnerAccountId: z.string().nullish(),
	invoiceOwnerAccountName: z.string().nullish(),
	invoiceOwnerAccountNumber: z.string().nullish(),
	invoiceScheduleId: z.int().nullish(),
	invoiceSeparately: z.boolean().nullish(),
	invoiceTemplateId: z.string().nullable().nullish(),
	invoiceTemplateName: z.string().nullish(),
	isLatestVersion: z.boolean().nullish(),
	lastBookingDate: z.string().nullish(),
	notes: z.string().nullish(),
	orderNumber: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	originalListPrice: z.number().nullish(),
	paymentTerm: z.string().nullish(),
	ramp: responseRamp869.nullish(),
	ratePlans: z.array(responseRatePlansItem878).nullish(),
	renewalSetting: z.string().nullish(),
	renewalTerm: z.int().nullish(),
	renewalTermPeriodType: z.string().nullish(),
	revision: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	sequenceSetName: z.string().nullish(),
	serviceActivationDate: z.string().nullish(),
	shipToContact: responseShipToContact362.nullish(),
	soldToContact: responseBillToContact358.nullish(),
	status: z.string().nullish(),
	statusHistory: z.array(responseStatusHistoryItem870).nullish(),
	subscriptionEndDate: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	subscriptionStartDate: z.string().nullish(),
	success: z.boolean(),
	termEndDate: z.string().nullish(),
	termStartDate: z.string().nullish(),
	termType: z.string().nullish(),
	scheduledCancelDate: z.string().nullish(),
	scheduledSuspendDate: z.string().nullish(),
	scheduledResumeDate: z.string().nullish(),
	totalContractedValue: z.number().nullish(),
	totalNumberOfChargeSegments: z.int().nullish(),
	version: z.int().nullish(),
	accountOwnerDetails: responseAccountOwnerDetails879.nullish(),
	invoiceOwnerAccountDetails: responseAccountOwnerDetails879.nullish(),
	CpqBundleJsonId__QT: z.string().nullish(),
	OpportunityCloseDate__QT: z.string().nullish(),
	OpportunityName__QT: z.string().nullish(),
	QuoteBusinessType__QT: z.string().nullish(),
	QuoteNumber__QT: z.string().nullish(),
	QuoteType__QT: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Project__NS: z.string().nullish(),
	SalesOrder__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const args138 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'subscription-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'charge-detail': z.string().optional(),
	'as-of-date': z.string().optional(),
	'exclude-rate-plans-with-no-charges': z.boolean().optional(),
	getDetailedMetrics: z.boolean().optional(),
	asOfDay: z.string().optional(),
	getInvoiceOwnerDetails: z.boolean().optional(),
	getSubscriptionOwnerDetails: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputChargeOverridesItem881 = z.strictObject({
	amendedByOrderOn: z.string().optional(),
	applyDiscountTo: z.string().optional(),
	billCycleDay: z.string().optional(),
	billCycleType: z.string().optional(),
	billingPeriod: z.string().optional(),
	billingPeriodAlignment: z.string().optional(),
	billingTiming: z.string().optional(),
	chargeModelConfiguration: inputChargeModelConfiguration322.optional(),
	discountAmount: z.number().optional(),
	discountLevel: z.string().optional(),
	discountPercentage: z.number().optional(),
	endDateCondition: z.string().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	includedUnits: z.number().optional(),
	isAllocationEligible: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	listPriceBase: z.string().optional(),
	number: z.string().optional(),
	numberOfPeriods: z.int().optional(),
	originalOrderDate: z.iso.date().optional(),
	overagePrice: z.number().optional(),
	overageUnusedUnitsCreditOption: z.string().optional(),
	price: z.number().optional(),
	priceChangeOption: z.string().optional(),
	priceIncreasePercentage: z.number().optional(),
	productRatePlanChargeId: z.string(),
	productRatePlanChargeNumber: z.string().optional(),
	quantity: z.number().optional(),
	ratingGroup: z.string().optional(),
	specificBillingPeriod: z.int().optional(),
	specificEndDate: z.iso.date().optional(),
	specificListPriceBase: z.int().min(1).max(200).optional(),
	tiers: z.array(inputTiersItem323).optional(),
	triggerDate: z.iso.date().optional(),
	triggerEvent: z.string().optional(),
	unusedUnitsCreditRates: z.number().optional(),
	upToPeriods: z.int().optional(),
	upToPeriodsType: z.string().optional(),
});
export const inputAddItem882 = z.strictObject({
	bookingDate: z.iso.date().optional(),
	chargeOverrides: z.array(inputChargeOverridesItem881).optional(),
	contractEffectiveDate: z.iso.date(),
	customerAcceptanceDate: z.iso.date().optional(),
	externalCatalogPlanId: z.string().optional(),
	externalIdSourceSystem: z.string().optional(),
	externallyManagedPlanId: z.string().optional(),
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	serviceActivationDate: z.iso.date().optional(),
});
export const inputChangeItem883 = z.strictObject({
	bookingDate: z.iso.date().optional(),
	chargeOverrides: z.array(inputChargeOverridesItem881).optional(),
	contractEffectiveDate: z.iso.date().optional(),
	customerAcceptanceDate: z.iso.date().optional(),
	effectivePolicy: inputEffectivePolicy424.optional(),
	externalCatalogPlanId: z.string().optional(),
	externalIdSourceSystem: z.string().optional(),
	newExternalCatalogPlanId: z.string().optional(),
	newExternalIdSourceSystem: z.string().optional(),
	newProductRatePlanId: z.string().optional(),
	newProductRatePlanNumber: z.string().optional(),
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanId: z.string().optional(),
	resetBcd: z.boolean().optional(),
	serviceActivationDate: z.iso.date().optional(),
	subType: z
		.literal(['Upgrade', 'Downgrade', 'Crossgrade', 'PlanChanged'])
		.optional(),
	subscriptionRatePlanNumber: z.string().optional(),
});
export const inputRemoveItem884 = z.strictObject({
	bookingDate: z.iso.date().optional(),
	contractEffectiveDate: z.iso.date(),
	customerAcceptanceDate: z.iso.date().optional(),
	externalCatalogPlanId: z.string().optional(),
	externalIdSourceSystem: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanId: z.string().optional(),
	serviceActivationDate: z.iso.date().optional(),
	subscriptionRatePlanNumber: z.string().optional(),
});
export const inputChargeUpdateDetailsItem885 = z.strictObject({
	billingPeriodAlignment: z.string().optional(),
	chargeModelConfiguration: inputChargeModelConfiguration322.optional(),
	includedUnits: z.number().optional(),
	overagePrice: z.number().optional(),
	price: z.number().optional(),
	priceChangeOption: z.string().optional(),
	priceIncreasePercentage: z.number().optional(),
	quantity: z.number().optional(),
	ratePlanChargeId: z.string(),
	tiers: z.array(inputTiersItem323).optional(),
	triggerDate: z.iso.date().optional(),
	triggerEvent: z.string().optional(),
});
export const inputUpdateItem886 = z.strictObject({
	bookingDate: z.iso.date().optional(),
	chargeUpdateDetails: z.array(inputChargeUpdateDetailsItem885).optional(),
	contractEffectiveDate: z.iso.date(),
	customerAcceptanceDate: z.iso.date().optional(),
	externalCatalogPlanId: z.string().optional(),
	externalIdSourceSystem: z.string().optional(),
	externallyManagedPlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanId: z.string().optional(),
	serviceActivationDate: z.iso.date().optional(),
	specificUpdateDate: z.iso.date().optional(),
	subscriptionRatePlanNumber: z.string().optional(),
});
export const inputPutSubscriptionBody887 = z.strictObject({
	add: z.array(inputAddItem882).optional(),
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	autoRenew: z.boolean().optional(),
	bookingDate: z.iso.date().optional(),
	change: z.array(inputChangeItem883).optional(),
	collect: z.boolean().optional(),
	creditMemoReasonCode: z.string().optional(),
	currentTerm: z.int().optional(),
	currentTermPeriodType: z.string().optional(),
	documentDate: z.iso.date().optional(),
	externallyManagedBy: z
		.literal(['Amazon', 'Apple', 'Google', 'Roku'])
		.optional(),
	includeExistingDraftDocItems: z.boolean().optional(),
	invoiceSeparately: z.boolean().optional(),
	notes: z.string().max(1000).optional(),
	preview: z.boolean().optional(),
	previewType: z
		.literal(['LegalDoc', 'ChargeMetrics', 'LegalDocChargeMetrics'])
		.optional(),
	remove: z.array(inputRemoveItem884).optional(),
	renewalSetting: z.string().optional(),
	renewalTerm: z.int().optional(),
	renewalTermPeriodType: z.string().optional(),
	runBilling: z.boolean().optional(),
	targetDate: z.iso.date().optional(),
	termStartDate: z.iso.date().optional(),
	termType: z.string().optional(),
	update: z.array(inputUpdateItem886).optional(),
	CpqBundleJsonId__QT: z.string().max(32).optional(),
	OpportunityCloseDate__QT: z.iso.date().optional(),
	OpportunityName__QT: z.string().max(100).optional(),
	QuoteBusinessType__QT: z.string().max(32).optional(),
	QuoteNumber__QT: z.string().max(32).optional(),
	QuoteType__QT: z.string().max(32).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Project__NS: z.string().max(255).optional(),
	SalesOrder__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const responseInvoiceItemsItem888 = z
	.object({
		chargeAmount: z.number().nullish(),
		chargeDescription: z.string().nullish(),
		chargeName: z.string().nullish(),
		productName: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		quantity: z.number().nullish(),
		serviceEndDate: z.string().nullish(),
		serviceStartDate: z.string().nullish(),
		taxationItems: z.array(responseTaxationItemsItem835).nullish(),
		unitOfMeasure: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoice889 = z
	.object({
		amount: z.number().nullish(),
		amountWithoutTax: z.number().nullish(),
		invoiceItems: z.array(responseInvoiceItemsItem888).nullish(),
		targetDate: z.string().nullish(),
		taxAmount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePutSubscriptionResult890 = z.object({
	chargeMetrics: responseChargeMetrics834.nullish(),
	creditMemo: responseCreditMemo837.nullish(),
	creditMemoId: z.string().nullish(),
	invoice: responseInvoice889.nullish(),
	invoiceId: z.string().nullish(),
	invoiceItems: z.array(responseInvoiceItemsItem888).nullish(),
	paidAmount: z.number().nullish(),
	paymentId: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	success: z.boolean(),
	targetDate: z.string().nullish(),
	taxAmount: z.number().nullish(),
	totalDeltaMrr: z.number().nullish(),
	totalDeltaTcv: z.number().nullish(),
});
export const args139 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'subscription-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPutSubscriptionBody887,
});
export const responseGetSubscriptionsByKeyAndVersionResult891 = z.object({
	accountId: z.string().nullish(),
	accountName: z.string().nullish(),
	accountNumber: z.string().nullish(),
	autoRenew: z.boolean().nullish(),
	billToContact: responseBillToContact358.nullish(),
	cancelReason: z.string().nullish(),
	contractEffectiveDate: z.string().nullish(),
	contractedMrr: z.number().nullish(),
	contractedNetMrr: z.number().nullish(),
	asOfDayGrossMrr: z.number().nullish(),
	asOfDayNetMrr: z.number().nullish(),
	netTotalContractedValue: z.number().nullish(),
	currency: z.string().nullish(),
	currentTerm: z.int().nullish(),
	currentTermPeriodType: z.string().nullish(),
	customerAcceptanceDate: z.string().nullish(),
	externallyManagedBy: z
		.literal(['Amazon', 'Apple', 'Google', 'Roku'])
		.nullish(),
	id: z.string().min(1),
	initialTerm: z.int().nullish(),
	initialTermPeriodType: z.string().nullish(),
	invoiceGroupNumber: z.string().nullable().nullish(),
	invoiceOwnerAccountId: z.string().nullish(),
	invoiceOwnerAccountName: z.string().nullish(),
	invoiceOwnerAccountNumber: z.string().nullish(),
	invoiceScheduleId: z.int().nullish(),
	invoiceSeparately: z.boolean().nullish(),
	invoiceTemplateId: z.string().nullish(),
	invoiceTemplateName: z.string().nullish(),
	isLatestVersion: z.boolean().nullish(),
	lastBookingDate: z.string().nullish(),
	notes: z.string().nullish(),
	orderNumber: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentTerm: z.string().nullish(),
	scheduledCancelDate: z.string().nullish(),
	scheduledSuspendDate: z.string().nullish(),
	scheduledResumeDate: z.string().nullish(),
	ramp: responseRamp869.nullish(),
	ratePlans: z.array(responseRatePlansItem878).nullish(),
	renewalSetting: z.string().nullish(),
	renewalTerm: z.int().nullish(),
	renewalTermPeriodType: z.string().nullish(),
	revision: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullish(),
	sequenceSetName: z.string().nullish(),
	serviceActivationDate: z.string().nullish(),
	shipToContact: responseShipToContact362.nullish(),
	soldToContact: responseBillToContact358.nullish(),
	status: z.string().nullish(),
	statusHistory: z.array(responseStatusHistoryItem870).nullish(),
	subscriptionEndDate: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	subscriptionStartDate: z.string().nullish(),
	success: z.boolean(),
	termEndDate: z.string().nullish(),
	termStartDate: z.string().nullish(),
	termType: z.string().nullish(),
	totalContractedValue: z.number().nullish(),
	totalNumberOfChargeSegments: z.int().nullish(),
	version: z.int().nullish(),
	CpqBundleJsonId__QT: z.string().nullish(),
	OpportunityCloseDate__QT: z.string().nullish(),
	OpportunityName__QT: z.string().nullish(),
	QuoteBusinessType__QT: z.string().nullish(),
	QuoteNumber__QT: z.string().nullish(),
	QuoteType__QT: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Project__NS: z.string().nullish(),
	SalesOrder__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const args140 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'subscription-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'charge-detail': z.string().optional(),
	'as-of-date': z.string().optional(),
	'exclude-rate-plans-with-no-charges': z.boolean().optional(),
	getDetailedMetrics: z.boolean().optional(),
	asOfDay: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutRenewSubscriptionBody892 = z.strictObject({
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	collect: z.boolean().optional(),
	creditMemoReasonCode: z.string().optional(),
	documentDate: z.iso.date().optional(),
	orderDate: z.iso.date().optional(),
	runBilling: z.boolean().optional(),
	targetDate: z.iso.date().optional(),
});
export const responsePutRenewSubscriptionResult893 = z.object({
	creditMemoId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	paidAmount: z.number().nullish(),
	paymentId: z.string().nullish(),
	success: z.boolean(),
	termEndDate: z.string().nullish(),
	termStartDate: z.string().nullish(),
	totalDeltaMrr: z.number().nullish(),
	totalDeltaTcv: z.number().nullish(),
});
export const args141 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'subscription-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPutRenewSubscriptionBody892,
});
export const inputPutCancelSubscriptionBody894 = z.strictObject({
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	bookingDate: z.iso.date().optional(),
	cancellationEffectiveDate: z.iso.date().optional(),
	cancellationPolicy: z.string(),
	collect: z.boolean().optional(),
	contractEffectiveDate: z.iso.date().optional(),
	creditMemoReasonCode: z.string().optional(),
	documentDate: z.iso.date().optional(),
	orderDate: z.iso.date().optional(),
	runBilling: z.boolean().optional(),
	targetDate: z.iso.date().optional(),
});
export const responsePutCancelSubscriptionResult895 = z.object({
	cancelledDate: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	paidAmount: z.number().nullish(),
	paymentId: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	success: z.boolean(),
	totalDeltaMrr: z.number().nullish(),
	totalDeltaTcv: z.number().nullish(),
});
export const args142 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'subscription-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPutCancelSubscriptionBody894,
});
export const inputPutResumeSubscriptionBody896 = z.strictObject({
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	bookingDate: z.iso.date().optional(),
	collect: z.boolean().optional(),
	contractEffectiveDate: z.iso.date().optional(),
	creditMemoReasonCode: z.string().optional(),
	documentDate: z.iso.date().optional(),
	extendsTerm: z.boolean().optional(),
	orderDate: z.iso.date().optional(),
	resumePeriods: z.string().optional(),
	resumePeriodsType: z.string().optional(),
	resumePolicy: z.string(),
	resumeSpecificDate: z.iso.date().optional(),
	runBilling: z.boolean().optional(),
	targetDate: z.iso.date().optional(),
});
export const responsePutResumeSubscriptionResult897 = z.object({
	creditMemoId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	paidAmount: z.number().nullish(),
	paymentId: z.string().nullish(),
	resumeDate: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	success: z.boolean(),
	termEndDate: z.string().nullish(),
	totalDeltaTcv: z.number().nullish(),
});
export const args143 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'subscription-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPutResumeSubscriptionBody896,
});
export const inputPutSuspendSubscriptionBody898 = z.strictObject({
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	bookingDate: z.iso.date().optional(),
	collect: z.boolean().optional(),
	contractEffectiveDate: z.iso.date().optional(),
	creditMemoReasonCode: z.string().optional(),
	documentDate: z.iso.date().optional(),
	extendsTerm: z.boolean().optional(),
	orderDate: z.iso.date().optional(),
	resume: z.boolean().optional(),
	resumePeriods: z.string().optional(),
	resumePeriodsType: z.string().optional(),
	resumePolicy: z.string().optional(),
	resumeSpecificDate: z.iso.date().optional(),
	runBilling: z.boolean().optional(),
	suspendPeriods: z.string().optional(),
	suspendPeriodsType: z.string().optional(),
	suspendPolicy: z.string(),
	suspendSpecificDate: z.iso.date().optional(),
	targetDate: z.iso.date().optional(),
});
export const responsePutSuspendSubscriptionResult899 = z.object({
	creditMemoId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	paidAmount: z.number().nullish(),
	paymentId: z.string().nullish(),
	resumeDate: z.string().nullable().nullish(),
	subscriptionId: z.string().nullish(),
	success: z.boolean(),
	suspendDate: z.string().nullish(),
	termEndDate: z.string().nullish(),
	totalDeltaTcv: z.number().nullish(),
});
export const args144 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'subscription-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPutSuspendSubscriptionBody898,
});
export const inputRatePlansItem900 = z.strictObject({
	charges: z.array(inputChargesItem787).optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	ratePlanId: z.string(),
});
export const inputPutUpdateSubscriptionCustomFieldsOfAspecifiedVersionBody901 =
	z.strictObject({
		customFields: z.record(z.string(), z.json()).optional(),
		ratePlans: z.array(inputRatePlansItem900).optional(),
	});
export const args146 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscriptionNumber: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateSubscriptionCustomFieldsOfAspecifiedVersionBody901,
});
export const responseSubscriptionMetricsItem902 = z
	.object({
		subscriptionNumber: z.string().nullish(),
		contractedMrr: z.number().nullish(),
		contractedNetMrr: z.number().nullish(),
		asOfDayGrossMrr: z.number().nullish(),
		asOfDayNetMrr: z.number().nullish(),
		netTotalContractedValue: z.number().nullish(),
		totalContractedValue: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetMetricsBySubscriptionNumbersResult903 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	subscriptionMetrics: z.array(responseSubscriptionMetricsItem902).nullish(),
});
export const args147 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	asOfDay: z.string().optional(),
	'subscriptionNumbers[]': z.array(z.string()),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseAmendment904 = z.object({
	code: z.string().nullish(),
	contractEffectiveDate: z.string().nullish(),
	createdBy: z.string().nullish(),
	createdDate: z.string().nullish(),
	customerAcceptanceDate: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	serviceActivationDate: z.string().nullish(),
	type: z.string().nullish(),
	updatedBy: z.string().nullish(),
	updatedDate: z.string().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
});
export const responseBillingPeriod905 = z.literal([
	'Month',
	'Quarter',
	'Semi_Annual',
	'Annual',
	'Eighteen_Months',
	'Two_Years',
	'Three_Years',
	'Five_Years',
	'Specific_Months',
	'Subscription_Term',
	'Week',
	'Specific_Weeks',
]);
export const responseBilling906 = z
	.object({
		billCycleDay: z.int().nullish(),
		billCycleType: inputBillCycleType393.nullish(),
		billingPeriod: responseBillingPeriod905.nullish(),
		billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
		billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).nullish(),
		specificBillingPeriod: z.int().nullish(),
		weeklyBillCycleDay: inputWeeklyBillCycleDay70.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseEndDateCondition907 = z.literal([
	'Subscription_End',
	'Fixed_Period',
	'Specific_End_Date',
]);
export const responseEndDate908 = z
	.object({
		endDateCondition: responseEndDateCondition907.nullish(),
		specificEndDate: z.string().nullish(),
		upToPeriods: z.int().nullish(),
		upToPeriodsType: z
			.literal(['Billing_Periods', 'Days', 'Weeks', 'Months', 'Years'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeModelConfiguration909 = z
	.object({
		customFieldPerUnitRate: z.string().nullish(),
		customFieldTotalAmount: z.string().nullish(),
		formula: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTiersItem910 = z.object({
	endingUnit: z.json().nullish(),
	price: z.json(),
	priceFormat: z.json(),
	startingUnit: z.json(),
	tier: z.json(),
});
export const responseChargeModelData911 = z
	.object({
		chargeModelConfiguration: responseChargeModelConfiguration909.nullish(),
		tiers: z.array(responseTiersItem910).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDiscount912 = z
	.object({
		applyDiscountTo: responseApplyDiscountTo72.nullish(),
		discountAmount: z.number().nullish(),
		discountLevel: z.literal(['rateplan', 'subscription', 'account']).nullish(),
		discountPercentage: z.number().nullish(),
		priceChangeOption: z
			.literal(['NoChange', 'UseLatestProductCatalogPricing'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOneTimePerUnit913 = z
	.object({ listPrice: z.number().nullish(), quantity: z.number().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOneTimeTiered914 = z
	.object({
		quantity: z.number().nullish(),
		tiers: z.array(responseTiersItem910).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringDelivery915 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		deliverySchedule: responseDeliverySchedule854.nullish(),
		listPrice: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringFlatFee916 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		listPrice: z.number().nullish(),
		listPriceBase: responseListPriceBase18.nullish(),
		specificListPriceBase: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringPerUnit917 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		listPrice: z.number().nullish(),
		listPriceBase: responseListPriceBase18.nullish(),
		quantity: z.number().nullish(),
		specificListPriceBase: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringTiered918 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		listPriceBase: responseListPriceBase18.nullish(),
		quantity: z.number().nullish(),
		specificListPriceBase: z.int().nullish(),
		tiers: z.array(responseTiersItem910).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageFlatFee919 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		listPrice: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageOverage920 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		includedUnits: z.number().nullish(),
		numberOfPeriods: z.int().nullish(),
		overagePrice: z.number().nullish(),
		overageUnusedUnitsCreditOption: z
			.literal(['NoCredit', 'CreditBySpecificRate'])
			.nullish(),
		unusedUnitsCreditRates: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsagePerUnit921 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		listPrice: z.number().nullish(),
		ratingGroup: inputRatingGroup486.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageTiered922 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		ratingGroup: inputRatingGroup486.nullish(),
		tiers: z.array(responseTiersItem910).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageTieredWithOverage923 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		numberOfPeriods: z.int().nullish(),
		overagePrice: z.number().nullish(),
		overageUnusedUnitsCreditOption: z
			.literal(['NoCredit', 'CreditBySpecificRate'])
			.nullish(),
		tiers: z.array(responseTiersItem910).nullish(),
		unusedUnitsCreditRates: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricing924 = z
	.object({
		chargeModelData: responseChargeModelData911.nullish(),
		discount: responseDiscount912.nullish(),
		oneTimeFlatFee: z.object({ listPrice: z.number() }).nullish(),
		oneTimePerUnit: responseOneTimePerUnit913.nullish(),
		oneTimeTiered: responseOneTimeTiered914.nullish(),
		oneTimeVolume: responseOneTimeTiered914.nullish(),
		recurringDelivery: responseRecurringDelivery915.nullish(),
		recurringFlatFee: responseRecurringFlatFee916.nullish(),
		recurringPerUnit: responseRecurringPerUnit917.nullish(),
		recurringTiered: responseRecurringTiered918.nullish(),
		recurringVolume: responseRecurringTiered918.nullish(),
		usageFlatFee: responseUsageFlatFee919.nullish(),
		usageOverage: responseUsageOverage920.nullish(),
		usagePerUnit: responseUsagePerUnit921.nullish(),
		usageTiered: responseUsageTiered922.nullish(),
		usageTieredWithOverage: responseUsageTieredWithOverage923.nullish(),
		usageVolume: responseUsageTiered922.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStartDate925 = z
	.object({
		specificTriggerDate: z.string().nullish(),
		triggerEvent: responseTriggerEvent56.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeOverridesItem926 = z.object({
	billing: responseBilling906.nullish(),
	chargeNumber: z.string().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	endDate: responseEndDate908.nullish(),
	pricing: responsePricing924.nullish(),
	productRatePlanChargeId: z.string(),
	revRecCode: z.string().nullish(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.nullish(),
	revenueRecognitionRuleName: responseRevenueRecognitionRuleName55.nullish(),
	startDate: responseStartDate925.nullish(),
});
export const responseAddProduct927 = z.object({
	chargeOverrides: z.array(responseChargeOverridesItem926).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	newRatePlanId: z.string().nullish(),
	productRatePlanId: z.string(),
});
export const responseRemoveProduct928 = z
	.object({ ratePlanId: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBilling929 = z
	.object({
		billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDiscount930 = z
	.object({
		applyDiscountTo: responseApplyDiscountTo72.nullish(),
		discountLevel: z.literal(['rateplan', 'subscription', 'account']).nullish(),
		discountPercentage: z.number().nullish(),
		priceChangeOption: z
			.literal(['NoChange', 'UseLatestProductCatalogPricing'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringPerUnit931 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		listPrice: z.number().nullish(),
		quantity: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecurringTiered932 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		quantity: z.number().nullish(),
		tiers: z.array(responseTiersItem910).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageOverage933 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		includedUnits: z.number().nullish(),
		overagePrice: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageTiered934 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		tiers: z.array(responseTiersItem910).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageTieredWithOverage935 = z
	.object({
		priceChangeOption: inputPriceChangeOption65.nullish(),
		priceIncreasePercentage: z.number().nullish(),
		overagePrice: z.number().nullish(),
		tiers: z.array(responseTiersItem910).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricing936 = z
	.object({
		chargeModelData: responseChargeModelData911.nullish(),
		discount: responseDiscount930.nullish(),
		recurringDelivery: responseRecurringDelivery915.nullish(),
		recurringFlatFee: responseUsageFlatFee919.nullish(),
		recurringPerUnit: responseRecurringPerUnit931.nullish(),
		recurringTiered: responseRecurringTiered932.nullish(),
		recurringVolume: responseRecurringTiered932.nullish(),
		usageFlatFee: responseUsageFlatFee919.nullish(),
		usageOverage: responseUsageOverage933.nullish(),
		usagePerUnit: responseUsageFlatFee919.nullish(),
		usageTiered: responseUsageTiered934.nullish(),
		usageTieredWithOverage: responseUsageTieredWithOverage935.nullish(),
		usageVolume: responseUsageTiered934.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeUpdatesItem937 = z
	.object({
		billing: responseBilling929.nullish(),
		chargeNumber: z.string().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		effectiveDate: responseStartDate925.nullish(),
		pricing: responsePricing936.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUpdateProduct938 = z
	.object({
		chargeUpdates: z.array(responseChargeUpdatesItem937).nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		newRatePlanId: z.string().nullish(),
		ratePlanId: z.string().nullish(),
		specificUpdateDate: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderActionsItem939 = z.object({
	addProduct: responseAddProduct927.nullish(),
	id: z.string().min(1),
	removeProduct: responseRemoveProduct928.nullish(),
	type: z.literal(['AddProduct', 'UpdateProduct', 'RemoveProduct']).nullish(),
	updateProduct: responseUpdateProduct938.nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
});
export const responseOrder940 = z.object({
	id: z.string().min(1),
	orderActions: z.array(responseOrderActionsItem939).nullish(),
	orderNumber: z.string().nullish(),
});
export const responseGetRatePlanResult941 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	amendment: responseAmendment904.nullish(),
	externallyManagedPlanId: z.string().nullish(),
	id: z.string().min(1),
	lastChangeType: z.string().nullish(),
	order: responseOrder940.nullish(),
	productId: z.string().nullish(),
	productName: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	productSku: z.string().nullish(),
	ratePlanName: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionVersion: z.json().nullish(),
});
export const args148 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	ratePlanId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputAccountData942 = z.strictObject({
	accountNumber: z.string().max(70).optional(),
	name: z.string().max(255),
	currency: z.string(),
	notes: z.string().max(65535).optional(),
	billToContact: inputBillToContact372,
	soldToContact: inputBillToContact372.optional(),
	customFields: z.record(z.string(), z.json()).optional(),
});
export const inputPostOmnichannelSubscriptionBody943 = z.strictObject({
	accountId: z.string().optional(),
	externalSubscriptionId: z.string(),
	externalTransactionReason: z.string().optional(),
	externalSourceSystem: z.string().optional(),
	externalState: z.string().optional(),
	state: z.string().optional(),
	externalProductId: z.string().optional(),
	externalReplaceByProductId: z.string().nullable().optional(),
	externalInAppOwnershipType: z.string().optional(),
	externalQuantity: z.int().optional(),
	currency: z.string().optional(),
	autoRenew: z.boolean().optional(),
	externalPurchaseDate: z.string().optional(),
	externalActivationDate: z.string().optional(),
	externalExpirationDate: z.string().optional(),
	externalApplicationId: z.string().optional(),
	externalBundleId: z.string().optional(),
	externalSubscriberId: z.string().optional(),
	externalPrice: z.number().optional(),
	externalPurchaseType: z.string().optional(),
	externalLastRenewalDate: z.string().optional(),
	externalNextRenewalDate: z.string().optional(),
	accountIdentifierField: z.string().optional(),
	accountData: inputAccountData942.optional(),
});
export const responsePostOmnichannelSubscriptionResult944 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
});
export const args149 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostOmnichannelSubscriptionBody943,
});
export const responseGetOmnichannelSubscriptionResult945 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	id: z.string().min(1),
	subscriptionNumber: z.string().nullish(),
	accountId: z.string().nullish(),
	externalSubscriptionId: z.string().nullish(),
	externalTransactionReason: z.string().nullish(),
	externalSourceSystem: z.string().nullish(),
	externalState: z.string().nullish(),
	state: z.string().nullish(),
	externalProductId: z.string().nullish(),
	externalReplaceByProductId: z.string().nullable().nullish(),
	externalInAppOwnershipType: z.string().nullish(),
	externalQuantity: z.int().nullish(),
	currency: z.string().nullish(),
	autoRenew: z.boolean().nullish(),
	originalPurchaseDate: z.string().nullish(),
	externalPurchaseDate: z.string().nullish(),
	externalActivationDate: z.string().nullish(),
	externalExpirationDate: z.string().nullish(),
	externalApplicationId: z.string().nullish(),
	externalBundleId: z.string().nullish(),
	externalSubscriberId: z.string().nullish(),
	externalPrice: z.number().nullish(),
	externalPurchaseType: z.string().nullish(),
	externalLastRenewalDate: z.string().nullish(),
	externalNextRenewalDate: z.string().nullish(),
});
export const args150 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	getAccountDetails: z.boolean().optional(),
	subscriptionKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputDestinationValidityPeriod946 = z.strictObject({
	endDate: z.iso.date(),
	startDate: z.iso.date(),
});
export const inputPostReverseRolloverBody947 = z.strictObject({
	destinationValidityPeriod: inputDestinationValidityPeriod946,
	prepaymentUom: z.string(),
	sourceValidityPeriod: inputDestinationValidityPeriod946,
	subscriptionNumber: z.string().max(100),
});
export const responsePostReverseRolloverResult948 = z.object({
	message: z.string().nullish(),
	reverseRolloverFundCount: z.int().nullish(),
	success: z.boolean(),
});
export const args152 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostReverseRolloverBody947,
});
export const inputPostRolloverBody949 = z.strictObject({
	destinationValidityPeriod: inputDestinationValidityPeriod946,
	prepaymentUom: z.string(),
	priority: z.string(),
	sourceValidityPeriod: inputDestinationValidityPeriod946,
	subscriptionNumber: z.string().max(100),
});
export const responsePostRolloverResult950 = z.object({
	message: z.string().nullish(),
	rolloverFundCount: z.int().nullish(),
	success: z.boolean(),
});
export const args153 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostRolloverBody949,
});
export const inputDepleteOptionsItem951 = z.strictObject({
	fundId: z.string().max(32),
	depleteDate: z.iso.date().optional(),
	depleteAmount: z.number().optional(),
	depleteQuantity: z.number().optional(),
});
export const inputExpirePrepaidFundsBody952 = z.strictObject({
	fundIds: z.array(z.string()).optional(),
	depleteOptions: z.array(inputDepleteOptionsItem951).optional(),
});
export const responseFundIdsItem953 = z
	.object({
		fundId: z.string().nullish(),
		status: z.literal(['success', 'failed']).nullish(),
		message: z.string().nullish(),
		depleteDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseExpirePrepaidFundsResult954 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	fundIds: z.array(responseFundIdsItem953).nullish(),
});
export const args154 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputExpirePrepaidFundsBody952,
});
export const responseData955 = z
	.object({
		amountWithoutTax: z.number().nullish(),
		chargeNumber: z.string().nullish(),
		invoiceId: z.string().nullish(),
		invoiceItemId: z.string().nullish(),
		invoiceNumber: z.string().nullish(),
		listPrice: z.string().nullish(),
		quantity: z.number().nullish(),
		rateDetail: z.string().nullish(),
		servicePeriod: z.string().nullish(),
		uom: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetUsageRateDetailByInvoiceItemResult956 = z.object({
	data: responseData955.nullish(),
	success: z.boolean(),
});
export const args155 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'invoice-item-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputObjectPostusageBody957 = z.strictObject({
	AccountId: z.string().optional(),
	AccountNumber: z.string().optional(),
	ChargeId: z.string().optional(),
	ChargeNumber: z.string().max(50).optional(),
	Description: z.string().max(200).optional(),
	EndDateTime: z.iso.datetime({ offset: true }).optional(),
	ProductRatePlanChargeNumber: z.string().optional(),
	Quantity: z.number(),
	StartDateTime: z.iso.datetime({ offset: true }),
	SubscriptionId: z.string().max(32).optional(),
	SubscriptionNumber: z.string().max(100).optional(),
	UOM: z.string(),
	UniqueKey: z.string().optional(),
});
export const args156 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	rejectUnknownFields: z.boolean().optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'X-Zuora-WSDL-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputObjectPostusageBody957,
});
export const responseObjectGetusageResult958 = z
	.object({
		AccountId: z.string().nullish(),
		AccountNumber: z.string().nullish(),
		ChargeId: z.string().nullish(),
		CreatedById: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		Description: z.string().nullish(),
		EndDateTime: z.string().nullish(),
		Id: z.string().nullish(),
		ProductRatePlanChargeNumber: z.string().nullish(),
		Quantity: z.number().nullish(),
		RatedAmount: z.number().nullish(),
		RbeStatus: z.string().nullish(),
		SourceType: z.string().nullish(),
		StartDateTime: z.string().nullish(),
		SubscriptionId: z.string().nullish(),
		SubscriptionNumber: z.string().nullish(),
		UOM: z.string().nullish(),
		UpdatedById: z.string().nullish(),
		UpdatedDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputObjectPutusageBody959 = z.strictObject({
	EndDateTime: z.iso.datetime({ offset: true }).optional(),
	Quantity: z.number().optional(),
	RbeStatus: z.string().optional(),
	StartDateTime: z.iso.datetime({ offset: true }).optional(),
	UOM: z.string().optional(),
});
export const args159 = z.strictObject({
	rejectUnknownFields: z.boolean().optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputObjectPutusageBody959,
});
export const inputSourceOptionsItem960 = z.strictObject({
	processorId: z.string().optional(),
	localFileId: z.string().optional(),
});
export const inputEventStoreSourceOptionsItem961 = z.strictObject({
	processorId: z.string(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
});
export const inputS3962 = z.strictObject({
	connectionName: z.string().optional(),
	connectionVersion: z.int().optional(),
	paths: z.array(z.string()),
	fileFormat: z.literal(['CSV', 'EXCEL', 'PARQUET', 'JSON', 'XML', 'AVRO']),
	incremental: z.boolean().optional(),
	monitorInterval: z.int().optional(),
	retentionTime: z.int().optional(),
	batchSize: z.int().optional(),
});
export const inputSnowflake963 = z.strictObject({
	database: z.string().optional(),
	schema: z.string().optional(),
	table: z.string().optional(),
	query: z.string().optional(),
	warehouse: z.string().optional(),
	role: z.string().optional(),
	unloadFileFormat: z
		.literal(['CSV', 'EXCEL', 'PARQUET', 'JSON', 'XML', 'AVRO'])
		.optional(),
	queryParameters: z
		.record(z.string(), z.record(z.string(), z.json()))
		.optional(),
});
export const inputEventStore964 = z.strictObject({
	storeId: z.string(),
	startDate: z.string().optional(),
	endDate: z.string().optional(),
	query: z.string().optional(),
});
export const inputRuntimeSourceConfigsItem965 = z.strictObject({
	processorId: z.string().optional(),
	sourceType: z.literal(['LOCAL_FS', 'S3', 'SNOWFLAKE', 'EVENT_STORE']),
	localFs: z.strictObject({ fileId: z.int() }).optional(),
	s3: inputS3962.optional(),
	snowflake: inputSnowflake963.optional(),
	eventStore: inputEventStore964.optional(),
});
export const inputRunSpecificVersionOfMeterBody966 = z.strictObject({
	sourceOptions: z.array(inputSourceOptionsItem960).optional(),
	eventStoreSourceOptions: z
		.array(inputEventStoreSourceOptionsItem961)
		.optional(),
	runtimeSourceConfigs: z.array(inputRuntimeSourceConfigsItem965).optional(),
	uniqueKey: z.string().optional(),
});
export const responseData967 = z.object({
	id: z.string().min(1),
	sessionId: z.string().nullish(),
	jobId: z.string().nullish(),
	meterId: z.int().nullish(),
	version: z.string().nullish(),
	revision: z.int().nullish(),
	runType: z.int().nullish(),
	runTypeDescription: z.string().nullish(),
	startTime: z.string().nullish(),
	endTime: z.string().nullable().nullish(),
	status: z.int().nullish(),
	statusDescription: z.string().nullish(),
	canExportSummary: z.boolean().nullish(),
	hasLineageEnabled: z.boolean().nullish(),
});
export const responseError968 = z
	.object({
		code: z.string().nullish(),
		message: z.string().nullish(),
		detail: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRunSpecificVersionOfMeterResult969 = z.object({
	success: z.boolean(),
	data: responseData967.nullish(),
	previousPage: z.string().nullish(),
	nextPage: z.string().nullish(),
	error: responseError968.nullish(),
});
export const args160 = z.strictObject({
	meterId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z
		.literal(['0.0.1'])
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputRunSpecificVersionOfMeterBody966.optional(),
});
export const responseError970 = z
	.object({ code: z.string().nullish(), message: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStopMeterVersionResult971 = z.object({
	success: z.boolean(),
	error: responseError970.nullish(),
});
export const args161 = z.strictObject({
	meterId: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	forceStop: z.boolean().optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputTestDataItem972 = z.strictObject({
	Amount: z.number().optional(),
	Quantity: z.number().optional(),
	UsageDate: z.iso.date().optional(),
	CostCenter: z.string().optional(),
	CustomerId: z.string().optional(),
	UsageIdentifier: z.string().optional(),
});
export const inputSourceOptionsItem973 = z.strictObject({
	processorId: z.string().optional(),
	sampleFileId: z.int().optional(),
	localFileId: z.int().optional(),
	testData: z.array(inputTestDataItem972).optional(),
	saveTestData: z.boolean().optional(),
	testDataName: z.string().optional(),
	testDataId: z.int().optional(),
});
export const inputEventStoreSourceOptionsItem974 = z.strictObject({
	processorId: z.string().optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
});
export const inputTestSpecificVersionOfMeterBody975 = z.strictObject({
	sourceOptions: z.array(inputSourceOptionsItem973).optional(),
	eventStoreSourceOptions: z
		.array(inputEventStoreSourceOptionsItem974)
		.optional(),
});
export const responseTestSpecificVersionOfMeterResult976 = z.object({
	id: z.string().min(1),
	sessionId: z.string().nullish(),
	jobId: z.string().nullish(),
	meterId: z.int().nullish(),
	version: z.string().nullish(),
	revision: z.int().nullish(),
	runType: z.int().nullish(),
	runTypeDescription: z.string().nullish(),
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
	runStatus: z.string().nullish(),
	runStatusDescription: z.string().nullish(),
	canExportSummary: z.boolean().nullish(),
	hasLineageEnabled: z.boolean().nullish(),
});
export const args162 = z.strictObject({
	meterId: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputTestSpecificVersionOfMeterBody975,
});
export const inputRetrieveMeterSummaryDataBody977 = z.strictObject({
	runType: z.string().optional(),
	sessionIds: z.array(z.string()).optional(),
	operatorIds: z.array(z.string()).optional(),
	groupBy: z.array(z.string()).optional(),
	queryFromTime: z.string().optional(),
	queryToTime: z.string().optional(),
});
export const responseQuery978 = z
	.object({
		runType: z.string().nullish(),
		sessionIds: z.array(z.string()).nullable().nullish(),
		operatorIds: z.array(z.string()).nullable().nullish(),
		groupBy: z.array(z.string()).nullish(),
		queryFromTime: z.string().nullable().nullish(),
		queryToTime: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOutputItem979 = z
	.object({
		dimensions: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
		output: z.int().nullish(),
		totalErrorCount: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseData980 = z
	.object({
		requestId: z.string().nullish(),
		requestTime: z.string().nullish(),
		query: responseQuery978.nullish(),
		output: z.array(responseOutputItem979).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRetrieveMeterSummaryDataResult981 = z.object({
	success: z.boolean(),
	data: responseData980.nullish(),
	previousPage: z.string().nullable().nullish(),
	nextPage: z.string().nullable().nullish(),
	error: responseError968.nullish(),
});
export const args163 = z.strictObject({
	meterId: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputRetrieveMeterSummaryDataBody977,
});
export const responseData982 = z
	.object({
		runStatus: z.int().nullish(),
		runStatusDescription: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetRunStatusOfSpecificMeterVersionResult983 = z.object({
	success: z.boolean(),
	data: responseData982.nullish(),
});
export const args164 = z.strictObject({
	meterId: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseOperatorType984 = z.literal([
	'ACCUMULATOR',
	'AGGREGATOR',
	'BILLING_RATING',
	'CLICKHOUSE_SINK',
	'CLICKHOUSE_SOURCE',
	'DEDUPLICATE',
	'EVENT_STORE_SINK',
	'EVENT_STORE_SOURCE',
	'FILTER',
	'HTTP',
	'KAFKA_SINK',
	'KAFKA_SOURCE',
	'LOCAL_FS_SOURCE',
	'MAP',
	'NATS_SINK',
	'NATS_SOURCE',
	'PARTITION',
	'RATING',
	'S3_SINK',
	'S3_SOURCE',
	'SAMPLE_COMMITTABLE_SINK',
	'SCRIPT_ACCUMULATOR',
	'SCRIPT_AGGREGATOR',
	'SCRIPT_FILTER',
	'SCRIPT_MAP',
	'SNOWFLAKE_ERROR',
	'SNOWFLAKE_SINK',
	'SNOWFLAKE_SOURCE',
	'STREAMING_API_SOURCE',
	'SUBSCRIPTION_LOOKUP',
	'TSTORE_SINK',
	'USAGE_RECORD_SINK',
	'USER_INPUT_SOURCE',
]);
export const responseDataItem985 = z
	.object({
		errorTime: z.string().nullish(),
		timestamp: z.string().nullish(),
		errorCode: z.string().nullish(),
		payload: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
		eventId: z.string().nullish(),
		traceId: z.string().nullish(),
		operatorType: responseOperatorType984.nullish(),
		operatorName: z.string().nullish(),
		operatorId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetAuditTrailEntriesForMeterResult986 = z.object({
	success: z.boolean(),
	data: z.array(responseDataItem985).nullish(),
	previousPage: z.string().nullable().nullish(),
	nextPage: z.string().nullish(),
	error: responseError968.nullish(),
});
export const args165 = z.strictObject({
	meterId: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	exportType: z.literal(['SAMPLE', 'ERROR']),
	runType: z.literal(['DEBUG', 'NORMAL']),
	sessionId: z.string().optional(),
	queryFromTime: z.string(),
	queryToTime: z.string(),
	operatorId: z.string().optional(),
	pageSize: z.int().max(500).optional(),
	cursor: z.string().optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseData987 = z
	.object({
		page: z.int().nullish(),
		pageSize: z.int().nullish(),
		jobs: z.array(z.record(z.string(), z.json())).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetAuditTrailExportJobsResult988 = z.object({
	success: z.boolean(),
	data: responseData987.nullish(),
	previousPage: z.string().nullable().nullish(),
	nextPage: z.string().nullable().nullish(),
	error: responseError968.nullish(),
});
export const args166 = z.strictObject({
	meterId: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	exportType: z.literal(['SAMPLE', 'ERROR']).optional(),
	sessionIds: z.array(z.string()).optional(),
	requestId: z.string().optional(),
	pageSize: z.int().max(100).optional(),
	page: z.int().optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseCreateAuditTrailExportJobResult989 = z.object({
	success: z.boolean(),
	data: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	previousPage: z.string().nullable().nullish(),
	nextPage: z.string().nullable().nullish(),
	error: responseError968.nullish(),
});
export const args167 = z.strictObject({
	meterId: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	exportType: z.literal(['SAMPLE', 'ERROR']),
	runType: z.literal(['DEBUG', 'NORMAL']),
	sessionIds: z.array(z.string()).optional(),
	runStatuses: z.array(z.string()).optional(),
	operatorIds: z.array(z.string()).optional(),
	queryFromTime: z.string(),
	queryToTime: z.string(),
	format: z.literal(['csv', 'parquet', 'avro']).optional(),
	compression: z.literal(['none', 'gzip', 'lz4', 'zstd']).optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetPresignedUrlforMeterExportResult990 = z.object({
	success: z.boolean(),
	data: z.string().nullish(),
	previousPage: z.string().nullish(),
	nextPage: z.string().nullish(),
	error: responseError968.nullish(),
});
export const args168 = z.strictObject({
	fileKey: z.string(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputIngestUsageEventsBody991 = z.strictObject({
	CustomerId: z.string(),
	UsageIdentifier: z.string(),
	UsageDate: z.iso.datetime({ offset: true }),
	Quantity: z.number(),
});
export const inputIngestUsageEventsBody992 = z.union([
	inputIngestUsageEventsBody991,
	z.array(inputIngestUsageEventsBody991),
]);
export const args169 = z.strictObject({
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	meterGlobalId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputIngestUsageEventsBody992,
});
export const result169 = z.object({
	success: z.boolean(),
	message: z.string().nullish(),
});
export const responseData993 = z.object({
	id: z.string().min(1),
	eventStoreId: z.string().nullish(),
	queryId: z.string().nullish(),
	status: z.int().nullish(),
	operationType: z.string().nullish(),
	inputRecordCount: z.int().nullish(),
	uniqueRecordCount: z.int().nullish(),
	modifiedRecordCount: z.int().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
export const responseGetLatestQueryJobOfSpecificEventStoreResult994 = z.object({
	success: z.boolean(),
	data: responseData993.nullish(),
});
export const args170 = z.strictObject({
	eventStoreId: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseData995 = z
	.object({ queryId: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTruncateEventStoreResult996 = z.object({
	success: z.boolean(),
	data: responseData995.nullish(),
	previousPage: z.string().nullable().nullish(),
	nextPage: z.string().nullable().nullish(),
});
export const responseSubmitEventStoreQueryResult997 = z.object({
	success: z.boolean(),
	data: responseData995.nullish(),
	previousPage: z.string().nullish(),
	nextPage: z.string().nullish(),
	error: responseError968.nullish(),
});
export const args172 = z.strictObject({
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ query: z.string() }),
});
export const responseLogicalType998 = z
	.object({
		type: z.string().nullish(),
		nullable: z.boolean().nullish(),
		length: z.int().nullish(),
		precision: z.int().nullish(),
		scale: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseColumnsItem999 = z
	.object({
		name: z.string().nullish(),
		logicalType: responseLogicalType998.nullish(),
		comment: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRowsItem1000 = z
	.object({ kind: z.string().nullish(), fields: z.array(z.json()).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseData1001 = z
	.object({
		isFailed: z.boolean().nullish(),
		totalCount: z.int().nullish(),
		columns: z.array(responseColumnsItem999).nullish(),
		rows: z.array(responseRowsItem1000).nullish(),
		message: z.string().nullish(),
		ready: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetQueryResultsForEventStoreResult1002 = z.object({
	success: z.boolean(),
	data: responseData1001.nullish(),
});
export const args173 = z.strictObject({
	queryId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	pageSize: z.int().max(50).optional(),
	page: z.int().optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseDataItem1003 = z
	.object({
		jobId: z.int().nullish(),
		operatorId: z.string().nullish(),
		definitionId: z.int().nullish(),
		duration: z.int().nullish(),
		completedTime: z.string().nullish(),
		startTime: z.string().nullish(),
		dataFreshness: z.string().nullable().nullish(),
		status: z.literal(['RUNNING', 'CANCELED', 'FINISHED', 'FAILED']).nullish(),
		triggerType: z.literal(['MANUAL', 'AUTOMATIC']).nullish(),
		error: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseListPrefetchAuditRecordsResult1004 = z.object({
	success: z.boolean(),
	data: z.array(responseDataItem1003).nullish(),
	previousPage: z.string().nullish(),
	nextPage: z.string().nullish(),
	error: responseError968.nullish(),
});
export const args174 = z.strictObject({
	meterId: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	operatorId: z.string(),
	startDate: z.string().optional(),
	endDate: z.string().optional(),
	triggerType: z.literal(['MANUAL', 'AUTOMATIC']).optional(),
	status: z
		.array(z.literal(['RUNNING', 'FINISHED', 'FAILED', 'CANCELED']))
		.optional(),
	pageSize: z.int().min(1).max(100).optional(),
	cursor: z.string().optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseStatus1005 = z.literal([
	'Active',
	'Cancelled',
	'Evaluated',
	'CancelledPendingEvaluation',
]);
export const responseCancellationPolicy1006 = z
	.object({
		settlementType: z
			.literal(['NoSettlement', 'FullMinimum', 'PeriodMinimum'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChildCommitmentsItem1007 = z.object({
	id: z.json(),
	status: z.json().nullish(),
	version: z.json().nullish(),
	startDate: z.json().nullish(),
	endDate: z.json().nullish(),
	totalAmount: z.json().nullish(),
	currency: z.json().nullish(),
	orderNumber: z.json().nullish(),
	orderId: z.json().nullish(),
	accountId: z.json().nullish(),
	accountNumber: z.json().nullish(),
	commitmentNumber: z.json().nullish(),
	name: z.json().nullish(),
	type: z.json().nullish(),
	prepaymentType: z.json().nullish(),
	priority: z.json().nullish(),
	customFields: z.json().nullish(),
	aceId: z.json().nullish(),
	accountReceivableAccountingCode: z.json().nullish(),
	adjustmentLiabilityAccountingCode: z.json().nullish(),
	adjustmentRevenueAccountingCode: z.json().nullish(),
	cancellationPolicy: z.json().nullish(),
	cancellationEffectiveDate: z.json().nullish(),
	childCommitments: z.json().nullish(),
	contractAssetAccountingCode: z.json().nullish(),
	contractLiabilityAccountingCode: z.json().nullish(),
	contractRecognizedRevenueAccountingCode: z.json().nullish(),
	deferredRevenueAccountingCode: z.json().nullish(),
	excludeItemBookingFromRevenueAccounting: z.json().nullish(),
	excludeItemBillingFromRevenueAccounting: z.json().nullish(),
	eligibleAccountConditions: z.json().nullish(),
	eligibleChargeConditions: z.json().nullish(),
	periodAlignmentOption: z.json().nullish(),
	specificPeriodAlignmentDate: z.json().nullish(),
	isAllocationEligible: z.json().nullish(),
	isUnbilled: z.json().nullish(),
	recognizedRevenueAccountingCode: z.json().nullish(),
	revenueAmortizationMethod: z.json().nullish(),
	revenueRecognitionRule: z.json().nullish(),
	revenueRecognitionTiming: z.json().nullish(),
	unbilledReceivablesAccountingCode: z.json().nullish(),
	taxable: z.json().nullish(),
	taxCode: z.json().nullish(),
	taxMode: z.json().nullish(),
});
export const responseChildCommitmentsItem1008 = z.object({
	id: z.string().min(1),
	status: responseStatus1005.nullish(),
	version: z.int().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	totalAmount: z.number().nullish(),
	currency: z.string().nullish(),
	orderNumber: z.string().nullish(),
	orderId: z.string().nullish(),
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	commitmentNumber: z.string().nullish(),
	name: z.string().nullish(),
	type: z.literal(['MinCommitment', 'MaxCommitment']).nullish(),
	prepaymentType: z.literal(['FullyPrepaid', 'NotPrepaid']).nullish(),
	priority: z.int().nullish(),
	customFields: z.record(z.string(), z.string()).nullish(),
	aceId: z.int().nullish(),
	accountReceivableAccountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	cancellationPolicy: responseCancellationPolicy1006.nullish(),
	cancellationEffectiveDate: z.string().nullish(),
	childCommitments: z.array(responseChildCommitmentsItem1007).nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.string().nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	eligibleAccountConditions: responseConditionsItem542.nullish(),
	eligibleChargeConditions: responseConditionsItem542.nullish(),
	periodAlignmentOption: z
		.literal(['CommitmentStartDate', 'SpecificDate'])
		.nullish(),
	specificPeriodAlignmentDate: z.string().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revenueAmortizationMethod: z.string().nullish(),
	revenueRecognitionRule: z.string().nullish(),
	revenueRecognitionTiming: z.string().nullish(),
	unbilledReceivablesAccountingCode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
});
export const responseChildCommitmentsItem1009 = z.object({
	id: z.string().min(1),
	status: responseStatus1005.nullish(),
	version: z.int().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	totalAmount: z.number().nullish(),
	currency: z.string().nullish(),
	orderNumber: z.string().nullish(),
	orderId: z.string().nullish(),
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	commitmentNumber: z.string().nullish(),
	name: z.string().nullish(),
	type: z.literal(['MinCommitment', 'MaxCommitment']).nullish(),
	prepaymentType: z.literal(['FullyPrepaid', 'NotPrepaid']).nullish(),
	priority: z.int().nullish(),
	customFields: z.record(z.string(), z.string()).nullish(),
	aceId: z.int().nullish(),
	accountReceivableAccountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	cancellationPolicy: responseCancellationPolicy1006.nullish(),
	cancellationEffectiveDate: z.string().nullish(),
	childCommitments: z.array(responseChildCommitmentsItem1008).nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.string().nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	eligibleAccountConditions: responseConditionsItem543.nullish(),
	eligibleChargeConditions: responseConditionsItem543.nullish(),
	periodAlignmentOption: z
		.literal(['CommitmentStartDate', 'SpecificDate'])
		.nullish(),
	specificPeriodAlignmentDate: z.string().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revenueAmortizationMethod: z.string().nullish(),
	revenueRecognitionRule: z.string().nullish(),
	revenueRecognitionTiming: z.string().nullish(),
	unbilledReceivablesAccountingCode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
});
export const responseChildCommitmentsItem1010 = z.object({
	id: z.string().min(1),
	status: responseStatus1005.nullish(),
	version: z.int().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	totalAmount: z.number().nullish(),
	currency: z.string().nullish(),
	orderNumber: z.string().nullish(),
	orderId: z.string().nullish(),
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	commitmentNumber: z.string().nullish(),
	name: z.string().nullish(),
	type: z.literal(['MinCommitment', 'MaxCommitment']).nullish(),
	prepaymentType: z.literal(['FullyPrepaid', 'NotPrepaid']).nullish(),
	priority: z.int().nullish(),
	customFields: z.record(z.string(), z.string()).nullish(),
	aceId: z.int().nullish(),
	accountReceivableAccountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	cancellationPolicy: responseCancellationPolicy1006.nullish(),
	cancellationEffectiveDate: z.string().nullish(),
	childCommitments: z.array(responseChildCommitmentsItem1009).nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.string().nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	eligibleAccountConditions: responseEligibleAccountConditions544.nullish(),
	eligibleChargeConditions: responseEligibleAccountConditions544.nullish(),
	periodAlignmentOption: z
		.literal(['CommitmentStartDate', 'SpecificDate'])
		.nullish(),
	specificPeriodAlignmentDate: z.string().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revenueAmortizationMethod: z.string().nullish(),
	revenueRecognitionRule: z.string().nullish(),
	revenueRecognitionTiming: z.string().nullish(),
	unbilledReceivablesAccountingCode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
});
export const responseEligibleAccountConditions1011 = z
	.object({
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		value: z.string().nullish(),
		conditions: z.array(responseEligibleAccountConditions544).nullish(),
		relation: z.literal(['and', 'or']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCommitmentsItem1012 = z.object({
	id: z.string().min(1),
	status: responseStatus1005.nullish(),
	version: z.int().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	totalAmount: z.number().nullish(),
	currency: z.string().nullish(),
	orderNumber: z.string().nullish(),
	orderId: z.string().nullish(),
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	commitmentNumber: z.string().nullish(),
	name: z.string().nullish(),
	type: z.literal(['MinCommitment', 'MaxCommitment']).nullish(),
	prepaymentType: z.literal(['FullyPrepaid', 'NotPrepaid']).nullish(),
	priority: z.int().nullish(),
	customFields: z.record(z.string(), z.string()).nullish(),
	aceId: z.int().nullish(),
	accountReceivableAccountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	cancellationPolicy: responseCancellationPolicy1006.nullish(),
	cancellationEffectiveDate: z.string().nullish(),
	childCommitments: z.array(responseChildCommitmentsItem1010).nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.string().nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	eligibleAccountConditions: responseEligibleAccountConditions1011.nullish(),
	eligibleChargeConditions: responseEligibleAccountConditions1011.nullish(),
	periodAlignmentOption: z
		.literal(['CommitmentStartDate', 'SpecificDate'])
		.nullish(),
	specificPeriodAlignmentDate: z.string().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revenueAmortizationMethod: z.string().nullish(),
	revenueRecognitionRule: z.string().nullish(),
	revenueRecognitionTiming: z.string().nullish(),
	unbilledReceivablesAccountingCode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
});
export const responseGetCommitmentsResult1013 = z
	.object({
		total: z.int().nullish(),
		page: z.int().nullish(),
		page_size: z.int().nullish(),
		commitments: z.array(responseCommitmentsItem1012).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args175 = z.strictObject({
	accountNumber: z.string(),
	type: z.literal(['MinCommitment', 'MaxCommitment']).optional(),
	page: z.int().min(1).optional(),
	pageSize: z.int().min(1).max(100).optional(),
	includeChildCommitments: z.boolean().optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseEligibleAccountConditions1014 = z
	.object({
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		value: z.string().nullish(),
		conditions: z.array(responseEligibleAccountConditions1011).nullish(),
		relation: z.literal(['and', 'or']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetCommitmentByKeyResult1015 = z.object({
	id: z.string().min(1),
	status: responseStatus1005.nullish(),
	version: z.int().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	totalAmount: z.number().nullish(),
	currency: z.string().nullish(),
	orderNumber: z.string().nullish(),
	orderId: z.string().nullish(),
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	commitmentNumber: z.string().nullish(),
	name: z.string().nullish(),
	type: z.literal(['MinCommitment', 'MaxCommitment']).nullish(),
	prepaymentType: z.literal(['FullyPrepaid', 'NotPrepaid']).nullish(),
	priority: z.int().nullish(),
	customFields: z.record(z.string(), z.string()).nullish(),
	aceId: z.int().nullish(),
	accountReceivableAccountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	cancellationPolicy: responseCancellationPolicy1006.nullish(),
	cancellationEffectiveDate: z.string().nullish(),
	childCommitments: z.array(responseCommitmentsItem1012).nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.string().nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	eligibleAccountConditions: responseEligibleAccountConditions1014.nullish(),
	eligibleChargeConditions: responseEligibleAccountConditions1014.nullish(),
	periodAlignmentOption: z
		.literal(['CommitmentStartDate', 'SpecificDate'])
		.nullish(),
	specificPeriodAlignmentDate: z.string().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revenueAmortizationMethod: z.string().nullish(),
	revenueRecognitionRule: z.string().nullish(),
	revenueRecognitionTiming: z.string().nullish(),
	unbilledReceivablesAccountingCode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
});
export const args176 = z.strictObject({
	commitmentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	includeChildCommitments: z.boolean().optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseStatus1016 = z.literal([
	'Active',
	'Cancelled',
	'Evaluated',
	'ActiveWithDrawdown',
	'CancelledPendingEvaluation',
]);
