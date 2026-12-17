// Generated from https://developer.zuora.com/yaml/apis/zuora-openapi-full-compact.yaml
import { z } from 'zod';

export const inputObjectPostproductBody1 = z.strictObject({
	AllowFeatureChanges: z.boolean().optional(),
	Category: z.string().max(100).optional(),
	Description: z.string().max(500).optional(),
	EffectiveEndDate: z.iso.date(),
	EffectiveStartDate: z.iso.date(),
	Name: z.string().max(100),
	ProductNumber: z.string().max(100).optional(),
	SKU: z.string().max(50).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	ItemType__NS: z.literal(['Inventory', 'Non Inventory', 'Service']).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const args0 = z.strictObject({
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
	body: inputObjectPostproductBody1,
});
export const result0 = z.object({
	Id: z.string().nullish(),
	Success: z.boolean(),
});
export const responseObjectGetproductResult2 = z
	.object({
		AllowFeatureChanges: z.boolean().nullish(),
		Category: z.string().nullish(),
		CreatedById: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		Description: z.string().nullish(),
		EffectiveEndDate: z.string().nullish(),
		EffectiveStartDate: z.string().nullish(),
		Id: z.string().nullish(),
		Name: z.string().nullish(),
		SKU: z.string().nullish(),
		UpdatedById: z.string().nullish(),
		UpdatedDate: z.string().nullish(),
		IntegrationId__NS: z.string().nullish(),
		IntegrationStatus__NS: z.string().nullish(),
		ItemType__NS: z
			.literal(['Inventory', 'Non Inventory', 'Service'])
			.nullish(),
		SyncDate__NS: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args1 = z.strictObject({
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
	fields: z.string().optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputObjectPutproductBody3 = z.strictObject({
	AllowFeatureChanges: z.boolean().optional(),
	Category: z.string().max(100).optional(),
	Description: z.string().max(500).optional(),
	EffectiveEndDate: z.iso.date().optional(),
	EffectiveStartDate: z.iso.date().optional(),
	Name: z.string().max(100).optional(),
	ProductNumber: z.string().max(100).optional(),
	SKU: z.string().max(50).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	ItemType__NS: z.literal(['Inventory', 'Non Inventory', 'Service']).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const args2 = z.strictObject({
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
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputObjectPutproductBody3,
});
export const args3 = z.strictObject({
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
});
export const result3 = z.object({
	id: z.string().min(1),
	success: z.boolean(),
});
export const responseOrganizationLabelsItem4 = z
	.object({
		organizationId: z.string().nullish(),
		organizationName: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseProductFeaturesItem5 = z.object({
	code: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	status: z.string().nullish(),
});
export const responseProductsItem6 = z.object({
	category: z.string().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	productFeatures: z.array(responseProductFeaturesItem5).nullish(),
	productNumber: z.string().nullish(),
	productRatePlans: z.string().nullish(),
	sku: z.string().nullish(),
	tags: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	ItemType__NS: z.literal(['Inventory', 'Non Inventory', 'Service']).nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const responseGetCatalogResult7 = z.object({
	nextPage: z.string().nullish(),
	products: z.array(responseProductsItem6),
	success: z.boolean(),
});
export const args4 = z.strictObject({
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
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args5 = z.strictObject({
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
	'product-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputProductRatePlansItem8 = z.strictObject({
	grade: z.number().optional(),
	id: z.string().optional(),
});
export const inputPostCreateCatalogGroupBody9 = z.strictObject({
	name: z.string().optional(),
	productRatePlans: z.array(inputProductRatePlansItem8).optional(),
	type: z.literal(['Grading', 'Display']).optional(),
});
export const responseProductRatePlansItem10 = z.object({
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	grade: z.number().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	status: z.literal(['Active', 'Expired', 'NotStarted']).nullish(),
});
export const responsePostCreateCatalogGroupResult11 = z.object({
	catalogGroupNumber: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	productRatePlans: z.array(responseProductRatePlansItem10).nullish(),
	type: z.literal(['Grading', 'Display']).nullish(),
});
export const args6 = z.strictObject({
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
	body: inputPostCreateCatalogGroupBody9,
});
export const responseGetListAllCatalogGroupsResult12 = z
	.object({
		catalogGroups: z.array(responsePostCreateCatalogGroupResult11).nullish(),
		nextPage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args7 = z.strictObject({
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
	pageSize: z.int().max(40).optional(),
	page: z.int().min(1).optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args8 = z.strictObject({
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
	'catalog-group-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutUpdateCatalogGroupBody13 = z.strictObject({
	add: z.array(inputProductRatePlansItem8).optional(),
	name: z.string().optional(),
	remove: z.array(z.strictObject({ id: z.string().optional() })).optional(),
});
export const args9 = z.strictObject({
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
	'catalog-group-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateCatalogGroupBody13,
});
export const responseDeleteCatalogGroupResult14 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
});
export const responseChargeFunction15 = z.literal([
	'Standard',
	'Prepayment',
	'CommitmentTrueUp',
	'Drawdown',
	'CreditCommitment',
	'DrawdownAndCreditCommitment',
]);
export const responseDeliverySchedule16 = z
	.object({
		frequency: z.literal(['Weekly']).nullish(),
		friday: z.boolean().nullish(),
		monday: z.boolean().nullish(),
		saturday: z.boolean().nullish(),
		sunday: z.boolean().nullish(),
		thursday: z.boolean().nullish(),
		tuesday: z.boolean().nullish(),
		wendesday: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseFinanceInformation17 = z
	.object({
		adjustmentLiabilityAccountingCode: z.string().nullish(),
		adjustmentLiabilityAccountingCodeType: z.string().nullish(),
		adjustmentRevenueAccountingCode: z.string().nullish(),
		adjustmentRevenueAccountingCodeType: z.string().nullish(),
		contractAssetAccountingCode: z.string().nullish(),
		contractAssetAccountingCodeType: z.string().nullish(),
		contractLiabilityAccountingCode: z.string().nullish(),
		contractLiabilityAccountingCodeType: z.string().nullish(),
		contractRecognizedRevenueAccountingCode: z.string().nullish(),
		contractRecognizedRevenueAccountingCodeType: z.string().nullish(),
		deferredRevenueAccountingCode: z.string().nullish(),
		deferredRevenueAccountingCodeType: z.string().nullable().nullish(),
		recognizedRevenueAccountingCode: z.string().nullish(),
		recognizedRevenueAccountingCodeType: z.string().nullable().nullish(),
		unbilledReceivablesAccountingCode: z.string().nullish(),
		unbilledReceivablesAccountingCodeType: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseListPriceBase18 = z.literal([
	'Per_Billing_Period',
	'Per_Month',
	'Per_Week',
	'Per_Year',
	'Per_Specific_Months',
]);
export const responseTiersItem19 = z
	.object({
		endingUnit: z.number().nullish(),
		price: z.number().nullish(),
		priceFormat: z.string().nullish(),
		startingUnit: z.number().nullish(),
		tier: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricingItem20 = z
	.object({
		currency: z.string().nullish(),
		discountAmount: z.number().nullable().nullish(),
		discountPercentage: z.number().nullable().nullish(),
		includedUnits: z.number().nullable().nullish(),
		overagePrice: z.number().nullable().nullish(),
		price: z.number().nullish(),
		tiers: z.array(responseTiersItem19).nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseProductDiscountApplyDetailsItem21 = z
	.object({
		appliedProductRatePlanChargeId: z.string().nullish(),
		appliedProductRatePlanId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRevRecTriggerCondition22 = z
	.literal([
		'ContractEffectiveDate',
		'ServiceActivationDate',
		'CustomerAcceptanceDate',
		null,
	])
	.nullable();
export const responseUpToPeriodsType23 = z
	.literal(['Billing_Periods', 'Days', 'Weeks', 'Months', 'Years', null])
	.nullable();
export const responseValidityPeriodType24 = z.literal([
	'SUBSCRIPTION_TERM',
	'ANNUAL',
	'SEMI_ANNUAL',
	'QUARTER',
	'MONTH',
]);
export const responseRevRecEndNs25 = z.literal([
	'Charge Period End',
	'Rev Rec Trigger Date',
	'Use NetSuite Rev Rec Template',
]);
export const responseRevRecStartNs26 = z.literal([
	'Charge Period Start',
	'Rev Rec Trigger Date',
	'Use NetSuite Rev Rec Template',
]);
export const responseProductRatePlanChargesItem27 = z.object({
	applyDiscountTo: z.string().nullable().nullish(),
	billingDay: z.string().nullish(),
	billingPeriod: z.string().nullish(),
	billingPeriodAlignment: z.string().nullish(),
	billingTiming: z.string().nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	chargeModelConfigurations: z.record(z.string(), z.json()).nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	defaultQuantity: z.number().nullable().nullish(),
	deliverySchedule: responseDeliverySchedule16.nullish(),
	discountClass: z.string().nullable().nullish(),
	discountLevel: z.string().nullable().nullish(),
	drawdownRate: z.number().nullish(),
	drawdownUom: z.string().nullish(),
	endDateCondition: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	financeInformation: responseFinanceInformation17.nullish(),
	formula: z.string().nullish(),
	id: z.string().min(1),
	isAllocationEligible: z.boolean().nullish(),
	isPrepaid: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	isStackedDiscount: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	listPriceBase: responseListPriceBase18.nullish(),
	maxQuantity: z.string().nullish(),
	minQuantity: z.string().nullish(),
	model: z.string().nullish(),
	name: z.string().nullish(),
	numberOfPeriods: z.int().nullable().nullish(),
	overageCalculationOption: z.string().nullable().nullish(),
	overageUnusedUnitsCreditOption: z.string().nullable().nullish(),
	prepaidOperationType: z
		.literal(['topup', 'drawdown', null])
		.nullable()
		.nullish(),
	prepaidQuantity: z.number().nullable().nullish(),
	prepaidTotalQuantity: z.number().nullable().nullish(),
	prepaidUom: z.string().nullable().nullish(),
	prepayPeriods: z.int().nullable().nullish(),
	priceChangeOption: z.string().nullable().nullish(),
	priceIncreasePercentage: z.string().nullable().nullish(),
	pricing: z.array(responsePricingItem20).nullish(),
	pricingSummary: z.array(z.string()).nullish(),
	productChargeDefinitions: z.string().nullish(),
	productDiscountApplyDetails: z
		.array(responseProductDiscountApplyDetailsItem21)
		.nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	ratingGroup: z.string().nullable().nullish(),
	revRecCode: z.string().nullable().nullish(),
	revRecTriggerCondition: responseRevRecTriggerCondition22.nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.number().nullish(),
	smoothingModel: z.string().nullable().nullish(),
	specificBillingPeriod: z.int().nullable().nullish(),
	specificListPriceBase: z.int().nullable().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.nullish(),
	taxable: z.boolean().nullish(),
	triggerEvent: z.string().nullish(),
	type: z.string().nullish(),
	uom: z.string().nullable().nullish(),
	upToPeriods: z.int().nullable().nullish(),
	upToPeriodsType: responseUpToPeriodsType23.nullish(),
	usageRecordRatingOption: z.string().nullable().nullish(),
	useDiscountSpecificAccountingCode: z.boolean().nullable().nullish(),
	useTenantDefaultForPriceChange: z.boolean().nullable().nullish(),
	validityPeriodType: responseValidityPeriodType24.nullish(),
	Class__NS: z.string().nullish(),
	DeferredRevAccount__NS: z.string().nullish(),
	Department__NS: z.string().nullish(),
	IncludeChildren__NS: z.literal(['Yes', 'No']).nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	ItemType__NS: z.literal(['Inventory', 'Non Inventory', 'Service']).nullish(),
	Location__NS: z.string().nullish(),
	RecognizedRevAccount__NS: z.string().nullish(),
	RevRecEnd__NS: responseRevRecEndNs25.nullish(),
	RevRecStart__NS: responseRevRecStartNs26.nullish(),
	RevRecTemplateType__NS: z.string().nullish(),
	Subsidiary__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const responseProductRatePlansItem28 = z.object({
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	grade: z.number().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	productRatePlanCharges: z
		.array(responseProductRatePlanChargesItem27)
		.nullish(),
	productRatePlanNumber: z.string().nullish(),
	status: z.literal(['Active', 'Expired', 'NotStarted']).nullish(),
	BillingPeriod__NS: z
		.literal(['Monthly', 'Quarterly', 'Annual', 'Semi-Annual'])
		.nullish(),
	Class__NS: z.string().nullish(),
	Department__NS: z.string().nullish(),
	IncludeChildren__NS: z.literal(['Yes', 'No']).nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	ItemType__NS: z.literal(['Inventory', 'Non Inventory', 'Service']).nullish(),
	Location__NS: z.string().nullish(),
	MultiCurrencyPrice__NS: z.string().nullish(),
	Price__NS: z.string().nullish(),
	Subsidiary__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const responseGetProductRatePlansResult29 = z.object({
	nextPage: z.string().nullish(),
	productRatePlans: z.array(responseProductRatePlansItem28).nullish(),
	success: z.boolean(),
});
export const args11 = z.strictObject({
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
	'product-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'show-charge-definitions': z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetProductRatePlanResult30 = z.object({
	ExternalIdSourceSystem: z.string().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	externallyManagedPlanIds: z.array(z.string()).nullish(),
	grade: z.number().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	productRatePlanNumber: z.string().nullish(),
	status: z.literal(['Active', 'Expired', 'NotStarted']).nullish(),
	success: z.boolean(),
});
export const args12 = z.strictObject({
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
});
export const responseProductRatePlansItem31 = z.object({
	id: z.string().min(1),
	status: z.literal(['Active', 'Expired', 'NotStarted']).nullish(),
	name: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	effectiveEndDate: z.string().nullish(),
	externalIdSourceSystem: z.string().nullish(),
	externallyManagedPlanIds: z.array(z.string()).nullish(),
	productRatePlanNumber: z.string().nullish(),
	grade: z.number().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
});
export const responseGetProductRatePlansByExternalIdResult32 = z.object({
	productRatePlans: z.array(responseProductRatePlansItem31).nullish(),
	success: z.boolean(),
});
export const inputObjectPostproductRatePlanBody33 = z.strictObject({
	ActiveCurrencies: z.string().optional(),
	Description: z.string().max(500).optional(),
	EffectiveEndDate: z.iso.date().max(29).optional(),
	EffectiveStartDate: z.iso.date().max(29).optional(),
	ExternalIdSourceSystem: z.string().optional(),
	ExternalRatePlanIds: z.string().optional(),
	Grade: z.number().optional(),
	Name: z.string().max(255),
	ProductId: z.string().max(32),
	ProductRatePlanNumber: z.string().max(100).optional(),
	BillingPeriod__NS: z
		.literal(['Monthly', 'Quarterly', 'Annual', 'Semi-Annual'])
		.optional(),
	Class__NS: z.string().max(255).optional(),
	Department__NS: z.string().max(255).optional(),
	IncludeChildren__NS: z.literal(['Yes', 'No']).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	ItemType__NS: z.literal(['Inventory', 'Non Inventory', 'Service']).optional(),
	Location__NS: z.string().max(255).optional(),
	MultiCurrencyPrice__NS: z.string().max(255).optional(),
	Price__NS: z.string().max(255).optional(),
	Subsidiary__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const args14 = z.strictObject({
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
	body: inputObjectPostproductRatePlanBody33,
});
export const responseObjectGetproductRatePlanResult34 = z
	.object({
		ActiveCurrencies: z.array(z.string()).nullish(),
		CreatedById: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		Description: z.string().nullish(),
		EffectiveEndDate: z.string().nullish(),
		EffectiveStartDate: z.string().nullish(),
		Grade: z.number().nullish(),
		Id: z.string().nullish(),
		Name: z.string().nullish(),
		ProductId: z.string().nullish(),
		UpdatedById: z.string().nullish(),
		UpdatedDate: z.string().nullish(),
		BillingPeriod__NS: z
			.literal(['Monthly', 'Quarterly', 'Annual', 'Semi-Annual'])
			.nullish(),
		Class__NS: z.string().nullish(),
		Department__NS: z.string().nullish(),
		IncludeChildren__NS: z.literal(['Yes', 'No']).nullish(),
		IntegrationId__NS: z.string().nullish(),
		IntegrationStatus__NS: z.string().nullish(),
		ItemType__NS: z
			.literal(['Inventory', 'Non Inventory', 'Service'])
			.nullish(),
		Location__NS: z.string().nullish(),
		MultiCurrencyPrice__NS: z.string().nullish(),
		Price__NS: z.string().nullish(),
		Subsidiary__NS: z.string().nullish(),
		SyncDate__NS: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputObjectPutproductRatePlanBody35 = z.strictObject({
	ActiveCurrencies: z.array(z.string()).optional(),
	Description: z.string().max(500).optional(),
	EffectiveEndDate: z.iso.date().max(29).optional(),
	EffectiveStartDate: z.iso.date().max(29).optional(),
	ExternalIdSourceSystem: z.string().optional(),
	ExternalRatePlanIds: z.string().optional(),
	Grade: z.number().optional(),
	Name: z.string().max(255).optional(),
	ProductId: z.string().max(32).optional(),
	ProductRatePlanNumber: z.string().max(100).optional(),
	BillingPeriod__NS: z
		.literal(['Monthly', 'Quarterly', 'Annual', 'Semi-Annual'])
		.optional(),
	Class__NS: z.string().max(255).optional(),
	Department__NS: z.string().max(255).optional(),
	IncludeChildren__NS: z.literal(['Yes', 'No']).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	ItemType__NS: z.literal(['Inventory', 'Non Inventory', 'Service']).optional(),
	Location__NS: z.string().max(255).optional(),
	MultiCurrencyPrice__NS: z.string().max(255).optional(),
	Price__NS: z.string().max(255).optional(),
	Subsidiary__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const args16 = z.strictObject({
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
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputObjectPutproductRatePlanBody35,
});
export const inputPostCreateProductRatePlanDefinitionBody36 = z.strictObject({
	productRatePlanChargeId: z.string().optional(),
	productRatePlanChargeNumber: z.string().optional(),
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
});
export const args18 = z.strictObject({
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
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostCreateProductRatePlanDefinitionBody36,
});
export const responseProductRatePlanDefinitionsItem37 = z.object({
	id: z.string().min(1),
	productRatePlanChargeId: z.string().nullish(),
	productRatePlanChargeName: z.string().nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	productRatePlanName: z.string().nullish(),
	productRatePlanNumber: z.string().nullish(),
});
export const responseGetRetrieveProductRatePlanDefinitionsResult38 = z.object({
	productRatePlanDefinitions: z
		.array(responseProductRatePlanDefinitionsItem37)
		.nullish(),
	success: z.boolean(),
});
export const args19 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	charge: z.string().optional(),
	rateplan: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetRetrieveProductRatePlanDefinitionResult39 = z.object({
	id: z.string().min(1),
	productRatePlanChargeId: z.string().nullish(),
	productRatePlanChargeName: z.string().nullish(),
	productRatePlanChargeNumber: z.string().nullable().nullish(),
	productRatePlanId: z.string().nullish(),
	productRatePlanName: z.string().nullish(),
	productRatePlanNumber: z.string().nullish(),
	success: z.boolean(),
});
export const args20 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'product-rateplan-definition-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseApplyDiscountTo40 = z
	.literal([
		'ONETIME',
		'RECURRING',
		'USAGE',
		'ONETIMERECURRING',
		'ONETIMEUSAGE',
		'RECURRINGUSAGE',
		'ONETIMERECURRINGUSAGE',
		null,
	])
	.nullable();
export const responseBillingPeriodAlignment41 = z.literal([
	'AlignToCharge',
	'AlignToSubscriptionStart',
	'AlignToTermStart',
	'AlignToTermEnd',
]);
export const responseDeliverySchedule42 = z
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
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
export const responseEndDateCondition43 = z.literal([
	'Subscription_End',
	'One_Time',
	'Fixed_Period',
	'Specific_End_Date',
]);
export const responseProrationOption44 = z.literal([
	'NoProration',
	'TimeBasedProration',
	'DefaultFromTenantSetting',
	'ChargeFullPeriod',
]);
export const responseRevenueRecognitionTiming45 = z.literal([
	'Upon Billing Document Posting Date',
	'Upon Order Activation Date',
]);
export const responseFinanceInformation46 = z
	.object({
		accountsReceivableAccountingCode: z.string().nullable().nullish(),
		accountsReceivableAccountingCodeType: z.string().nullable().nullish(),
		adjustmentLiabilityAccountingCode: z.string().nullable().nullish(),
		adjustmentLiabilityAccountingCodeType: z.string().nullable().nullish(),
		adjustmentRevenueAccountingCode: z.string().nullable().nullish(),
		adjustmentRevenueAccountingCodeType: z.string().nullable().nullish(),
		contractAssetAccountingCode: z.string().nullable().nullish(),
		contractAssetAccountingCodeType: z.string().nullable().nullish(),
		contractLiabilityAccountingCode: z.string().nullable().nullish(),
		contractLiabilityAccountingCodeType: z.string().nullable().nullish(),
		contractRecognizedRevenueAccountingCode: z.string().nullable().nullish(),
		contractRecognizedRevenueAccountingCodeType: z
			.string()
			.nullable()
			.nullish(),
		deferredRevenueAccountingCode: z.string().nullable().nullish(),
		deferredRevenueAccountingCodeType: z.string().nullable().nullish(),
		recognizedRevenueAccountingCode: z.string().nullable().nullish(),
		recognizedRevenueAccountingCodeType: z.string().nullable().nullish(),
		unbilledReceivablesAccountingCode: z.string().nullable().nullish(),
		unbilledReceivablesAccountingCodeType: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseListPriceBase47 = z.literal([
	'Per_Billing_Period',
	'Per_Month',
	'Per_Week',
	'Per_Year',
]);
export const responseModel48 = z.literal([
	'DiscountFixedAmount',
	'DiscountPercentage',
	'FlatFee',
	'PerUnit',
	'Overage',
	'Tiered',
	'TieredwithOverage',
	'Volume',
	'Delivery',
	'MultiAttributePricing',
	'PreratedPerUnit',
	'PreratedPricing',
	'HighWatermarkVolumePricing',
	'HighWatermarkTieredPricing',
]);
export const responseOverageCalculationOption49 = z
	.literal(['EndOfSmoothingPeriod', 'PerBillingPeriod', null])
	.nullable();
export const responsePriceChangeOption50 = z
	.literal([
		'NoChange',
		'SpecificPercentageValue',
		'UseLatestProductCatalogPricing',
		null,
	])
	.nullable();
export const responsePriceIncreaseOption51 = z.literal([
	'FromTenantPercentageValue',
	'SpecificPercentageValue',
]);
export const responseTiersItemItem52 = z
	.object({
		currency: z.string().nullish(),
		discountAmount: z.number().nullish(),
		discountPercentage: z.number().nullish(),
		endingUnit: z.number().nullish(),
		overagePrice: z.number().nullish(),
		price: z.number().nullish(),
		startingUnit: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricingItem53 = z
	.object({
		currency: z.string().nullish(),
		discountAmount: z.number().nullable().nullish(),
		discountPercentage: z.number().nullable().nullish(),
		includedUnits: z.number().nullable().nullish(),
		overagePrice: z.number().nullable().nullish(),
		price: z.number().nullish(),
		tiers: z.array(z.array(responseTiersItemItem52)).nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRatingGroup54 = z
	.literal([
		'ByBillingPeriod',
		'ByUsageStartDate',
		'ByUsageRecord',
		'ByUsageUpload',
		'ByGroupId',
		null,
	])
	.nullable();
export const responseRevenueRecognitionRuleName55 = z.literal([
	'Recognize upon invoicing',
	'Recognize daily over time',
]);
export const responseTriggerEvent56 = z.literal([
	'ContractEffective',
	'ServiceActivation',
	'CustomerAcceptance',
]);
export const responseGetRetrieveProductRatePlanChargeResult57 = z.object({
	applyDiscountTo: responseApplyDiscountTo40.nullish(),
	billingDay: z.string().nullish(),
	billingPeriod: z.string().nullish(),
	billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
	billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	defaultQuantity: z.number().nullable().nullish(),
	deliverySchedule: responseDeliverySchedule42.nullish(),
	discountClass: z.string().nullable().nullish(),
	discountLevel: z
		.literal(['rateplan', 'subscription', 'account', null])
		.nullable()
		.nullish(),
	endDateCondition: responseEndDateCondition43.nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	productCategory: z.string().nullish(),
	productClass: z.string().nullish(),
	productFamily: z.string().nullish(),
	productLine: z.string().nullish(),
	prorationOption: responseProrationOption44.nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.nullish(),
	numberOfPeriods: z.int().nullable().nullish(),
	financeInformation: responseFinanceInformation46.nullish(),
	id: z.string().min(1),
	isStackedDiscount: z.boolean().nullish(),
	listPriceBase: responseListPriceBase47.nullish(),
	model: responseModel48.nullish(),
	name: z.string().nullish(),
	numberOfPeriod: z.int().nullish(),
	overageCalculationOption: responseOverageCalculationOption49.nullish(),
	overageUnusedUnitsCreditOption: z
		.literal(['NoCredit', 'CreditBySpecificRate', null])
		.nullable()
		.nullish(),
	priceChangeOption: responsePriceChangeOption50.nullish(),
	priceIncreaseOption: responsePriceIncreaseOption51.nullish(),
	priceIncreasePercentage: z.number().nullable().nullish(),
	pricing: z.array(responsePricingItem53).nullish(),
	pricingSummary: z.array(z.string()).nullish(),
	productChargeDefinitions: z.string().nullish(),
	productDiscountApplyDetails: z
		.array(responseProductDiscountApplyDetailsItem21)
		.nullish(),
	productRatePlanChargeNumber: z.string().nullable().nullish(),
	ratingGroup: responseRatingGroup54.nullish(),
	recognizedRevenueAccount: z.string().nullish(),
	revRecCode: z.string().nullable().nullish(),
	revRecTriggerCondition: responseRevRecTriggerCondition22.nullish(),
	revenueRecognitionRuleName: responseRevenueRecognitionRuleName55.nullish(),
	smoothingModel: z
		.literal(['RollingWindow', 'Rollover', null])
		.nullable()
		.nullish(),
	specificBillingPeriod: z.number().nullable().nullish(),
	specificListPriceBase: z.int().nullable().nullish(),
	success: z.boolean(),
	taxCode: z.string().nullish(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.nullish(),
	taxable: z.boolean().nullish(),
	triggerEvent: responseTriggerEvent56.nullish(),
	type: z.literal(['OneTime', 'Recurring', 'Usage']).nullish(),
	uom: z.string().nullable().nullish(),
	upToPeriods: z.number().nullable().nullish(),
	upToPeriodsType: responseUpToPeriodsType23.nullish(),
	usageRecordRatingOption: z
		.literal(['EndOfBillingPeriod', 'OnDemand', null])
		.nullable()
		.nullish(),
	useDiscountSpecificAccountingCode: z.boolean().nullable().nullish(),
	useTenantDefaultForPriceChange: z.boolean().nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	isPrepaid: z.boolean().nullish(),
	prepaidOperationType: z
		.literal(['topup', 'drawdown', null])
		.nullable()
		.nullish(),
	prepaidQuantity: z.number().nullable().nullish(),
	prepaidTotalQuantity: z.number().nullable().nullish(),
	prepaidUom: z.string().nullable().nullish(),
	validityPeriodType: responseValidityPeriodType24.nullish(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd'])
		.nullable()
		.nullish(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.nullable()
		.nullish(),
	specificValidityPeriodLength: z.int().nullable().nullish(),
	drawdownRate: z.number().nullable().nullish(),
	drawdownUom: z.string().nullable().nullish(),
	drawdownPriority: z.int().nullable().nullish(),
	fundSupportAccountHierarchy: z.boolean().nullable().nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	isRollover: z.boolean().nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.number().nullish(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.nullable()
		.nullish(),
	rolloverFundPriority: z.int().nullable().nullish(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm'])
		.nullable()
		.nullish(),
	formula: z.string().nullish(),
});
export const args22 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'product-rate-plan-charge-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'show-charge-definitions': z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputApplyDiscountTo58 = z.literal([
	'ONETIME (1)',
	'RECURRING (2)',
	'USAGE (4)',
	'ONETIMERECURRING (3)',
	'ONETIMEUSAGE (5)',
	'RECURRINGUSAGE (6)',
	'ONETIMERECURRINGUSAGE (7)',
]);
export const inputBillCycleType59 = z.literal([
	'DefaultFromCustomer',
	'SpecificDayofMonth',
	'SubscriptionStartDay',
	'ChargeTriggerDay',
	'SpecificDayofWeek',
	'TermStartDay',
	'TermEndDay',
]);
export const inputBillingPeriod60 = z.literal([
	'Month',
	'Quarter',
	'Annual',
	'Semi-Annual',
	'Specific Months',
	'Subscription Term',
	'Week',
	'Specific Weeks',
	'Specific Days',
]);
export const inputChargeModel61 = z.literal([
	'Discount-Fixed Amount',
	'Discount-Percentage',
	'Flat Fee Pricing',
	'Per Unit Pricing',
	'Overage Pricing',
	'Tiered Pricing',
	'Tiered with Overage Pricing',
	'Volume Pricing',
	'Delivery Pricing',
	'MultiAttributePricing',
	'PreratedPerUnit',
	'PreratedPricing',
	'HighWatermarkVolumePricing',
	'HighWatermarkTieredPricing',
]);
export const inputChargeModelConfiguration62 = z.strictObject({
	ConfigurationItem: z
		.array(z.strictObject({ Key: z.string(), Value: z.string() }))
		.optional(),
});
export const inputDeliverySchedule63 = z.strictObject({
	frequency: z.literal(['Weekly']).optional(),
	friday: z.boolean().optional(),
	monday: z.boolean().optional(),
	saturday: z.boolean().optional(),
	sunday: z.boolean().optional(),
	thursday: z.boolean().optional(),
	tuesday: z.boolean().optional(),
	wendesday: z.boolean().optional(),
});
export const inputListPriceBase64 = z.literal([
	'Per Billing Period',
	'Per Month',
	'Per Week',
	'Per Year',
	'Per Specific Months',
]);
export const inputPriceChangeOption65 = z.literal([
	'NoChange',
	'SpecificPercentageValue',
	'UseLatestProductCatalogPricing',
]);
export const inputProductRatePlanChargeTierItem66 = z.strictObject({
	Currency: z.string().optional(),
	DiscountAmount: z.number().optional(),
	DiscountPercentage: z.number().optional(),
	EndingUnit: z.number().optional(),
	IsOveragePrice: z.boolean().optional(),
	Price: z.number().optional(),
	PriceFormat: z.literal(['Flat Fee', 'Per Unit']).optional(),
	StartingUnit: z.number().optional(),
});
export const inputProductRatePlanChargeTierData67 = z.strictObject({
	ProductRatePlanChargeTier: z
		.array(inputProductRatePlanChargeTierItem66)
		.optional(),
});
export const inputUpToPeriodsType68 = z
	.literal(['Billing Periods', 'Days', 'Weeks', 'Months', 'Years', null])
	.nullable();
export const inputValidityPeriodType69 = z.literal([
	'SUBSCRIPTION_TERM',
	'ANNUAL',
	'SEMI_ANNUAL',
	'QUARTER',
	'MONTH',
	'SPECIFIC_DAYS',
	'SPECIFIC_WEEKS',
	'SPECIFIC_MONTHS',
]);
export const inputWeeklyBillCycleDay70 = z.literal([
	'Sunday',
	'Monday',
	'Tuesday',
	'Wednesday',
	'Thursday',
	'Friday',
	'Saturday',
]);
export const inputObjectPostproductRatePlanChargeBody71 = z.strictObject({
	AccountingCode: z.string().max(100).optional(),
	ApplyDiscountTo: inputApplyDiscountTo58.optional(),
	BillCycleDay: z.int().optional(),
	BillCycleType: inputBillCycleType59,
	BillingPeriod: inputBillingPeriod60,
	BillingPeriodAlignment: responseBillingPeriodAlignment41.optional(),
	BillingTiming: z.literal(['In Advance', 'In Arrears']).optional(),
	ChargeFunction: responseChargeFunction15.optional(),
	PrepaymentUnitType: z.literal(['UNIT', 'CURRENCY']).optional(),
	DrawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).optional(),
	ValidityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd'])
		.optional(),
	ValidityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.optional(),
	SpecificValidityPeriodLength: z.int().optional(),
	RolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.optional(),
	RolloverFundPriority: z.int().optional(),
	RolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm'])
		.optional(),
	FundSupportAccountHierarchy: z.boolean().optional(),
	DrawdownPriority: z.int().optional(),
	ChargeModel: inputChargeModel61,
	ChargeModelConfiguration: inputChargeModelConfiguration62.optional(),
	ChargeType: z.literal(['OneTime', 'Recurring', 'Usage']),
	CreditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.optional(),
	DefaultQuantity: z.number().optional(),
	DeferredRevenueAccount: z.string().max(100).optional(),
	DeliverySchedule: inputDeliverySchedule63.optional(),
	Description: z.string().max(500).optional(),
	DiscountLevel: z.literal(['rateplan', 'subscription', 'account']).optional(),
	DrawdownRate: z.number().optional(),
	DrawdownUom: z.string().optional(),
	EndDateCondition: z.literal(['SubscriptionEnd', 'FixedPeriod']).optional(),
	ExcludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	ExcludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	IncludedUnits: z.number().optional(),
	IsAllocationEligible: z.boolean().optional(),
	IsPrepaid: z.boolean().optional(),
	IsRollover: z.boolean().optional(),
	IsStackedDiscount: z.boolean().optional(),
	IsUnbilled: z.boolean().optional(),
	LegacyRevenueReporting: z.boolean().optional(),
	ListPriceBase: inputListPriceBase64.optional(),
	MaxQuantity: z.number().optional(),
	MinQuantity: z.number().optional(),
	Name: z.string().max(100),
	NumberOfPeriod: z.int().optional(),
	OverageCalculationOption: z
		.literal(['EndOfSmoothingPeriod', 'PerBillingPeriod'])
		.optional(),
	OverageUnusedUnitsCreditOption: z
		.literal(['NoCredit', 'CreditBySpecificRate', null])
		.nullable()
		.optional(),
	PrepaidOperationType: z.literal(['topup', 'drawdown']).optional(),
	PrepaidQuantity: z.number().optional(),
	PrepaidTotalQuantity: z.number().optional(),
	PrepaidUom: z.string().optional(),
	PriceChangeOption: inputPriceChangeOption65.optional(),
	PriceIncreaseOption: responsePriceIncreaseOption51.optional(),
	PriceIncreasePercentage: z.number().nullable().optional(),
	ProductCategory: z.string().optional(),
	ProductClass: z.string().optional(),
	ProductFamily: z.string().optional(),
	ProductLine: z.string().optional(),
	ReflectDiscountInNetAmount: z.boolean().optional(),
	RevenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	RevenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	ProductRatePlanChargeNumber: z.string().max(100).optional(),
	ProductRatePlanChargeTierData: inputProductRatePlanChargeTierData67,
	ProductRatePlanId: z.string().max(32),
	ProrationOption: responseProrationOption44.optional(),
	RatingGroup: responseRatingGroup54.optional(),
	RecognizedRevenueAccount: z.string().max(100).optional(),
	RevRecCode: z.string().max(70).nullable().optional(),
	RevRecTriggerCondition: responseRevRecTriggerCondition22.optional(),
	RevenueRecognitionRuleName: responseRevenueRecognitionRuleName55.optional(),
	RolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).optional(),
	RolloverPeriods: z.number().optional(),
	SmoothingModel: z
		.literal(['RollingWindow', 'Rollover', null])
		.nullable()
		.optional(),
	SpecificBillingPeriod: z.int().nullable().optional(),
	SpecificListPriceBase: z.int().min(1).max(120).nullable().optional(),
	TaxCode: z.string().max(64).optional(),
	TaxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.optional(),
	Taxable: z.boolean().optional(),
	TriggerEvent: responseTriggerEvent56,
	UOM: z.string().max(25).nullable().optional(),
	UpToPeriods: z.int().nullable().optional(),
	UpToPeriodsType: inputUpToPeriodsType68.optional(),
	UsageRecordRatingOption: z
		.literal(['EndOfBillingPeriod', 'OnDemand', null])
		.nullable()
		.optional(),
	UseDiscountSpecificAccountingCode: z.boolean().nullable(),
	UseTenantDefaultForPriceChange: z.boolean().optional(),
	ValidityPeriodType: inputValidityPeriodType69.optional(),
	WeeklyBillCycleDay: inputWeeklyBillCycleDay70.optional(),
	ApplyToBillingPeriodPartially: z.boolean().optional(),
	RolloverPeriodLength: z.int().optional(),
	Formula: z.string().optional(),
	Class__NS: z.string().max(255).optional(),
	DeferredRevAccount__NS: z.string().max(255).optional(),
	Department__NS: z.string().max(255).optional(),
	IncludeChildren__NS: z.literal(['Yes', 'No']).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	ItemType__NS: z.literal(['Inventory', 'Non Inventory', 'Service']).optional(),
	Location__NS: z.string().max(255).optional(),
	RecognizedRevAccount__NS: z.string().max(255).optional(),
	RevRecEnd__NS: responseRevRecEndNs25.optional(),
	RevRecStart__NS: responseRevRecStartNs26.optional(),
	RevRecTemplateType__NS: z.string().max(255).optional(),
	Subsidiary__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const args23 = z.strictObject({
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
	body: inputObjectPostproductRatePlanChargeBody71,
});
export const responseApplyDiscountTo72 = z.literal([
	'ONETIME',
	'RECURRING',
	'USAGE',
	'ONETIMERECURRING',
	'ONETIMEUSAGE',
	'RECURRINGUSAGE',
	'ONETIMERECURRINGUSAGE',
]);
export const responseObjectGetproductRatePlanChargeResult73 = z
	.object({
		AccountingCode: z.string().nullish(),
		ApplyDiscountTo: responseApplyDiscountTo72.nullish(),
		BillCycleDay: z.int().nullish(),
		BillCycleType: inputBillCycleType59.nullish(),
		BillingPeriod: inputBillingPeriod60.nullish(),
		BillingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
		BillingTiming: z.literal(['In Advance', 'In Arrears']).nullish(),
		ChargeFunction: responseChargeFunction15.nullish(),
		PrepaymentUnitType: z.literal(['UNIT', 'CURRENCY']).nullish(),
		DrawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).nullish(),
		ValidityPeriodAlignment: z
			.literal(['ChargeStart', 'TermStart', 'TermEnd'])
			.nullable()
			.nullish(),
		ValidityPeriodProrationOption: z
			.literal(['ProrateUnits', 'NoProrate'])
			.nullable()
			.nullish(),
		SpecificValidityPeriodLength: z.int().nullable().nullish(),
		RolloverPeriodType: z
			.literal(['Day', 'Month', 'Quarter', 'Annual'])
			.nullable()
			.nullish(),
		RolloverFundPriority: z.int().nullable().nullish(),
		RolloverEndDateType: z
			.literal(['ChargeEndDate', 'SubscriptionTerm'])
			.nullable()
			.nullish(),
		FundSupportAccountHierarchy: z.boolean().nullable().nullish(),
		DrawdownPriority: z.int().nullable().nullish(),
		ChargeModel: inputChargeModel61.nullish(),
		ChargeType: z.literal(['OneTime', 'Recurring', 'Usage']).nullish(),
		CreatedById: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		DefaultQuantity: z.number().nullish(),
		DeferredRevenueAccount: z.string().nullish(),
		Description: z.string().nullish(),
		DiscountLevel: z.literal(['rateplan', 'subscription', 'account']).nullish(),
		EndDateCondition: z.literal(['SubscriptionEnd', 'FixedPeriod']).nullish(),
		ExcludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
		ExcludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
		Id: z.string().nullish(),
		IncludedUnits: z.number().nullish(),
		LegacyRevenueReporting: z.boolean().nullish(),
		ListPriceBase: inputListPriceBase64.nullish(),
		MaxQuantity: z.number().nullish(),
		MinQuantity: z.number().nullish(),
		Name: z.string().nullish(),
		NumberOfPeriod: z.int().nullish(),
		OverageCalculationOption: responseOverageCalculationOption49.nullish(),
		OverageUnusedUnitsCreditOption: z
			.literal(['NoCredit', 'CreditBySpecificRate', null])
			.nullable()
			.nullish(),
		PriceChangeOption: responsePriceChangeOption50.nullish(),
		PriceIncreasePercentage: z.number().nullable().nullish(),
		ProductRatePlanId: z.string().nullish(),
		ProrationOption: responseProrationOption44.nullish(),
		RatingGroup: responseRatingGroup54.nullish(),
		RecognizedRevenueAccount: z.string().nullish(),
		RevRecCode: z.string().nullable().nullish(),
		RevRecTriggerCondition: responseRevRecTriggerCondition22.nullish(),
		RevenueRecognitionRuleName: responseRevenueRecognitionRuleName55.nullish(),
		SmoothingModel: z
			.literal(['RollingWindow', 'Rollover', null])
			.nullable()
			.nullish(),
		SpecificBillingPeriod: z.int().nullable().nullish(),
		SpecificListPriceBase: z.int().nullable().nullish(),
		TaxCode: z.string().nullish(),
		TaxMode: z
			.literal(['TaxExclusive', 'TaxInclusive', null])
			.nullable()
			.nullish(),
		Taxable: z.boolean().nullish(),
		TriggerEvent: responseTriggerEvent56.nullish(),
		UOM: z.string().nullable().nullish(),
		UpToPeriods: z.int().nullable().nullish(),
		UpToPeriodsType: inputUpToPeriodsType68.nullish(),
		UpdatedById: z.string().nullish(),
		UpdatedDate: z.string().nullish(),
		UseDiscountSpecificAccountingCode: z.boolean().nullable().nullish(),
		UseTenantDefaultForPriceChange: z.boolean().nullish(),
		WeeklyBillCycleDay: inputWeeklyBillCycleDay70.nullish(),
		IsAllocationEligible: z.boolean().nullish(),
		IsUnbilled: z.boolean().nullish(),
		ProductCategory: z.string().nullish(),
		ProductClass: z.string().nullish(),
		ProductFamily: z.string().nullish(),
		ProductLine: z.string().nullish(),
		ReflectDiscountInNetAmount: z.boolean().nullish(),
		RevenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
		RevenueAmortizationMethod: z
			.literal(['Immediate', 'Ratable Using Start And End Dates'])
			.nullish(),
		ApplyToBillingPeriodPartially: z.boolean().nullish(),
		Formula: z.string().nullish(),
		Class__NS: z.string().nullish(),
		DeferredRevAccount__NS: z.string().nullish(),
		Department__NS: z.string().nullish(),
		IncludeChildren__NS: z.literal(['Yes', 'No']).nullish(),
		IntegrationId__NS: z.string().nullish(),
		IntegrationStatus__NS: z.string().nullish(),
		ItemType__NS: z
			.literal(['Inventory', 'Non Inventory', 'Service'])
			.nullish(),
		Location__NS: z.string().nullish(),
		RecognizedRevAccount__NS: z.string().nullish(),
		RevRecEnd__NS: responseRevRecEndNs25.nullish(),
		RevRecStart__NS: responseRevRecStartNs26.nullish(),
		RevRecTemplateType__NS: z.string().nullish(),
		Subsidiary__NS: z.string().nullish(),
		SyncDate__NS: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputChargeModel74 = z.literal([
	'Discount-Fixed Amount',
	'Discount-Percentage',
	'Flat Fee Pricing',
	'Per Unit Pricing',
	'Overage Pricing',
	'Tiered Pricing',
	'Tiered with Overage Pricing',
	'Volume Pricing',
	'Delivery Pricing',
	'MultiAttributePricing',
	'PreratedPerUnit',
	'PreratedPricing`',
	'HighWatermarkVolumePricing',
	'HighWatermarkTieredPricing',
]);
export const inputObjectPutproductRatePlanChargeBody75 = z.strictObject({
	AccountingCode: z.string().max(100).optional(),
	ApplyDiscountTo: inputApplyDiscountTo58.optional(),
	BillCycleDay: z.int().optional(),
	BillCycleType: inputBillCycleType59,
	BillingPeriod: inputBillingPeriod60,
	BillingPeriodAlignment: responseBillingPeriodAlignment41.optional(),
	BillingTiming: z.literal(['In Advance', 'In Arrears']).optional(),
	ChargeFunction: responseChargeFunction15.optional(),
	PrepaymentUnitType: z.literal(['UNIT', 'CURRENCY']).optional(),
	DrawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).optional(),
	ValidityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd'])
		.optional(),
	ValidityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.optional(),
	SpecificValidityPeriodLength: z.int().optional(),
	RolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.optional(),
	RolloverFundPriority: z.int().optional(),
	RolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm'])
		.optional(),
	FundSupportAccountHierarchy: z.boolean().optional(),
	DrawdownPriority: z.int().optional(),
	ChargeModel: inputChargeModel74,
	ChargeModelConfiguration: inputChargeModelConfiguration62.optional(),
	CreditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.optional(),
	DefaultQuantity: z.number().optional(),
	DeferredRevenueAccount: z.string().max(100).optional(),
	DeliverySchedule: inputDeliverySchedule63.optional(),
	Description: z.string().max(500).optional(),
	DiscountLevel: z.literal(['rateplan', 'subscription', 'account']).optional(),
	DrawdownRate: z.number().optional(),
	DrawdownUom: z.string().optional(),
	EndDateCondition: z.literal(['SubscriptionEnd', 'FixedPeriod']).optional(),
	ExcludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	ExcludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	IncludedUnits: z.number().optional(),
	IsAllocationEligible: z.boolean().optional(),
	IsPrepaid: z.boolean().optional(),
	IsRollover: z.boolean().optional(),
	IsStackedDiscount: z.boolean().optional(),
	IsUnbilled: z.boolean().optional(),
	LegacyRevenueReporting: z.boolean().optional(),
	ListPriceBase: inputListPriceBase64.optional(),
	MaxQuantity: z.number().optional(),
	MinQuantity: z.number().optional(),
	Name: z.string().max(100).optional(),
	NumberOfPeriod: z.int().optional(),
	OverageCalculationOption: responseOverageCalculationOption49.optional(),
	OverageUnusedUnitsCreditOption: z
		.literal(['NoCredit', 'CreditBySpecificRate', null])
		.nullable()
		.optional(),
	PrepaidQuantity: z.number().optional(),
	PrepaidUom: z.string().optional(),
	PriceChangeOption: responsePriceChangeOption50.optional(),
	PriceIncreaseOption: responsePriceIncreaseOption51.optional(),
	PriceIncreasePercentage: z.number().nullable().optional(),
	ProductCategory: z.string().optional(),
	ProductClass: z.string().optional(),
	ProductFamily: z.string().optional(),
	ProductLine: z.string().optional(),
	ProrationOption: responseProrationOption44.optional(),
	RevenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	RevenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	ProductRatePlanChargeNumber: z.string().max(100).optional(),
	ProductRatePlanChargeTierData: inputProductRatePlanChargeTierData67,
	ProductRatePlanId: z.string().max(32),
	RatingGroup: responseRatingGroup54.optional(),
	RecognizedRevenueAccount: z.string().max(100).optional(),
	RevRecCode: z.string().max(70).nullable().optional(),
	RevRecTriggerCondition: responseRevRecTriggerCondition22.optional(),
	RevenueRecognitionRuleName: responseRevenueRecognitionRuleName55.optional(),
	RolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).optional(),
	RolloverPeriods: z.number().optional(),
	SmoothingModel: z
		.literal(['RollingWindow', 'Rollover', null])
		.nullable()
		.optional(),
	SpecificBillingPeriod: z.int().nullable().optional(),
	SpecificListPriceBase: z.int().min(1).max(200).nullable().optional(),
	TaxCode: z.string().max(64).optional(),
	TaxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.optional(),
	Taxable: z.boolean().optional(),
	TriggerEvent: responseTriggerEvent56,
	UOM: z.string().max(25).nullable().optional(),
	UpToPeriods: z.int().nullable().optional(),
	UpToPeriodsType: inputUpToPeriodsType68.optional(),
	UsageRecordRatingOption: z
		.literal(['EndOfBillingPeriod', 'OnDemand', null])
		.nullable()
		.optional(),
	UseDiscountSpecificAccountingCode: z.boolean().nullable(),
	UseTenantDefaultForPriceChange: z.boolean().optional(),
	ValidityPeriodType: responseValidityPeriodType24.optional(),
	WeeklyBillCycleDay: inputWeeklyBillCycleDay70.optional(),
	ApplyToBillingPeriodPartially: z.boolean().optional(),
	RolloverPeriodLength: z.int().optional(),
	Formula: z.string().optional(),
	Class__NS: z.string().max(255).optional(),
	DeferredRevAccount__NS: z.string().max(255).optional(),
	Department__NS: z.string().max(255).optional(),
	IncludeChildren__NS: z.literal(['Yes', 'No']).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	ItemType__NS: z.literal(['Inventory', 'Non Inventory', 'Service']).optional(),
	Location__NS: z.string().max(255).optional(),
	RecognizedRevAccount__NS: z.string().max(255).optional(),
	RevRecEnd__NS: responseRevRecEndNs25.optional(),
	RevRecStart__NS: responseRevRecStartNs26.optional(),
	RevRecTemplateType__NS: z.string().max(255).optional(),
	Subsidiary__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const args25 = z.strictObject({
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
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputObjectPutproductRatePlanChargeBody75,
});
export const inputChargeModel76 = z.literal([
	'DiscountFixedAmount',
	'DiscountPercentage',
	'FlatFee',
	'PerUnit',
	'Tiered',
	'Volume',
	'Delivery',
]);
export const inputTiersItemItem77 = z.strictObject({
	currency: z.string().optional(),
	endingUnit: z.number().optional(),
	price: z.number().optional(),
	priceFormat: z.literal(['Flat Fee', 'Per Unit']).optional(),
	startingUnit: z.number().optional(),
});
export const inputPricesItem78 = z.strictObject({
	currency: z.string().optional(),
	discountAmount: z.number().optional(),
	discountPercentage: z.number().optional(),
	price: z.number().optional(),
	tiers: z.array(z.array(inputTiersItemItem77)).optional(),
});
export const inputPostCreateProductChargeDefinitionBody79 = z.strictObject({
	billingPeriod: z.string().optional(),
	billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).optional(),
	chargeModel: inputChargeModel76.optional(),
	defaultQuantity: z.number().nullable().optional(),
	effectiveEndDate: z.iso.datetime({ offset: true }).optional(),
	effectiveStartDate: z.iso.datetime({ offset: true }).optional(),
	listPriceBase: responseListPriceBase47.optional(),
	prices: z.array(inputPricesItem78).optional(),
	productRatePlanChargeId: z.string().optional(),
	productRatePlanChargeNumber: z.string().optional(),
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	specificBillingPeriod: z.number().nullable().optional(),
	specificListPriceBase: z.int().min(1).max(200).nullable().optional(),
	taxCode: z.string().max(64).optional(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.optional(),
	taxable: z.boolean().optional(),
	term: z.number().nullable().optional(),
	termPeriodType: z
		.literal(['Month', 'Year', 'Day', 'Week', null])
		.nullable()
		.optional(),
	termType: z.literal(['TERMED', 'EVERGREEN', null]).nullable().optional(),
	uom: z.string().nullable().optional(),
});
export const responsePostCreateProductChargeDefinitionResult80 = z.object({
	chargeDefinitionId: z.string().nullish(),
	chargeDefinitionNumber: z.string().nullish(),
	success: z.boolean(),
});
export const args27 = z.strictObject({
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
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostCreateProductChargeDefinitionBody79,
});
export const responseChargeModel81 = z.literal([
	'DiscountFixedAmount',
	'DiscountPercentage',
	'FlatFee',
	'PerUnit',
	'Overage',
	'Tiered',
	'TieredWithOverage',
	'Volume',
	'Delivery',
	'MultiAttributePricing',
	'PreratedPerUnit',
	'PreratedPricing',
	'HighWatermarkVolumePricing',
	'HighWatermarkTieredPricing',
]);
export const responseFinanceInformation82 = z
	.object({
		accountsReceivableAccountingCode: z.string().nullable().nullish(),
		accountsReceivableAccountingCodeType: z.string().nullable().nullish(),
		adjustmentLiabilityAccountingCode: z.string().nullish(),
		adjustmentLiabilityAccountingCodeType: z.string().nullable().nullish(),
		adjustmentRevenueAccountingCode: z.string().nullish(),
		adjustmentRevenueAccountingCodeType: z.string().nullable().nullish(),
		contractAssetAccountingCode: z.string().nullish(),
		contractAssetAccountingCodeType: z.string().nullish(),
		contractLiabilityAccountingCode: z.string().nullish(),
		contractLiabilityAccountingCodeType: z.string().nullish(),
		contractRecognizedRevenueAccountingCode: z.string().nullish(),
		contractRecognizedRevenueAccountingCodeType: z.string().nullish(),
		deferredRevenueAccountingCode: z.string().nullish(),
		deferredRevenueAccountingCodeType: z.string().nullable().nullish(),
		recognizedRevenueAccountingCode: z.string().nullish(),
		recognizedRevenueAccountingCodeType: z.string().nullable().nullish(),
		unbilledReceivablesAccountingCode: z.string().nullish(),
		unbilledReceivablesAccountingCodeType: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricesItem83 = z
	.object({
		currency: z.string().nullish(),
		discountAmount: z.number().nullish(),
		discountPercentage: z.number().nullish(),
		includedUnits: z.number().nullish(),
		overagePrice: z.number().nullish(),
		price: z.number().nullish(),
		tiers: z.array(z.array(responseTiersItemItem52)).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeDefinitionsItem84 = z
	.object({
		applyDiscountTo: responseApplyDiscountTo40.nullish(),
		billingDay: z.string().nullish(),
		billingPeriod: z.string().nullish(),
		billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
		billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).nullish(),
		chargeModel: responseChargeModel81.nullish(),
		chargeType: z.literal(['OneTime', 'Recurring', 'Usage']).nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		defaultQuantity: z.number().nullable().nullish(),
		deliverySchedule: responseDeliverySchedule42.nullish(),
		discountClass: z.string().nullable().nullish(),
		discountLevel: z
			.literal(['rateplan', 'subscription', 'account', null])
			.nullable()
			.nullish(),
		effectiveEndDate: z.string().nullish(),
		effectiveStartDate: z.string().nullish(),
		endDateCondition: responseEndDateCondition43.nullish(),
		excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
		excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
		isAllocationEligible: z.boolean().nullish(),
		isUnbilled: z.boolean().nullish(),
		productCategory: z.string().nullish(),
		productClass: z.string().nullish(),
		productFamily: z.string().nullish(),
		productLine: z.string().nullish(),
		revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
		revenueAmortizationMethod: z
			.literal(['Immediate', 'Ratable Using Start And End Dates'])
			.nullish(),
		numberOfPeriods: z.int().nullable().nullish(),
		financeInformation: responseFinanceInformation82.nullish(),
		isDefault: z.boolean().nullish(),
		isStackedDiscount: z.boolean().nullish(),
		listPriceBase: responseListPriceBase47.nullish(),
		numberOfPeriod: z.int().nullish(),
		overageCalculationOption: responseOverageCalculationOption49.nullish(),
		overageUnusedUnitsCreditOption: z
			.literal(['NoCredit', 'CreditBySpecificRate', null])
			.nullable()
			.nullish(),
		priceChangeOption: responsePriceChangeOption50.nullish(),
		priceIncreaseOption: responsePriceIncreaseOption51.nullish(),
		priceIncreasePercentage: z.number().nullable().nullish(),
		prices: z.array(responsePricesItem83).nullish(),
		productChargeDefinitionId: z.string().nullish(),
		productChargeDefinitionNumber: z.string().nullish(),
		productDiscountApplyDetails: z
			.array(responseProductDiscountApplyDetailsItem21)
			.nullish(),
		productRatePlanChargeId: z.string().nullish(),
		productRatePlanChargeNumber: z.string().nullable().nullish(),
		productRatePlanId: z.string().nullable().nullish(),
		productRatePlanName: z.string().nullable().nullish(),
		productRatePlanNumber: z.string().nullable().nullish(),
		ratingGroup: responseRatingGroup54.nullish(),
		recognizedRevenueAccount: z.string().nullish(),
		revRecCode: z.string().nullable().nullish(),
		revRecTriggerCondition: responseRevRecTriggerCondition22.nullish(),
		revenueRecognitionRuleName: responseRevenueRecognitionRuleName55.nullish(),
		smoothingModel: z
			.literal(['RollingWindow', 'Rollover', null])
			.nullable()
			.nullish(),
		specificBillingPeriod: z.number().nullable().nullish(),
		specificListPriceBase: z.int().nullable().nullish(),
		taxCode: z.string().nullish(),
		taxMode: z
			.literal(['TaxExclusive', 'TaxInclusive', null])
			.nullable()
			.nullish(),
		taxable: z.boolean().nullish(),
		term: z.number().nullable().nullish(),
		termPeriodType: z
			.literal(['Month', 'Year', 'Day', 'Week', null])
			.nullable()
			.nullish(),
		termType: z.literal(['TERMED', 'EVERGREEN', null]).nullable().nullish(),
		triggerEvent: responseTriggerEvent56.nullish(),
		uom: z.string().nullable().nullish(),
		upToPeriods: z.number().nullable().nullish(),
		upToPeriodsType: responseUpToPeriodsType23.nullish(),
		usageRecordRatingOption: z
			.literal(['EndOfBillingPeriod', 'OnDemand', null])
			.nullable()
			.nullish(),
		useDiscountSpecificAccountingCode: z.boolean().nullable().nullish(),
		useTenantDefaultForPriceChange: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetRetrieveProductChargeDefinitionsResult85 = z.object({
	chargeDefinitions: z.array(responseChargeDefinitionsItem84).nullish(),
	success: z.boolean(),
});
export const args28 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	charge: z.string().optional(),
	rateplan: z.string().optional(),
	'hide-inherited-values': z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPostCreateProductChargeDefinitionBulkBody86 = z.strictObject({
	productChargeDefinitions: z
		.array(inputPostCreateProductChargeDefinitionBody79)
		.optional(),
});
export const responseSummary87 = z
	.object({
		successCount: z.int().nullish(),
		failureCount: z.int().nullish(),
		failures: z.array(z.int()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseResultsItem88 = z.object({
	success: z.boolean(),
	chargeDefinitionId: z.string().nullish(),
	chargeDefinitionNumber: z.string().nullish(),
	processId: z.string().nullish(),
});
export const responsePostCreateProductChargeDefinitionBulkResult89 = z.object({
	summary: responseSummary87.nullish(),
	results: z.array(responseResultsItem88).nullish(),
	success: z.boolean(),
});
export const args29 = z.strictObject({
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
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostCreateProductChargeDefinitionBulkBody86,
});
export const inputProductChargeDefinitionsItem90 = z.strictObject({
	billingPeriod: z.string().optional(),
	billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).optional(),
	chargeModel: inputChargeModel76.optional(),
	defaultQuantity: z.number().optional(),
	listPriceBase: responseListPriceBase47.optional(),
	prices: z.array(inputPricesItem78).optional(),
	productChargeDefinitionKey: z.string().optional(),
	specificBillingPeriod: z.number().nullable().optional(),
	specificListPriceBase: z.int().min(1).max(200).nullable().optional(),
	taxCode: z.string().max(64).optional(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.optional(),
	taxable: z.boolean().optional(),
	term: z.number().nullable().optional(),
	termPeriodType: z
		.literal(['Month', 'Year', 'Day', 'Week', null])
		.nullable()
		.optional(),
	termType: z.literal(['TERMED', 'EVERGREEN', null]).nullable().optional(),
	uom: z.string().nullable().optional(),
});
export const inputPutUpdateProductChargeDefinitionBulkBody91 = z.strictObject({
	productChargeDefinitions: z
		.array(inputProductChargeDefinitionsItem90)
		.optional(),
});
export const args30 = z.strictObject({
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
	body: inputPutUpdateProductChargeDefinitionBulkBody91,
});
export const responseFinanceInformation92 = z
	.object({
		accountsReceivableAccountingCode: z.string().nullable().nullish(),
		accountsReceivableAccountingCodeType: z.string().nullable().nullish(),
		adjustmentLiabilityAccountingCode: z.string().nullish(),
		adjustmentLiabilityAccountingCodeType: z.string().nullish(),
		adjustmentRevenueAccountingCode: z.string().nullish(),
		adjustmentRevenueAccountingCodeType: z.string().nullish(),
		contractAssetAccountingCode: z.string().nullish(),
		contractAssetAccountingCodeType: z.string().nullish(),
		contractLiabilityAccountingCode: z.string().nullish(),
		contractLiabilityAccountingCodeType: z.string().nullish(),
		contractRecognizedRevenueAccountingCode: z.string().nullish(),
		contractRecognizedRevenueAccountingCodeType: z.string().nullish(),
		deferredRevenueAccountingCode: z.string().nullish(),
		deferredRevenueAccountingCodeType: z.string().nullable().nullish(),
		recognizedRevenueAccountingCode: z.string().nullish(),
		recognizedRevenueAccountingCodeType: z.string().nullable().nullish(),
		unbilledReceivablesAccountingCode: z.string().nullish(),
		unbilledReceivablesAccountingCodeType: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetRetrieveProductChargeDefinitionResult93 = z.object({
	applyDiscountTo: responseApplyDiscountTo40.nullish(),
	billingDay: z.string().nullish(),
	billingPeriod: z.string().nullish(),
	billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
	billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).nullish(),
	chargeModel: responseChargeModel81.nullish(),
	chargeType: z.literal(['OneTime', 'Recurring', 'Usage']).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	defaultQuantity: z.number().nullable().nullish(),
	deliverySchedule: responseDeliverySchedule42.nullish(),
	discountClass: z.string().nullable().nullish(),
	discountLevel: z
		.literal(['rateplan', 'subscription', 'account', null])
		.nullable()
		.nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	endDateCondition: responseEndDateCondition43.nullish(),
	financeInformation: responseFinanceInformation92.nullish(),
	isDefault: z.boolean().nullish(),
	isStackedDiscount: z.boolean().nullish(),
	numberOfPeriods: z.int().nullable().nullish(),
	listPriceBase: responseListPriceBase47.nullish(),
	numberOfPeriod: z.int().nullish(),
	overageCalculationOption: responseOverageCalculationOption49.nullish(),
	overageUnusedUnitsCreditOption: z
		.literal(['NoCredit', 'CreditBySpecificRate', null])
		.nullable()
		.nullish(),
	priceChangeOption: responsePriceChangeOption50.nullish(),
	priceIncreaseOption: responsePriceIncreaseOption51.nullish(),
	priceIncreasePercentage: z.number().nullable().nullish(),
	prices: z.array(responsePricesItem83).nullish(),
	productChargeDefinitionId: z.string().nullish(),
	productChargeDefinitionNumber: z.string().nullish(),
	productDiscountApplyDetails: z
		.array(responseProductDiscountApplyDetailsItem21)
		.nullish(),
	productRatePlanChargeId: z.string().nullish(),
	productRatePlanChargeNumber: z.string().nullable().nullish(),
	productRatePlanId: z.string().nullable().nullish(),
	productRatePlanName: z.string().nullable().nullish(),
	productRatePlanNumber: z.string().nullable().nullish(),
	ratingGroup: responseRatingGroup54.nullish(),
	recognizedRevenueAccount: z.string().nullish(),
	revRecCode: z.string().nullable().nullish(),
	revRecTriggerCondition: responseRevRecTriggerCondition22.nullish(),
	revenueRecognitionRuleName: responseRevenueRecognitionRuleName55.nullish(),
	smoothingModel: z
		.literal(['RollingWindow', 'Rollover', null])
		.nullable()
		.nullish(),
	specificBillingPeriod: z.number().nullable().nullish(),
	specificListPriceBase: z.int().nullable().nullish(),
	success: z.boolean(),
	taxCode: z.string().nullish(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.nullish(),
	taxable: z.boolean().nullish(),
	term: z.number().nullable().nullish(),
	termPeriodType: z
		.literal(['Month', 'Year', 'Day', 'Week', null])
		.nullable()
		.nullish(),
	termType: z.literal(['TERMED', 'EVERGREEN', null]).nullable().nullish(),
	triggerEvent: responseTriggerEvent56.nullish(),
	uom: z.string().nullable().nullish(),
	upToPeriods: z.number().nullable().nullish(),
	upToPeriodsType: responseUpToPeriodsType23.nullish(),
	usageRecordRatingOption: z
		.literal(['EndOfBillingPeriod', 'OnDemand', null])
		.nullable()
		.nullish(),
	useDiscountSpecificAccountingCode: z.boolean().nullable().nullish(),
	useTenantDefaultForPriceChange: z.boolean().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	productCategory: z.string().nullish(),
	productClass: z.string().nullish(),
	productFamily: z.string().nullish(),
	productLine: z.string().nullish(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.nullish(),
});
export const args31 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'product-charge-definition-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'hide-inherited-values': z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutUpdateProductChargeDefinitionBody94 = z.strictObject({
	billingPeriod: z.string().optional(),
	billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).optional(),
	chargeModel: inputChargeModel76.optional(),
	defaultQuantity: z.number().nullable().optional(),
	effectiveEndDate: z.iso.datetime({ offset: true }).optional(),
	effectiveStartDate: z.iso.datetime({ offset: true }).optional(),
	listPriceBase: responseListPriceBase47.optional(),
	prices: z.array(inputPricesItem78).optional(),
	specificBillingPeriod: z.number().nullable().optional(),
	specificListPriceBase: z.int().min(1).max(200).nullable().optional(),
	taxCode: z.string().max(64).optional(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.optional(),
	taxable: z.boolean().optional(),
	term: z.number().nullable().optional(),
	termPeriodType: z
		.literal(['Month', 'Year', 'Day', 'Week', null])
		.nullable()
		.optional(),
	termType: z.literal(['TERMED', 'EVERGREEN', null]).nullable().optional(),
	uom: z.string().nullable().optional(),
});
export const args32 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'product-charge-definition-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateProductChargeDefinitionBody94,
});
export const args33 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'product-charge-definition-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseObjectGetproductRatePlanChargeTierResult95 = z
	.object({
		CreatedById: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		Currency: z.string().nullish(),
		EndingUnit: z.number().nullish(),
		Id: z.string().nullish(),
		Price: z.number().nullish(),
		PriceFormat: z.string().nullish(),
		StartingUnit: z.number().nullish(),
		Tier: z.int().nullish(),
		UpdatedById: z.string().nullish(),
		UpdatedDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args34 = z.strictObject({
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
	fields: z.string().optional(),
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputObjectPutproductRatePlanChargeTierBody96 = z.strictObject({
	Price: z.number().optional(),
	PriceFormat: z.literal(['Flat Fee', 'Per Unit']).optional(),
	DiscountPercentage: z.number().min(-100).max(100).optional(),
	DiscountAmount: z.number().optional(),
});
export const args35 = z.strictObject({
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
	body: inputObjectPutproductRatePlanChargeTierBody96,
});
export const inputPutRevProAccountingCodesBody97 = z.strictObject({
	adjustmentLiabilityAccount: z.string().max(100),
	adjustmentRevenueAccount: z.string().max(100),
	contractAssetAccount: z.string().max(100),
	contractLiabilityAccount: z.string().max(100),
	productRatePlanChargeId: z.string(),
	recognizedRevenueAccount: z.string().max(100),
	unbilledReceivablesAccount: z.string().max(100),
});
export const args36 = z.strictObject({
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
	body: inputPutRevProAccountingCodesBody97,
});
export const result36 = z.object({ success: z.boolean() });
export const responseType98 = z.literal([
	'String',
	'Integer',
	'Double',
	'Boolean',
	'Date',
	'Datetime',
]);
export const responseMapping99 = z
	.object({
		object: z.string().nullish(),
		field: z.string().nullish(),
		crmApiName: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseAttributesItem100 = z
	.object({
		name: z.string().nullish(),
		type: responseType98.nullish(),
		mapping: responseMapping99.nullish(),
		applicableValues: z.array(z.string()).nullish(),
		usedValues: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBatchQueryAttributeMetadataForProductRatePlansResultValue101 =
	z
		.object({ attributes: z.array(responseAttributesItem100).nullish() })
		.refine((value: object) => Object.keys(value).length > 0);
export const responseBatchQueryAttributeMetadataForProductRatePlansResult102 =
	z.record(
		z.string(),
		responseBatchQueryAttributeMetadataForProductRatePlansResultValue101,
	);
export const args37 = z.strictObject({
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
	body: z.strictObject({ productRatePlanKeys: z.array(z.string()) }),
});
export const inputKind103 = z
	.array(z.literal(['entitlement_kind', 'billable', 'diagnostic']))
	.min(1);
export const inputFiltersItem104 = z.strictObject({
	property: z.string().optional(),
	operator: z.string().optional(),
	value: z.string().optional(),
	values: z.array(z.string()).optional(),
	case_sensitive: z.boolean().optional(),
});
export const inputComputedPropertiesItem105 = z.strictObject({
	output_key: z.string(),
	expression: z.string(),
	output_type: z.string().optional(),
	uom_id: z.string().optional(),
});
export const inputType106 = z.literal([
	'count',
	'sum',
	'max',
	'min',
	'count_distinct',
	'last_value',
	'percentile',
	'formula',
]);
export const inputAggregation107 = z.strictObject({
	type: inputType106,
	property: z.string().optional(),
	percentile: z.number().optional(),
});
export const inputGroupKeysItem108 = z.strictObject({
	key: z.string(),
	display_name: z.string().optional(),
	roles: z.array(z.string()).optional(),
	cardinality_hint: z.literal(['low', 'high']).optional(),
	position: z.int().optional(),
});
export const inputCreateBillableMetricBody109 = z.strictObject({
	name: z.string(),
	kind: inputKind103,
	event_types: z.array(z.string()).min(1),
	filters: z.array(inputFiltersItem104).optional(),
	computed_properties: z.array(inputComputedPropertiesItem105).optional(),
	aggregation: inputAggregation107,
	group_keys: z.array(inputGroupKeysItem108).optional(),
});
export const responseFiltersItem110 = z
	.object({
		property: z.string().nullish(),
		operator: z.string().nullish(),
		value: z.string().nullish(),
		values: z.array(z.string()).nullish(),
		case_sensitive: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseComputedPropertiesItem111 = z.object({
	output_key: z.string(),
	expression: z.string(),
	output_type: z.string().nullish(),
	uom_id: z.string().nullish(),
});
export const responseAggregation112 = z.object({
	type: inputType106,
	property: z.string().nullish(),
	percentile: z.number().nullish(),
});
export const responseGroupKeysItem113 = z.object({
	key: z.string(),
	display_name: z.string().nullish(),
	roles: z.array(z.string()).nullish(),
	cardinality_hint: z.literal(['low', 'high']).nullish(),
	position: z.int().nullish(),
});
export const responseValue114 = z.object({
	id: z.string().min(1),
	metricNumber: z.string().nullish(),
	name: z.string().nullish(),
	kind: z
		.array(z.literal(['entitlement_kind', 'billable', 'diagnostic']))
		.nullish(),
	event_types: z.array(z.string()).nullish(),
	filters: z.array(responseFiltersItem110).nullish(),
	computed_properties: z.array(responseComputedPropertiesItem111).nullish(),
	aggregation: responseAggregation112.nullish(),
	group_keys: z.array(responseGroupKeysItem113).nullish(),
	status: z.string().nullish(),
});
export const responseCreateBillableMetricResult115 = z
	.object({ value: responseValue114.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args38 = z.strictObject({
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
	body: inputCreateBillableMetricBody109,
});
export const responseGetBillableMetricsResult116 = z
	.object({ data: z.array(responseValue114).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args39 = z.strictObject({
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
	'pagination.page_size': z.int().min(1).optional(),
});
export const args40 = z.strictObject({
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
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputUpdateBillableMetricBody117 = z.strictObject({
	metric_key: z.string().optional(),
	name: z.string().optional(),
	filters: z.array(inputFiltersItem104).optional(),
	computed_properties: z.array(inputComputedPropertiesItem105).optional(),
	group_keys: z.array(inputGroupKeysItem108).optional(),
});
export const args41 = z.strictObject({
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
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBillableMetricBody117,
});
export const result42 = z.object({
	success: z.boolean(),
	id: z.string().min(1),
});
export const inputCreateFeatureBody118 = z.strictObject({
	name: z.string(),
	type: z.literal(['bool', 'enumType', 'numbered', 'unmetered']),
	status: z.literal(['Active', 'Inactive']).optional(),
	values: z.array(z.string()).optional(),
	tags: z.array(z.string()).optional(),
	unitOfMeasure: z.string().optional(),
	unit_of_measure: z.string().optional(),
	default_quantity: z.number().optional(),
	minimum_quantity: z.number().optional(),
	maximum_quantity: z.number().optional(),
	isMetered: z.boolean().optional(),
	isCapped: z.boolean().optional(),
	metricId: z.string().optional(),
});
export const responseValue119 = z.object({
	id: z.string().min(1),
	featureNumber: z.string().nullish(),
	name: z.string().nullish(),
	type: z.literal(['bool', 'enumType', 'numbered', 'unmetered']).nullish(),
	status: z.literal(['Active', 'Inactive']).nullish(),
	values: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	unitOfMeasure: z.string().nullable().nullish(),
	isMetered: z.boolean().nullish(),
	isCapped: z.boolean().nullish(),
	metricId: z.string().nullable().nullish(),
});
export const responseCreateFeatureResult120 = z
	.object({ value: responseValue119.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args43 = z.strictObject({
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
	body: inputCreateFeatureBody118,
});
export const responseGetFeaturesResult121 = z
	.object({ features: z.array(responseValue119).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args44 = z.strictObject({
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
});
export const inputUpdateFeatureBody122 = z.strictObject({
	id: z.string(),
	name: z.string().optional(),
	type: z.literal(['bool', 'enumType', 'numbered', 'unmetered']).optional(),
	values: z.array(z.string()).optional(),
	tags: z.array(z.string()).optional(),
	clear_tags: z.boolean().optional(),
});
export const args45 = z.strictObject({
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
	body: inputUpdateFeatureBody122,
});
export const inputFiltersItem123 = z.strictObject({
	field: z.string(),
	operator: z.string(),
	value: z.string(),
});
export const inputPagination124 = z.strictObject({
	page: z.int().optional(),
	page_size: z.int().optional(),
	pageSize: z.int().optional(),
});
export const inputSearchFeaturesBody125 = z.strictObject({
	filters: z.array(inputFiltersItem123).optional(),
	filter: z.strictObject({ feature_tag: z.string().optional() }).optional(),
	pagination: inputPagination124.optional(),
});
export const args46 = z.strictObject({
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
	body: inputSearchFeaturesBody125,
});
export const inputChargeModel126 = z.literal([
	'flat_fee',
	'per_unit',
	'overage',
	'volume',
	'tiered',
	'tiered_overage',
	'discount_fixed_amount',
	'discount_percentage',
	'custom_charge_model',
	'delivery',
	'minimum_commitment_true_up',
	'calculated',
	'high_water_mark_volume_pricing',
	'high_water_mark_tiered_pricing',
	'multi_attribute_pricing',
	'prerated_pricing',
	'prerated_per_unit',
]);
export const inputEndDateCondition127 = z.literal([
	'end_date_one_time',
	'subscription_end',
	'fixed_period',
	'specific_end_date',
]);
export const inputType128 = z.literal([
	'default_from_customer',
	'specific_day_of_month',
	'subscription_start_day',
	'charge_trigger_day',
	'specific_day_of_week',
	'term_start_day',
	'term_end_day',
]);
export const inputPeriod129 = z.literal([
	'bill_cycle_period_month',
	'bill_cycle_period_quarter',
	'bill_cycle_period_semi_annual',
	'bill_cycle_period_annual',
	'bill_cycle_period_eighteen_months',
	'bill_cycle_period_two_years',
	'bill_cycle_period_three_years',
	'bill_cycle_period_five_years',
	'bill_cycle_period_specific_months',
	'bill_cycle_period_subscription_term',
	'bill_cycle_period_week',
	'bill_cycle_period_specific_weeks',
	'bill_cycle_period_specific_days',
]);
export const inputPeriodAlignment130 = z.literal([
	'align_to_charge',
	'align_to_subscription_start',
	'align_to_term_start',
	'align_to_term_end',
]);
export const inputDayOfWeek131 = z.literal([
	'sunday',
	'monday',
	'tuesday',
	'wednesday',
	'thursday',
	'friday',
	'saturday',
]);
export const inputBillCycle132 = z.strictObject({
	type: inputType128,
	period: inputPeriod129,
	period_alignment: inputPeriodAlignment130,
	timing: z.literal(['in_advance', 'in_arrears']).optional(),
	day_of_month: z.int().min(1).max(31).optional(),
	day_of_week: inputDayOfWeek131.optional(),
});
export const inputListPriceBase133 = z.literal([
	'Per_Billing_Period',
	'Per_Month',
	'Per_Week',
	'Per_Year',
	'Per_Specific_Months',
	'Per_Validity_Period',
]);
export const inputTriggerEvent134 = z.literal([
	'contract_effective',
	'service_activation',
	'customer_acceptance',
	'specific_date',
]);
export const inputCreditOption135 = z.literal([
	'time_based',
	'consumption_based',
	'full_credit_back',
	'credit_option_unspecified',
]);
export const inputValidityPeriod136 = z.literal([
	'subscription_term',
	'annual',
	'semi_annual',
	'quarter',
	'month',
	'specific_days',
	'specific_weeks',
	'specific_months',
]);
export const inputValidityPeriodAlignment137 = z.literal([
	'vp_alignment_charge_start',
	'vp_alignment_term_start',
	'vp_alignment_term_end',
]);
export const inputValidityPeriodProrationOption138 = z.literal([
	'vp_proration_option_prorate_units',
	'vp_proration_option_no_prorate',
]);
export const inputRolloverPeriodType139 = z.literal([
	'rollover_period_type_day',
	'rollover_period_type_month',
	'rollover_period_type_quarter',
	'rollover_period_type_annual',
]);
export const inputRolloverEndDateType140 = z.literal([
	'rollover_end_date_type_charge_end_date',
	'rollover_end_date_type_subscription_term',
]);
export const inputDrawdownScope141 = z.literal([
	'commitment_level_subscription',
	'commitment_level_account',
]);
export const inputPrepayment142 = z.strictObject({
	creditOption: inputCreditOption135.optional(),
	operationType: z.literal(['prepaid_operation_type_topup']).optional(),
	quantity: z.number().optional(),
	rollover: z.boolean().optional(),
	rolloverApply: z.literal(['apply_first', 'apply_last']).optional(),
	rolloverPeriodLength: z.int().optional(),
	rolloverPeriods: z.int().optional(),
	unitOfMeasure: z.string().optional(),
	validityPeriod: inputValidityPeriod136.optional(),
	validityPeriodAlignment: inputValidityPeriodAlignment137.optional(),
	validityPeriodProrationOption:
		inputValidityPeriodProrationOption138.optional(),
	specificValidityPeriodLength: z.int().optional(),
	rolloverPeriodType: inputRolloverPeriodType139.optional(),
	rolloverFundPriority: z.int().optional(),
	rolloverEndDateType: inputRolloverEndDateType140.optional(),
	fundSupportAccountHierarchy: z.boolean().optional(),
	drawdownPriority: z.int().optional(),
	drawdownScope: inputDrawdownScope141.optional(),
});
export const inputDrawdown143 = z.strictObject({
	unitOfMeasure: z.string().optional(),
	conversionRate: z.number().optional(),
});
export const inputAccounting144 = z.strictObject({
	accounting_code: z.string().optional(),
	accounts_receivable_account: z.string().optional(),
	accounts_receivable_account_type: z.string().optional(),
	deferred_revenue_account: z.string().optional(),
	deferred_revenue_accounting_type: z.string().optional(),
	recognized_revenue_account: z.string().max(100).optional(),
	recognized_revenue_account_type: z.string().optional(),
	adjustment_liability_account: z.string().max(100).optional(),
	adjustment_liability_account_type: z.string().optional(),
	adjustment_revenue_account: z.string().max(100).optional(),
	adjustment_revenue_account_type: z.string().optional(),
	contract_asset_account: z.string().max(100).optional(),
	contract_asset_account_type: z.string().optional(),
	contract_liability_account: z.string().max(100).optional(),
	contract_liability_account_type: z.string().optional(),
	contract_recognized_revenue_account: z.string().optional(),
	contract_recognized_revenue_account_type: z.string().optional(),
	unbilled_receivables_account: z.string().max(100).optional(),
	unbilled_receivables_account_type: z.string().optional(),
});
export const inputAttributesItem145 = z.strictObject({
	name: z.string(),
	type: responseType98.optional(),
	mapping: z.strictObject({ object: z.string(), field: z.string() }).optional(),
});
export const inputTiersItem146 = z.strictObject({
	tier: z.string(),
	from: z.number(),
	up_to: z.number().nullable().optional(),
	price_format: z.string(),
	unit_amounts: z.record(z.string(), z.number()).optional(),
	flat_amounts: z.record(z.string(), z.number()).optional(),
	min_amounts: z.record(z.string(), z.number()).optional(),
	max_amounts: z.record(z.string(), z.number()).optional(),
});
export const inputPricing147 = z.strictObject({
	discount_amounts: z.record(z.string(), z.number()),
});
export const inputPricing148 = z.union([
	z.strictObject({ flat_amounts: z.record(z.string(), z.number()) }),
	z.strictObject({ unit_amounts: z.record(z.string(), z.number()) }),
	z.strictObject({ tiers: z.array(inputTiersItem146) }),
	inputPricing147,
	z.strictObject({ discount_percentage: z.number() }),
]);
export const inputOperator149 = z.literal([
	'>',
	'>=',
	'<',
	'<=',
	'==',
	'between',
	'between-inclusive',
]);
export const inputValue150 = z.union([
	z.string(),
	z.number(),
	z.boolean(),
	z.array(z.union([z.string(), z.number()])),
]);
export const inputAttributesItem151 = z.strictObject({
	name: z.string(),
	operator: inputOperator149.optional(),
	value: inputValue150.optional(),
});
export const inputPricing152 = z.union([
	z.strictObject({ flat_amounts: z.record(z.string(), z.number()) }),
	z.strictObject({ unit_amounts: z.record(z.string(), z.number()) }),
	z.strictObject({ tiers: z.array(inputTiersItem146) }),
]);
export const inputRateCardsItem153 = z.strictObject({
	attributes: z.array(inputAttributesItem151).min(1),
	pricing: inputPricing152,
});
export const inputCharge154 = z.strictObject({
	prepaymentUnitType: z.literal(['unit', 'currency']).optional(),
	prepaid: z.boolean().optional(),
	chargeFunction: z.string().optional(),
	charge_model: inputChargeModel126,
	charge_type: z.literal(['one_time', 'recurring', 'usage']),
	name: z.string(),
	unit_of_measure: z.string(),
	default_quantity: z.number().optional(),
	end_date_condition: inputEndDateCondition127.optional(),
	up_to_periods_type: z
		.literal(['billing_periods', 'days', 'weeks', 'months', 'years'])
		.optional(),
	up_to_periods: z.int().optional(),
	bill_cycle: inputBillCycle132,
	list_price_base: inputListPriceBase133.optional(),
	specific_list_price_base: z.number().optional(),
	trigger_event: inputTriggerEvent134,
	product_rate_plan_id: z.string(),
	specificListPriceBase: z.int().min(1).max(120).nullable().optional(),
	prepayment: inputPrepayment142.optional(),
	drawdown: inputDrawdown143.optional(),
	formula: z.string().optional(),
	tax_mode: z
		.literal(['non_taxable', 'tax_exclusive', 'tax_inclusive'])
		.optional(),
	tax_code: z.string().optional(),
	accounting: inputAccounting144.optional(),
	revenue: z.record(z.string(), z.json()).optional(),
	custom_fields: z.record(z.string(), z.json()).optional(),
	attributes: z.array(inputAttributesItem145).optional(),
	pricing: inputPricing148.optional(),
	rate_cards: z.array(inputRateCardsItem153).optional(),
});
export const responseAccounting155 = z
	.object({
		accountingCode: z.string().nullish(),
		accountsReceivableAccount: z.string().nullish(),
		accountsReceivableAccountType: z.string().nullish(),
		adjustmentLiabilityAccount: z.string().nullish(),
		adjustmentLiabilityAccountType: z.string().nullish(),
		adjustmentRevenueAccount: z.string().nullish(),
		adjustmentRevenueAccountType: z.string().nullish(),
		contractAssetAccount: z.string().nullish(),
		contractAssetAccountType: z.string().nullish(),
		contractLiabilityAccount: z.string().nullish(),
		contractLiabilityAccountType: z.string().nullish(),
		contractRecognizedRevenueAccount: z.string().nullish(),
		contractRecognizedRevenueAccountType: z.string().nullish(),
		deferredRevenueAccount: z.string().nullish(),
		deferredRevenueAccountType: z.string().nullish(),
		recognizedRevenueAccount: z.string().nullish(),
		recognizedRevenueAccountType: z.string().nullish(),
		unbilledReceivablesAccount: z.string().nullish(),
		unbilledReceivablesAccountType: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBillCycle156 = z
	.object({
		dayOfMonth: z.int().nullish(),
		period: z.string().nullish(),
		periodAlignment: z.string().nullish(),
		timing: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeFunction157 = z.literal([
	'charge_function_standard',
	'charge_function_prepayment',
	'charge_function_commitment_true_up',
	'charge_function_drawdown',
	'charge_function_credit_commitment',
	'charge_function_drawdown_and_credit_commitment',
]);
export const responseDeliverySchedule158 = z
	.object({
		frequency: z.string().nullish(),
		friday: z.boolean().nullish(),
		monday: z.boolean().nullish(),
		saturday: z.boolean().nullish(),
		sunday: z.boolean().nullish(),
		thursday: z.boolean().nullish(),
		tuesday: z.boolean().nullish(),
		wednesday: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDiscountOptions159 = z
	.object({
		applyDetails: z.array(z.record(z.string(), z.json())).nullish(),
		applyTo: z.array(z.string()).nullish(),
		applyToBillingPeriodPartially: z.boolean().nullish(),
		reflectDiscountInNetAmount: z.boolean().nullish(),
		rollover: z.boolean().nullish(),
		stackedDiscount: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDrawdown160 = z
	.object({
		unitOfMeasure: z.string().nullish(),
		conversionRate: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOverageOptions161 = z
	.object({
		includedUnits: z.number().nullish(),
		unusedUnitsCreditRates: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOperationType162 = z.literal([
	'prepaid_operation_type_unspecified',
	'prepaid_operation_type_topup',
	'prepaid_operation_type_drawdown',
	'prepaid_operation_type_currency_credit',
	'prepaid_operation_type_drawdown_currency',
]);
export const responsePrepayment163 = z
	.object({
		creditOption: inputCreditOption135.nullish(),
		operationType: responseOperationType162.nullish(),
		quantity: z.number().nullish(),
		rollover: z.boolean().nullish(),
		rolloverApply: z.literal(['apply_first', 'apply_last']).nullish(),
		rolloverPeriodLength: z.int().nullish(),
		rolloverPeriods: z.int().nullish(),
		unitOfMeasure: z.string().nullish(),
		validityPeriod: inputValidityPeriod136.nullish(),
		validityPeriodAlignment: inputValidityPeriodAlignment137.nullish(),
		validityPeriodProrationOption:
			inputValidityPeriodProrationOption138.nullish(),
		specificValidityPeriodLength: z.int().nullish(),
		rolloverPeriodType: inputRolloverPeriodType139.nullish(),
		rolloverFundPriority: z.int().nullish(),
		rolloverEndDateType: inputRolloverEndDateType140.nullish(),
		fundSupportAccountHierarchy: z.boolean().nullish(),
		drawdownPriority: z.int().nullish(),
		drawdownScope: inputDrawdownScope141.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricing164 = z
	.object({
		adjustments: z.record(z.string(), z.json()).nullish(),
		discountAmounts: z.record(z.string(), z.number()).nullish(),
		discountPercentages: z.record(z.string(), z.number()).nullish(),
		flatAmounts: z.record(z.string(), z.number()).nullish(),
		maxAmounts: z.record(z.string(), z.number()).nullish(),
		minAmounts: z.record(z.string(), z.number()).nullish(),
		percentages: z.record(z.string(), z.number()).nullish(),
		tiers: z.array(z.record(z.string(), z.json())).nullish(),
		unitAmounts: z.record(z.string(), z.number()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRevenue165 = z
	.object({
		excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
		excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
		legacyReporting: z.boolean().nullish(),
		revenueRecognitionRuleName: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRatingGroup166 = z.literal([
	'by_billing_period',
	'by_usage_start_date',
	'by_usage_record',
	'by_usage_upload',
	'by_group_id',
]);
export const responseCreateProductRatePlanChargeWithDynamicPricingResult167 =
	z.object({
		accounting: responseAccounting155.nullish(),
		attributes: z.array(z.record(z.string(), z.json())).nullish(),
		billCycle: responseBillCycle156.nullish(),
		chargeFunction: responseChargeFunction157.nullish(),
		chargeModel: z.string().nullish(),
		chargeType: z.string().nullish(),
		createdById: z.string().nullish(),
		createdTime: z.string().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		deliverySchedule: responseDeliverySchedule158.nullish(),
		discountOptions: responseDiscountOptions159.nullish(),
		drawdown: responseDrawdown160.nullish(),
		endDateCondition: z.string().nullish(),
		upToPeriodsType: z.string().nullish(),
		upToPeriods: z.int().nullish(),
		extendedPrice: z.record(z.string(), z.json()).nullish(),
		id: z.string().min(1),
		isChargeLevelMinCommit: z.boolean().nullish(),
		isCommitted: z.boolean().nullish(),
		labels: z.record(z.string(), z.json()).nullish(),
		listPriceBase: z.string().nullish(),
		specificListPriceBase: z.int().nullish(),
		mergedRateCards: z.array(z.record(z.string(), z.json())).nullish(),
		name: z.string().nullish(),
		negotiatedRateCards: z.array(z.record(z.string(), z.json())).nullish(),
		netsuite: z.record(z.string(), z.json()).nullish(),
		ocmJsonByCurrency: z.record(z.string(), z.json()).nullish(),
		organizationLabels: z.array(z.string()).nullish(),
		overageOptions: responseOverageOptions161.nullish(),
		prepaid: z.boolean().nullish(),
		prepaymentUnitType: z.literal(['unit', 'currency']).nullish(),
		prepayment: responsePrepayment163.nullish(),
		priceChangeOption: z.string().nullish(),
		pricing: responsePricing164.nullish(),
		pricingSummary: z.array(z.string()).nullish(),
		pricingWaterfalls: z.record(z.string(), z.json()).nullish(),
		productChargeDefinitions: z.array(z.record(z.string(), z.json())).nullish(),
		productRatePlanChargeNumber: z.string().nullish(),
		productRatePlanId: z.string().nullish(),
		prorationOption: z.string().nullish(),
		rateCards: z.array(z.record(z.string(), z.json())).nullish(),
		revenue: responseRevenue165.nullish(),
		taxCode: z.string().nullish(),
		taxMode: z.string().nullish(),
		taxable: z.boolean().nullish(),
		triggerEvent: z.string().nullish(),
		unitOfMeasure: z.string().nullish(),
		updatedById: z.string().nullish(),
		updatedTime: z.string().nullish(),
		useTenantDefaultForPriceChange: z.boolean().nullish(),
		commitmentUnitType: z.literal(['unit', 'currency']).nullish(),
		customFieldId: z.string().nullish(),
		defaultQuantity: z.number().nullish(),
		formula: z.string().nullish(),
		isDimensionalPrice: z.boolean().nullish(),
		maxQuantity: z.number().nullish(),
		minQuantity: z.number().nullish(),
		optional: z.boolean().nullish(),
		optionalDefaultValue: z.boolean().nullish(),
		priceUpsellQuantityStacked: z.boolean().nullish(),
		ratingGroup: responseRatingGroup166.nullish(),
		usageRecordRatingOption: z
			.literal(['end_of_billing_period', 'on_demand'])
			.nullish(),
	});
export const args49 = z.strictObject({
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
	body: z.strictObject({ charge: inputCharge154 }),
});
export const inputTriggerEvent168 = z.literal([
	'contract_effective',
	'service_activation',
	'customer_acceptance',
]);
export const inputBillCycle169 = z.strictObject({
	type: z.string().optional(),
	day_of_month: z.int().optional(),
	day_of_week: z.string().optional(),
	period: z.string().optional(),
	specific_period: z.string().optional(),
	period_alignment: z.string().optional(),
	timing: z.literal(['in_advance', 'in_arrears']).optional(),
});
export const inputRateCardsItem170 = z.strictObject({
	attributes: z.array(inputAttributesItem151).min(1),
	pricing: inputPricing148,
});
export const inputType171 = z.literal([
	'string',
	'integer',
	'double',
	'boolean',
	'date',
	'datetime',
]);
export const inputAttributesItem172 = z.strictObject({
	name: z.string(),
	type: inputType171.optional(),
	mapping: z.strictObject({ object: z.string(), field: z.string() }).optional(),
});
export const inputCharge173 = z.strictObject({
	chargeFunction: responseChargeFunction157.optional(),
	prepaymentUnitType: z.literal(['unit', 'currency']).optional(),
	id: z.string(),
	name: z.string().optional(),
	trigger_event: inputTriggerEvent168.optional(),
	unit_of_measure: z.string().optional(),
	default_quantity: z.number().optional(),
	min_quantity: z.number().optional(),
	max_quantity: z.number().optional(),
	list_price_base: z.string().optional(),
	bill_cycle: inputBillCycle169.optional(),
	pricing: inputPricing148.optional(),
	rate_cards: z.array(inputRateCardsItem170).optional(),
	tax_code: z.string().optional(),
	tax_mode: z.string().optional(),
	price_change_option: z.string().optional(),
	use_tenant_default_for_price_change: z.boolean().optional(),
	delivery_schedule: z.record(z.string(), z.json()).optional(),
	drawdown: inputDrawdown143.optional(),
	prepayment: inputPrepayment142.optional(),
	prepaid: z.boolean().optional(),
	overage_options: z.record(z.string(), z.json()).optional(),
	accounting: inputAccounting144.optional(),
	revenue: z.record(z.string(), z.json()).optional(),
	netsuite: z.record(z.string(), z.json()).optional(),
	custom_fields: z.record(z.string(), z.json()).optional(),
	labels: z.record(z.string(), z.json()).optional(),
	organization_labels: z.array(z.record(z.string(), z.json())).optional(),
	ocm_json_by_currency: z.record(z.string(), z.json()).optional(),
	attributes: z.array(inputAttributesItem172).optional(),
});
export const args50 = z.strictObject({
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
	body: z.strictObject({ charge: inputCharge173 }),
});
export const inputValue174 = z.union([
	z.string(),
	z.number(),
	z.boolean(),
	z.record(z.string(), z.json()),
	z.array(z.json()),
]);
export const inputAttributesItem175 = z.strictObject({
	name: z.string(),
	value: inputValue174.optional(),
	object: z.string().optional(),
	objectKey: z.string().optional(),
});
export const inputRateCardPagination176 = z.strictObject({
	page: z.int().optional(),
	pageSize: z.int().optional(),
});
export const inputRequestsItem177 = z.strictObject({
	productRatePlanChargeKey: z.string(),
	attributes: z.array(inputAttributesItem175).optional(),
	quantity: z.number().optional(),
	cumulativeQuantity: z.number().optional(),
	evaluationLevel: z.literal(['LIST_PRICE', 'EXTENDED_PRICE']).optional(),
	customerReference: z.string().optional(),
	rateCardPagination: inputRateCardPagination176.optional(),
});
export const inputFetchMode178 = z.literal([
	'ALL',
	'METADATA_ONLY',
	'RATE_CARD',
	'PRICING_ONLY',
	'NEGOTIATED_PRICING',
]);
export const inputBatchQueryProductRatePlanChargesWithDynamicPricingBody179 =
	z.strictObject({
		requests: z.array(inputRequestsItem177),
		fetchMode: inputFetchMode178.optional(),
	});
export const responseValuesItem180 = z
	.object({
		value:
			responseCreateProductRatePlanChargeWithDynamicPricingResult167.nullish(),
		error: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBatchQueryProductRatePlanChargesWithDynamicPricingResult181 =
	z
		.object({
			values: z.array(responseValuesItem180).nullish(),
			error: z.record(z.string(), z.json()).nullish(),
		})
		.refine((value: object) => Object.keys(value).length > 0);
export const args51 = z.strictObject({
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
	body: inputBatchQueryProductRatePlanChargesWithDynamicPricingBody179,
});
export const inputExpand182 = z.strictObject({
	productRatePlanCharges: z.boolean().optional(),
});
export const inputQueryProductRatePlanChargeWithDynamicPricingBody183 =
	z.strictObject({
		productRatePlanChargeKey: z.string().optional(),
		productRatePlanKey: z.string().optional(),
		expand: inputExpand182.optional(),
		attributes: z.array(inputAttributesItem175).optional(),
		evaluationLevel: z.literal(['LIST_PRICE', 'EXTENDED_PRICE']).optional(),
		quantity: z.number().optional(),
		cumulativeQuantity: z.number().optional(),
		customerReference: z.string().optional(),
		rateCardPagination: inputRateCardPagination176.optional(),
	});
export const args52 = z.strictObject({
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
	body: inputQueryProductRatePlanChargeWithDynamicPricingBody183,
});
export const inputTiersItem184 = z.strictObject({
	tier: z.string(),
	from: z.number(),
	up_to: z.number().nullable().optional(),
	price_format: z.literal(['price_format_flat_fee', 'price_format_per_unit']),
	unit_amounts: z.record(z.string(), z.number()).optional(),
	flat_amounts: z.record(z.string(), z.number()).optional(),
	min_amounts: z.record(z.string(), z.number()).optional(),
	max_amounts: z.record(z.string(), z.number()).optional(),
});
export const inputPricing185 = z.union([
	z.strictObject({ flat_amounts: z.record(z.string(), z.number()) }),
	z.strictObject({ unit_amounts: z.record(z.string(), z.number()) }),
	z.strictObject({ tiers: z.array(inputTiersItem184) }),
	inputPricing147,
	z.strictObject({ discount_percentage: z.number() }),
]);
export const inputBillCycle186 = z.strictObject({
	type: inputType128,
	period: inputPeriod129,
	period_alignment: inputPeriodAlignment130,
	timing: z.literal(['in_advance', 'in_arrears']).optional(),
	day_of_month: z.int().min(1).max(31).optional(),
	day_of_week: inputDayOfWeek131.optional(),
	specific_period: z.string().optional(),
});
export const inputEndDateCondition187 = z.literal([
	'subscription_end',
	'end_date_one_time',
	'fixed_period',
	'specific_end_date',
]);
export const inputPriceChangeOption188 = z.literal([
	'no_change',
	'specific_percentage_value',
	'use_latest_product_catalog_pricing',
]);
export const inputApplyDetailsItem189 = z.strictObject({
	applied_product_rate_plan_id: z.string().optional(),
	applied_product_rate_plan_charge_id: z.string().optional(),
});
export const inputDiscountOptions190 = z.strictObject({
	discount_class: z.string().optional(),
	stacked_discount: z.boolean().optional(),
	apply_to: z.array(z.literal(['one_time', 'recurring', 'usage'])).optional(),
	discount_level: z
		.literal(['rate_plan', 'subscription', 'account'])
		.optional(),
	apply_to_billing_period_partially: z.boolean().optional(),
	specific_accounting_codes: z.boolean().optional(),
	reflect_discount_in_net_amount: z.boolean().optional(),
	rollover: z.boolean().optional(),
	apply_details: z.array(inputApplyDetailsItem189).optional(),
});
export const inputChargesItem191 = z.strictObject({
	name: z.string(),
	charge_type: z.literal(['one_time', 'recurring', 'usage']),
	charge_model: inputChargeModel126,
	unit_of_measure: z.string().optional(),
	list_price_base: inputListPriceBase133.optional(),
	default_quantity: z.number().optional(),
	min_quantity: z.number().optional(),
	max_quantity: z.number().optional(),
	pricing: inputPricing185.optional(),
	bill_cycle: inputBillCycle186,
	trigger_event: inputTriggerEvent134,
	end_date_condition: inputEndDateCondition187,
	up_to_periods_type: z
		.literal(['billing_periods', 'days', 'weeks', 'months', 'years'])
		.optional(),
	up_to_periods: z.int().optional(),
	overage_options: z
		.strictObject({ number_of_periods: z.number().optional() })
		.optional(),
	price_increase_percentage: z.number().optional(),
	price_change_option: inputPriceChangeOption188.optional(),
	use_tenant_default_for_price_change: z.boolean().optional(),
	discount_options: inputDiscountOptions190.optional(),
	accounting: inputAccounting144.optional(),
});
export const inputPlansItem192 = z.strictObject({
	name: z.string(),
	start_date: z.iso.date(),
	end_date: z.iso.date(),
	active_currencies: z.array(z.string().min(3).max(3)),
	charges: z.array(inputChargesItem191).min(1),
});
export const inputCreateProductBody193 = z.strictObject({
	name: z.string(),
	sku: z.string().optional(),
	product_number: z.string().optional(),
	start_date: z.iso.date(),
	end_date: z.iso.date(),
	category: z.literal(['base', 'add_on', 'other']),
	plans: z.array(inputPlansItem192).min(1),
});
export const responseBillCycle194 = z
	.object({
		type: z.string().nullish(),
		dayOfMonth: z.int().nullish(),
		period: z.string().nullish(),
		periodAlignment: z.string().nullish(),
		timing: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOverageOptions195 = z
	.object({
		includedUnits: z.number().nullish(),
		unusedUnitsCreditRates: z.record(z.string(), z.number()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePrepayment196 = z
	.object({
		rollover: z.boolean().nullish(),
		rolloverApply: z.string().nullish(),
		rolloverPeriodLength: z.int().nullish(),
		rolloverPeriods: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseProductRatePlanChargesItem197 = z.object({
	id: z.string().min(1),
	name: z.string(),
	chargeModel: z.string(),
	chargeType: z.string(),
	chargeFunction: z.string().nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	triggerEvent: z.string().nullish(),
	endDateCondition: z.string().nullish(),
	upToPeriodsType: z.string().nullish(),
	upToPeriods: z.int().nullish(),
	listPriceBase: z.string().nullish(),
	specificListPriceBase: z.number().nullish(),
	billCycle: responseBillCycle194,
	organizationLabels: z.array(z.record(z.string(), z.json())).nullish(),
	accounting: responseAccounting155.nullish(),
	discountOptions: responseDiscountOptions159.nullish(),
	overageOptions: responseOverageOptions195.nullish(),
	prepayment: responsePrepayment196.nullish(),
	prorationOption: z.string().nullish(),
	priceChangeOption: z.string().nullish(),
	taxable: z.boolean().nullish(),
	taxMode: z.string().nullish(),
	prepaid: z.boolean().nullish(),
	isCommitted: z.boolean().nullish(),
	isChargeLevelMinCommit: z.boolean().nullish(),
	useTenantDefaultForPriceChange: z.boolean().nullish(),
	labels: z.record(z.string(), z.json()).nullish(),
	attributes: z.array(z.record(z.string(), z.json())).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	createdById: z.string().nullish(),
	createdTime: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedTime: z.string().nullish(),
	pricing: responsePricing164,
	pricingSummary: z.array(z.string()).nullish(),
	pricingWaterfalls: z.record(z.string(), z.json()).nullish(),
	productChargeDefinitions: z.array(z.record(z.string(), z.json())).nullish(),
	rateCards: z.array(z.record(z.string(), z.json())).nullish(),
	revenue: responseRevenue165.nullish(),
	ocmJsonByCurrency: z.record(z.string(), z.json()).nullish(),
	drawdown: z.record(z.string(), z.json()).nullish(),
	extendedPrice: z.record(z.string(), z.json()).nullish(),
	mergedRateCards: z.array(z.record(z.string(), z.json())).nullish(),
	negotiatedRateCards: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responsePlansItem198 = z.object({
	id: z.string().min(1),
	name: z.string(),
	displayName: z.string().nullish(),
	startDate: z.string(),
	endDate: z.string(),
	state: z.string().nullish(),
	status: z.string().nullish(),
	activeCurrencies: z.array(z.string()),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	createdBy: z.string().nullish(),
	updatedBy: z.string().nullish(),
	productId: z.string().nullish(),
	productRatePlanNumber: z.string().nullish(),
	attributes: z.array(z.record(z.string(), z.json())).nullish(),
	contextFilters: z.array(z.record(z.string(), z.json())).nullish(),
	entitlements: z.array(z.record(z.string(), z.json())).nullish(),
	externalIdSourceSystem: z.string().nullish(),
	externalRateplanId: z.array(z.string()).nullish(),
	netsuite: z.record(z.string(), z.json()).nullable().nullish(),
	organizationLabels: z.array(z.record(z.string(), z.json())).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	productRatePlanCharges: z
		.array(responseProductRatePlanChargesItem197)
		.nullish(),
});
export const responseCreateProductResult199 = z.object({
	id: z.string().min(1),
	name: z.string(),
	category: z.string(),
	productNumber: z.string().nullish(),
	sku: z.string().nullish(),
	startDate: z.string(),
	endDate: z.string(),
	state: z.string(),
	allowFeatureChanges: z.boolean().nullish(),
	features: z.array(z.record(z.string(), z.json())).nullish(),
	legacyFeatures: z.array(z.record(z.string(), z.json())).nullish(),
	contextFilters: z.array(z.record(z.string(), z.json())).nullish(),
	organizationLabels: z.array(z.record(z.string(), z.json())).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	customObjects: z.record(z.string(), z.json()).nullable().nullish(),
	dacTags: z.record(z.string(), z.json()).nullish(),
	netsuite: z.record(z.string(), z.json()).nullable().nullish(),
	createdBy: z.string().nullish(),
	createdTime: z.string().nullish(),
	updatedBy: z.string().nullish(),
	updatedTime: z.string().nullish(),
	plans: z.array(responsePlansItem198).nullish(),
});
export const args53 = z.strictObject({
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
	body: inputCreateProductBody193,
});
export const inputUpdateProductBody200 = z.strictObject({
	id: z.string(),
	name: z.string().optional(),
	category: z.string().optional(),
	custom_fields: z.record(z.string(), z.json()).optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
});
export const responseUpdateProductResult201 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	category: z.string().nullish(),
	productNumber: z.string().nullish(),
	sku: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	state: z.string().nullish(),
	allowFeatureChanges: z.boolean().nullish(),
	features: z.array(z.record(z.string(), z.json())).nullish(),
	legacyFeatures: z.array(z.record(z.string(), z.json())).nullish(),
	contextFilters: z.array(z.record(z.string(), z.json())).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	customObjects: z.record(z.string(), z.json()).nullable().nullish(),
	netsuite: z.record(z.string(), z.json()).nullable().nullish(),
	organizationLabels: z.array(z.string()).nullish(),
	productRatePlans: z.array(z.record(z.string(), z.json())).nullish(),
	createdBy: z.string().nullish(),
	createdTime: z.string().nullish(),
	updatedBy: z.string().nullish(),
	updatedTime: z.string().nullish(),
});
export const args54 = z.strictObject({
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
	body: inputUpdateProductBody200,
});
export const inputBillCycle202 = z.strictObject({
	type: inputType128,
	day_of_month: z.int().min(1).max(31).optional(),
	day_of_week: inputDayOfWeek131.optional(),
	period: inputPeriod129,
	period_alignment: inputPeriodAlignment130,
	timing: z.literal(['in_advance', 'in_arrears']).optional(),
});
export const inputChargesItem203 = z.strictObject({
	name: z.string(),
	charge_model: inputChargeModel126,
	charge_type: z.literal(['one_time', 'recurring', 'usage']),
	unit_of_measure: z.string().optional(),
	list_price_base: inputListPriceBase133.optional(),
	specific_list_price_base: z.number().optional(),
	pricing: inputPricing185,
	bill_cycle: inputBillCycle202,
	end_date_condition: inputEndDateCondition187,
	up_to_periods_type: z
		.literal(['billing_periods', 'days', 'weeks', 'months', 'years'])
		.optional(),
	up_to_periods: z.int().optional(),
	trigger_event: inputTriggerEvent134,
	accounting: inputAccounting144.optional(),
});
export const inputCreatePlanBody204 = z.strictObject({
	product_key: z.string(),
	name: z.string(),
	start_date: z.iso.date(),
	end_date: z.iso.date(),
	active_currencies: z.array(z.string().min(3).max(3)).min(1),
	custom_fields: z.record(z.string(), z.json()).optional(),
	charges: z.array(inputChargesItem203).min(1),
});
export const responsePricing205 = z
	.object({
		flatAmounts: z.record(z.string(), z.number()).nullish(),
		unitAmounts: z.record(z.string(), z.number()).nullish(),
		tiers: z.array(z.record(z.string(), z.json())).nullish(),
		discountAmounts: z.record(z.string(), z.number()).nullish(),
		discountPercentages: z.record(z.string(), z.number()).nullish(),
		minAmounts: z.record(z.string(), z.number()).nullish(),
		maxAmounts: z.record(z.string(), z.number()).nullish(),
		percentages: z.record(z.string(), z.number()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDiscountOptions206 = z
	.object({
		stackedDiscount: z.boolean().nullish(),
		applyToBillingPeriodPartially: z.boolean().nullish(),
		reflectDiscountInNetAmount: z.boolean().nullish(),
		rollover: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseProductRatePlanChargesItem207 = z.object({
	id: z.string().min(1),
	name: z.string(),
	chargeModel: z.string(),
	chargeType: z.string(),
	chargeFunction: z.string().nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	triggerEvent: z.string().nullish(),
	endDateCondition: z.string().nullish(),
	upToPeriodsType: z.string().nullish(),
	upToPeriods: z.number().nullish(),
	listPriceBase: z.string().nullish(),
	specificListPriceBase: z.number().nullish(),
	billCycle: responseBillCycle194,
	accounting: responseAccounting155.nullish(),
	pricing: responsePricing205,
	priceChangeOption: z.string().nullish(),
	prorationOption: z.string().nullish(),
	taxable: z.boolean().nullish(),
	discountOptions: responseDiscountOptions206.nullish(),
	attributes: z.array(z.record(z.string(), z.json())).nullish(),
	createdById: z.string().nullish(),
	createdTime: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedTime: z.string().nullish(),
	labels: z.record(z.string(), z.json()).nullish(),
	mergedRateCards: z.array(z.record(z.string(), z.json())).nullish(),
	negotiatedRateCards: z.array(z.record(z.string(), z.json())).nullish(),
	ocmJsonByCurrency: z.record(z.string(), z.json()).nullish(),
	productChargeDefinitions: z.array(z.record(z.string(), z.json())).nullish(),
	rateCards: z.array(z.record(z.string(), z.json())).nullish(),
	pricingSummary: z.array(z.record(z.string(), z.json())).nullish(),
	pricingWaterfalls: z.record(z.string(), z.json()).nullish(),
	overageOptions: responseOverageOptions195.nullish(),
	prepaid: z.boolean().nullish(),
	prepayment: responsePrepayment196.nullish(),
	isChargeLevelMinCommit: z.boolean().nullish(),
	isCommitted: z.boolean().nullish(),
	useTenantDefaultForPriceChange: z.boolean().nullish(),
	revenue: responseRevenue165.nullish(),
});
export const responseCreatePlanResult208 = z.object({
	id: z.string().min(1),
	name: z.string(),
	displayName: z.string().nullish(),
	state: z.string().nullish(),
	startDate: z.string(),
	endDate: z.string(),
	activeCurrencies: z.array(z.string()),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	createdBy: z.string().nullish(),
	updatedBy: z.string().nullish(),
	productId: z.string().nullish(),
	productRatePlanNumber: z.string().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	attributes: z.array(z.record(z.string(), z.json())).nullish(),
	contextFilters: z.array(z.record(z.string(), z.json())).nullish(),
	entitlements: z.array(z.record(z.string(), z.json())).nullish(),
	externalIdSourceSystem: z.string().nullish(),
	externalRateplanId: z.array(z.string()).nullish(),
	organizationLabels: z.array(z.record(z.string(), z.json())).nullish(),
	netsuite: z.record(z.string(), z.json()).nullable().nullish(),
	productRatePlanCharges: z
		.array(responseProductRatePlanChargesItem207)
		.nullish(),
});
export const args55 = z.strictObject({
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
	body: inputCreatePlanBody204,
});
export const inputUpdateProductRatePlanBody209 = z.strictObject({
	id: z.string(),
	name: z.string().optional(),
	grade: z.int().optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
});
export const responseProductRatePlanChargesItem210 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	chargeType: z.string().nullish(),
	chargeModel: z.string().nullish(),
	listPriceBase: z.string().nullish(),
	triggerEvent: z.string().nullish(),
	billCycle: z.record(z.string(), z.json()).nullish(),
	pricing: z.record(z.string(), z.json()).nullish(),
	prepayment: z.record(z.string(), z.json()).nullish(),
	taxMode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	createdById: z.string().nullish(),
	createdTime: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedTime: z.string().nullish(),
	accounting: z.record(z.string(), z.json()).nullish(),
	attributes: z.array(z.record(z.string(), z.json())).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	deliverySchedule: z.record(z.string(), z.json()).nullish(),
	discountOptions: z.record(z.string(), z.json()).nullish(),
	drawdown: z.record(z.string(), z.json()).nullish(),
	endDateCondition: z.string().nullish(),
	extendedPrice: z.record(z.string(), z.json()).nullish(),
	isChargeLevelMinCommit: z.boolean().nullish(),
	isCommitted: z.boolean().nullish(),
	labels: z.record(z.string(), z.json()).nullish(),
	mergedRateCards: z.array(z.record(z.string(), z.json())).nullish(),
	negotiatedRateCards: z.array(z.record(z.string(), z.json())).nullish(),
	ocmJsonByCurrency: z.record(z.string(), z.json()).nullish(),
	organizationLabels: z.array(z.string()).nullish(),
	overageOptions: z.record(z.string(), z.json()).nullish(),
	prepaid: z.boolean().nullish(),
	priceChangeOption: z.string().nullish(),
	pricingSummary: z.array(z.string()).nullish(),
	pricingWaterfalls: z.record(z.string(), z.json()).nullish(),
	productChargeDefinitions: z.array(z.record(z.string(), z.json())).nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	prorationOption: z.string().nullish(),
	rateCards: z.array(z.record(z.string(), z.json())).nullish(),
	revenue: z.record(z.string(), z.json()).nullish(),
	taxCode: z.string().nullish(),
});
export const responseUpdateProductRatePlanResult211 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	productId: z.string().nullish(),
	productRatePlanNumber: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	state: z.string().nullish(),
	status: z.string().nullish(),
	activeCurrencies: z.array(z.string()).nullish(),
	displayName: z.string().nullish(),
	attributes: z.array(z.record(z.string(), z.json())).nullish(),
	contextFilters: z.array(z.record(z.string(), z.json())).nullish(),
	entitlements: z.array(z.record(z.string(), z.json())).nullish(),
	externalIdSourceSystem: z.string().nullish(),
	externalRateplanId: z.array(z.string()).nullish(),
	netsuite: z.record(z.string(), z.json()).nullish(),
	organizationLabels: z.array(z.string()).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	productRatePlanCharges: z
		.array(responseProductRatePlanChargesItem210)
		.nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	createdBy: z.string().nullish(),
	updatedBy: z.string().nullish(),
});
export const args56 = z.strictObject({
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
	body: inputUpdateProductRatePlanBody209,
});
export const inputOperator212 = z.literal([
	'EQ',
	'NE',
	'IN',
	'LIKE',
	'GT',
	'GTE',
	'LT',
	'LTE',
	'SW',
	'EW',
]);
export const inputFiltersItem213 = z.strictObject({
	field: z.string(),
	operator: inputOperator212,
	value: z.string(),
});
export const inputExpand214 = z.strictObject({
	product_rate_plan_charges: z.boolean().optional(),
});
export const inputQueryCommercePlansListBody215 = z.strictObject({
	filters: z.array(inputFiltersItem213),
	expand: inputExpand214.optional(),
});
export const responseProductRatePlanChargesItem216 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	chargeType: z.string().nullish(),
	chargeModel: z.string().nullish(),
	listPriceBase: z.string().nullish(),
	specificListPriceBase: z.number().nullish(),
	triggerEvent: z.string().nullish(),
	unitOfMeasure: z.string().nullish(),
	defaultQuantity: z.number().nullish(),
	endDateCondition: z.string().nullish(),
	upToPeriodsType: z.string().nullish(),
	upToPeriods: z.number().nullish(),
	billCycle: z.record(z.string(), z.json()).nullish(),
	pricing: z.record(z.string(), z.json()).nullish(),
	pricingSummary: z.array(z.string()).nullish(),
	taxMode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	createdById: z.string().nullish(),
	createdTime: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedTime: z.string().nullish(),
});
export const responseValuesItem217 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	productId: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	state: z.string().nullish(),
	status: z.string().nullish(),
	activeCurrencies: z.array(z.string()).nullish(),
	accounting: responseAccounting155.nullish(),
	productRatePlanNumber: z.string().nullish(),
	productRatePlanCharges: z
		.array(responseProductRatePlanChargesItem216)
		.nullish(),
});
export const responseQueryCommercePlansListResult218 = z
	.object({ values: z.array(responseValuesItem217).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args58 = z.strictObject({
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
	body: inputQueryCommercePlansListBody215,
});
export const inputCreateEntitlementDefinitionBody219 = z.strictObject({
	featureId: z.string().optional(),
	defaultQuantity: z.number().optional(),
	product_rate_plan_id: z.string().optional(),
	feature_number: z.string().optional(),
	featureNumber: z.string().optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
	quantity: z.number().optional(),
	values: z.array(z.string()).optional(),
	chargeSource: z.string().optional(),
	scope: z.string().optional(),
	enforcementMode: z.string().optional(),
	resetPolicy: z.string().optional(),
	alertThresholds: z.string().optional(),
	limitSource: z.string().optional(),
	limitValue: z.number().optional(),
});
export const responseValue220 = z.object({
	id: z.string().min(1),
	entitlementNumber: z.string().nullish(),
	featureId: z.string().nullish(),
	featureNumber: z.string().nullish(),
	feature_number: z.string().nullish(),
	defaultQuantity: z.number().nullable().nullish(),
	quantity: z.number().nullable().nullish(),
	planId: z.string().nullish(),
	productRatePlanChargeId: z.string().nullable().nullish(),
	product_rate_plan_charge_id: z.string().nullable().nullish(),
	chargeSource: z.string().nullish(),
	charge_source: z.string().nullish(),
	scope: z.string().nullish(),
	enforcementMode: z.string().nullish(),
	resetPolicy: z.string().nullish(),
	reset_policy: z.string().nullish(),
	alertThresholds: z.string().nullish(),
	limitSource: z.string().nullish(),
	limit_source: z.string().nullish(),
	limitValue: z.number().nullable().nullish(),
	values: z.array(z.string()).nullish(),
	entitlementBool: z.boolean().nullish(),
	entitlement_bool: z.boolean().nullish(),
});
export const responseCreateEntitlementDefinitionResult221 = z
	.object({ value: responseValue220.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args59 = z.strictObject({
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
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreateEntitlementDefinitionBody219,
});
export const inputUpdateEntitlementDefinitionBody222 = z.strictObject({
	entitlementNumber: z.string().optional(),
	entitlement_number: z.string().optional(),
	productRatePlanChargeId: z.string().optional(),
	chargeSource: z.string().optional(),
	scope: z.string().optional(),
	enforcementMode: z.string().optional(),
	resetPolicy: z.string().optional(),
	alertThresholds: z.string().optional(),
	limitSource: z.string().optional(),
	entitlement_bool: z.boolean().optional(),
});
export const args60 = z.strictObject({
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
	body: inputUpdateEntitlementDefinitionBody222,
});
export const inputExpand223 = z.strictObject({
	productRatePlans: z.boolean().optional(),
	productRatePlanCharges: z.boolean().optional(),
	businessContextFilters: z.boolean().optional(),
});
export const responseProductRatePlanChargesItem224 = z.object({
	id: z.string().min(1),
	productRatePlanChargeNumber: z.string().nullish(),
	name: z.string().nullish(),
	chargeType: z.string().nullish(),
	chargeModel: z.string().nullish(),
	listPriceBase: z.string().nullish(),
	specificListPriceBase: z.int().nullish(),
	triggerEvent: z.string().nullish(),
	endDateCondition: z.string().nullish(),
	upToPeriodsType: z.string().nullish(),
	upToPeriods: z.int().nullish(),
	billCycle: z.record(z.string(), z.json()).nullish(),
	pricing: z.record(z.string(), z.json()).nullish(),
	pricingSummary: z.array(z.string()).nullish(),
	taxMode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	createdById: z.string().nullish(),
	createdTime: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedTime: z.string().nullish(),
});
export const responseProductRatePlansItem225 = z.object({
	id: z.string().min(1),
	createdBy: z.string().nullish(),
	createTime: z.string().nullish(),
	updatedBy: z.string().nullish(),
	updateTime: z.string().nullish(),
	name: z.string().nullish(),
	displayName: z.string().nullish(),
	productId: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	state: z.string().nullish(),
	status: z.string().nullish(),
	activeCurrencies: z.array(z.string()).nullish(),
	productRatePlanNumber: z.string().nullish(),
	productRatePlanCharges: z
		.array(responseProductRatePlanChargesItem224)
		.nullish(),
});
export const responseGetProductByKeyResult226 = z.object({
	allowFeatureChanges: z.boolean().nullish(),
	category: z.string().nullish(),
	contextFilters: z.array(z.record(z.string(), z.json())).nullish(),
	createdBy: z.string().nullish(),
	createdTime: z.string().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	customObjects: z.record(z.string(), z.json()).nullable().nullish(),
	dacTag: z
		.object({ id: z.string().min(1), name: z.string().nullish() })
		.nullish(),
	endDate: z.string().nullish(),
	features: z.array(z.record(z.string(), z.json())).nullish(),
	id: z.string().min(1),
	legacyFeatures: z.array(z.record(z.string(), z.json())).nullish(),
	name: z.string().nullish(),
	netsuite: z.record(z.string(), z.json()).nullable().nullish(),
	organizationLabels: z.array(z.record(z.string(), z.json())).nullish(),
	productNumber: z.string().nullish(),
	productRatePlans: z.array(responseProductRatePlansItem225).nullish(),
	sku: z.string().nullish(),
	startDate: z.string().nullish(),
	state: z.string().nullish(),
	updatedBy: z.string().nullish(),
	updatedTime: z.string().nullish(),
});
export const args62 = z.strictObject({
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
	product_key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ expand: inputExpand223.optional() }).optional(),
});
export const inputAddProductFeatureBody227 = z.strictObject({
	featureId: z.string().optional(),
	feature_number: z.string().optional(),
	featureNumber: z.string().optional(),
	productKey: z.string().optional(),
});
export const responseAddProductFeatureResult228 = z.object({
	value: responseGetProductByKeyResult226.nullish(),
	features: z.array(responseValue119).nullish(),
	id: z.string().min(1),
});
export const args63 = z.strictObject({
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
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputAddProductFeatureBody227,
});
export const inputFiltersItem229 = z.strictObject({
	field: z.literal(['id', 'name', 'product_number', 'category']),
	operator: z.literal(['EQ', 'NE', 'LT', 'GT', 'SW', 'IN', 'EW', 'LIKE']),
	value: z.string(),
});
export const inputExpand230 = z.strictObject({
	product_rate_plans: z.boolean().optional(),
	product_rate_plan_charges: z.boolean().optional(),
});
export const inputPagination231 = z.strictObject({
	page: z.int().min(1).optional(),
	pageSize: z.int().min(1).max(40).optional(),
});
export const inputQueryLegacyProductsBody232 = z.strictObject({
	filters: z.array(inputFiltersItem229).optional(),
	expand: inputExpand230.optional(),
	pagination: inputPagination231.optional(),
});
export const responseMapping233 = z
	.object({ object: z.string().nullish(), field: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseAttributesItem234 = z
	.object({
		name: z.string().nullish(),
		type: z.string().nullish(),
		mapping: responseMapping233.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricingItem235 = z
	.object({
		currency: z.string().nullish(),
		price: z.number().nullish(),
		tiers: z.array(z.record(z.string(), z.json())).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseProductRatePlanChargesItem236 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	model: z.string().nullish(),
	uom: z.string().nullish(),
	billingDay: z.string().nullish(),
	billingPeriod: z.string().nullish(),
	billingPeriodAlignment: z.string().nullish(),
	billingTiming: z.string().nullish(),
	listPriceBase: z.string().nullish(),
	defaultQuantity: z.number().nullish(),
	includedUnits: z.number().nullish(),
	isDimensionalPrice: z.boolean().nullish(),
	triggerEvent: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	attributes: z.array(responseAttributesItem234).nullish(),
	pricing: z.array(responsePricingItem235).nullish(),
	pricingSummary: z.array(z.string()).nullish(),
	pricingWaterfalls: z.record(z.string(), z.json()).nullish(),
	revenue: z.record(z.string(), z.json()).nullish(),
	netsuite: z.record(z.string(), z.json()).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	accounting: z.record(z.string(), z.json()).nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	deliverySchedule: z.record(z.string(), z.json()).nullish(),
	discountRollover: z.boolean().nullish(),
	endDateCondition: z.string().nullish(),
	extendedPrice: z.record(z.string(), z.json()).nullish(),
	isCommitted: z.boolean().nullish(),
	isPrepaid: z.boolean().nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	prepaidOperationType: z.literal(['topup', 'drawdown']).nullish(),
	prepaidQuantity: z.number().nullish(),
	prepaidTotalQuantity: z.number().nullish(),
	prepaidUom: z.string().nullish(),
	validityPeriodType: responseValidityPeriodType24.nullish(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd'])
		.nullish(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.nullish(),
	specificValidityPeriodLength: z.int().nullish(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.nullish(),
	rolloverFundPriority: z.int().nullish(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm'])
		.nullish(),
	fundSupportAccountHierarchy: z.boolean().nullish(),
	drawdownPriority: z.int().nullish(),
	drawdownRate: z.number().nullish(),
	drawdownUom: z.string().nullish(),
	isRollover: z.boolean().nullish(),
	isStackedDiscount: z.boolean().nullish(),
	labels: z.record(z.string(), z.json()).nullish(),
	ocmJsonByCurrency: z.record(z.string(), z.json()).nullish(),
	priceChangeOption: z.string().nullish(),
	productChargeDefinitions: z.array(z.record(z.string(), z.json())).nullish(),
	productDiscountApplyDetails: z
		.array(z.record(z.string(), z.json()))
		.nullish(),
	rateCards: z.array(z.record(z.string(), z.json())).nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	type: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedTime: z.string().nullish(),
	createdById: z.string().nullish(),
	createdTime: z.string().nullish(),
});
export const responseProductRatePlansItem237 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	displayName: z.string().nullish(),
	state: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	effectiveEndDate: z.string().nullish(),
	activeCurrencies: z.array(z.string()).nullish(),
	productId: z.string().nullish(),
	productRatePlanNumber: z.string().nullish(),
	attributes: z.array(z.record(z.string(), z.json())).nullish(),
	contextFilters: z.array(z.record(z.string(), z.json())).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	entitlements: z.array(z.record(z.string(), z.json())).nullish(),
	externalIdSourceSystem: z.string().nullish(),
	externalManagedPlanIds: z.array(z.string()).nullish(),
	netsuite: z.record(z.string(), z.json()).nullish(),
	organizationLabels: z.array(z.string()).nullish(),
	createTime: z.string().nullish(),
	createdBy: z.string().nullish(),
	updateTime: z.string().nullish(),
	updatedBy: z.string().nullish(),
	productRatePlanCharges: z
		.array(responseProductRatePlanChargesItem236)
		.nullish(),
});
export const responseValuesItem238 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	category: z.string().nullish(),
	productNumber: z.string().nullish(),
	sku: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	effectiveEndDate: z.string().nullish(),
	state: z.string().nullish(),
	allowFeatureChanges: z.boolean().nullish(),
	contextFilters: z.array(z.record(z.string(), z.json())).nullish(),
	features: z.array(z.record(z.string(), z.json())).nullish(),
	legacyFeatures: z.array(z.record(z.string(), z.json())).nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	customObjects: z.record(z.string(), z.json()).nullable().nullish(),
	netsuite: z.record(z.string(), z.json()).nullish(),
	organizationLabels: z.array(z.string()).nullish(),
	createdBy: z.string().nullish(),
	createdTime: z.string().nullish(),
	updatedBy: z.string().nullish(),
	updatedTime: z.string().nullish(),
	productRatePlans: z.array(responseProductRatePlansItem237).nullish(),
});
export const responseQueryLegacyProductsResult239 = z
	.object({ values: z.array(responseValuesItem238).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args64 = z.strictObject({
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
	body: inputQueryLegacyProductsBody232,
});
export const responseUpdateTierResult240 = z.object({
	id: z.string().min(1),
	currency: z.string(),
	price: z.number(),
	startingUnit: z.number(),
	endingUnit: z.number(),
	tier: z.string().nullish(),
	isOveragePrice: z.boolean().nullish(),
	priceFormat: z.string().nullish(),
	createdById: z.string().nullish(),
	createdTime: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedTime: z.string().nullish(),
});
export const args65 = z.strictObject({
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
	body: z.strictObject({ id: z.string(), price: z.number() }),
});
export const inputValue241 = z.strictObject({
	string_value: z.string().optional(),
	number_value: z.number().optional(),
	boolean_value: z.boolean().optional(),
});
export const inputFiltersItem242 = z.strictObject({
	field: z.string(),
	operator: z.literal(['EQ', 'NE', 'LT', 'GT', 'SW', 'IN', 'EW', 'LIKE']),
	value: inputValue241,
});
export const inputAttributesItem243 = z.strictObject({
	name: z.string(),
	string_value: z.string().optional(),
	number_value: z.number().optional(),
	boolean_value: z.boolean().optional(),
	date_value: z.iso.date().optional(),
	datetime_value: z.iso.datetime({ offset: true }).optional(),
});
export const inputQueryPurchaseOptionsbyPrpidBody244 = z.strictObject({
	filters: z.array(inputFiltersItem242).optional(),
	expand: inputExpand214.optional(),
	product_rate_plan_charge_key: z.string().optional(),
	attributes: z.array(inputAttributesItem243).optional(),
});
export const responseProduct245 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	productNumber: z.string().nullish(),
	category: z.string().nullish(),
	sku: z.string().nullish(),
	state: z.string().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
});
export const responsePricing246 = z
	.object({
		flatAmounts: z.record(z.string(), z.number()).nullish(),
		minAmounts: z.record(z.string(), z.number()).nullish(),
		maxAmounts: z.record(z.string(), z.number()).nullish(),
		unitAmounts: z.record(z.string(), z.number()).nullish(),
		tiers: z.array(z.record(z.string(), z.json())).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBillCycle247 = z
	.object({
		period: z.string().nullish(),
		periodAlignment: z.string().nullish(),
		timing: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRevenue248 = z
	.object({ revenueRecognitionRuleName: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseProductRatePlanChargesItem249 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	chargeType: z.string().nullish(),
	chargeModel: z.string().nullish(),
	pricing: responsePricing246.nullish(),
	billCycle: responseBillCycle247.nullish(),
	taxMode: z.string().nullish(),
	taxable: z.boolean().nullish(),
	revenue: responseRevenue248.nullish(),
	accounting: responseAccounting155.nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	pricingSummary: z.array(z.string()).nullish(),
	triggerEvent: z.string().nullish(),
	endDateCondition: z.string().nullish(),
	upToPeriodsType: z.string().nullish(),
	upToPeriods: z.int().nullish(),
	listPriceBase: z.string().nullish(),
	specificListPriceBase: z.number().nullish(),
	updatedTime: z.string().nullish(),
	createdTime: z.string().nullish(),
});
export const responseProductRatePlansItem250 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	state: z.string().nullish(),
	productRatePlanNumber: z.string().nullish(),
	productId: z.string().nullish(),
	product: responseProduct245.nullish(),
	productRatePlanCharges: z
		.array(responseProductRatePlanChargesItem249)
		.nullish(),
});
export const responseQueryPurchaseOptionsbyPrpidResult251 = z
	.object({
		error: z.record(z.string(), z.json()).nullable().nullish(),
		productRatePlans: z.array(responseProductRatePlansItem250).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args66 = z.strictObject({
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
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputQueryPurchaseOptionsbyPrpidBody244,
});
export const responseEventsItem252 = z
	.object({
		eventId: z.string().nullish(),
		event_id: z.string().nullish(),
		eventType: z.string().nullish(),
		event_type: z.string().nullish(),
		grantId: z.string().nullish(),
		grant_id: z.string().nullish(),
		accountId: z.string().nullish(),
		account_id: z.string().nullish(),
		featureCode: z.string().nullish(),
		subscriptionId: z.string().nullable().nullish(),
		occurredAt: z.string().nullish(),
		actorKind: z.string().nullish(),
		actorId: z.string().nullish(),
		beforeState: z.record(z.string(), z.json()).nullable().nullish(),
		afterState: z.record(z.string(), z.json()).nullable().nullish(),
		metadata: z.record(z.string(), z.json()).nullable().nullish(),
		updatedOn: z.string().nullish(),
		updatedBy: z.string().nullish(),
		updatedByUsername: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetEntitlementAuditEventsResult253 = z
	.object({
		events: z.array(responseEventsItem252).nullish(),
		items: z.array(responseEventsItem252).nullish(),
		nextPageToken: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args67 = z.strictObject({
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
	accountId: z.string().optional(),
	accountKey: z.string().optional(),
	customer: z.string().optional(),
	customerId: z.string().optional(),
	featureCode: z.string().optional(),
	featureKey: z.string().optional(),
	occurredFrom: z.iso.datetime({ offset: true }).optional(),
	occurredTo: z.iso.datetime({ offset: true }).optional(),
	entitlementKey: z.string().optional(),
	eventType: z.string().optional(),
	grantId: z.string().optional(),
	entitlementNumber: z.string().optional(),
	subscriptionId: z.string().optional(),
	subscriptionKey: z.string().optional(),
	sort: z.string().optional(),
	limit: z.int().min(1).optional(),
	pageToken: z.string().optional(),
});
export const inputAuthorizeEntitlementConsumptionBody254 = z.strictObject({
	accountKey: z.string(),
	subscriptionKey: z.string().optional(),
	featureKey: z.string(),
	requestedQuantity: z.number(),
	effectiveDate: z.iso.date().optional(),
});
export const responseState255 = z.literal([
	'pending',
	'active',
	'paused',
	'inactive',
	'expired',
	'revoked',
]);
export const responseEntitlementsItem256 = z.object({
	id: z.string().min(1),
	entitlementKey: z.string().nullish(),
	entitlement_key: z.string().nullish(),
	entitlementNumber: z.string().nullish(),
	accountKey: z.string().nullish(),
	subscriptionKey: z.string().nullable().nullish(),
	planKey: z.string().nullable().nullish(),
	plan_key: z.string().nullable().nullish(),
	featureKey: z.string().nullish(),
	featureCode: z.string().nullish(),
	quantity: z.number().nullable().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullable().nullish(),
	revokedDate: z.string().nullable().nullish(),
	state: responseState255.nullish(),
	unit: z.string().nullable().nullish(),
	isDisabled: z.boolean().nullish(),
});
export const responseAuthorizeEntitlementConsumptionResult257 = z
	.object({
		isValid: z.boolean().nullish(),
		entitlements: z.array(responseEntitlementsItem256).nullish(),
		cacheTtlSeconds: z.int().nullish(),
		policy: z.string().nullish(),
		totalBalance: z.number().nullish(),
		remainingBalance: z.number().nullish(),
		enforcementResult: z.literal(['allow', 'deny', 'warn']).nullish(),
		accessDeniedReason: z.string().nullable().nullish(),
		effectiveLimit: z.number().nullable().nullish(),
		currentUsage: z.number().nullish(),
		remaining: z.number().nullish(),
		percentageUsed: z.number().nullish(),
		resetAt: z.string().nullable().nullish(),
		overageQuantity: z.number().nullish(),
		chargeSource: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args68 = z.strictObject({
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
	body: inputAuthorizeEntitlementConsumptionBody254,
});
export const inputValidateEntitlementsByTagBody258 = z.strictObject({
	accountKey: z.string(),
	subscriptionKey: z.string().optional(),
	featureTag: z.string().optional(),
	featureKeys: z.array(z.string()).optional(),
	featureKey: z.string().optional(),
	requestedQuantity: z.number().optional(),
	effectiveDate: z.iso.date().optional(),
});
export const responseResult259 = z
	.object({ isValid: z.boolean().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseResultsItem260 = z
	.object({
		featureKey: z.string().nullish(),
		feature_key: z.string().nullish(),
		result: responseResult259.nullish(),
		value: responseResult259.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBulkValue261 = z
	.object({ results: z.array(responseResultsItem260).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseValidateEntitlementsByTagResult262 = z
	.object({
		results: z.array(responseResultsItem260).nullish(),
		entitlements: z.array(responseResultsItem260).nullish(),
		bulkValue: responseBulkValue261.nullish(),
		bulk_value: responseBulkValue261.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args69 = z.strictObject({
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
	body: inputValidateEntitlementsByTagBody258,
});
export const inputValidateEntitlementFeaturesBody263 = z.strictObject({
	accountKey: z.string(),
	featureKeys: z.array(z.string()).min(1),
	subscriptionKey: z.string().optional(),
	requestedQuantity: z.number().optional(),
});
export const responseResultsValue264 = z
	.object({
		featureKey: z.string().nullish(),
		result: z.boolean().nullish(),
		isValid: z.boolean().nullish(),
		cacheTtlSeconds: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseResults265 = z.union([
	z.record(z.string(), responseResultsValue264),
	z.array(responseResultsValue264),
]);
export const responseValidateEntitlementFeaturesResult266 = z
	.object({
		results: responseResults265.nullish(),
		entitlements: z.array(responseResultsValue264).nullish(),
		cacheTtlSeconds: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args70 = z.strictObject({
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
	body: inputValidateEntitlementFeaturesBody263,
});
export const inputFeatureEntitlementPolicyItem267 = z.strictObject({
	featureKey: z.string(),
	quantity: z.number().optional(),
});
export const inputOveragePolicy268 = z.strictObject({
	onBalanceExhaust: z.literal(['hard_block', 'allow', 'warning']).optional(),
});
export const inputGrantEntitlementRequestItem269 = z.strictObject({
	accountKey: z.string(),
	subscriptionKey: z.string().optional(),
	planKey: z.string().optional(),
	startDate: z.iso.date(),
	endDate: z.iso.date().optional(),
	featureEntitlementPolicy: z
		.array(inputFeatureEntitlementPolicyItem267)
		.min(1),
	overagePolicy: inputOveragePolicy268.optional(),
	number: z.string().optional(),
	orderNumber: z.string().optional(),
	orderActionNumber: z.string().optional(),
	activationRequired: z.boolean().optional(),
	unit: z.string().optional(),
	isDisabled: z.boolean().optional(),
});
export const inputBulkGrantEntitlementsBody270 = z.strictObject({
	grantEntitlementRequest: z
		.array(inputGrantEntitlementRequestItem269)
		.min(1)
		.max(500),
	skipExisting: z.boolean().optional(),
	continueOnError: z.boolean().optional(),
});
export const responseStatus271 = z.literal([
	'bulk_item_succeeded',
	'bulk_item_skipped',
	'bulk_item_failed',
]);
export const responseType272 = z.literal([
	'bad_request',
	'unauthorized',
	'forbidden',
	'method_not_allowed',
	'conflict',
	'not_found',
	'locked',
	'too_many_requests',
	'internal_server_error',
	'idempotency_key_in_use',
	'request_failed',
	'request_timeout',
	'gateway_timeout',
	'payment_gateway_timeout',
	'payment_gateway_unavailable',
	'payment_gateway_error',
	'not_implemented',
	'duplicate_value',
	'missing_parameter',
	'invalid_field',
]);
export const responseError273 = z
	.object({ type: responseType272.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseResultsItem274 = z
	.object({
		index: z.int().nullish(),
		accountKey: z.string().nullish(),
		subscriptionKey: z.string().nullable().nullish(),
		planKey: z.string().nullable().nullish(),
		status: responseStatus271.nullish(),
		entitlement: z.array(responseEntitlementsItem256).nullish(),
		skippedEntitlement: z.array(responseEntitlementsItem256).nullish(),
		error: responseError273.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBulkGrantEntitlementsResult275 = z
	.object({
		requested: z.int().nullish(),
		succeeded: z.int().nullish(),
		skipped: z.int().nullish(),
		failed: z.int().nullish(),
		entitlementsGranted: z.int().nullish(),
		results: z.array(responseResultsItem274).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args71 = z.strictObject({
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
	body: inputBulkGrantEntitlementsBody270,
});
export const inputRevokeEntitlementRequestItem276 = z.strictObject({
	entitlementKey: z.string(),
	revokedDate: z.iso.date().optional(),
	orderNumber: z.string().optional(),
	orderActionNumber: z.string().optional(),
});
export const inputBulkRevokeEntitlementsBody277 = z.strictObject({
	revokeEntitlementRequest: z
		.array(inputRevokeEntitlementRequestItem276)
		.min(1),
});
export const responseValue278 = z
	.object({
		isRevoked: z.boolean().nullish(),
		entitlement: responseEntitlementsItem256.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRevokeEntitlementsResponseItem279 = z
	.object({
		value: responseValue278.nullish(),
		error: z.object({}).nullish(),
		isRevoked: z.boolean().nullish(),
		entitlement: responseEntitlementsItem256.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBulkRevokeEntitlementsResult280 = z
	.object({
		revokeEntitlementsResponse: z
			.array(responseRevokeEntitlementsResponseItem279)
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args72 = z.strictObject({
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
	body: inputBulkRevokeEntitlementsBody277,
});
export const inputValidateEntitlementAccessBody281 = z.strictObject({
	accountKey: z.string(),
	featureKey: z.string(),
	quantity: z.number().optional(),
	requestedQuantity: z.number().optional(),
	effectiveDate: z.iso.date().optional(),
	subscriptionKey: z.string().optional(),
	enumValues: z.array(z.string()).optional(),
	accountKeys: z.array(z.string()).optional(),
	actionType: z.string().optional(),
});
export const args73 = z.strictObject({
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
	body: inputValidateEntitlementAccessBody281,
});
export const inputCreateEntitlementGrantsBody282 = z.strictObject({
	grantEntitlementRequest: z.array(inputGrantEntitlementRequestItem269).min(1),
});
export const responseCreateEntitlementGrantsResult283 = z
	.object({
		entitlement: z.array(responseEntitlementsItem256).nullish(),
		entitlements: z.array(responseEntitlementsItem256).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args74 = z.strictObject({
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
	body: inputCreateEntitlementGrantsBody282,
});
export const responseGetEntitlementGrantsResult284 = z
	.object({
		grants: z.array(responseEntitlementsItem256).nullish(),
		items: z.array(responseEntitlementsItem256).nullish(),
		totalCount: z.int().nullish(),
		nextPageToken: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args75 = z.strictObject({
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
	accountKey: z.string().optional(),
	subscriptionKey: z.string().optional(),
	featureKey: z.string().optional(),
	state: responseState255.optional(),
	chargeSource: z.string().optional(),
	includeAddons: z.boolean().optional(),
	pageSize: z.int().min(1).optional(),
	pageToken: z.string().optional(),
});
export const responseGetEntitlementGrantResult285 = z.object({
	id: z.string().min(1),
	entitlementKey: z.string().nullish(),
	entitlement_key: z.string().nullish(),
	entitlementNumber: z.string().nullish(),
	accountKey: z.string().nullish(),
	subscriptionKey: z.string().nullable().nullish(),
	planKey: z.string().nullable().nullish(),
	plan_key: z.string().nullable().nullish(),
	featureKey: z.string().nullish(),
	featureCode: z.string().nullish(),
	quantity: z.number().nullable().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullable().nullish(),
	revokedDate: z.string().nullable().nullish(),
	state: responseState255.nullish(),
	unit: z.string().nullable().nullish(),
	isDisabled: z.boolean().nullish(),
	grant: responseEntitlementsItem256.nullish(),
});
export const args76 = z.strictObject({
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
	entitlementKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputUpdateEntitlementGrantBody286 = z.strictObject({
	action: z.literal(['redate', 'increment', 'decrement']),
	delta: z.number().optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
});
export const responseUpdateEntitlementGrantResult287 = z
	.object({
		status: z.literal(['queued', 'applied']).nullish(),
		entitlementKey: z.string().nullish(),
		orderIntentId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args77 = z.strictObject({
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
	entitlementKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateEntitlementGrantBody286,
});
export const inputUpdateEntitlementGrantStateBody288 = z.strictObject({
	action: z.literal(['pause', 'resume', 'activate', 'deactivate', 'revoke']),
	reason: z.string().optional(),
	revokedDate: z.iso.date().optional(),
	orderNumber: z.string().optional(),
	orderActionNumber: z.string().optional(),
});
export const responseUpdateEntitlementGrantStateResult289 = z
	.object({
		entitlementKey: z.string().nullish(),
		newState: responseState255.nullish(),
		action: z.string().nullish(),
		isRevoked: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args78 = z.strictObject({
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
	entitlementKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateEntitlementGrantStateBody288,
});
export const inputBillToContact290 = z.strictObject({
	address1: z.string().optional(),
	address2: z.string().optional(),
	city: z.string().max(100).optional(),
	country: z.string().optional(),
	county: z.string().max(100).optional(),
	fax: z.string().optional(),
	firstName: z.string(),
	homePhone: z.string().optional(),
	lastName: z.string(),
	mobilePhone: z.string().optional(),
	nickname: z.string().optional(),
	otherPhone: z.string().optional(),
	otherPhoneType: z.string().optional(),
	personalEmail: z.email().max(80).optional(),
	state: z.string().max(100).optional(),
	taxRegion: z.string().max(100).optional(),
	workEmail: z.string().optional(),
	workPhone: z.string().optional(),
	zipCode: z.string().optional(),
});
export const inputCardHolderInfo291 = z.strictObject({
	addressLine1: z.string(),
	addressLine2: z.string().optional(),
	cardHolderName: z.string(),
	city: z.string(),
	country: z.string(),
	email: z.string().optional(),
	phone: z.string().optional(),
	state: z.string(),
	zipCode: z.string(),
});
export const inputCreditCard292 = z.strictObject({
	cardHolderInfo: inputCardHolderInfo291,
	cardNumber: z.string(),
	cardType: z.string(),
	expirationMonth: z.string(),
	expirationYear: z.string(),
	securityCode: z.string().optional(),
});
export const inputEinvoiceProfile293 = z.strictObject({
	businessCategory: z.literal(['B2B', 'B2C', 'B2G']).optional(),
	businessName: z.string().max(255).optional(),
	businessNumber: z.string().optional(),
	businessNumberSchemeId: z.string().optional(),
	enabled: z.boolean().optional(),
	endpointId: z.string().optional(),
	endpointSchemeId: z.string().optional(),
	taxRegisterNumber: z.string().optional(),
});
export const inputEReportingProfile294 = z.strictObject({
	businessCategory: z
		.literal(['B2B', 'B2B_CROSS_BORDER', 'B2C', 'B2G', 'ANY'])
		.optional(),
	businessName: z.string().max(255).optional(),
	businessNumber: z.string().max(100).optional(),
	businessNumberSchemeId: z.string().max(50).optional(),
	enabled: z.boolean().optional(),
	endpointId: z.string().max(100).optional(),
	endpointSchemeId: z.string().max(50).optional(),
	taxRegisterNumber: z.string().max(100).optional(),
});
export const inputType295 = z.literal([
	'CreditCard',
	'CreditCardReferenceTransaction',
	'ACH',
	'SEPA',
	'Betalingsservice',
	'Autogiro',
	'Bacs',
	'Becs',
	'Becsnz',
	'PAD',
	'PayPalCP',
	'PayPalEC',
	'PayPalNativeEC',
	'PayPalAdaptive',
	'AdyenApplePay',
	'AdyenGooglePay',
	'GooglePay',
	'AmazonPay',
]);
export const inputCardHolderInfo296 = z.strictObject({
	addressLine1: z.string().optional(),
	addressLine2: z.string().optional(),
	cardHolderName: z.string(),
	city: z.string().optional(),
	country: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
	state: z.string().optional(),
	zipCode: z.string().optional(),
});
export const inputTokens297 = z.strictObject({
	gatewayType: z.string(),
	secondTokenId: z.string().optional(),
	thirdTokenId: z.string().optional(),
	tokenId: z.string(),
});
export const inputMandateInfo298 = z.strictObject({
	mandateId: z.string().max(36).optional(),
	mandateReason: z.string().max(64).optional(),
	mandateStatus: z.string().max(64).optional(),
});
export const inputGatewayOptions299 = z.strictObject({
	key: z.string().optional(),
	value: z.string().optional(),
});
export const inputPaymentMethod300 = z.strictObject({
	type: inputType295,
	cardHolderInfo: inputCardHolderInfo296,
	cardMaskNumber: z.string().optional(),
	cardNumber: z.string(),
	cardType: z.string(),
	checkDuplicated: z.boolean().optional(),
	expirationMonth: z.int(),
	expirationYear: z.int(),
	identityNumber: z.string().optional(),
	mitConsentAgreementRef: z.string().max(128).optional(),
	mitConsentAgreementSrc: z.literal(['External']).optional(),
	mitNetworkTransactionId: z.string().max(128).optional(),
	mitProfileAction: z.literal(['Activate', 'Persist']).optional(),
	mitProfileAgreedOn: z.iso.date().optional(),
	mitProfileType: z.literal(['Recurring', 'Unscheduled']).optional(),
	screeningAmount: z.number().optional(),
	securityCode: z.string().optional(),
	tokens: inputTokens297.optional(),
	tokenize: z.boolean().optional(),
	mandateInfo: inputMandateInfo298.optional(),
	processingOptions: z
		.strictObject({ checkDuplicated: z.boolean().optional() })
		.optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod301 = z.strictObject({
	type: inputType295,
	creditCardMaskNumber: z.string().max(19).optional(),
	secondTokenId: z.string().optional(),
	tokenId: z.string(),
	mandateInfo: inputMandateInfo298.optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod302 = z.strictObject({
	type: inputType295,
	addressLine1: z.string().optional(),
	addressLine2: z.string().optional(),
	bankABACode: z.string(),
	bankAccountMaskNumber: z.string().optional(),
	bankAccountName: z.string().max(70),
	bankAccountNumber: z.string().max(30),
	bankAccountType: z.literal(['BusinessChecking', 'Checking', 'Saving']),
	bankName: z.string().max(70),
	city: z.string().optional(),
	country: z.string().optional(),
	phone: z.string().optional(),
	state: z.string().optional(),
	zipCode: z.string().optional(),
	mandateInfo: inputMandateInfo298.optional(),
	processingOptions: z
		.strictObject({ checkDuplicated: z.boolean().optional() })
		.optional(),
	tokens: inputTokens297.optional(),
	tokenize: z.boolean().optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputAccountHolderInfo303 = z.strictObject({
	accountHolderName: z.string().max(60),
	addressLine1: z.string().optional(),
	addressLine2: z.string().optional(),
	city: z.string().optional(),
	country: z.string().optional(),
	email: z.string().optional(),
	firstName: z.string().optional(),
	lastName: z.string().optional(),
	phone: z.string().optional(),
	state: z.string().optional(),
	zipCode: z.string().optional(),
});
export const inputTokens304 = z.strictObject({
	gatewayType: z.literal(['Adyen', 'Stripe']),
	secondTokenId: z.string().optional(),
	thirdTokenId: z.string().optional(),
	tokenId: z.string(),
});
export const inputPaymentMethod305 = z.strictObject({
	type: inputType295,
	IBAN: z.string(),
	accountHolderInfo: inputAccountHolderInfo303,
	accountMaskNumber: z.string().optional(),
	businessIdentificationCode: z.string().optional(),
	mandateInfo: inputMandateInfo298.optional(),
	tokenize: z.boolean().optional(),
	tokens: inputTokens304.optional(),
	processingOptions: z
		.strictObject({ checkDuplicated: z.boolean().optional() })
		.optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputAccountHolderInfo306 = z.strictObject({
	accountHolderName: z.string().max(60).optional(),
	addressLine1: z.string().optional(),
	addressLine2: z.string().optional(),
	city: z.string().optional(),
	country: z.string().optional(),
	email: z.string().optional(),
	firstName: z.string().optional(),
	lastName: z.string().optional(),
	phone: z.string().optional(),
	state: z.string().optional(),
	zipCode: z.string().optional(),
});
export const inputPaymentMethod307 = z.strictObject({
	type: inputType295,
	accountHolderInfo: inputAccountHolderInfo306,
	accountNumber: z.string(),
	accountMaskNumber: z.string().optional(),
	bankCode: z.string(),
	identityNumber: z.string(),
	mandateInfo: inputMandateInfo298.optional(),
	processingOptions: z
		.strictObject({ checkDuplicated: z.boolean().optional() })
		.optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod308 = z.strictObject({
	type: inputType295,
	accountHolderInfo: inputAccountHolderInfo306,
	accountNumber: z.string(),
	accountMaskNumber: z.string().optional(),
	branchCode: z.string(),
	identityNumber: z.string(),
	mandateInfo: inputMandateInfo298.optional(),
	processingOptions: z
		.strictObject({ checkDuplicated: z.boolean().optional() })
		.optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputTokens309 = z.strictObject({
	gatewayType: z.literal(['Stripe']).optional(),
	secondTokenId: z.string().optional(),
	thirdTokenId: z.string().optional(),
	tokenId: z.string().optional(),
});
export const inputPaymentMethod310 = z.strictObject({
	type: inputType295,
	accountHolderInfo: inputAccountHolderInfo306,
	accountNumber: z.string(),
	accountMaskNumber: z.string().optional(),
	bankCode: z.string(),
	mandateInfo: inputMandateInfo298.optional(),
	tokenize: z.boolean().optional(),
	tokens: inputTokens309.optional(),
	processingOptions: z
		.strictObject({ checkDuplicated: z.boolean().optional() })
		.optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod311 = z.strictObject({
	type: inputType295,
	accountHolderInfo: inputAccountHolderInfo306.optional(),
	accountNumber: z.string(),
	accountMaskNumber: z.string().optional(),
	branchCode: z.string(),
	mandateInfo: inputMandateInfo298.optional(),
	processingOptions: z
		.strictObject({ checkDuplicated: z.boolean().optional() })
		.optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod312 = z.strictObject({
	type: inputType295,
	accountHolderInfo: inputAccountHolderInfo306,
	accountNumber: z.string(),
	accountMaskNumber: z.string().optional(),
	branchCode: z.string(),
	bankCode: z.string(),
	mandateInfo: inputMandateInfo298.optional(),
	processingOptions: z
		.strictObject({ checkDuplicated: z.boolean().optional() })
		.optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod313 = z.strictObject({
	type: inputType295,
	BAID: z.string(),
	email: z.string().optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod314 = z.strictObject({
	type: inputType295,
	BAID: z.string(),
	email: z.string(),
	tokens: inputTokens297.optional(),
	tokenize: z.boolean().optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod315 = z.strictObject({
	type: inputType295,
	BAID: z.string(),
	email: z.string(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod316 = z.strictObject({
	type: inputType295,
	preapprovalKey: z.string(),
	email: z.email(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod317 = z.strictObject({
	type: inputType295,
	applePaymentData: z.string(),
	email: z.email().optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod318 = z.strictObject({
	type: inputType295,
	googlePaymentToken: z.string(),
	email: z.string().optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod319 = z.strictObject({
	type: inputType295,
	googlePaymentToken: z.string(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
