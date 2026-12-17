// Generated from https://developer.zuora.com/yaml/apis/zuora-openapi-full-compact.yaml
import { z } from 'zod';
import {
	inputBillToContact290,
	inputCardHolderInfo296,
	inputCreditCard292,
	inputEinvoiceProfile293,
	inputEReportingProfile294,
	inputGatewayOptions299,
	inputListPriceBase133,
	inputPaymentMethod300,
	inputPaymentMethod301,
	inputPaymentMethod302,
	inputPaymentMethod305,
	inputPaymentMethod307,
	inputPaymentMethod308,
	inputPaymentMethod310,
	inputPaymentMethod311,
	inputPaymentMethod312,
	inputPaymentMethod313,
	inputPaymentMethod314,
	inputPaymentMethod315,
	inputPaymentMethod316,
	inputPaymentMethod317,
	inputPaymentMethod318,
	inputPaymentMethod319,
	inputPriceChangeOption65,
	inputType295,
	inputWeeklyBillCycleDay70,
	responseApplyDiscountTo72,
	responseBillingPeriodAlignment41,
	responseChargeFunction15,
	responseRevenueRecognitionRuleName55,
	responseRevenueRecognitionTiming45,
	responseTriggerEvent56,
	responseValidityPeriodType24,
} from './schemas-1';
export const inputPaymentMethod320 = z.strictObject({
	type: inputType295,
	amazonPayToken: z.string(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
	skipValidation: z.boolean().optional(),
});
export const inputPaymentMethod321 = z.union([
	inputPaymentMethod300,
	inputPaymentMethod301,
	inputPaymentMethod302,
	inputPaymentMethod305,
	inputPaymentMethod307,
	inputPaymentMethod308,
	inputPaymentMethod310,
	inputPaymentMethod311,
	inputPaymentMethod312,
	inputPaymentMethod313,
	inputPaymentMethod314,
	inputPaymentMethod315,
	inputPaymentMethod316,
	inputPaymentMethod317,
	inputPaymentMethod318,
	inputPaymentMethod319,
	inputPaymentMethod320,
]);
export const inputChargeModelConfiguration322 = z
	.strictObject({
		customFieldPerUnitRate: z.string().optional(),
		customFieldTotalAmount: z.string().optional(),
		formula: z.string().optional(),
	})
	.nullable();
export const inputTiersItem323 = z.strictObject({
	endingUnit: z.number().optional(),
	price: z.number(),
	priceFormat: z.string().optional(),
	startingUnit: z.number().optional(),
	tier: z.int(),
});
export const inputChargeOverridesItem324 = z.strictObject({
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
	weeklyBillCycleDay: z.string().optional(),
});
export const inputSubscribeToRatePlansItem325 = z.strictObject({
	chargeOverrides: z.array(inputChargeOverridesItem324).optional(),
	externalCatalogPlanId: z.string().optional(),
	externalIdSourceSystem: z.string().optional(),
	externallyManagedPlanId: z.string().optional(),
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
});
export const inputSubscription326 = z.strictObject({
	autoRenew: z.boolean().optional(),
	contractEffectiveDate: z.iso.date(),
	customerAcceptanceDate: z.iso.date().optional(),
	initialTerm: z.int().optional(),
	invoiceOwnerAccountKey: z.string().optional(),
	invoiceSeparately: z.boolean().optional(),
	notes: z.string().optional(),
	renewalTerm: z.int().optional(),
	serviceActivationDate: z.iso.date().optional(),
	subscribeToRatePlans: z.array(inputSubscribeToRatePlansItem325).optional(),
	subscriptionNumber: z.string().optional(),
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
export const inputTaxInfo327 = z.strictObject({
	VATId: z.string().optional(),
	companyCode: z.string().optional(),
	exemptCertificateId: z.string().optional(),
	exemptCertificateType: z.string().optional(),
	exemptDescription: z.string().optional(),
	exemptEffectiveDate: z.iso.date().optional(),
	exemptEntityUseCode: z.string().max(64).optional(),
	exemptExpirationDate: z.iso.date().optional(),
	exemptIssuingJurisdiction: z.string().optional(),
	exemptStatus: z.string().optional(),
});
export const inputPostAccountBody328 = z.strictObject({
	accountNumber: z.string().max(70).optional(),
	associateCommitmentNumber: z.string().max(255).optional(),
	additionalEmailAddresses: z.array(z.string()).optional(),
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	autoPay: z.boolean().optional(),
	batch: z.string().optional(),
	billCycleDay: z.int().optional(),
	billToContact: inputBillToContact290,
	collect: z.boolean().optional(),
	communicationProfileId: z.string().optional(),
	creditCard: inputCreditCard292.optional(),
	creditMemoReasonCode: z.string().optional(),
	creditMemoTemplateId: z.string().optional(),
	crmId: z.string().optional(),
	currency: z.string(),
	customerServiceRepName: z.string().max(50).optional(),
	debitMemoTemplateId: z.string().optional(),
	documentDate: z.iso.date().optional(),
	einvoiceProfile: inputEinvoiceProfile293.optional(),
	eReportingProfile: inputEReportingProfile294.optional(),
	gatewayId: z.string().optional(),
	gatewayRoutingEligible: z.boolean().optional(),
	hpmCreditCardPaymentMethodId: z.string().optional(),
	invoiceDeliveryPrefsEmail: z.boolean().optional(),
	invoiceDeliveryPrefsPrint: z.boolean().optional(),
	invoiceTemplateId: z.string().optional(),
	name: z.string(),
	notes: z.string().optional(),
	organizationLabel: z.string().optional(),
	parentAccountNumber: z.string().max(70).optional(),
	parentId: z.string().optional(),
	partnerAccount: z.boolean().optional(),
	paymentGateway: z.string().optional(),
	paymentGatewayName: z.string().max(40).optional(),
	paymentGatewayNumber: z.string().max(40).optional(),
	paymentMethod: inputPaymentMethod321.optional(),
	paymentMethodId: z.string().optional(),
	paymentTerm: z.string().optional(),
	profileNumber: z.string().optional(),
	purchaseOrderNumber: z.string().optional(),
	rollUpUsage: z.boolean().optional(),
	runBilling: z.boolean().optional(),
	salesRep: z.string().optional(),
	sequenceSetId: z.string().nullable().optional(),
	shipToContact: inputBillToContact290.optional(),
	shipToSameAsBillTo: z.boolean().optional(),
	soldToContact: inputBillToContact290.optional(),
	soldToSameAsBillTo: z.boolean().optional(),
	subscription: inputSubscription326.optional(),
	summaryStatementTemplateId: z.string().nullable().optional(),
	tagging: z.string().optional(),
	targetDate: z.iso.date().optional(),
	taxInfo: inputTaxInfo327.optional(),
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
export const responseReAssociationResult329 = z
	.object({
		commitmentNumber: z.string().nullish(),
		accountNumber: z.string().nullish(),
		activated: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePostAccountResult330 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	billToContactId: z.string().nullish(),
	contractedMrr: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	paidAmount: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	reAssociationResult: responseReAssociationResult329.nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	success: z.boolean(),
	totalContractedValue: z.string().nullish(),
});
export const args79 = z.strictObject({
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
	body: inputPostAccountBody328,
});
export const responseDeleteAccountResult331 = z.object({
	id: z.string().min(1),
	jobId: z.string().nullish(),
	jobStatus: z.literal(['Pending']).nullish(),
	success: z.boolean(),
});
export const args80 = z.strictObject({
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
	'account-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseBasicInfo332 = z.object({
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
});
export const responseBillToContact333 = z.object({
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	asBillTo: z.boolean().nullish(),
	asShipTo: z.boolean().nullish(),
	asSoldTo: z.boolean().nullish(),
	city: z.string().nullish(),
	country: z.string().nullable().nullish(),
	county: z.string().nullable().nullish(),
	fax: z.string().nullish(),
	firstName: z.string().nullish(),
	homePhone: z.string().nullish(),
	id: z.string().min(1),
	lastName: z.string().nullish(),
	mobilePhone: z.string().nullish(),
	nickname: z.string().nullish(),
	otherPhone: z.string().nullable().nullish(),
	otherPhoneType: z.string().nullable().nullish(),
	state: z.string().nullish(),
	taxRegion: z.string().nullable().nullish(),
	workPhone: z.string().nullish(),
	zipCode: z.string().nullish(),
});
export const responseBillingAndPayment334 = z
	.object({
		autoPay: z.boolean().nullish(),
		backupPaymentMethodId: z.string().nullable().nullish(),
		billCycleDay: z.int().nullish(),
		bcdSettingOption: z.literal(['ManualSet', 'AutoSet']).nullish(),
		currency: z.string().nullish(),
		defaultPaymentMethodId: z.string().nullish(),
		invoiceDeliveryPrefsEmail: z.boolean().nullish(),
		invoiceDeliveryPrefsPrint: z.boolean().nullish(),
		paymentMethodCascadingConsent: z.boolean().nullish(),
		paymentGateway: z.string().nullable().nullish(),
		paymentGatewayNumber: z.string().nullable().nullish(),
		paymentTerm: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseEinvoiceProfile335 = z
	.object({
		businessCategory: z.literal(['B2B', 'B2C', 'B2G']).nullish(),
		businessName: z.string().nullish(),
		businessNumber: z.string().nullish(),
		businessNumberSchemeId: z.string().nullish(),
		enabled: z.boolean().nullish(),
		endpointId: z.string().nullish(),
		endpointSchemeId: z.string().nullish(),
		taxRegisterNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseEReportingProfile336 = z
	.object({
		businessCategory: z
			.literal(['B2B', 'B2B_CROSS_BORDER', 'B2C', 'B2G', 'ANY'])
			.nullish(),
		businessName: z.string().nullish(),
		businessNumber: z.string().nullish(),
		businessNumberSchemeId: z.string().nullish(),
		enabled: z.boolean().nullish(),
		endpointId: z.string().nullish(),
		endpointSchemeId: z.string().nullish(),
		taxRegisterNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseMetrics337 = z
	.object({
		balance: z.number().nullish(),
		contractedMrr: z.number().nullish(),
		creditBalance: z.number().nullish(),
		currency: z.string().nullish(),
		reservedPaymentAmount: z.number().nullish(),
		totalDebitMemoBalance: z.number().nullish(),
		totalInvoiceBalance: z.number().nullish(),
		unappliedCreditMemoAmount: z.number().nullish(),
		unappliedPaymentAmount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseMetricsDataItem338 = z
	.object({
		balance: z.string().nullish(),
		contractedMrr: z.string().nullish(),
		currency: z.string().nullish(),
		reservedPaymentAmount: z.string().nullish(),
		totalDebitMemoBalance: z.string().nullish(),
		totalInvoiceBalance: z.string().nullish(),
		unappliedCreditMemoAmount: z.string().nullish(),
		unappliedPaymentAmount: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseShipToContact339 = z.object({
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	asBillTo: z.boolean().nullish(),
	asShipTo: z.boolean().nullish(),
	asSoldTo: z.boolean().nullish(),
	city: z.string().nullish(),
	country: z.string().nullable().nullish(),
	county: z.string().nullish(),
	fax: z.string().nullish(),
	firstName: z.string().nullish(),
	homePhone: z.string().nullish(),
	id: z.string().min(1),
	lastName: z.string().nullish(),
	mobilePhone: z.string().nullish(),
	nickname: z.string().nullish(),
	otherPhone: z.string().nullish(),
	otherPhoneType: z.string().nullish(),
	state: z.string().nullish(),
	taxRegion: z.string().nullish(),
	workPhone: z.string().nullish(),
	zipCode: z.string().nullish(),
});
export const responseSoldToContact340 = z.object({
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	asBillTo: z.boolean().nullish(),
	asShipTo: z.boolean().nullish(),
	asSoldTo: z.boolean().nullish(),
	city: z.string().nullish(),
	country: z.string().nullable().nullish(),
	county: z.string().nullable().nullish(),
	fax: z.string().nullish(),
	firstName: z.string().nullish(),
	homePhone: z.string().nullish(),
	id: z.string().min(1),
	lastName: z.string().nullish(),
	mobilePhone: z.string().nullish(),
	nickname: z.string().nullish(),
	otherPhone: z.string().nullish(),
	otherPhoneType: z.string().nullable().nullish(),
	state: z.string().nullish(),
	taxRegion: z.string().nullable().nullish(),
	workPhone: z.string().nullish(),
	zipCode: z.string().nullish(),
});
export const responseTaxInfo341 = z
	.object({
		VATId: z.string().nullish(),
		companyCode: z.string().nullish(),
		exemptCertificateId: z.string().nullish(),
		exemptCertificateType: z.string().nullish(),
		exemptDescription: z.string().nullish(),
		exemptEffectiveDate: z.string().nullable().nullish(),
		exemptEntityUseCode: z.string().nullish(),
		exemptExpirationDate: z.string().nullable().nullish(),
		exemptIssuingJurisdiction: z.string().nullish(),
		exemptStatus: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetAccountResult342 = z.object({
	basicInfo: responseBasicInfo332.nullish(),
	billToContact: responseBillToContact333.nullish(),
	billingAndPayment: responseBillingAndPayment334.nullish(),
	einvoiceProfile: responseEinvoiceProfile335.nullish(),
	eReportingProfile: responseEReportingProfile336.nullish(),
	gatewayRoutingEligible: z.boolean().nullish(),
	metrics: responseMetrics337.nullish(),
	metricsData: z.array(responseMetricsDataItem338).nullish(),
	shipToContact: responseShipToContact339.nullish(),
	soldToContact: responseSoldToContact340.nullish(),
	success: z.boolean(),
	taxInfo: responseTaxInfo341.nullish(),
});
export const inputBillToContact343 = z.strictObject({
	address1: z.string().optional(),
	address2: z.string().optional(),
	city: z.string().max(100).optional(),
	country: z.string().optional(),
	county: z.string().max(100).optional(),
	fax: z.string().optional(),
	firstName: z.string().optional(),
	homePhone: z.string().optional(),
	lastName: z.string().optional(),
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
export const inputSoldToContact344 = z.strictObject({
	address1: z.string().optional(),
	address2: z.string().optional(),
	city: z.string().optional(),
	country: z.string().optional(),
	county: z.string().optional(),
	fax: z.string().optional(),
	firstName: z.string().optional(),
	homePhone: z.string().optional(),
	lastName: z.string().optional(),
	mobilePhone: z.string().optional(),
	nickname: z.string().optional(),
	otherPhone: z.string().optional(),
	otherPhoneType: z.string().optional(),
	personalEmail: z.email().max(80).optional(),
	state: z.string().optional(),
	taxRegion: z.string().optional(),
	workEmail: z.string().optional(),
	workPhone: z.string().optional(),
	zipCode: z.string().optional(),
});
export const inputPutAccountBody345 = z.strictObject({
	additionalEmailAddresses: z.array(z.string()).optional(),
	autoPay: z.boolean().optional(),
	batch: z.string().optional(),
	billCycleDay: z.int().optional(),
	billToContact: inputBillToContact343.optional(),
	billToContactId: z.string().optional(),
	communicationProfileId: z.string().optional(),
	creditMemoTemplateId: z.string().optional(),
	crmId: z.string().optional(),
	customerServiceRepName: z.string().max(50).optional(),
	debitMemoTemplateId: z.string().optional(),
	defaultPaymentMethodId: z.string().max(64).optional(),
	einvoiceProfile: inputEinvoiceProfile293.optional(),
	eReportingProfile: inputEReportingProfile294.optional(),
	gatewayRoutingEligible: z.boolean().optional(),
	invoiceDeliveryPrefsEmail: z.boolean().optional(),
	invoiceDeliveryPrefsPrint: z.boolean().optional(),
	invoiceTemplateId: z.string().optional(),
	name: z.string().optional(),
	notes: z.string().optional(),
	parentId: z.string().optional(),
	partnerAccount: z.boolean().optional(),
	paymentGateway: z.string().optional(),
	paymentGatewayNumber: z.string().max(40).optional(),
	paymentTerm: z.string().optional(),
	profileNumber: z.string().optional(),
	purchaseOrderNumber: z.string().optional(),
	rollUpUsage: z.boolean().optional(),
	salesRep: z.string().optional(),
	sequenceSetId: z.string().nullable().optional(),
	shipToContact: inputBillToContact343.optional(),
	shipToContactId: z.string().optional(),
	soldToContact: inputSoldToContact344.optional(),
	soldToContactId: z.string().optional(),
	tagging: z.string().optional(),
	summaryStatementTemplateId: z.string().nullable().optional(),
	taxInfo: inputTaxInfo327.optional(),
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
export const args82 = z.strictObject({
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
	'account-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutAccountBody345,
});
export const responseGetAccountPaymentMethodsResult346 = z.object({
	defaultPaymentMethodId: z.string().nullish(),
	paymentGateway: z.string().nullable().nullish(),
	success: z.boolean(),
});
export const args83 = z.strictObject({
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
	'account-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	isDefaultOnly: z.boolean().optional(),
	isActiveOnly: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responsePrioritiesItem347 = z
	.object({
		paymentMethodId: z.string().nullable().nullish(),
		order: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetAccountPaymentMethodCascadingResult348 = z.object({
	consent: z.boolean().nullish(),
	priorities: z.array(responsePrioritiesItem347).nullish(),
	success: z.boolean(),
});
export const inputPrioritiesItem349 = z.strictObject({
	paymentMethodId: z.string(),
	order: z.int().min(1),
});
export const inputPutAccountPaymentMethodCascadingBody350 = z.strictObject({
	consent: z.boolean().optional(),
	priorities: z.array(inputPrioritiesItem349).optional(),
});
export const args85 = z.strictObject({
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
	'account-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutAccountPaymentMethodCascadingBody350,
});
export const responseAccountHolderInfo351 = z
	.object({
		accountHolderName: z.string().nullable().nullish(),
		addressLine1: z.string().nullish(),
		addressLine2: z.string().nullish(),
		city: z.string().nullish(),
		country: z.string().nullable().nullish(),
		phone: z.string().nullable().nullish(),
		state: z.string().nullish(),
		zipCode: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseMandateInfo352 = z
	.object({
		existingMandateStatus: z.literal(['Yes', 'No', null]).nullable().nullish(),
		mandateCreationDate: z.string().nullable().nullish(),
		mandateId: z.string().nullable().nullish(),
		mandateReason: z.string().nullable().nullish(),
		mandateReceivedStatus: z.literal(['Yes', 'No', null]).nullable().nullish(),
		mandateStatus: z.string().nullable().nullish(),
		mandateUpdateDate: z.string().nullable().nullish(),
		mitConsentAgreementRef: z.string().nullable().nullish(),
		mitConsentAgreementSrc: z.literal(['External', null]).nullable().nullish(),
		mitProfileAction: z
			.literal(['Activate', 'Persist', null])
			.nullable()
			.nullish(),
		mitProfileAgreedOn: z.string().nullable().nullish(),
		mitProfileType: z.string().nullable().nullish(),
		mitTransactionId: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseType353 = z.literal([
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
]);
export const responseGetAcountDefaultPaymentMethodResult354 = z.object({
	accountHolderInfo: responseAccountHolderInfo351.nullish(),
	accountVerificationService: z.string().nullish(),
	accountVerificationStatus: z
		.literal(['Active', 'Expired', 'Expiring', 'Inactive'])
		.nullish(),
	bankIdentificationNumber: z.string().nullable().nullish(),
	createdBy: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditCardType: z.string().nullish(),
	deviceSessionId: z.string().nullable().nullish(),
	existingMandate: z.literal(['Yes', 'No', null]).nullable().nullish(),
	id: z.string().min(1),
	ipAddress: z.string().nullable().nullish(),
	isDefault: z.boolean().nullish(),
	lastFailedSaleTransactionDate: z.string().nullable().nullish(),
	lastTransaction: z.string().nullish(),
	lastTransactionDateTime: z.string().nullish(),
	mandateInfo: responseMandateInfo352.nullish(),
	maxConsecutivePaymentFailures: z.int().nullable().nullish(),
	numConsecutiveFailures: z.int().nullish(),
	paymentRetryWindow: z.int().nullable().nullish(),
	secondTokenId: z.string().nullish(),
	status: z.literal(['Active', 'Closed', 'Scrubbed']).nullish(),
	totalNumberOfErrorPayments: z.int().nullish(),
	totalNumberOfProcessedPayments: z.int().nullish(),
	type: responseType353.nullish(),
	updatedBy: z.string().nullish(),
	updatedDate: z.string().nullish(),
	useDefaultRetryRule: z.boolean().nullish(),
	IBAN: z.string().nullish(),
	accountNumber: z.string().nullish(),
	bankCode: z.string().nullish(),
	bankTransferType: z.string().nullish(),
	branchCode: z.string().nullish(),
	businessIdentificationCode: z.string().nullish(),
	identityNumber: z.string().nullish(),
	bankABACode: z.string().nullish(),
	bankAccountName: z.string().nullish(),
	expirationMonth: z.int().nullish(),
	expirationYear: z.int().nullish(),
	BAID: z.string().nullish(),
	preapprovalKey: z.string().nullish(),
	googleBIN: z.string().nullish(),
	googleCardNumber: z.string().nullish(),
	googleCardType: z.string().nullish(),
	googleExpiryDate: z.string().nullish(),
	appleBIN: z.string().nullish(),
	appleCardNumber: z.string().nullish(),
	appleCardType: z.string().nullish(),
	appleExpiryDate: z.string().nullish(),
});
export const responsePaymentMethodType355 = z.literal([
	'CreditCard',
	'CreditCardReferenceTransaction',
	'ACH',
	'BankTransfer',
	'PayPal',
	'AdyenApplePay',
	'AdyenGooglePay',
	'GooglePay',
]);
export const responseDefaultPaymentMethod356 = z.object({
	creditCardExpirationMonth: z.string().nullish(),
	creditCardExpirationYear: z.string().nullish(),
	creditCardType: z.string().nullish(),
	id: z.string().min(1),
	paymentMethodType: responsePaymentMethodType355.nullish(),
});
export const responseBasicInfo357 = z.object({
	accountNumber: z.string().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.string().nullish(),
	batch: z.string().nullish(),
	billCycleDay: z.string().nullish(),
	bcdSettingOption: z.literal(['ManualSet', 'AutoSet']).nullish(),
	currency: z.string().nullish(),
	defaultPaymentMethod: responseDefaultPaymentMethod356.nullish(),
	id: z.string().min(1),
	invoiceDeliveryPrefsEmail: z.boolean().nullish(),
	invoiceDeliveryPrefsPrint: z.boolean().nullish(),
	lastInvoiceDate: z.string().nullish(),
	lastMetricsUpdate: z.string().nullish(),
	lastPaymentAmount: z.string().nullish(),
	lastPaymentDate: z.string().nullish(),
	name: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	partnerAccount: z.boolean().nullish(),
	paymentMethodCascadingConsent: z.boolean().nullish(),
	purchaseOrderNumber: z.string().nullish(),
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
});
export const responseBillToContact358 = z.object({
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	asBillTo: z.boolean().nullish(),
	asShipTo: z.boolean().nullish(),
	asSoldTo: z.boolean().nullish(),
	city: z.string().nullish(),
	country: z.string().nullable().nullish(),
	county: z.string().nullable().nullish(),
	fax: z.string().nullish(),
	firstName: z.string().nullish(),
	id: z.string().min(1),
	isSpecifiedInSubscription: z.boolean().nullish(),
	lastName: z.string().nullish(),
	state: z.string().nullish(),
	taxRegion: z.string().nullable().nullish(),
	workPhone: z.string().nullish(),
	zipCode: z.string().nullish(),
});
export const responseInvoicesItem359 = z.object({
	amount: z.number().nullish(),
	balance: z.string().nullish(),
	dueDate: z.string().nullish(),
	id: z.string().min(1),
	invoiceDate: z.string().nullish(),
	invoiceNumber: z.string().nullish(),
	status: z.string().nullish(),
});
export const responsePaidInvoicesItem360 = z
	.object({
		appliedPaymentAmount: z.string().nullish(),
		invoiceId: z.string().nullish(),
		invoiceNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePaymentsItem361 = z.object({
	effectiveDate: z.string().nullish(),
	id: z.string().min(1),
	paidInvoices: z.array(responsePaidInvoicesItem360).nullish(),
	paymentNumber: z.string().nullish(),
	paymentType: z.string().nullish(),
	status: z.string().nullish(),
});
export const responseShipToContact362 = z.object({
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	asBillTo: z.boolean().nullish(),
	asShipTo: z.boolean().nullish(),
	asSoldTo: z.boolean().nullish(),
	city: z.string().nullish(),
	country: z.string().nullable().nullish(),
	county: z.string().nullable().nullish(),
	fax: z.string().nullish(),
	firstName: z.string().nullish(),
	id: z.string().min(1),
	isSpecifiedInSubscription: z.boolean().nullish(),
	lastName: z.string().nullish(),
	state: z.string().nullish(),
	taxRegion: z.string().nullish(),
	workPhone: z.string().nullish(),
	zipCode: z.string().nullish(),
});
export const responseRatePlansItem363 = z
	.object({
		productId: z.string().nullish(),
		productName: z.string().nullish(),
		productRatePlanId: z.string().nullish(),
		productSku: z.string().nullish(),
		ratePlanName: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSubscriptionsItem364 = z.object({
	autoRenew: z.boolean().nullish(),
	id: z.string().min(1),
	initialTerm: z.string().nullish(),
	ratePlans: z.array(responseRatePlansItem363).nullish(),
	renewalTerm: z.string().nullish(),
	status: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	subscriptionStartDate: z.string().nullish(),
	termEndDate: z.string().nullish(),
	termStartDate: z.string().nullish(),
	termType: z.string().nullish(),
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
export const responseTaxInfo365 = z
	.object({
		VATId: z.string().nullish(),
		companyCode: z.string().nullish(),
		exemptCertificateId: z.string().nullish(),
		exemptCertificateType: z.string().nullish(),
		exemptDescription: z.string().nullish(),
		exemptEffectiveDate: z.string().nullish(),
		exemptEntityUseCode: z.string().nullish(),
		exemptExpirationDate: z.string().nullish(),
		exemptIssuingJurisdiction: z.string().nullish(),
		exemptStatus: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUsageItem366 = z
	.object({
		quantity: z.string().nullish(),
		startDate: z.string().nullish(),
		unitOfMeasure: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetAccountSummaryResult367 = z.object({
	basicInfo: responseBasicInfo357.nullish(),
	billToContact: responseBillToContact358.nullish(),
	invoices: z.array(responseInvoicesItem359).nullish(),
	payments: z.array(responsePaymentsItem361).nullish(),
	shipToContact: responseShipToContact362.nullish(),
	soldToContact: responseBillToContact358.nullish(),
	subscriptions: z.array(responseSubscriptionsItem364).nullish(),
	success: z.boolean(),
	taxInfo: responseTaxInfo365.nullish(),
	usage: z.array(responseUsageItem366).nullish(),
});
export const args87 = z.strictObject({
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
	'account-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	excludeUsage: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPostCreateContactBody368 = z.strictObject({
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	address1: z.string().max(255).optional(),
	address2: z.string().max(255).optional(),
	asBillTo: z.boolean().optional(),
	asShipTo: z.boolean().optional(),
	asSoldTo: z.boolean().optional(),
	city: z.string().max(100).optional(),
	contactDescription: z.string().max(100).optional(),
	country: z.string().max(64).optional(),
	county: z.string().max(100).optional(),
	fax: z.string().max(40).optional(),
	firstName: z.string().max(100),
	homePhone: z.string().max(40).optional(),
	lastName: z.string().max(100),
	mobilePhone: z.string().max(100).optional(),
	nickname: z.string().max(100).optional(),
	otherPhone: z.string().max(40).optional(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).optional(),
	personalEmail: z.email().max(80).optional(),
	state: z.string().max(100).optional(),
	taxRegion: z.string().max(100).optional(),
	workEmail: z.string().max(80).optional(),
	workPhone: z.string().max(40).optional(),
	zipCode: z.string().max(20).optional(),
});
export const responsePostCreateContactResult369 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	asBillTo: z.boolean().nullish(),
	asShipTo: z.boolean().nullish(),
	asSoldTo: z.boolean().nullish(),
	city: z.string().nullish(),
	contactDescription: z.string().nullish(),
	country: z.string().nullish(),
	county: z.string().nullable().nullish(),
	fax: z.string().nullish(),
	firstName: z.string().nullish(),
	homePhone: z.string().nullish(),
	lastName: z.string().nullish(),
	mobilePhone: z.string().nullish(),
	nickname: z.string().nullish(),
	otherPhone: z.string().nullish(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).nullish(),
	state: z.string().nullish(),
	success: z.boolean(),
	taxRegion: z.string().nullish(),
	workPhone: z.string().nullish(),
	zipCode: z.string().nullish(),
});
export const args88 = z.strictObject({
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
	body: inputPostCreateContactBody368,
});
export const args89 = z.strictObject({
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
	contactId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutContactBody370 = z.strictObject({
	address1: z.string().max(255).optional(),
	address2: z.string().max(255).optional(),
	asBillTo: z.boolean().optional(),
	asShipTo: z.boolean().optional(),
	asSoldTo: z.boolean().optional(),
	city: z.string().max(100).optional(),
	contactDescription: z.string().max(100).optional(),
	country: z.string().max(64).optional(),
	county: z.string().max(100).optional(),
	fax: z.string().max(40).optional(),
	firstName: z.string().max(100).optional(),
	homePhone: z.string().max(40).optional(),
	lastName: z.string().max(100).optional(),
	mobilePhone: z.string().max(100).optional(),
	nickname: z.string().max(100).optional(),
	otherPhone: z.string().max(40).optional(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).optional(),
	personalEmail: z.string().max(80).optional(),
	state: z.string().max(100).optional(),
	taxRegion: z.string().max(100).optional(),
	workEmail: z.string().max(80).optional(),
	workPhone: z.string().max(40).optional(),
	zipCode: z.string().max(20).optional(),
});
export const args91 = z.strictObject({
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
	contactId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutContactBody370,
});
export const args92 = z.strictObject({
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
	contactId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ destinationAccountKey: z.string().optional() }),
});
export const responseGetContactSnapshotResult371 = z.object({
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	asBillTo: z.boolean().nullish(),
	asShipTo: z.boolean().nullish(),
	asSoldTo: z.boolean().nullish(),
	city: z.string().nullish(),
	contactId: z.string().nullish(),
	country: z.string().nullable().nullish(),
	county: z.string().nullable().nullish(),
	fax: z.string().nullish(),
	firstName: z.string().nullish(),
	homePhone: z.string().nullish(),
	id: z.string().min(1),
	lastName: z.string().nullish(),
	mobilePhone: z.string().nullish(),
	nickname: z.string().nullish(),
	otherPhone: z.string().nullish(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).nullish(),
	postalCode: z.string().nullish(),
	state: z.string().nullish(),
	taxRegion: z.string().nullish(),
	workPhone: z.string().nullish(),
});
export const args94 = z.strictObject({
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
	'contact-snapshot-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputBillToContact372 = z.strictObject({
	address1: z.string().max(255).optional(),
	address2: z.string().max(255).optional(),
	city: z.string().max(100).optional(),
	contactDescription: z.string().max(100).optional(),
	country: z.string().max(64).optional(),
	county: z.string().max(100).optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	fax: z.string().max(40).optional(),
	firstName: z.string().max(100),
	homePhone: z.string().max(40).optional(),
	lastName: z.string().max(100),
	mobilePhone: z.string().max(40).optional(),
	nickname: z.string().max(100).optional(),
	otherPhone: z.string().max(40).optional(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).optional(),
	personalEmail: z.email().max(80).optional(),
	postalCode: z.string().max(20).optional(),
	state: z.string().max(100).optional(),
	taxRegion: z.string().max(100).optional(),
	workEmail: z.email().max(80).optional(),
	workPhone: z.string().max(40).optional(),
});
export const inputType373 = z.literal([
	'PayPalEC',
	'PayPalNativeEC',
	'PayPalAdaptive',
	'CreditCard',
	'CreditCardReferenceTransaction',
]);
export const inputPaymentMethod374 = z.strictObject({
	type: inputType373,
	secondTokenId: z.string().optional(),
	tokenId: z.string().optional(),
	BAID: z.string().optional(),
	email: z.string().optional(),
	preapprovalKey: z.string().optional(),
	cardHolderInfo: inputCardHolderInfo296.optional(),
	cardNumber: z.string().optional(),
	cardType: z.string().optional(),
	checkDuplicated: z.boolean().optional(),
	expirationMonth: z.string().optional(),
	expirationYear: z.string().optional(),
	mitConsentAgreementRef: z.string().max(128).optional(),
	mitConsentAgreementSrc: z.literal(['External']).optional(),
	mitNetworkTransactionId: z.string().max(128).optional(),
	mitProfileAction: z.literal(['Activate', 'Persist']).optional(),
	mitProfileAgreedOn: z.iso.date().optional(),
	mitProfileType: z.literal(['Recurring']).optional(),
	securityCode: z.string().optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	ipAddress: z.string().optional(),
	makeDefault: z.boolean().optional(),
});
export const inputTaxInfo375 = z.strictObject({
	VATId: z.string().max(25).optional(),
	companyCode: z.string().max(50).optional(),
	exemptCertificateId: z.string().max(32).optional(),
	exemptCertificateType: z.string().max(32).optional(),
	exemptDescription: z.string().max(500).optional(),
	exemptEffectiveDate: z.iso.date().optional(),
	exemptExpirationDate: z.iso.date().optional(),
	exemptIssuingJurisdiction: z.string().max(32).optional(),
	exemptStatus: z.literal(['No', 'Yes', 'PendingVerification']).optional(),
});
export const inputAccountData376 = z.strictObject({
	accountNumber: z.string().max(70).optional(),
	autoPay: z.boolean().optional(),
	batch: z.string().optional(),
	billCycleDay: z.int().min(0).max(31),
	billToContact: inputBillToContact372,
	communicationProfileId: z.string().optional(),
	creditMemoTemplateId: z.string().optional(),
	crmId: z.string().max(100).optional(),
	currency: z.string(),
	customFields: z.record(z.string(), z.json()).optional(),
	debitMemoTemplateId: z.string().optional(),
	invoiceTemplateId: z.string().optional(),
	name: z.string().max(255),
	notes: z.string().max(65535).optional(),
	organizationLabel: z.string().optional(),
	paymentMethod: inputPaymentMethod374.optional(),
	paymentTerm: z.string().optional(),
	purchaseOrderNumber: z.string().max(100).optional(),
	sequenceSetId: z.string().nullable().optional(),
	shipToContact: inputBillToContact372.optional(),
	soldToContact: inputBillToContact372.optional(),
	taxInfo: inputTaxInfo375.optional(),
});
export const inputOptions377 = z.strictObject({
	billingTargetDate: z.iso.date().optional(),
	collectPayment: z.boolean().optional(),
	maxSubscriptionsPerAccount: z.number().optional(),
	runBilling: z.boolean().optional(),
});
export const inputPaymentData378 = z.strictObject({
	authTransactionId: z.string().optional(),
	authorizedAmount: z.number().optional(),
	authorizedCurrency: z.string().optional(),
});
export const inputRatePlansItem379 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	productRatePlanId: z.string().optional(),
});
export const inputInitialTerm380 = z.strictObject({
	period: z.int().optional(),
	periodType: z.literal(['Month', 'Year', 'Day', 'Week']).optional(),
	startDate: z.iso.date().optional(),
	termType: z.literal(['TERMED', 'EVERGREEN']),
});
export const inputRenewalTerms381 = z.strictObject({
	period: z.int().optional(),
	periodType: z.literal(['Month', 'Year', 'Day', 'Week']).optional(),
});
export const inputTerms382 = z.strictObject({
	autoRenew: z.boolean().optional(),
	initialTerm: inputInitialTerm380,
	renewalSetting: z
		.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
		.optional(),
	renewalTerms: inputRenewalTerms381.optional(),
});
export const inputSubscriptionData383 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	invoiceSeparately: z.boolean().optional(),
	notes: z.string().max(500).optional(),
	ratePlans: z.array(inputRatePlansItem379).optional(),
	startDate: z.iso.date().optional(),
	subscriptionNumber: z.string().max(100).optional(),
	terms: inputTerms382.optional(),
});
export const inputPostSignUpBody384 = z.strictObject({
	accountData: inputAccountData376.optional(),
	accountIdentifierField: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	options: inputOptions377.optional(),
	paymentData: inputPaymentData378.optional(),
	subscriptionData: inputSubscriptionData383.optional(),
});
export const responsePostSignUpResult385 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	creditMemoNumber: z.string().nullish(),
	invoiceId: z.string().nullish(),
	invoiceNumber: z.string().nullish(),
	orderNumber: z.string().nullish(),
	paidAmount: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentNumber: z.string().nullish(),
	processId: z.string().nullish(),
	status: z.literal(['Completed', 'Pending']).nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	success: z.boolean(),
});
export const args95 = z.strictObject({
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
	body: inputPostSignUpBody384,
});
export const inputBillingRule386 = z.literal([
	'TriggerWithoutFulfillment',
	'TriggerAsFulfillmentOccurs',
]);
export const inputItemState387 = z.literal([
	'Draft',
	'Executing',
	'Booked',
	'SentToBilling',
	'Complete',
	'Cancelled',
]);
export const inputOrderLineItemsItem388 = z.strictObject({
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
	currency: z.string().optional(),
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
	itemCategory: z.literal(['Sales', 'Return']).optional(),
	itemName: z.string().optional(),
	itemNumber: z.string().optional(),
	itemState: inputItemState387.optional(),
	itemType: z.literal(['Product', 'Fee', 'Services']).optional(),
	listPricePerUnit: z.number().optional(),
	originalOrderLineItemNumber: z.string().optional(),
	originalOrderNumber: z.string().optional(),
	ownerAccountNumber: z.string().optional(),
	productCode: z.string().optional(),
	productRatePlanChargeId: z.string().optional(),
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
	soldTo: z.json().optional(),
	taxCode: z.string().optional(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).optional(),
	transactionEndDate: z.iso.date().optional(),
	transactionStartDate: z.iso.date().optional(),
	unbilledReceivablesAccountingCode: z.string().optional(),
});
export const inputShipToContact389 = z.strictObject({
	address1: z.string().max(255).optional(),
	address2: z.string().max(255).optional(),
	city: z.string().max(100).optional(),
	country: z.string().max(64).optional(),
	county: z.string().max(100).optional(),
	postalCode: z.string().max(20).optional(),
	state: z.string().max(100).optional(),
	taxRegion: z.string().max(100).optional(),
});
export const inputPreviewAccountInfo390 = z.strictObject({
	billCycleDay: z.int().min(0).max(31),
	currency: z.string().max(3),
	customFields: z.record(z.string(), z.json()).optional(),
	shipToContact: inputShipToContact389.optional(),
	soldToContact: inputShipToContact389.optional(),
	taxInfo: inputTaxInfo375.optional(),
});
export const inputPreviewTypesItem391 = z.literal([
	'ChargeMetrics',
	'BillingDocs',
	'OrderDeltaMetrics',
	'OrderMetrics',
	'RampMetrics',
	'RampDeltaMetrics',
	'Funds',
]);
export const inputPreviewOptions392 = z.strictObject({
	previewNumberOfPeriods: z.int().optional(),
	previewThruType: z
		.literal(['SpecificDate', 'TermEnd', 'NumberOfPeriods'])
		.optional(),
	previewTypes: z.array(inputPreviewTypesItem391).optional(),
	skipTax: z.boolean().optional(),
	specificPreviewThruDate: z.iso.date().optional(),
	validateScheduledOrders: z.boolean().optional(),
	chargeTypeToExclude: z
		.array(z.literal(['OneTime', 'Recurring', 'Usage']))
		.optional(),
	documentDate: z.iso.date().optional(),
});
export const inputBillCycleType393 = z.literal([
	'DefaultFromCustomer',
	'SpecificDayofMonth',
	'SubscriptionStartDay',
	'ChargeTriggerDay',
	'SpecificDayofWeek',
]);
export const inputBillingPeriod394 = z.literal([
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
	'Specific_Days',
]);
export const inputBilling395 = z.strictObject({
	billCycleDay: z.int().min(0).max(31).optional(),
	billCycleType: inputBillCycleType393.optional(),
	billingPeriod: inputBillingPeriod394.optional(),
	billingPeriodAlignment: responseBillingPeriodAlignment41.optional(),
	billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).optional(),
	specificBillingPeriod: z.int().optional(),
	weeklyBillCycleDay: inputWeeklyBillCycleDay70.optional(),
});
export const inputEndDateCondition396 = z
	.literal([
		'Subscription_End',
		'Fixed_Period',
		'Specific_End_Date',
		'One_Time',
	])
	.nullable();
export const inputEndDatePolicy397 = z.literal([
	'AlignToApplyToCharge',
	'SpecificEndDate',
	'FixedPeriod',
]);
export const inputUpToPeriodsType398 = z
	.literal(['Billing_Periods', 'Days', 'Weeks', 'Months', 'Years'])
	.nullable();
export const inputEndDate399 = z.strictObject({
	endDateCondition: inputEndDateCondition396.optional(),
	endDatePolicy: inputEndDatePolicy397.optional(),
	specificEndDate: z.iso.date().nullable().optional(),
	upToPeriods: z.int().nullable().optional(),
	upToPeriodsType: inputUpToPeriodsType398.optional(),
});
export const inputNegotiatedPriceTableItem400 = z.strictObject({
	items: z.record(z.string(), z.json()).optional(),
});
export const inputChargeModelConfiguration401 = z.strictObject({
	customFieldPerUnitRate: z.json().optional(),
	customFieldTotalAmount: z.json().optional(),
	formula: z.json().optional(),
});
export const inputChargeModelData402 = z.strictObject({
	chargeModelConfiguration: inputChargeModelConfiguration401.optional(),
	quantity: z.number().min(0).optional(),
	tiers: z.array(z.json()).optional(),
});
export const inputDiscount403 = z.strictObject({
	applyDiscountTo: responseApplyDiscountTo72.optional(),
	applyToBillingPeriodPartially: z.boolean().optional(),
	discountAmount: z.number().optional(),
	discountApplyDetails: z.array(z.json()).optional(),
	discountClass: z.string().optional(),
	discountLevel: z.literal(['rateplan', 'subscription', 'account']).optional(),
	discountPercentage: z.number().optional(),
	originalDiscountAmount: z.number().optional(),
	originalDiscountPercentage: z.number().optional(),
	originalListDiscountAmount: z.number().optional(),
	originalListDiscountPercentage: z.number().optional(),
	priceChangeOption: inputPriceChangeOption65.optional(),
});
export const inputOneTimeFlatFee404 = z.strictObject({
	listPrice: z.number(),
	originalListPrice: z.number().optional(),
});
export const inputOneTimePerUnit405 = z.strictObject({
	listPrice: z.number().optional(),
	originalListPrice: z.number().optional(),
	quantity: z.number().min(0).optional(),
	uom: z.number().optional(),
});
export const inputOneTimeTiered406 = z.strictObject({
	quantity: z.number().min(0).optional(),
	tiers: z.array(z.json()).optional(),
	uom: z.number().optional(),
});
export const inputRecurringCalculated407 = z.strictObject({
	clearingExistingMinimumAmount: z.boolean().optional(),
	clearingExistingMaximumAmount: z.boolean().optional(),
	eligibleAccountConditions: z.record(z.string(), z.json()).optional(),
	eligibleChargeConditions: z.record(z.string(), z.json()).optional(),
	minimumAmount: z.number().optional(),
	maximumAmount: z.number().optional(),
	percentage: z.number(),
});
export const inputDeliverySchedule408 = z.strictObject({
	frequency: z.json().optional(),
	friday: z.json().optional(),
	monday: z.json().optional(),
	saturday: z.json().optional(),
	sunday: z.json().optional(),
	thursday: z.json().optional(),
	tuesday: z.json().optional(),
	wednesday: z.json().optional(),
});
export const inputRecurringDeliveryBased409 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	deliverySchedule: inputDeliverySchedule408.optional(),
	listPrice: z.number().optional(),
});
export const inputRecurringFlatFee410 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	listPrice: z.number().optional(),
	listPriceBase: inputListPriceBase133.optional(),
	originalListPrice: z.number().optional(),
	specificListPriceBase: z.int().min(1).max(200).optional(),
});
export const inputRecurringPerUnit411 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	listPrice: z.number().optional(),
	listPriceBase: inputListPriceBase133.optional(),
	originalListPrice: z.number().optional(),
	quantity: z.number().min(0).optional(),
	specificListPriceBase: z.int().min(1).max(200).optional(),
	uom: z.number().optional(),
});
export const inputRecurringTiered412 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	listPriceBase: inputListPriceBase133.optional(),
	quantity: z.number().min(0).optional(),
	specificListPriceBase: z.int().min(1).max(200).optional(),
	tiers: z.array(z.json()).optional(),
	uom: z.number().optional(),
});
export const inputPricing413 = z.strictObject({
	chargeModelData: inputChargeModelData402.optional(),
	discount: inputDiscount403.optional(),
	oneTimeFlatFee: inputOneTimeFlatFee404.optional(),
	oneTimePerUnit: inputOneTimePerUnit405.optional(),
	oneTimeTiered: inputOneTimeTiered406.optional(),
	oneTimeVolume: inputOneTimeTiered406.optional(),
	recurringCalculated: inputRecurringCalculated407.optional(),
	recurringDeliveryBased: inputRecurringDeliveryBased409.optional(),
	recurringFlatFee: inputRecurringFlatFee410.optional(),
	recurringPerUnit: inputRecurringPerUnit411.optional(),
	recurringTiered: inputRecurringTiered412.optional(),
	recurringVolume: inputRecurringTiered412.optional(),
});
export const inputProrationOption414 = z.literal([
	'NoProration',
	'TimeBasedProration',
	'DefaultFromTenantSetting',
	'ChargeFullPeriod',
	'CustomizeProrationOptionOverrides',
]);
export const inputRatingPropertiesOverride415 = z.strictObject({
	isProratePartialMonth: z.boolean().optional(),
	prepaymentChargeProrationRule: z
		.literal(['ProrateAmount', 'ChargeFullAmount'])
		.optional(),
	prorationUnit: z.literal(['ProrateByDay', 'ProrateByMonthFirst']).optional(),
	daysInMonth: z
		.literal(['UseActualDays', 'Assume30Days', 'Assume30DaysStrict'])
		.optional(),
});
export const inputRevRecTriggerCondition416 = z.literal([
	'Contract Effective Date',
	'Service Activation Date',
	'Customer Acceptance Date',
]);
export const inputTriggerEvent417 = z.literal([
	'ContractEffective',
	'ServiceActivation',
	'CustomerAcceptance',
	'SpecificDate',
]);
export const inputStartDate418 = z.strictObject({
	specificTriggerDate: z.iso.date().optional(),
	triggerEvent: inputTriggerEvent417.optional(),
});
export const inputChargeOverridesItem419 = z.strictObject({
	accountReceivableAccountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	billing: inputBilling395.optional(),
	chargeFunction: z
		.literal(['CommitmentTrueUp', 'CreditCommitment'])
		.optional(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.optional(),
	chargeModel: z.string().optional(),
	chargeNumber: z.string().max(50).optional(),
	chargeType: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	drawdownRate: z.number().optional(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).optional(),
	drawdownPriority: z.int().optional(),
	endDate: inputEndDate399.optional(),
	estimatedStartDate: z.iso.date().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	fundSupportAccountHierarchy: z.boolean().optional(),
	isAllocationEligible: z.boolean().optional(),
	isRollover: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	name: z.string().optional(),
	negotiatedPriceTable: z.array(inputNegotiatedPriceTableItem400).optional(),
	pobPolicy: z.string().optional(),
	prepaidQuantity: z.number().optional(),
	prepaymentUnitType: z.literal(['UNIT']).optional(),
	pricing: inputPricing413.optional(),
	pricingAttributes: z.record(z.string(), z.json()).optional(),
	productCategory: z.string().optional(),
	productClass: z.string().optional(),
	productFamily: z.string().optional(),
	productLine: z.string().optional(),
	productRatePlanChargeId: z.string(),
	productRatePlanChargeNumber: z.string().optional(),
	prorationOption: inputProrationOption414.optional(),
	ratingPropertiesOverride: inputRatingPropertiesOverride415.optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().max(70).optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.optional(),
	revenueRecognitionRuleName: z.string().optional(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).optional(),
	rolloverEndDate: z.iso.date().optional(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.optional(),
	rolloverFundPriority: z.int().optional(),
	rolloverPeriodLength: z.int().optional(),
	rolloverPeriods: z.number().optional(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.optional(),
	startDate: inputStartDate418.optional(),
	unBilledReceivablesAccountingCode: z.string().optional(),
	uniqueToken: z.string().max(50).optional(),
	upsellOriginChargeNumber: z.string().optional(),
	validityPeriodType: responseValidityPeriodType24.optional(),
	specificValidityPeriodLength: z.int().optional(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.optional(),
	validityPeriodAnchorDate: z.iso.date().optional(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.optional(),
	taxCode: z.string().optional(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).optional(),
	taxable: z.boolean().optional(),
});
export const inputSubscriptionProductFeaturesItem420 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	featureId: z.string(),
});
export const inputAddProduct421 = z.strictObject({
	chargeOverrides: z.array(inputChargeOverridesItem419).optional(),
	clearingExistingFeatures: z.boolean().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	isAddingSubsetCharges: z.boolean().optional(),
	isFromExternalCatalog: z.boolean().optional(),
	productRatePlanId: z.string(),
	productRatePlanNumber: z.string().optional(),
	ratePlanName: z.string().optional(),
	subscriptionProductFeatures: z
		.array(inputSubscriptionProductFeaturesItem420)
		.optional(),
	uniqueToken: z.string().max(50).optional(),
	subscriptionRatePlanNumber: z.string().max(50).optional(),
});
export const inputCancellationPolicy422 = z.literal([
	'EndOfCurrentTerm',
	'EndOfLastInvoicePeriod',
	'SpecificDate',
]);
export const inputCancelSubscription423 = z.strictObject({
	cancellationEffectiveDate: z.iso.date().optional(),
	cancellationPolicy: inputCancellationPolicy422,
});
export const inputEffectivePolicy424 = z.literal([
	'EffectiveImmediately',
	'EffectiveEndOfBillingPeriod',
	'SpecificDate',
]);
export const inputChargeModelData425 = z.strictObject({
	chargeModelConfiguration: z.json().optional(),
	quantity: z.json().optional(),
	tiers: z.json().optional(),
});
export const inputDiscount426 = z.strictObject({
	applyDiscountTo: z.json().optional(),
	applyToBillingPeriodPartially: z.json().optional(),
	discountAmount: z.json().optional(),
	discountApplyDetails: z.json().optional(),
	discountClass: z.json().optional(),
	discountLevel: z.json().optional(),
	discountPercentage: z.json().optional(),
	originalDiscountAmount: z.json().optional(),
	originalDiscountPercentage: z.json().optional(),
	originalListDiscountAmount: z.json().optional(),
	originalListDiscountPercentage: z.json().optional(),
	priceChangeOption: z.json().optional(),
});
export const inputOneTimeFlatFee427 = z.strictObject({
	listPrice: z.json(),
	originalListPrice: z.json().optional(),
});
export const inputOneTimePerUnit428 = z.strictObject({
	listPrice: z.json().optional(),
	originalListPrice: z.json().optional(),
	quantity: z.json().optional(),
	uom: z.json().optional(),
});
export const inputOneTimeTiered429 = z.strictObject({
	quantity: z.json().optional(),
	tiers: z.json().optional(),
	uom: z.json().optional(),
});
export const inputRecurringCalculated430 = z.strictObject({
	clearingExistingMinimumAmount: z.json().optional(),
	clearingExistingMaximumAmount: z.json().optional(),
	eligibleAccountConditions: z.json().optional(),
	eligibleChargeConditions: z.json().optional(),
	minimumAmount: z.json().optional(),
	maximumAmount: z.json().optional(),
	percentage: z.json(),
});
export const inputRecurringDeliveryBased431 = z.strictObject({
	priceChangeOption: z.json().optional(),
	priceIncreasePercentage: z.json().optional(),
	deliverySchedule: z.json().optional(),
	listPrice: z.json().optional(),
});
export const inputRecurringFlatFee432 = z.strictObject({
	priceChangeOption: z.json().optional(),
	priceIncreasePercentage: z.json().optional(),
	listPrice: z.json().optional(),
	listPriceBase: z.json().optional(),
	originalListPrice: z.json().optional(),
	specificListPriceBase: z.json().optional(),
});
export const inputRecurringPerUnit433 = z.strictObject({
	priceChangeOption: z.json().optional(),
	priceIncreasePercentage: z.json().optional(),
	listPrice: z.json().optional(),
	listPriceBase: z.json().optional(),
	originalListPrice: z.json().optional(),
	quantity: z.json().optional(),
	specificListPriceBase: z.json().optional(),
	uom: z.json().optional(),
});
export const inputRecurringTiered434 = z.strictObject({
	priceChangeOption: z.json().optional(),
	priceIncreasePercentage: z.json().optional(),
	listPriceBase: z.json().optional(),
	quantity: z.json().optional(),
	specificListPriceBase: z.json().optional(),
	tiers: z.json().optional(),
	uom: z.json().optional(),
});
export const inputPricing435 = z.strictObject({
	chargeModelData: inputChargeModelData425.optional(),
	discount: inputDiscount426.optional(),
	oneTimeFlatFee: inputOneTimeFlatFee427.optional(),
	oneTimePerUnit: inputOneTimePerUnit428.optional(),
	oneTimeTiered: inputOneTimeTiered429.optional(),
	oneTimeVolume: inputOneTimeTiered429.optional(),
	recurringCalculated: inputRecurringCalculated430.optional(),
	recurringDeliveryBased: inputRecurringDeliveryBased431.optional(),
	recurringFlatFee: inputRecurringFlatFee432.optional(),
	recurringPerUnit: inputRecurringPerUnit433.optional(),
	recurringTiered: inputRecurringTiered434.optional(),
	recurringVolume: inputRecurringTiered434.optional(),
});
export const inputRatingPropertiesOverride436 = z.strictObject({
	isProratePartialMonth: z.boolean().optional(),
	prepaymentChargeProrationRule: z
		.literal(['ProrateAmount', 'ChargeFullAmount.'])
		.optional(),
	prorationUnit: z.literal(['ProrateByDay', 'ProrateByMonthFirst']).optional(),
	daysInMonth: z
		.literal(['UseActualDays', 'Assume30Days', 'Assume30DaysStrict'])
		.optional(),
});
export const inputStartDatePolicy437 = z.literal([
	'AlignToApplyToCharge',
	'SpecificDate',
	'EndOfLastInvoicePeriodOfApplyToCharge',
	'FixedPeriodAfterApplyToChargeStartDate',
]);
export const inputStartDate438 = z.strictObject({
	periodsAfterChargeStart: z.int().optional(),
	specificTriggerDate: z.iso.date().optional(),
	startDatePolicy: inputStartDatePolicy437.optional(),
	startPeriodsType: z.literal(['Days', 'Weeks', 'Months', 'Years']).optional(),
	triggerEvent: inputTriggerEvent417.optional(),
});
export const inputChargeOverridesItem439 = z.strictObject({
	accountReceivableAccountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	billing: inputBilling395.optional(),
	chargeFunction: z
		.literal(['CommitmentTrueUp', 'CreditCommitment'])
		.optional(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.optional(),
	chargeModel: z.string().optional(),
	chargeNumber: z.string().max(50).optional(),
	chargeType: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	drawdownPriority: z.int().optional(),
	drawdownRate: z.number().optional(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).optional(),
	endDate: inputEndDate399.optional(),
	estimatedStartDate: z.iso.date().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	fundSupportAccountHierarchy: z.boolean().optional(),
	isAllocationEligible: z.boolean().optional(),
	isRollover: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	negotiatedPriceTable: z
		.array(z.strictObject({ items: z.json().optional() }))
		.optional(),
	name: z.string().optional(),
	pobPolicy: z.string().optional(),
	prepaidQuantity: z.number().optional(),
	prepaymentUnitType: z.literal(['UNIT']).optional(),
	pricing: inputPricing435.optional(),
	pricingAttributes: z.record(z.string(), z.json()).optional(),
	productCategory: z.string().optional(),
	productClass: z.string().optional(),
	productFamily: z.string().optional(),
	productLine: z.string().optional(),
	productRatePlanChargeId: z.string(),
	productRatePlanChargeNumber: z.string().optional(),
	prorationOption: inputProrationOption414.optional(),
	ratingPropertiesOverride: inputRatingPropertiesOverride436.optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().max(70).optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.optional(),
	revenueRecognitionRuleName: z.string().optional(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).optional(),
	rolloverEndDate: z.iso.date().optional(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.optional(),
	rolloverFundPriority: z.int().optional(),
	rolloverPeriodLength: z.int().optional(),
	rolloverPeriods: z.number().optional(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.optional(),
	specificValidityPeriodLength: z.int().optional(),
	startDate: inputStartDate438.optional(),
	taxCode: z.string().optional(),
	taxMode: z.string().optional(),
	unBilledReceivablesAccountingCode: z.string().optional(),
	uniqueToken: z.string().max(50).optional(),
	upsellOriginChargeNumber: z.string().optional(),
	validityPeriodType: responseValidityPeriodType24.optional(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.optional(),
	validityPeriodAnchorDate: z.iso.date().optional(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.optional(),
});
export const inputNewProductRatePlan440 = z.strictObject({
	chargeOverrides: z.array(inputChargeOverridesItem439).optional(),
	clearingExistingFeatures: z.boolean().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	externalCatalogPlanId: z.string().optional(),
	externallyManagedPlanId: z.string().optional(),
	subscriptionRatePlanNumber: z.string().max(50).optional(),
	isFromExternalCatalog: z.boolean().optional(),
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanName: z.string().optional(),
	subscriptionProductFeatures: z
		.array(inputSubscriptionProductFeaturesItem420)
		.optional(),
	uniqueToken: z.string().max(50).optional(),
});
export const inputChangePlan441 = z.strictObject({
	effectivePolicy: inputEffectivePolicy424.optional(),
	externalCatalogPlanId: z.string().optional(),
	newProductRatePlan: inputNewProductRatePlan440,
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanId: z.string().optional(),
	resetBcd: z.boolean().optional(),
	subType: z
		.literal(['Upgrade', 'Downgrade', 'Crossgrade', 'PlanChanged'])
		.optional(),
	subscriptionRatePlanNumber: z.string().optional(),
});
export const inputBillToContact442 = z.strictObject({
	address1: z.string().max(255).optional(),
	address2: z.string().max(255).optional(),
	city: z.string().max(100).optional(),
	country: z.string().max(64).optional(),
	county: z.string().max(100).optional(),
	fax: z.string().max(40).optional(),
	firstName: z.string().min(1).max(100),
	homePhone: z.string().max(40).optional(),
	lastName: z.string().min(1).max(100),
	mobilePhone: z.string().max(40).optional(),
	nickname: z.string().max(100).optional(),
	otherPhone: z.string().max(40).optional(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).optional(),
	personalEmail: z.email().max(80).optional(),
	postalCode: z.string().max(20).optional(),
	state: z.string().max(100).optional(),
	taxRegion: z.string().max(100).optional(),
	workEmail: z.email().max(80).optional(),
	workPhone: z.string().max(40).optional(),
	contactDescription: z.string().max(100).optional(),
});
export const inputBillToContact443 = z.strictObject({
	address1: z.string().max(255).optional(),
	address2: z.string().max(255).optional(),
	city: z.string().max(100).optional(),
	contactDescription: z.string().max(100).optional(),
	country: z.string().max(64).optional(),
	county: z.string().max(100).optional(),
	fax: z.string().max(40).optional(),
	firstName: z.string().max(100),
	homePhone: z.string().max(40).optional(),
	lastName: z.string().max(100),
	mobilePhone: z.string().max(40).optional(),
	nickname: z.string().max(100).optional(),
	otherPhone: z.string().max(40).optional(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).optional(),
	personalEmail: z.email().max(80).optional(),
	postalCode: z.string().max(20).optional(),
	state: z.string().max(100).optional(),
	taxRegion: z.string().max(100).nullable().optional(),
	workEmail: z.email().max(80).optional(),
	workPhone: z.string().max(40).optional(),
});
export const inputCardHolderInfo444 = z.strictObject({
	addressLine1: z.string().max(255).optional(),
	addressLine2: z.string().max(255).optional(),
	cardHolderName: z.string().max(50).optional(),
	city: z.string().max(40).optional(),
	country: z.string().max(64).optional(),
	email: z.string().max(80).optional(),
	phone: z.string().max(40).optional(),
	state: z.string().max(50).optional(),
	zipCode: z.string().max(20).optional(),
});
export const inputCardType445 = z.literal([
	'Visa',
	'MasterCard',
	'AmericanExpress',
	'Discover',
	'JCB',
	'Diners',
	'CUP',
	'Maestro',
	'Electron',
	'AppleVisa',
	'AppleMasterCard',
	'AppleAmericanExpress',
	'AppleDiscover',
	'AppleJCB',
	'Elo',
	'Hipercard',
	'Naranja',
	'Nativa',
	'TarjetaShopping',
	'Cencosud',
	'Argencard',
	'Cabal',
]);
export const inputCreditCard446 = z.strictObject({
	cardHolderInfo: inputCardHolderInfo444.optional(),
	cardNumber: z.string().optional(),
	cardType: inputCardType445.optional(),
	expirationMonth: z.int().min(1).max(12).optional(),
	expirationYear: z.int().min(1980).max(2500).optional(),
	securityCode: z.string().optional(),
});
export const inputNewSubscriptionOwnerAccount447 = z.strictObject({
	accountNumber: z.string().max(70).optional(),
	additionalEmailAddresses: z.string().max(1200).optional(),
	allowInvoiceEdit: z.boolean().optional(),
	autoPay: z.boolean().optional(),
	batch: z.string().optional(),
	billCycleDay: z.int().min(0).max(31),
	billToContact: inputBillToContact443,
	communicationProfileId: z.string().optional(),
	creditCard: inputCreditCard446.optional(),
	creditMemoTemplateId: z.string().optional(),
	crmId: z.string().max(100).optional(),
	currency: z.string(),
	customFields: z.record(z.string(), z.json()).optional(),
	customerServiceRepName: z.string().max(50).optional(),
	debitMemoTemplateId: z.string().optional(),
	hpmCreditCardPaymentMethodId: z.string().optional(),
	invoiceDeliveryPrefsEmail: z.boolean().optional(),
	invoiceDeliveryPrefsPrint: z.boolean().optional(),
	invoiceTemplateId: z.string().optional(),
	name: z.string().max(255),
	notes: z.string().max(65535).optional(),
	parentId: z.string().optional(),
	paymentGateway: z.string().max(40).optional(),
	paymentMethod: inputPaymentMethod321.optional(),
	paymentTerm: z.string().optional(),
	purchaseOrderNumber: z.string().max(100).optional(),
	salesRep: z.string().max(50).optional(),
	soldToContact: inputBillToContact443.optional(),
	taxInfo: inputTaxInfo375.optional(),
});
export const inputBilling448 = z.strictObject({
	billCycleDay: z.json().optional(),
	billCycleType: z.json().optional(),
	billingPeriod: z.json().optional(),
	billingPeriodAlignment: z.json().optional(),
	billingTiming: z.json().optional(),
	specificBillingPeriod: z.json().optional(),
	weeklyBillCycleDay: z.json().optional(),
});
export const inputEndDate449 = z.strictObject({
	endDateCondition: z.json().optional(),
	endDatePolicy: z.json().optional(),
	specificEndDate: z.json().optional(),
	upToPeriods: z.json().optional(),
	upToPeriodsType: z.json().optional(),
});
export const inputPricing450 = z.strictObject({
	chargeModelData: z.json().optional(),
	discount: z.json().optional(),
	oneTimeFlatFee: z.json().optional(),
	oneTimePerUnit: z.json().optional(),
	oneTimeTiered: z.json().optional(),
	oneTimeVolume: z.json().optional(),
	recurringCalculated: z.json().optional(),
	recurringDeliveryBased: z.json().optional(),
	recurringFlatFee: z.json().optional(),
	recurringPerUnit: z.json().optional(),
	recurringTiered: z.json().optional(),
	recurringVolume: z.json().optional(),
});
export const inputRatingPropertiesOverride451 = z.strictObject({
	isProratePartialMonth: z.json().optional(),
	prepaymentChargeProrationRule: z.json().optional(),
	prorationUnit: z.json().optional(),
	daysInMonth: z.json().optional(),
});
export const inputStartDate452 = z.strictObject({
	specificTriggerDate: z.json().optional(),
	triggerEvent: z.json().optional(),
});
export const inputChargeOverridesItem453 = z.strictObject({
	accountReceivableAccountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	billing: inputBilling448.optional(),
	chargeFunction: z
		.literal(['CommitmentTrueUp', 'CreditCommitment'])
		.optional(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.optional(),
	chargeModel: z.string().optional(),
	chargeNumber: z.string().max(50).optional(),
	chargeType: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	drawdownRate: z.number().optional(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).optional(),
	drawdownPriority: z.int().optional(),
	endDate: inputEndDate449.optional(),
	estimatedStartDate: z.iso.date().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	fundSupportAccountHierarchy: z.boolean().optional(),
	isAllocationEligible: z.boolean().optional(),
	isRollover: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	name: z.string().optional(),
	negotiatedPriceTable: z.array(z.json()).optional(),
	pobPolicy: z.string().optional(),
	prepaidQuantity: z.number().optional(),
	prepaymentUnitType: z.literal(['UNIT']).optional(),
	pricing: inputPricing450.optional(),
	pricingAttributes: z.record(z.string(), z.json()).optional(),
	productCategory: z.string().optional(),
	productClass: z.string().optional(),
	productFamily: z.string().optional(),
	productLine: z.string().optional(),
	productRatePlanChargeId: z.string(),
	productRatePlanChargeNumber: z.string().optional(),
	prorationOption: inputProrationOption414.optional(),
	ratingPropertiesOverride: inputRatingPropertiesOverride451.optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().max(70).optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.optional(),
	revenueRecognitionRuleName: z.string().optional(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).optional(),
	rolloverEndDate: z.iso.date().optional(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.optional(),
	rolloverFundPriority: z.int().optional(),
	rolloverPeriodLength: z.int().optional(),
	rolloverPeriods: z.number().optional(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.optional(),
	startDate: inputStartDate452.optional(),
	unBilledReceivablesAccountingCode: z.string().optional(),
	uniqueToken: z.string().max(50).optional(),
	upsellOriginChargeNumber: z.string().optional(),
	validityPeriodType: responseValidityPeriodType24.optional(),
	specificValidityPeriodLength: z.int().optional(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.optional(),
	validityPeriodAnchorDate: z.iso.date().optional(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.optional(),
	taxCode: z.string().optional(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).optional(),
	taxable: z.boolean().optional(),
});
export const inputSubscribeToRatePlansItem454 = z.strictObject({
	chargeOverrides: z.array(inputChargeOverridesItem453).optional(),
	clearingExistingFeatures: z.boolean().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	isAddingSubsetCharges: z.boolean().optional(),
	isFromExternalCatalog: z.boolean().optional(),
	productRatePlanId: z.string(),
	productRatePlanNumber: z.string().optional(),
	ratePlanName: z.string().optional(),
	subscriptionProductFeatures: z
		.array(inputSubscriptionProductFeaturesItem420)
		.optional(),
	uniqueToken: z.string().max(50).optional(),
	subscriptionRatePlanNumber: z.string().max(50).optional(),
});
export const inputInitialTerm455 = z.strictObject({
	period: z.int().optional(),
	periodType: z.literal(['Month', 'Year', 'Day', 'Week']).optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
	termType: z.literal(['TERMED', 'EVERGREEN']),
});
export const inputTerms456 = z.strictObject({
	autoRenew: z.boolean().optional(),
	initialTerm: inputInitialTerm455,
	renewalSetting: z
		.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
		.optional(),
	renewalTerms: z.array(inputRenewalTerms381).optional(),
});
export const inputCreateSubscription457 = z.strictObject({
	billToContact: inputBillToContact442.optional(),
	billToContactId: z.string().optional(),
	currency: z.string().max(3).optional(),
	invoiceGroupNumber: z.string().max(255).nullable().optional(),
	invoiceSeparately: z.boolean().optional(),
	invoiceTemplateId: z.string().optional(),
	newSubscriptionOwnerAccount: inputNewSubscriptionOwnerAccount447.optional(),
	notes: z.string().max(500).optional(),
	paymentTerm: z.string().optional(),
	sequenceSetId: z.string().nullable().optional(),
	shipToContact: inputBillToContact442.optional(),
	shipToContactId: z.string().optional(),
	soldToContact: inputBillToContact442.optional(),
	soldToContactId: z.string().optional(),
	subscribeToRatePlans: z.array(inputSubscribeToRatePlansItem454).optional(),
	subscriptionNumber: z.string().max(100).optional(),
	subscriptionOwnerAccountNumber: z.string().max(70).optional(),
	invoiceOwnerAccountNumber: z.string().max(70).optional(),
	terms: inputTerms456.optional(),
});
export const inputPaymentProfile458 = z.strictObject({
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
});
export const inputOwnerTransfer459 = z.strictObject({
	billToContact: inputBillToContact442.optional(),
	billToContactId: z.string().optional(),
	clearingExistingBillToContact: z.boolean().optional(),
	clearingExistingInvoiceGroupNumber: z.boolean().optional(),
	clearingExistingInvoiceTemplate: z.boolean().optional(),
	clearingExistingPaymentTerm: z.boolean().optional(),
	clearingExistingSequenceSet: z.boolean().optional(),
	clearingExistingShipToContact: z.boolean().optional(),
	clearingExistingSoldToContact: z.boolean().optional(),
	destinationAccountNumber: z.string().optional(),
	destinationInvoiceAccountNumber: z.string().optional(),
	invoiceGroupNumber: z.string().max(255).nullable().optional(),
	invoiceTemplateId: z.string().optional(),
	paymentProfile: inputPaymentProfile458.optional(),
	paymentTerm: z.string().optional(),
	sequenceSetId: z.string().nullable().optional(),
	shipToContact: inputBillToContact442.optional(),
	shipToContactId: z.string().optional(),
	soldToContact: inputBillToContact442.optional(),
	soldToContactId: z.string().optional(),
});
export const inputChargeUpdatesItem460 = z.strictObject({
	chargeNumber: z.string().optional(),
	productRatePlanChargeId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	uniqueToken: z.string().optional(),
	customFields: z.record(z.string(), z.record(z.string(), z.json())).optional(),
});
export const inputRemoveProduct461 = z.strictObject({
	externalCatalogPlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanId: z.string().optional(),
	subscriptionRatePlanNumber: z.string().optional(),
	uniqueToken: z.string().optional(),
	customFields: z.record(z.string(), z.record(z.string(), z.json())).optional(),
	chargeUpdates: z.array(inputChargeUpdatesItem460).optional(),
});
export const inputRenewSubscription462 = z.strictObject({
	billToContact: inputBillToContact442.optional(),
	billToContactId: z.string().optional(),
	clearingExistingBillToContact: z.boolean().optional(),
	clearingExistingInvoiceGroupNumber: z.boolean().optional(),
	clearingExistingInvoiceTemplate: z.boolean().optional(),
	clearingExistingPaymentTerm: z.boolean().optional(),
	clearingExistingSequenceSet: z.boolean().optional(),
	clearingExistingShipToContact: z.boolean().optional(),
	clearingExistingSoldToContact: z.boolean().optional(),
	invoiceGroupNumber: z.string().max(255).nullable().optional(),
	invoiceTemplateId: z.string().nullable().optional(),
	paymentTerm: z.string().optional(),
	sequenceSetId: z.string().nullable().optional(),
	shipToContact: inputBillToContact442.optional(),
	shipToContactId: z.string().optional(),
	soldToContact: inputBillToContact442.optional(),
	soldToContactId: z.string().optional(),
});
export const inputResumePolicy463 = z.literal([
	'Today',
	'FixedPeriodsFromSuspendDate',
	'FixedPeriodsFromToday',
	'SpecificDate',
	'SuspendDate',
]);
export const inputResume464 = z.strictObject({
	extendsTerm: z.boolean().optional(),
	resumePeriods: z.int().optional(),
	resumePeriodsType: z.literal(['Day', 'Week', 'Month', 'Year']).optional(),
	resumePolicy: inputResumePolicy463,
	resumeSpecificDate: z.iso.date().optional(),
});
export const inputSuspendPolicy465 = z.literal([
	'Today',
	'EndOfLastInvoicePeriod',
	'FixedPeriodsFromToday',
	'SpecificDate',
]);
export const inputSuspend466 = z.strictObject({
	suspendPeriods: z.int().optional(),
	suspendPeriodsType: z.literal(['Day', 'Week', 'Month', 'Year']).optional(),
	suspendPolicy: inputSuspendPolicy465,
	suspendSpecificDate: z.iso.date().optional(),
});
export const inputLastTerm467 = z.strictObject({
	period: z.int().min(0).optional(),
	periodType: z.literal(['Month', 'Year', 'Day', 'Week']).optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
	termType: z.literal(['TERMED', 'EVERGREEN']),
});
export const inputTermsAndConditions468 = z.strictObject({
	autoRenew: z.boolean().optional(),
	billToContact: inputBillToContact442.optional(),
	billToContactId: z.string().optional(),
	clearingExistingBillToContact: z.boolean().optional(),
	clearingExistingInvoiceGroupNumber: z.boolean().optional(),
	clearingExistingInvoiceTemplate: z.boolean().optional(),
	clearingExistingPaymentTerm: z.boolean().optional(),
	clearingExistingSequenceSet: z.boolean().optional(),
	clearingExistingShipToContact: z.boolean().optional(),
	clearingExistingSoldToContact: z.boolean().optional(),
	communicationProfileId: z.string().optional(),
	clearingExistingCommunicationProfile: z.boolean().optional(),
	invoiceGroupNumber: z.string().max(255).nullable().optional(),
	invoiceSeparately: z.boolean().optional(),
	invoiceTemplateId: z.string().optional(),
	lastTerm: inputLastTerm467.optional(),
	paymentProfile: inputPaymentProfile458.optional(),
	paymentTerm: z.string().optional(),
	renewalSetting: z
		.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
		.optional(),
	renewalTerms: z.array(inputRenewalTerms381).optional(),
	scheduledCancelDate: z.iso.date().optional(),
	scheduledSuspendDate: z.iso.date().optional(),
	scheduledResumeDate: z.iso.date().optional(),
	clearingScheduledCancelDate: z.boolean().optional(),
	clearingScheduledSuspendDate: z.boolean().optional(),
	clearingScheduledResumeDate: z.boolean().optional(),
	sequenceSetId: z.string().optional(),
	shipToContact: inputBillToContact442.optional(),
	shipToContactId: z.string().optional(),
	soldToContact: inputBillToContact442.optional(),
	soldToContactId: z.string().optional(),
});
export const inputTriggerDatesItem469 = z.strictObject({
	name: responseTriggerEvent56.optional(),
	triggerDate: z.iso.date().optional(),
});
export const inputType470 = z.literal([
	'CreateSubscription',
	'TermsAndConditions',
	'AddProduct',
	'UpdateProduct',
	'RemoveProduct',
	'RenewSubscription',
	'CancelSubscription',
	'OwnerTransfer',
	'Suspend',
	'Resume',
	'ChangePlan',
	'Revert',
]);
export const inputBillingPeriodAlignment471 = z
	.literal([
		'AlignToCharge',
		'AlignToSubscriptionStart',
		'AlignToTermStart',
		'AlignToTermEnd',
	])
	.nullable();
export const inputBilling472 = z.strictObject({
	billingPeriodAlignment: inputBillingPeriodAlignment471.optional(),
});
export const inputDiscount473 = z.strictObject({
	applyDiscountTo: responseApplyDiscountTo72.optional(),
	discountLevel: z.literal(['rateplan', 'subscription', 'account']).optional(),
	discountPercentage: z.number().optional(),
	originalListDiscountPercentage: z.number().optional(),
	priceChangeOption: z
		.literal(['NoChange', 'UseLatestProductCatalogPricing'])
		.optional(),
});
export const inputRecurringCalcualated474 = z.strictObject({
	clearingExistingMinimumAmount: z.boolean().optional(),
	clearingExistingMaximumAmount: z.boolean().optional(),
	minimumAmount: z.number().optional(),
	maximumAmount: z.number().optional(),
	percentage: z.number(),
});
export const inputRecurringFlatFee475 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	listPrice: z.number().optional(),
	originalListPrice: z.number().optional(),
});
export const inputRecurringPerUnit476 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	listPrice: z.number().optional(),
	originalListPrice: z.number().optional(),
	quantity: z.number().min(0).optional(),
});
export const inputRecurringTiered477 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	quantity: z.number().min(0).optional(),
	tiers: z.array(z.json()).optional(),
});
export const inputPricing478 = z.strictObject({
	chargeModelData: inputChargeModelData402.optional(),
	discount: inputDiscount473.optional(),
	recurringCalcualated: inputRecurringCalcualated474.optional(),
	recurringFlatFee: inputRecurringFlatFee475.optional(),
	recurringPerUnit: inputRecurringPerUnit476.optional(),
	recurringTiered: inputRecurringTiered477.optional(),
	recurringVolume: inputRecurringTiered477.optional(),
});
export const inputChargeUpdatesItem479 = z.strictObject({
	billing: inputBilling472.optional(),
	chargeNumber: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	effectiveDate: inputStartDate418.optional(),
	estimatedStartDate: z.iso.date().optional(),
	negotiatedPriceTable: z.array(inputNegotiatedPriceTableItem400).optional(),
	prepaidQuantity: z.number().optional(),
	pricingAttributes: z.record(z.string(), z.json()).optional(),
	pricing: inputPricing478.optional(),
	productRatePlanChargeId: z.string().optional(),
	productRatePlanChargeNumber: z.string().optional(),
	uniqueToken: z.string().optional(),
});
export const inputBillCycleType480 = z
	.literal([
		'DefaultFromCustomer',
		'SpecificDayofMonth',
		'SubscriptionStartDay',
		'ChargeTriggerDay',
		'SpecificDayofWeek',
		'TermStartDay',
		'TermEndDay',
	])
	.nullable();
export const inputBillingPeriod481 = z
	.literal([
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
		'Specific_Days',
	])
	.nullable();
export const inputWeeklyBillCycleDay482 = z
	.literal([
		'Sunday',
		'Monday',
		'Tuesday',
		'Wednesday',
		'Thursday',
		'Friday',
		'Saturday',
	])
	.nullable();
export const inputBilling483 = z.strictObject({
	billCycleDay: z.int().min(0).max(31).optional(),
	billCycleType: inputBillCycleType480.optional(),
	billingPeriod: inputBillingPeriod481.optional(),
	billingPeriodAlignment: inputBillingPeriodAlignment471.optional(),
	billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).nullable().optional(),
	specificBillingPeriod: z.int().nullable().optional(),
	weeklyBillCycleDay: inputWeeklyBillCycleDay482.optional(),
});
export const inputChargeModel484 = z.literal([
	'FlatFee',
	'PerUnit',
	'Volume',
	'Tiered',
	'TieredWithOverage',
	'DiscountFixedAmount',
	'DiscountPercentage',
	'MultiAttributePricing',
	'PreratedPerUnit',
	'PreratedPricing',
	'HighWatermarkVolumePricing',
	'HighWatermarkTieredPricing',
	'Delivery',
	'Calculated',
]);
export const inputUsageOverage485 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	includedUnits: z.number().min(0).optional(),
	numberOfPeriods: z.int().min(1).optional(),
	originalListPrice: z.number().optional(),
	overagePrice: z.number().optional(),
	overageUnusedUnitsCreditOption: z
		.literal(['NoCredit', 'CreditBySpecificRate'])
		.optional(),
	unusedUnitsCreditRates: z.number().optional(),
});
export const inputRatingGroup486 = z.literal([
	'ByBillingPeriod',
	'ByUsageStartDate',
	'ByUsageRecord',
	'ByUsageUpload',
]);
export const inputUsagePerUnit487 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	listPrice: z.number().optional(),
	originalListPrice: z.number().optional(),
	ratingGroup: inputRatingGroup486.optional(),
	uom: z.number().optional(),
});
export const inputUsageTiered488 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	ratingGroup: inputRatingGroup486.optional(),
	tiers: z.array(z.json()).optional(),
	uom: z.string().optional(),
});
export const inputUsageTieredWithOverage489 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	numberOfPeriods: z.int().min(1).optional(),
	originalListPrice: z.number().optional(),
	overagePrice: z.number().optional(),
	overageUnusedUnitsCreditOption: z
		.literal(['NoCredit', 'CreditBySpecificRate'])
		.optional(),
	tiers: z.array(z.json()).optional(),
	unusedUnitsCreditRates: z.number().optional(),
});
export const inputUsageVolume490 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	ratingGroup: inputRatingGroup486.optional(),
	tiers: z.array(z.json()).optional(),
	uom: z.number().optional(),
});
export const inputPricing491 = z.strictObject({
	chargeModelData: inputChargeModelData402.optional(),
	discount: inputDiscount403.optional(),
	oneTimeFlatFee: inputOneTimeFlatFee404.optional(),
	oneTimePerUnit: inputOneTimePerUnit405.optional(),
	oneTimeTiered: inputOneTimeTiered406.optional(),
	oneTimeVolume: inputOneTimeTiered406.optional(),
	recurringCalculated: inputRecurringCalculated407.optional(),
	recurringDelivery: inputRecurringDeliveryBased409.optional(),
	recurringFlatFee: inputRecurringFlatFee410.optional(),
	recurringPerUnit: inputRecurringPerUnit411.optional(),
	recurringTiered: inputRecurringTiered412.optional(),
	recurringVolume: inputRecurringTiered412.optional(),
	usageFlatFee: inputRecurringFlatFee475.optional(),
	usageOverage: inputUsageOverage485.optional(),
	usagePerUnit: inputUsagePerUnit487.optional(),
	usageTiered: inputUsageTiered488.optional(),
	usageTieredWithOverage: inputUsageTieredWithOverage489.optional(),
	usageVolume: inputUsageVolume490.optional(),
});
export const inputStartDate492 = z.strictObject({
	periodsAfterChargeStart: z.int().optional(),
	specificTriggerDate: z.iso.date().nullable().optional(),
	startDatePolicy: inputStartDatePolicy437.optional(),
	startPeriodsType: z.literal(['Days', 'Weeks', 'Months', 'Years']).optional(),
	triggerEvent: inputTriggerEvent417.optional(),
});
export const inputChargeOverridesItem493 = z.strictObject({
	accountReceivableAccountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	billing: inputBilling483.optional(),
	chargeFunction: responseChargeFunction15.optional(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.optional(),
	chargeModel: inputChargeModel484.optional(),
	chargeNumber: z.string().max(50).optional(),
	chargeType: z.literal(['OneTime', 'Recurring', 'Usage', 'Others']).optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	drawdownPriority: z.int().optional(),
	drawdownRate: z.number().optional(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).optional(),
	endDate: inputEndDate399.optional(),
	estimatedStartDate: z.iso.date().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	fundSupportAccountHierarchy: z.boolean().optional(),
	isAllocationEligible: z.boolean().optional(),
	isRollover: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	name: z.string().optional(),
	negotiatedPriceTable: z.array(inputNegotiatedPriceTableItem400).optional(),
	pobPolicy: z.string().optional(),
	prepaidQuantity: z.number().optional(),
	prepaymentUnitType: z.literal(['UNIT', 'CURRENCY']).optional(),
	pricing: inputPricing491.optional(),
	pricingAttributes: z.record(z.string(), z.json()).optional(),
	productCategory: z.string().optional(),
	productClass: z.string().optional(),
	productFamily: z.string().optional(),
	productLine: z.string().optional(),
	productRatePlanChargeNumber: z.string().optional(),
	productRateplanChargeId: z.string(),
	prorationOption: inputProrationOption414.optional(),
	ratingPropertiesOverride: inputRatingPropertiesOverride415.optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().max(70).optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.optional(),
	revenueRecognitionRuleName: responseRevenueRecognitionRuleName55.optional(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).optional(),
	rolloverEndDate: z.iso.date().optional(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.optional(),
	rolloverFundPriority: z.int().optional(),
	rolloverPeriodLength: z.int().optional(),
	rolloverPeriods: z.number().optional(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.optional(),
	startDate: inputStartDate492.optional(),
	specificValidityPeriodLength: z.int().optional(),
	taxCode: z.string().optional(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).optional(),
	taxable: z.boolean().optional(),
	unBilledReceivablesAccountingCode: z.string().optional(),
	uniqueToken: z.string().max(50).nullable().optional(),
	validityPeriodType: responseValidityPeriodType24.optional(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.optional(),
	validityPeriodAnchorDate: z.iso.date().optional(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.optional(),
});
export const inputChargeRemovalsItem494 = z.strictObject({
	chargeNumber: z.string().max(50).optional(),
	uniqueToken: z.string().max(50).optional(),
});
export const inputUpdateProduct495 = z.strictObject({
	chargeUpdates: z.array(inputChargeUpdatesItem479).optional(),
	chargeOverrides: z.array(inputChargeOverridesItem493).optional(),
	chargeRemovals: z.array(inputChargeRemovalsItem494).optional(),
	clearingExistingFeatures: z.boolean().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	isAddingSubsetCharges: z.boolean().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanId: z.string().optional(),
	specificUpdateDate: z.iso.date().optional(),
	subscriptionProductFeatures: z
		.array(inputSubscriptionProductFeaturesItem420)
		.optional(),
	subscriptionRatePlanNumber: z.string().optional(),
	uniqueToken: z.string().optional(),
});
export const inputOrderActionsItem496 = z.strictObject({
	addProduct: inputAddProduct421.optional(),
	cancelSubscription: inputCancelSubscription423.optional(),
	changePlan: inputChangePlan441.optional(),
	changeReason: z.string().optional(),
	createSubscription: inputCreateSubscription457.optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	ownerTransfer: inputOwnerTransfer459.optional(),
	removeProduct: inputRemoveProduct461.optional(),
	renewSubscription: inputRenewSubscription462.optional(),
	resume: inputResume464.optional(),
	suspend: inputSuspend466.optional(),
	termsAndConditions: inputTermsAndConditions468.optional(),
	triggerDates: z.array(inputTriggerDatesItem469).optional(),
	type: inputType470,
	updateProduct: inputUpdateProduct495.optional(),
});
export const inputQuote497 = z.strictObject({
	OpportunityCloseDate__QT: z.string().optional(),
	OpportunityName__QT: z.string().optional(),
	QuoteBusinessType__QT: z.string().optional(),
	QuoteNumber__QT: z.string().optional(),
	QuoteType__QT: z.string().optional(),
});
export const inputChargesItem498 = z.strictObject({
	chargeNumber: z.string().optional(),
	uniqueToken: z.string().optional(),
});
export const inputIntervalsItem499 = z.strictObject({
	endDate: z.iso.date(),
	name: z.string().optional(),
	startDate: z.iso.date(),
});
export const inputRamp500 = z.strictObject({
	charges: z.array(inputChargesItem498).optional(),
	delete: z.boolean().optional(),
	intervals: z.array(inputIntervalsItem499).optional(),
	name: z.string().optional(),
});
export const inputSubscriptionsItem501 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	notes: z.string().max(1000).optional(),
	orderActions: z.array(inputOrderActionsItem496).optional(),
	quote: inputQuote497.optional(),
	ramp: inputRamp500.optional(),
	subscriptionNumber: z.string().optional(),
});
export const inputPostPreviewOrderBody502 = z.strictObject({
	category: z.literal(['NewSales', 'Return']).optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	existingAccountId: z.string().optional(),
	existingAccountNumber: z.string().max(70).optional(),
	orderDate: z.iso.date(),
	orderLineItems: z.array(inputOrderLineItemsItem388).optional(),
	orderNumber: z.string().max(100).optional(),
	previewAccountInfo: inputPreviewAccountInfo390.optional(),
	previewOptions: inputPreviewOptions392,
	reasonCode: z.string().max(255).optional(),
	subscriptions: z.array(inputSubscriptionsItem501).optional(),
});
export const responseCmrr503 = z
	.object({
		discount: z.number().nullish(),
		discountDelta: z.number().nullish(),
		regular: z.number().nullish(),
		regularDelta: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargesItem504 = z
	.object({
		chargeNumber: z.string().nullish(),
		cmrr: responseCmrr503.nullish(),
		originRatePlanId: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		productRatePlanId: z.string().nullish(),
		subscriptionRatePlanNumber: z.string().nullish(),
		tax: responseCmrr503.nullish(),
		tcb: responseCmrr503.nullish(),
		tcv: responseCmrr503.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeMetricsItem505 = z
	.object({
		charges: z.array(responseChargesItem504).nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseAdditionalInfo506 = z
	.object({
		numberOfDeliveries: z.number().nullish(),
		quantity: z.number().nullish(),
		unitOfMeasure: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTaxationItemsItem507 = z.object({
	exemptAmount: z.number().nullish(),
	id: z.string().min(1),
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
});
export const responseCreditMemoItemsItem508 = z
	.object({
		additionalInfo: responseAdditionalInfo506.nullish(),
		amountWithoutTax: z.number().nullish(),
		appliedToChargeNumber: z.string().nullish(),
		chargeDescription: z.string().nullish(),
		chargeName: z.string().nullish(),
		chargeNumber: z.string().nullable().nullish(),
		orderLineItemNumber: z.string().nullable().nullish(),
		processingType: z.literal(['Charge', 'Discount', 'Tax']).nullish(),
		productName: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		serviceEndDate: z.string().nullish(),
		serviceStartDate: z.string().nullish(),
		subscriptionNumber: z.string().nullable().nullish(),
		taxAmount: z.number().nullish(),
		taxationItems: z.array(responseTaxationItemsItem507).nullish(),
		unitPrice: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreditMemosItem509 = z
	.object({
		amount: z.number().nullish(),
		amountWithoutTax: z.number().nullish(),
		creditMemoItems: z.array(responseCreditMemoItemsItem508).nullish(),
		targetDate: z.string().nullish(),
		taxAmount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSubscriptionFundsItem510 = z.object({
	id: z.string().min(1).nullable(),
	sourceId: z.string().nullable().nullish(),
	sourceType: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	validityPeriodStartDate: z.string().nullish(),
	validityPeriodEndDate: z.string().nullish(),
	balance: z.string().nullish(),
	fundedBalance: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	originalChargeId: z.string().nullable().nullish(),
	segment: z.int().nullish(),
	prepaymentUnitType: z.string().nullish(),
	fundingPrice: z.string().nullish(),
});
export const responseFundsItem511 = z
	.object({
		subscriptionNumber: z.string().nullish(),
		subscriptionFunds: z.array(responseSubscriptionFundsItem510).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoiceItemSummaryItem512 = z
	.object({
		previewInvoiceSequence: z.number().nullish(),
		subTotal: z.number().nullish(),
		discountAmount: z.number().nullish(),
		taxAmount: z.number().nullish(),
		total: z.number().nullish(),
		servicePeriodStartDate: z.string().nullish(),
		servicePeriodEndDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoicesItem513 = z
	.object({
		amount: z.number().nullish(),
		amountWithoutTax: z.number().nullish(),
		invoiceItems: z.array(responseCreditMemoItemsItem508).nullish(),
		targetDate: z.string().nullish(),
		taxAmount: z.number().nullish(),
		invoiceItemSummary: z.array(responseInvoiceItemSummaryItem512).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderDeltaMrrItem514 = z
	.object({
		chargeNumber: z.string().nullish(),
		currency: z.string().nullish(),
		endDate: z.string().nullish(),
		grossAmount: z.number().nullish(),
		netAmount: z.number().nullish(),
		orderActionId: z.string().nullish(),
		orderActionSequence: z.string().nullish(),
		orderActionType: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		ratePlanChargeId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderDeltaTcbItem515 = z
	.object({
		chargeNumber: z.string().nullish(),
		currency: z.string().nullish(),
		endDate: z.string().nullish(),
		grossAmount: z.number().nullish(),
		netAmount: z.number().nullish(),
		orderActionId: z.string().nullish(),
		orderActionSequence: z.string().nullish(),
		orderActionType: z.string().nullish(),
		orderLineItemId: z.string().nullish(),
		orderLineItemNumber: z.json().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		ratePlanChargeId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderDeltaTcvItem516 = z
	.object({
		chargeNumber: z.string().nullish(),
		currency: z.string().nullish(),
		endDate: z.string().nullish(),
		grossAmount: z.number().nullish(),
		netAmount: z.number().nullish(),
		orderActionId: z.string().nullish(),
		orderActionSequence: z.string().nullish(),
		orderActionType: z.string().nullish(),
		orderLineItemId: z.string().nullable().nullish(),
		orderLineItemNumber: z.json().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		ratePlanChargeId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderDeltaMetrics517 = z
	.object({
		orderDeltaMrr: z.array(responseOrderDeltaMrrItem514).nullish(),
		orderDeltaTcb: z.array(responseOrderDeltaTcbItem515).nullish(),
		orderDeltaTcv: z.array(responseOrderDeltaTcvItem516).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderItemsItem518 = z.object({
	endDate: z.string().nullish(),
	id: z.string().min(1),
	orderActionId: z.string().nullish(),
	quantity: z.number().nullish(),
	scId: z.string().nullish(),
	startDate: z.string().nullish(),
});
export const responseGeneratedReason519 = z.literal([
	'IncreaseQuantity',
	'DecreaseQuantity',
	'ChangePrice',
	'Extension',
	'Contraction',
]);
export const responseElpItem520 = z
	.object({
		amount: z.number().nullish(),
		endDate: z.string().nullish(),
		generatedReason: responseGeneratedReason519.nullish(),
		invoiceOwner: z.string().nullish(),
		orderItemId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionOwner: z.string().nullish(),
		tax: z.number().nullish(),
		termNumber: z.number().nullish(),
		type: z.literal(['Regular', 'Discount']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseMrrItem521 = z
	.object({
		amount: z.number().nullish(),
		discountChargeNumber: z.string().nullish(),
		endDate: z.string().nullish(),
		generatedReason: responseGeneratedReason519.nullish(),
		invoiceOwner: z.string().nullish(),
		orderItemId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionOwner: z.string().nullish(),
		termNumber: z.number().nullish(),
		type: z.literal(['Regular', 'Discount']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseQuantityItem522 = z
	.object({
		amount: z.number().nullish(),
		endDate: z.string().nullish(),
		generatedReason: responseGeneratedReason519.nullish(),
		invoiceOwner: z.string().nullish(),
		orderItemId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionOwner: z.string().nullish(),
		termNumber: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTcbItem523 = z
	.object({
		amount: z.number().nullish(),
		discountChargeNumber: z.string().nullish(),
		endDate: z.string().nullish(),
		generatedReason: responseGeneratedReason519.nullish(),
		invoiceOwner: z.string().nullish(),
		orderItemId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionOwner: z.string().nullish(),
		tax: z.number().nullish(),
		termNumber: z.number().nullish(),
		type: z.literal(['Regular', 'Discount']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderMetricsItem524 = z
	.object({
		chargeNumber: z.string().nullish(),
		elp: z.array(responseElpItem520).nullish(),
		mrr: z.array(responseMrrItem521).nullish(),
		originRatePlanId: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		productRatePlanId: z.string().nullish(),
		subscriptionRatePlanNumber: z.string().nullish(),
		quantity: z.array(responseQuantityItem522).nullish(),
		tcb: z.array(responseTcbItem523).nullish(),
		tcv: z.array(responseMrrItem521).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderActionsItem525 = z
	.object({
		orderItems: z.array(responseOrderItemsItem518).nullish(),
		orderMetrics: z.array(responseOrderMetricsItem524).nullish(),
		sequence: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderMetricsItem526 = z
	.object({
		orderActions: z.array(responseOrderActionsItem525).nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDeltaMrrItem527 = z
	.object({
		discount: z.number().nullish(),
		endDate: z.string().nullish(),
		gross: z.number().nullish(),
		net: z.number().nullish(),
		startDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDeltaQuantityItem528 = z
	.object({
		amount: z.number().nullish(),
		endDate: z.string().nullish(),
		startDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseIntervalDeltaMetricsItem529 = z
	.object({
		chargeNumber: z.string().nullish(),
		deltaDiscountTcb: z.number().nullish(),
		deltaDiscountTcv: z.number().nullish(),
		deltaGrossTcb: z.number().nullish(),
		deltaGrossTcv: z.number().nullish(),
		deltaMrr: z.array(responseDeltaMrrItem527).nullish(),
		deltaNetTcb: z.number().nullish(),
		deltaNetTcv: z.number().nullish(),
		deltaQuantity: z.array(responseDeltaQuantityItem528).nullish(),
		productRatePlanChargeId: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseIntervalMetricsItem530 = z
	.object({
		chargeNumber: z.string().nullish(),
		discountTcb: z.number().nullish(),
		discountTcv: z.number().nullish(),
		endDate: z.string().nullish(),
		grossTcb: z.number().nullish(),
		grossTcv: z.number().nullish(),
		mrr: z.array(responseDeltaMrrItem527).nullish(),
		netTcb: z.number().nullish(),
		netTcv: z.number().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		quantity: z.number().nullish(),
		ratePlanChargeId: z.string().nullish(),
		startDate: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseIntervalsItem531 = z
	.object({
		discountTcb: z.number().nullish(),
		discountTcv: z.number().nullish(),
		endDate: z.string().nullish(),
		grossTcb: z.number().nullish(),
		grossTcv: z.number().nullish(),
		intervalDeltaMetrics: z
			.array(responseIntervalDeltaMetricsItem529)
			.nullish(),
		intervalMetrics: z.array(responseIntervalMetricsItem530).nullish(),
		name: z.string().nullish(),
		netTcb: z.number().nullish(),
		netTcv: z.number().nullish(),
		startDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRampMetricsItem532 = z
	.object({
		discountTcb: z.number().nullish(),
		discountTcv: z.number().nullish(),
		grossTcb: z.number().nullish(),
		grossTcv: z.number().nullish(),
		intervals: z.array(responseIntervalsItem531).nullish(),
		name: z.string().nullish(),
		netTcb: z.number().nullish(),
		netTcv: z.number().nullish(),
		number: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePreviewResult533 = z
	.object({
		chargeMetrics: z.array(responseChargeMetricsItem505).nullish(),
		creditMemos: z.array(responseCreditMemosItem509).nullish(),
		funds: z.array(responseFundsItem511).nullish(),
		invoices: z.array(responseInvoicesItem513).nullish(),
		orderDeltaMetrics: responseOrderDeltaMetrics517.nullish(),
		orderMetrics: z.array(responseOrderMetricsItem526).nullish(),
		rampMetrics: z.array(responseRampMetricsItem532).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePostPreviewOrderResult534 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	previewResult: responsePreviewResult533.nullish(),
});
export const args96 = z.strictObject({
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
	summarizeInvoiceItem: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostPreviewOrderBody502,
});
export const responsePostPreviewOrderAsynchronouslyResult535 = z
	.object({ jobId: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const inputStatus536 = z.literal([
	'all',
	'cancelled',
	'completed',
	'draft',
	'executing',
	'failed',
	'pending',
	'scheduled',
]);
export const responsePeriodType537 = z.literal([
	'Month',
	'Quarter',
	'SemiAnnual',
	'Year',
	'SpecificMonths',
	'SinglePeriod',
]);
export const responsePrepaymentFrequency538 = z.literal([
	'Month',
	'Quarter',
	'Semi_Annual',
	'Annual',
	'Eighteen_Months',
	'Two_Years',
	'Three_Years',
	'Five_Years',
	'Specific_Months',
	'Week',
	'Specific_Weeks',
	'Specific_Days',
]);
export const responsePrepaymentDefinition539 = z
	.object({
		prepaymentFrequency: responsePrepaymentFrequency538.nullish(),
		specificFrequency: z.int().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSchedulesItem540 = z.object({
	id: z.string().min(1),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	totalAmount: z.number().nullish(),
	action: z.literal(['create', 'update', 'cancel']).nullish(),
	amountBase: z.literal(['CommitmentPeriod']).nullish(),
	periodType: responsePeriodType537.nullish(),
	prepaymentDefinition: responsePrepaymentDefinition539.nullish(),
	specificPeriodLength: z.int().nullish(),
});
export const responseOperator541 = z.literal([
	'eq',
	'neq',
	'gt',
	'lt',
	'gte',
	'lte',
	'lk',
	'in',
	'nl',
	'nnl',
]);
export const responseConditionsItem542 = z
	.object({
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		value: z.string().nullish(),
		conditions: z.array(z.json()).nullish(),
		relation: z.literal(['and', 'or']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem543 = z
	.object({
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		value: z.string().nullish(),
		conditions: z.array(responseConditionsItem542).nullish(),
		relation: z.literal(['and', 'or']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseEligibleAccountConditions544 = z
	.object({
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		value: z.string().nullish(),
		conditions: z.array(responseConditionsItem543).nullish(),
		relation: z.literal(['and', 'or']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCancellationPolicyOverride545 = z
	.object({
		settlementType: z
			.literal(['NoSettlement', 'FullMinimum', 'CurrentPeriodOnly'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStatus546 = z.literal([
	'Cancel1ed',
	'Active',
	'Evaluated',
	'CancelledPendingEvaluation',
]);
export const responseCommitmentsItem547 = z.object({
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
	eligibleAccountConditions: responseEligibleAccountConditions544.nullish(),
	eligibleChargeConditions: responseEligibleAccountConditions544.nullish(),
	cancellationEffectiveDate: z.string().nullish(),
	cancellationPolicyOverride: responseCancellationPolicyOverride545.nullish(),
	status: responseStatus546.nullish(),
	action: z.literal(['create', 'update', 'cancel']).nullish(),
});
export const responseExistingAccountDetails548 = z
	.object({
		basicInfo: responseBasicInfo332.nullish(),
		billToContact: responseBillToContact333.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderLineItemsItem549 = z.object({
	amendedByOrderOn: z.string().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	id: z.string().min(1),
	invoiceGroupNumber: z.string().nullable().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	paymentTerm: z.string().nullish(),
	invoiceTemplateId: z.string().nullish(),
	itemNumber: z.string().nullish(),
	originalOrderDate: z.string().nullish(),
	quantityFulfilled: z.number().nullish(),
	quantityPendingFulfillment: z.number().nullish(),
	UOM: z.string().nullish(),
	accountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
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
	itemState: inputItemState387.nullish(),
	itemType: z.literal(['Product', 'Fee', 'Services']).nullish(),
	listPrice: z.number().nullish(),
	listPricePerUnit: z.number().nullish(),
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
	shipTo: z.string().nullish(),
	shipToSnapshotId: z.string().nullish(),
	soldTo: z.string().nullish(),
	soldToSnapshotId: z.string().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
	transactionEndDate: z.string().nullish(),
	transactionStartDate: z.string().nullish(),
	unbilledReceivablesAccountingCode: z.string().nullish(),
});
export const responseSchedulingOptions550 = z
	.object({
		scheduledDate: z.string().nullish(),
		scheduledDatePolicy: z.literal(['SpecificDate']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStatus551 = z.literal([
	'Active',
	'Evaluated',
	'Cancelled',
	'CancelledPendingEvaluation',
]);
export const responseSchedulesItem552 = z.object({
	id: z.string().min(1),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	prepaymentDefinition: responsePrepaymentDefinition539.nullish(),
	totalAmount: z.number().nullish(),
	status: responseStatus551.nullish(),
});
export const responseCommitmentsItem553 = z.object({
	id: z.string().min(1),
	commitmentNumber: z.string().nullish(),
	prepaymentType: z.literal(['NotPrepaid', 'FullyPrepaid']).nullish(),
	type: z.literal(['MinCommitment', 'MaxCommitment']).nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	status: responseStatus546.nullish(),
	totalAmount: z.number().nullish(),
	schedules: z.array(responseSchedulesItem552).nullish(),
});
export const responseOrderLineItemsItem554 = z.object({
	id: z.string().min(1),
	itemNumber: z.string().nullish(),
});
export const responseRampsItem555 = z
	.object({
		rampNumber: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRefundsItem556 = z
	.object({
		number: z.string().nullish(),
		refundInvoiceNumbers: z.array(z.string()).nullish(),
		status: z.literal(['Success', 'Error']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStatus557 = z.literal([
	'Active',
	'Pending Activation',
	'Pending Acceptance',
	'Cancelled',
	'Suspended',
]);
export const responseSubscriptionsItem558 = z
	.object({
		status: responseStatus557.nullish(),
		subscriptionId: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
		subscriptionOwnerId: z.string().nullish(),
		subscriptionOwnerNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseWriteOffItem559 = z
	.object({
		amount: z.number().nullish(),
		failedReason: z.string().nullish(),
		invoiceNumber: z.string().nullish(),
		status: z.literal(['Success', 'Failed']).nullish(),
		writeOffCreditMemoNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseScheduledOrderActivationResponse560 = z.object({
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
});
export const responseStatus561 = z.literal([
	'Draft',
	'Pending',
	'Completed',
	'Cancelled',
	'Scheduled',
	'Executing',
	'Failed',
	'Reverted',
]);
export const responseBilling562 = z
	.object({
		billCycleDay: z.json().nullish(),
		billCycleType: z.json().nullish(),
		billingPeriod: z.json().nullish(),
		billingPeriodAlignment: z.json().nullish(),
		billingTiming: z.json().nullish(),
		specificBillingPeriod: z.json().nullish(),
		weeklyBillCycleDay: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseEndDate563 = z
	.object({
		endDateCondition: z.json().nullish(),
		endDatePolicy: z.json().nullish(),
		specificEndDate: z.json().nullish(),
		upToPeriods: z.json().nullish(),
		upToPeriodsType: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricing564 = z
	.object({
		chargeModelData: z.json().nullish(),
		discount: z.json().nullish(),
		oneTimeFlatFee: z.json().nullish(),
		oneTimePerUnit: z.json().nullish(),
		oneTimeTiered: z.json().nullish(),
		oneTimeVolume: z.json().nullish(),
		recurringCalculated: z.json().nullish(),
		recurringDelivery: z.json().nullish(),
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
export const responseRatingPropertiesOverride565 = z
	.object({
		isProratePartialMonth: z.json().nullish(),
		prepaymentChargeProrationRule: z.json().nullish(),
		prorationUnit: z.json().nullish(),
		daysInMonth: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStartDate566 = z
	.object({
		periodsAfterChargeStart: z.json().nullish(),
		specificTriggerDate: z.json().nullish(),
		startDatePolicy: z.json().nullish(),
		startPeriodsType: z.json().nullish(),
		triggerEvent: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeOverridesItem567 = z.object({
	accountReceivableAccountingCode: z.string().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	billing: responseBilling562.nullish(),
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
	prepaymentUnitType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	pricing: responsePricing564.nullish(),
	pricingAttributes: z.record(z.string(), z.json()).nullish(),
	productCategory: z.string().nullish(),
	productClass: z.string().nullish(),
	productFamily: z.string().nullish(),
	productLine: z.string().nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	productRateplanChargeId: z.string(),
	prorationOption: inputProrationOption414.nullish(),
	ratingPropertiesOverride: responseRatingPropertiesOverride565.nullish(),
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
	startDate: responseStartDate566.nullish(),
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
export const responseSubscriptionProductFeaturesItem568 = z.object({
	customFields: z.record(z.string(), z.json()).nullish(),
	featureId: z.string().nullish(),
	id: z.string().min(1),
});
export const responseAddProduct569 = z.object({
	chargeOverrides: z.array(responseChargeOverridesItem567).nullish(),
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
export const responseCancelSubscription570 = z.object({
	cancellationEffectiveDate: z.string().nullish(),
	cancellationPolicy: inputCancellationPolicy422,
});
export const responseChargeOverridesItem571 = z.object({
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
	productRatePlanChargeId: z.json(),
	productRatePlanChargeNumber: z.json().nullish(),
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
	specificValidityPeriodLength: z.json().nullish(),
	startDate: z.json().nullish(),
	taxCode: z.json().nullish(),
	taxMode: z.json().nullish(),
	unBilledReceivablesAccountingCode: z.json().nullish(),
	upsellOriginChargeNumber: z.json().nullish(),
	validityPeriodType: z.json().nullish(),
	validityPeriodAlignment: z.json().nullish(),
	validityPeriodAnchorDate: z.json().nullish(),
	validityPeriodProrationOption: z.json().nullish(),
});
export const responseSubscriptionProductFeaturesItem572 = z.object({
	customFields: z.json().nullish(),
	featureId: z.json().nullish(),
	id: z.json(),
});
export const responseNewProductRatePlan573 = z
	.object({
		chargeOverrides: z.array(responseChargeOverridesItem571).nullish(),
		clearingExistingFeatures: z.boolean().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		externallyManagedPlanId: z.string().nullish(),
		productRatePlanId: z.string().nullish(),
		productRatePlanNumber: z.string().nullish(),
		subscriptionProductFeatures: z
			.array(responseSubscriptionProductFeaturesItem572)
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChangePlan574 = z
	.object({
		effectivePolicy: inputEffectivePolicy424.nullish(),
		newProductRatePlan: responseNewProductRatePlan573.nullish(),
		productRatePlanId: z.string().nullish(),
		productRatePlanNumber: z.string().nullish(),
		ratePlanId: z.string().nullish(),
		subType: z
			.literal(['Upgrade', 'Downgrade', 'Crossgrade', 'PlanChanged'])
			.nullish(),
		subscriptionRatePlanNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBillToContact575 = z.object({
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	county: z.string().nullish(),
	fax: z.string().nullish(),
	firstName: z.string(),
	homePhone: z.string().nullish(),
	lastName: z.string(),
	mobilePhone: z.string().nullish(),
	nickname: z.string().nullish(),
	otherPhone: z.string().nullish(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).nullish(),
	postalCode: z.string().nullish(),
	state: z.string().nullish(),
	taxRegion: z.string().nullish(),
	workPhone: z.string().nullish(),
});
export const responseCardHolderInfo576 = z
	.object({
		addressLine1: z.json().nullish(),
		addressLine2: z.json().nullish(),
		cardHolderName: z.json().nullish(),
		city: z.json().nullish(),
		country: z.json().nullish(),
		phone: z.json().nullish(),
		state: z.json().nullish(),
		zipCode: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreditCard577 = z
	.object({
		cardHolderInfo: responseCardHolderInfo576.nullish(),
		cardType: inputCardType445.nullish(),
		expirationMonth: z.int().nullish(),
		expirationYear: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePaymentMethod578 = z.object({
	type: z.json(),
	cardHolderInfo: z.json(),
	cardMaskNumber: z.json().nullish(),
	cardType: z.json(),
	checkDuplicated: z.json().nullish(),
	expirationMonth: z.json(),
	expirationYear: z.json(),
	identityNumber: z.json().nullish(),
	mitConsentAgreementRef: z.json().nullish(),
	mitConsentAgreementSrc: z.json().nullish(),
	mitNetworkTransactionId: z.json().nullish(),
	mitProfileAction: z.json().nullish(),
	mitProfileAgreedOn: z.json().nullish(),
	mitProfileType: z.json().nullish(),
	screeningAmount: z.json().nullish(),
	tokenize: z.json().nullish(),
	mandateInfo: z.json().nullish(),
	processingOptions: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod579 = z.object({
	type: z.json(),
	secondTokenId: z.json().nullish(),
	mandateInfo: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod580 = z.object({
	type: z.json(),
	addressLine1: z.json().nullish(),
	addressLine2: z.json().nullish(),
	bankABACode: z.json(),
	bankAccountMaskNumber: z.json().nullish(),
	bankAccountName: z.json(),
	bankAccountType: z.json(),
	bankName: z.json(),
	city: z.json().nullish(),
	country: z.json().nullish(),
	phone: z.json().nullish(),
	state: z.json().nullish(),
	zipCode: z.json().nullish(),
	mandateInfo: z.json().nullish(),
	processingOptions: z.json().nullish(),
	tokenize: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod581 = z.object({
	type: z.json(),
	IBAN: z.json(),
	accountHolderInfo: z.json(),
	accountMaskNumber: z.json().nullish(),
	businessIdentificationCode: z.json().nullish(),
	mandateInfo: z.json().nullish(),
	tokenize: z.json().nullish(),
	processingOptions: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod582 = z.object({
	type: z.json(),
	accountHolderInfo: z.json(),
	accountNumber: z.json(),
	accountMaskNumber: z.json().nullish(),
	bankCode: z.json(),
	identityNumber: z.json(),
	mandateInfo: z.json().nullish(),
	processingOptions: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod583 = z.object({
	type: z.json(),
	accountHolderInfo: z.json(),
	accountNumber: z.json(),
	accountMaskNumber: z.json().nullish(),
	branchCode: z.json(),
	identityNumber: z.json(),
	mandateInfo: z.json().nullish(),
	processingOptions: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod584 = z.object({
	type: z.json(),
	accountHolderInfo: z.json(),
	accountNumber: z.json(),
	accountMaskNumber: z.json().nullish(),
	bankCode: z.json(),
	mandateInfo: z.json().nullish(),
	tokenize: z.json().nullish(),
	processingOptions: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod585 = z.object({
	type: z.json(),
	accountHolderInfo: z.json().nullish(),
	accountNumber: z.json(),
	accountMaskNumber: z.json().nullish(),
	branchCode: z.json(),
	mandateInfo: z.json().nullish(),
	processingOptions: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod586 = z.object({
	type: z.json(),
	accountHolderInfo: z.json(),
	accountNumber: z.json(),
	accountMaskNumber: z.json().nullish(),
	branchCode: z.json(),
	bankCode: z.json(),
	mandateInfo: z.json().nullish(),
	processingOptions: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod587 = z.object({
	type: z.json(),
	BAID: z.json(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod588 = z.object({
	type: z.json(),
	BAID: z.json(),
	tokenize: z.json().nullish(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod589 = z.object({
	type: z.json(),
	preapprovalKey: z.json(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod590 = z.object({
	type: z.json(),
	applePaymentData: z.json(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod591 = z.object({
	type: z.json(),
	accountKey: z.json().nullish(),
	authGateway: z.json().nullish(),
	currencyCode: z.json().nullish(),
	gatewayOptions: z.json().nullish(),
	ipAddress: z.json().nullish(),
	makeDefault: z.json().nullish(),
	skipValidation: z.json().nullish(),
});
export const responsePaymentMethod592 = z.union([
	responsePaymentMethod578,
	responsePaymentMethod579,
	responsePaymentMethod580,
	responsePaymentMethod581,
	responsePaymentMethod582,
	responsePaymentMethod583,
	responsePaymentMethod584,
	responsePaymentMethod585,
	responsePaymentMethod586,
	responsePaymentMethod587,
	responsePaymentMethod588,
	responsePaymentMethod589,
	responsePaymentMethod590,
	responsePaymentMethod591,
]);
export const responseSoldToContact593 = z.object({
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	county: z.string().nullish(),
	fax: z.string().nullish(),
	firstName: z.string(),
	homePhone: z.string().nullish(),
	lastName: z.string(),
	mobilePhone: z.string().nullish(),
	nickname: z.string().nullish(),
	otherPhone: z.string().nullish(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).nullish(),
	postalCode: z.string().nullish(),
	state: z.string().nullish(),
	taxRegion: z.string().nullable().nullish(),
	workPhone: z.string().nullish(),
});
export const responseTaxInfo594 = z
	.object({
		VATId: z.string().nullish(),
		companyCode: z.string().nullish(),
		exemptCertificateId: z.string().nullish(),
		exemptCertificateType: z.string().nullish(),
		exemptDescription: z.string().nullish(),
		exemptEffectiveDate: z.string().nullish(),
		exemptExpirationDate: z.string().nullish(),
		exemptIssuingJurisdiction: z.string().nullish(),
		exemptStatus: z.literal(['No', 'Yes', 'PendingVerification']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseNewSubscriptionOwnerAccount595 = z.object({
	accountNumber: z.string().nullish(),
	autoPay: z.boolean().nullish(),
	batch: z.string().nullish(),
	billCycleDay: z.int(),
	billToContact: responseBillToContact575,
	communicationProfileId: z.string().nullish(),
	creditCard: responseCreditCard577.nullish(),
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
	paymentMethod: responsePaymentMethod592.nullish(),
	paymentTerm: z.string().nullish(),
	soldToContact: responseSoldToContact593.nullish(),
	taxInfo: responseTaxInfo594.nullish(),
});
export const responseSubscribeToRatePlansItem596 = z.object({
	chargeOverrides: z.array(z.json()).nullish(),
	clearingExistingFeatures: z.boolean().nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	externallyManagedPlanId: z.string().nullish(),
	isFromExternalCatalog: z.boolean().nullish(),
	newRatePlanId: z.string().nullish(),
	productRatePlanId: z.string(),
	productRatePlanNumber: z.string().nullish(),
	ratePlanName: z.string().nullish(),
	subscriptionProductFeatures: z.array(z.json()).nullish(),
	subscriptionRatePlanNumber: z.string().nullish(),
});
export const responseInitialTerm597 = z.object({
	period: z.int().nullish(),
	periodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	startDate: z.string().nullish(),
	termType: z.literal(['TERMED', 'EVERGREEN']),
});
export const responseRenewalTermsItem598 = z
	.object({ period: z.json().nullish(), periodType: z.json().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTerms599 = z.object({
	autoRenew: z.boolean().nullish(),
	initialTerm: responseInitialTerm597,
	renewalSetting: z
		.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
		.nullish(),
	renewalTerms: z.array(responseRenewalTermsItem598),
});
export const responseCreateSubscription600 = z
	.object({
		billToContactId: z.string().nullish(),
		currency: z.string().nullish(),
		invoiceGroupNumber: z.string().nullable().nullish(),
		invoiceSeparately: z.boolean().nullable().nullish(),
		invoiceTemplateId: z.string().nullish(),
		newSubscriptionOwnerAccount:
			responseNewSubscriptionOwnerAccount595.nullish(),
		notes: z.string().nullable().nullish(),
		paymentTerm: z.string().nullish(),
		sequenceSetId: z.string().nullable().nullish(),
		shipToContactId: z.string().nullish(),
		soldToContactId: z.string().nullish(),
		subscribeToRatePlans: z
			.array(responseSubscribeToRatePlansItem596)
			.nullish(),
		subscriptionNumber: z.string().nullish(),
		subscriptionOwnerAccountNumber: z.string().nullish(),
		invoiceOwnerAccountNumber: z.string().nullish(),
		terms: responseTerms599.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseElpItem601 = z
	.object({
		amount: z.json().nullish(),
		endDate: z.json().nullish(),
		generatedReason: z.json().nullish(),
		invoiceOwner: z.json().nullish(),
		orderItemId: z.json().nullish(),
		startDate: z.json().nullish(),
		subscriptionOwner: z.json().nullish(),
		tax: z.json().nullish(),
		termNumber: z.json().nullish(),
		type: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseMrrItem602 = z
	.object({
		amount: z.json().nullish(),
		discountChargeNumber: z.json().nullish(),
		endDate: z.json().nullish(),
		generatedReason: z.json().nullish(),
		invoiceOwner: z.json().nullish(),
		orderItemId: z.json().nullish(),
		startDate: z.json().nullish(),
		subscriptionOwner: z.json().nullish(),
		termNumber: z.json().nullish(),
		type: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseQuantityItem603 = z
	.object({
		amount: z.json().nullish(),
		endDate: z.json().nullish(),
		generatedReason: z.json().nullish(),
		invoiceOwner: z.json().nullish(),
		orderItemId: z.json().nullish(),
		startDate: z.json().nullish(),
		subscriptionOwner: z.json().nullish(),
		termNumber: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTcbItem604 = z
	.object({
		amount: z.json().nullish(),
		discountChargeNumber: z.json().nullish(),
		endDate: z.json().nullish(),
		generatedReason: z.json().nullish(),
		invoiceOwner: z.json().nullish(),
		orderItemId: z.json().nullish(),
		startDate: z.json().nullish(),
		subscriptionOwner: z.json().nullish(),
		tax: z.json().nullish(),
		termNumber: z.json().nullish(),
		type: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrderMetricsItem605 = z
	.object({
		chargeNumber: z.string().nullish(),
		elp: z.array(responseElpItem601).nullish(),
		mrr: z.array(responseMrrItem602).nullish(),
		originRatePlanId: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		productRatePlanId: z.string().nullish(),
		subscriptionRatePlanNumber: z.string().nullish(),
		quantity: z.array(responseQuantityItem603).nullish(),
		tcb: z.array(responseTcbItem604).nullish(),
		tcv: z.array(responseMrrItem602).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBillToContact606 = z.object({
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	county: z.string().nullish(),
	fax: z.string().nullish(),
	firstName: z.string(),
	homePhone: z.string().nullish(),
	lastName: z.string(),
	mobilePhone: z.string().nullish(),
	nickname: z.string().nullish(),
	otherPhone: z.string().nullish(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).nullish(),
	postalCode: z.string().nullish(),
	state: z.string().nullish(),
	taxRegion: z.string().nullish(),
	workPhone: z.string().nullish(),
	contactDescription: z.string().nullish(),
});
export const responsePaymentProfile607 = z
	.object({
		paymentGatewayId: z.string().nullish(),
		paymentMethodId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOwnerTransfer608 = z
	.object({
		billToContact: responseBillToContact606.nullish(),
		billToContactId: z.string().nullish(),
		clearingExistingBillToContact: z.boolean().nullish(),
		clearingExistingInvoiceGroupNumber: z.boolean().nullish(),
		clearingExistingInvoiceTemplate: z.boolean().nullish(),
		clearingExistingPaymentTerm: z.boolean().nullish(),
		clearingExistingSequenceSet: z.boolean().nullish(),
		clearingExistingShipToContact: z.boolean().nullish(),
		clearingExistingSoldToContact: z.boolean().nullish(),
		destinationAccountNumber: z.string().nullish(),
		destinationInvoiceAccountNumber: z.string().nullish(),
		invoiceGroupNumber: z.string().nullable().nullish(),
		invoiceTemplateId: z.string().nullish(),
		paymentProfile: responsePaymentProfile607.nullish(),
		paymentTerm: z.string().nullish(),
		sequenceSetId: z.string().nullable().nullish(),
		shipToContact: responseBillToContact606.nullish(),
		shipToContactId: z.string().nullish(),
		soldToContact: responseBillToContact606.nullish(),
		soldToContactId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeUpdatesItem609 = z
	.object({
		chargeNumber: z.string().nullish(),
		productRatePlanChargeId: z.string().nullish(),
		productRatePlanNumber: z.string().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRemoveProduct610 = z
	.object({
		externalCatalogPlanId: z.string().nullish(),
		productRatePlanNumber: z.string().nullish(),
		ratePlanId: z.string().nullish(),
		subscriptionRatePlanNumber: z.string().nullish(),
		customFields: z
			.record(z.string(), z.record(z.string(), z.json()))
			.nullish(),
		chargeUpdates: z.array(responseChargeUpdatesItem609).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRenewSubscription611 = z
	.object({
		billToContact: responseBillToContact606.nullish(),
		billToContactId: z.string().nullish(),
		clearingExistingBillToContact: z.boolean().nullish(),
		clearingExistingInvoiceGroupNumber: z.boolean().nullish(),
		clearingExistingInvoiceTemplate: z.boolean().nullish(),
		clearingExistingPaymentTerm: z.boolean().nullish(),
		clearingExistingSequenceSet: z.boolean().nullish(),
		clearingExistingShipToContact: z.boolean().nullish(),
		clearingExistingSoldToContact: z.boolean().nullish(),
		invoiceGroupNumber: z.string().nullable().nullish(),
		invoiceTemplateId: z.string().nullable().nullish(),
		paymentTerm: z.string().nullish(),
		sequenceSetId: z.string().nullable().nullish(),
		shipToContact: responseBillToContact606.nullish(),
		shipToContactId: z.string().nullish(),
		soldToContact: responseBillToContact606.nullish(),
		soldToContactId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseResume612 = z
	.object({
		extendsTerm: z.boolean().nullish(),
		resumeDate: z.string().nullish(),
		resumePeriods: z.int().nullish(),
		resumePeriodsType: z.literal(['Day', 'Week', 'Month', 'Year']).nullish(),
		resumePolicy: inputResumePolicy463.nullish(),
		resumeSpecificDate: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSuspendPolicy613 = z
	.literal([
		'Today',
		'EndOfLastInvoicePeriod',
		'FixedPeriodsFromToday',
		'SpecificDate',
	])
	.nullable();
export const responseSuspend614 = z
	.object({
		suspendDate: z.string().nullish(),
		suspendPeriods: z.int().nullable().nullish(),
		suspendPeriodsType: z
			.literal(['Day', 'Week', 'Month', 'Year'])
			.nullable()
			.nullish(),
		suspendPolicy: responseSuspendPolicy613.nullish(),
		suspendSpecificDate: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInitialTerm615 = z.object({
	period: z.int().nullish(),
	periodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	termType: z.literal(['TERMED', 'EVERGREEN']),
});
export const responseRenewalTermsItem616 = z
	.object({
		period: z.int().nullish(),
		periodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTermsAndConditions617 = z
	.object({
		autoRenew: z.boolean().nullish(),
		billToContactId: z.string().nullish(),
		clearingExistingBillToContact: z.boolean().nullish(),
		clearingExistingInvoiceGroupNumber: z.boolean().nullish(),
		clearingExistingInvoiceTemplate: z.boolean().nullish(),
		clearingExistingPaymentTerm: z.boolean().nullish(),
		clearingExistingSequenceSet: z.boolean().nullish(),
		clearingExistingShipToContact: z.boolean().nullish(),
		clearingExistingSoldToContact: z.boolean().nullish(),
		initialTerm: responseInitialTerm615.nullish(),
		communicationProfileId: z.string().nullable().nullish(),
		clearingExistingCommunicationProfile: z.boolean().nullish(),
		invoiceGroupNumber: z.string().nullable().nullish(),
		invoiceTemplateId: z.string().nullable().nullish(),
		paymentTerm: z.string().nullish(),
		scheduledCancelDate: z.string().nullish(),
		scheduledSuspendDate: z.string().nullish(),
		scheduledResumeDate: z.string().nullish(),
		clearingScheduledCancelDate: z.boolean().nullish(),
		clearingScheduledSuspendDate: z.boolean().nullish(),
		clearingScheduledResumeDate: z.boolean().nullish(),
		renewalSetting: z
			.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
			.nullish(),
		renewalTerms: z.array(responseRenewalTermsItem616).nullish(),
		sequenceSetId: z.string().nullable().nullish(),
		shipToContactId: z.string().nullish(),
		soldToContactId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTriggerDatesItem618 = z
	.object({
		name: responseTriggerEvent56.nullish(),
		triggerDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBilling619 = z
	.object({ billingPeriodAlignment: z.json().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePricing620 = z
	.object({
		chargeModelData: z.json().nullish(),
		discountdiscount: z.json().nullish(),
		recurringCalculated: z.json().nullish(),
		recurringDelivery: z.json().nullish(),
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
export const responseChargeUpdatesItem621 = z
	.object({
		billing: responseBilling619.nullish(),
		chargeNumber: z.string().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		effectiveDate: responseStartDate566.nullish(),
		estimatedStartDate: z.string().nullish(),
		pricing: responsePricing620.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseChargeRemovalsItem622 = z
	.object({ chargeNumber: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUpdateProduct623 = z
	.object({
		chargeUpdates: z.array(responseChargeUpdatesItem621).nullish(),
		chargeOverrides: z.array(responseChargeOverridesItem567).nullish(),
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
export const responseOrderActionsItem624 = z.object({
	addProduct: responseAddProduct569.nullish(),
	cancelSubscription: responseCancelSubscription570.nullish(),
	changePlan: responseChangePlan574.nullish(),
	changeReason: z.string().nullish(),
	createSubscription: responseCreateSubscription600.nullish(),
	customFields: z.record(z.string(), z.json()).nullish(),
	id: z.string().min(1),
	orderItems: z.array(responseOrderItemsItem518).nullish(),
	orderMetrics: z.array(responseOrderMetricsItem605).nullish(),
	ownerTransfer: responseOwnerTransfer608.nullish(),
	removeProduct: responseRemoveProduct610.nullish(),
	renewSubscription: responseRenewSubscription611.nullish(),
	resume: responseResume612.nullish(),
	sequence: z.int().nullish(),
	suspend: responseSuspend614.nullish(),
	termsAndConditions: responseTermsAndConditions617.nullish(),
	triggerDates: z.array(responseTriggerDatesItem618).nullish(),
	type: inputType470.nullish(),
	updateProduct: responseUpdateProduct623.nullish(),
});
export const responseQuote625 = z
	.object({
		OpportunityCloseDate__QT: z.string().nullish(),
		OpportunityName__QT: z.string().nullish(),
		QuoteBusinessType__QT: z.string().nullish(),
		QuoteNumber__QT: z.string().nullish(),
		QuoteType__QT: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseIntervalsItem626 = z
	.object({
		endDate: z.string().nullish(),
		name: z.string().nullish(),
		startDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRamp627 = z.object({
	charges: z.array(responseChargeRemovalsItem622).nullish(),
	id: z.string().min(1),
	intervals: z.array(responseIntervalsItem626).nullish(),
	name: z.string().nullish(),
	number: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
});
export const responseSubscriptionOwnerAccountDetails628 = z
	.object({
		basicInfo: responseBasicInfo332.nullish(),
		soldToContact: responseSoldToContact340.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSubscriptionsItem629 = z
	.object({
		baseVersion: z.int().nullable().nullish(),
		customFields: z.record(z.string(), z.json()).nullish(),
		externallyManagedBy: z
			.literal(['Amazon', 'Apple', 'Google', 'Roku'])
			.nullable()
			.nullish(),
		newVersion: z.int().nullish(),
		notes: z.string().nullish(),
		orderActions: z.array(responseOrderActionsItem624).nullish(),
		quote: responseQuote625.nullish(),
		ramp: responseRamp627.nullish(),
		sequence: z.int().nullish(),
		subscriptionNumber: z.string().nullish(),
		subscriptionOwnerAccountNumber: z.string().nullish(),
		subscriptionOwnerAccountDetails:
			responseSubscriptionOwnerAccountDetails628.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseOrdersItem630 = z
	.object({
		category: z.literal(['NewSales', 'Return']).nullish(),
		commitments: z.array(responseCommitmentsItem547).nullish(),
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
		subscriptions: z.array(responseSubscriptionsItem629).nullish(),
		updatedBy: z.string().nullish(),
		updatedDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetAllOrdersResult631 = z.object({
	nextPage: z.string().nullish(),
	orders: z.array(responseOrdersItem630).nullish(),
	success: z.boolean(),
});
export const args98 = z.strictObject({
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
	dateFilterOption: z.string().optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
	status: inputStatus536.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputConditionsItem632 = z.strictObject({
	field: z.json().optional(),
	operator: z.json().optional(),
	value: z.json().optional(),
	conditions: z.json().optional(),
	relation: z.json().optional(),
});
export const inputConditionsItem633 = z.strictObject({
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	value: z.string().optional(),
	conditions: z.array(inputConditionsItem632).optional(),
	relation: z.literal(['and', 'or']).optional(),
});
export const inputConditionsItem634 = z.strictObject({
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	value: z.string().optional(),
	conditions: z.array(inputConditionsItem633).optional(),
	relation: z.literal(['and', 'or']).optional(),
});
export const inputEligibleAccountConditions635 = z.strictObject({
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	value: z.string().optional(),
	conditions: z.array(inputConditionsItem634).optional(),
	relation: z.literal(['and', 'or']).optional(),
});
export const inputConditionsItem636 = z.strictObject({
	field: z
		.literal(['RatePlanCharge.UniqueToken', 'RatePlan.UniqueToken'])
		.optional(),
	operator: responseOperator541.optional(),
	value: z.string().optional(),
	conditions: z.array(inputConditionsItem632).optional(),
	relation: z.literal(['and', 'or']).optional(),
});
export const inputConditionsItem637 = z.strictObject({
	field: z
		.literal(['RatePlanCharge.UniqueToken', 'RatePlan.UniqueToken'])
		.optional(),
	operator: responseOperator541.optional(),
	value: z.string().optional(),
	conditions: z.array(inputConditionsItem636).optional(),
	relation: z.literal(['and', 'or']).optional(),
});
export const inputEligibleChargeConditions638 = z.strictObject({
	field: z
		.literal(['RatePlanCharge.UniqueToken', 'RatePlan.UniqueToken'])
		.optional(),
	operator: responseOperator541.optional(),
	value: z.string().optional(),
	conditions: z.array(inputConditionsItem637).optional(),
	relation: z.literal(['and', 'or']).optional(),
});
export const inputChildCommitmentsItem639 = z.strictObject({
	commitmentKey: z.string(),
	action: z.literal(['ADD', 'REMOVE']),
});
export const inputPrepaymentDefinition640 = z.strictObject({
	prepaymentFrequency: responsePrepaymentFrequency538.optional(),
	specificFrequency: z.int().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
});
export const inputSchedulesItem641 = z.strictObject({
	amount: z.number(),
	amountBase: z.literal(['CommitmentPeriod']).optional(),
	periodType: responsePeriodType537.optional(),
	specificPeriodLength: z.int().optional(),
	startDate: z.iso.date(),
	endDate: z.iso.date(),
	prepaymentDefinition: inputPrepaymentDefinition640.optional(),
	action: z.literal(['create']).optional(),
});
export const inputCommitmentsItem642 = z.strictObject({
	commitmentNumber: z.string().max(100).optional(),
	name: z.string().max(255),
	type: z.literal(['MinCommitment', 'MaxCommitment']),
	priority: z.int(),
	customFields: z.record(z.string(), z.json()).optional(),
	prepaymentType: z.literal(['NotPrepaid', 'FullyPrepaid']).optional(),
	specificPeriodAlignmentDate: z.iso.date().optional(),
	periodAlignmentOption: z
		.literal(['CommitmentStartDate', 'SpecificDate'])
		.optional(),
	accountReceivableAccountingCode: z.string().max(100).optional(),
	adjustmentLiabilityAccountingCode: z.string().max(100).optional(),
	adjustmentRevenueAccountingCode: z.string().max(100).optional(),
	contractAssetAccountingCode: z.string().max(100).optional(),
	contractLiabilityAccountingCode: z.string().max(100).optional(),
	contractRecognizedRevenueAccountingCode: z.json().optional(),
	deferredRevenueAccountingCode: z.string().max(100).optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	isAllocationEligible: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	recognizedRevenueAccountingCode: z.string().max(100).optional(),
	revenueAmortizationMethod: z.string().max(200).optional(),
	revenueRecognitionRule: z.string().max(255).optional(),
	revenueRecognitionTiming: z.string().max(200).optional(),
	unbilledReceivablesAccountingCode: z.string().max(100).optional(),
	taxable: z.boolean().optional(),
	taxCode: z.string().max(100).optional(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).optional(),
	currency: z.string(),
	eligibleAccountConditions: inputEligibleAccountConditions635,
	eligibleChargeConditions: inputEligibleChargeConditions638.optional(),
	action: z.literal(['create']),
	childCommitments: z.array(inputChildCommitmentsItem639).optional(),
	schedules: z.array(inputSchedulesItem641),
});
export const inputChildCommitmentsItem643 = z.strictObject({
	commitmentKey: z.string().optional(),
	action: z.literal(['ADD', 'REMOVE']).optional(),
});
export const inputSchedules644 = z.strictObject({
	amount: z.number(),
	amountBase: z.literal(['CommitmentPeriod']).optional(),
	periodType: responsePeriodType537.optional(),
	specificPeriodLength: z.int().optional(),
	startDate: z.iso.date(),
	endDate: z.iso.date(),
	action: z.literal(['create', 'update']),
});
export const inputSchedules645 = z.strictObject({
	id: z.string(),
	action: z.literal(['create', 'update']),
	amount: z.number().optional(),
	endDate: z.iso.date().optional(),
	periodType: responsePeriodType537.optional(),
	specificPeriodLength: z.int().optional(),
	startDate: z.iso.date().optional(),
});
export const inputCommitmentsItem646 = z.strictObject({
	action: z.literal(['create', 'update', 'cancel']),
	childCommitments: z.array(inputChildCommitmentsItem643).optional(),
	commitmentNumber: z.string(),
	name: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	status: z.literal(['Canceled']).optional(),
	schedules: z.union([inputSchedules644, inputSchedules645]).optional(),
});
export const inputCancellationPolicyOverride647 = z.strictObject({
	settlementType: z
		.literal(['NoSettlement', 'FullMinimum', 'CurrentPeriodOnly'])
		.optional(),
});
export const inputCommitmentsItem648 = z.strictObject({
	action: z.literal(['create', 'update', 'cancel']),
	commitmentNumber: z.string().max(100),
	cancellationEffectiveDate: z.iso.date().optional(),
	cancellationPolicyOverride: inputCancellationPolicyOverride647.optional(),
});
export const inputCommitmentsItem649 = z.union([
	inputCommitmentsItem642,
	inputCommitmentsItem646,
	inputCommitmentsItem648,
]);
export const inputNewAccount650 = z.strictObject({
	accountNumber: z.string().max(70).optional(),
	additionalEmailAddresses: z.string().max(1200).optional(),
	allowInvoiceEdit: z.boolean().optional(),
	associateCommitmentNumber: z.string().max(255).optional(),
	autoPay: z.boolean().optional(),
	batch: z.string().optional(),
	billCycleDay: z.int().min(0).max(31),
	billToContact: inputBillToContact443,
	communicationProfileId: z.string().optional(),
	creditCard: inputCreditCard446.optional(),
	creditMemoTemplateId: z.string().optional(),
	crmId: z.string().max(100).optional(),
	currency: z.string(),
	customFields: z.record(z.string(), z.json()).optional(),
	customerServiceRepName: z.string().max(50).optional(),
	debitMemoTemplateId: z.string().optional(),
	hpmCreditCardPaymentMethodId: z.string().optional(),
	invoiceDeliveryPrefsEmail: z.boolean().optional(),
	invoiceDeliveryPrefsPrint: z.boolean().optional(),
	invoiceTemplateId: z.string().optional(),
	name: z.string().max(255),
	notes: z.string().max(65535).optional(),
	organizationLabel: z.string().optional(),
	parentId: z.string().optional(),
	partnerAccount: z.boolean().optional(),
	paymentGateway: z.string().max(40).optional(),
	paymentMethod: inputPaymentMethod321.optional(),
	paymentTerm: z.string().optional(),
	purchaseOrderNumber: z.string().max(100).optional(),
	salesRep: z.string().max(50).optional(),
	sequenceSetId: z.string().nullable().optional(),
	shipToContact: inputBillToContact443.optional(),
	shipToSameAsBillTo: z.boolean().optional(),
	soldToContact: inputBillToContact443.optional(),
	soldToSameAsBillTo: z.boolean().optional(),
	taxInfo: inputTaxInfo375.optional(),
});
export const inputBillingOptions651 = z.strictObject({
	creditMemoReasonCode: z.string().optional(),
	documentDate: z.iso.date().optional(),
	generateDraftInvoice: z.boolean().optional(),
	targetDate: z.iso.date().optional(),
	chargeTypeToExclude: z
		.array(z.literal(['OneTime', 'Recurring', 'Usage']))
		.optional(),
});
export const inputElectronicPaymentOptions652 = z.strictObject({
	authTransactionId: z.string().max(50).optional(),
	gatewayOrderId: z.string().max(50).optional(),
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
	gatewayOptions: z.record(z.string(), z.string()).optional(),
	mitTransactionSource: z
		.literal(['C_Unscheduled', 'M_Recurring', 'M_Unscheduled'])
		.optional(),
});
export const inputFinanceInformation653 = z.strictObject({
	deferredRevenueAccountingCode: z.string().max(100).optional(),
	onAccountAccountingCode: z.string().max(100).optional(),
	recognizedRevenueAccountingCode: z.string().max(100).optional(),
	revenueRecognitionRuleName: z.string().max(100).optional(),
});
export const inputWriteOffBehavior654 = z.strictObject({
	financeInformation: inputFinanceInformation653.optional(),
});
export const inputProcessingOptions655 = z.strictObject({
	allowPaymentFailure: z.boolean().optional(),
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	billingOptions: inputBillingOptions651.optional(),
	collectPayment: z.boolean().optional(),
	electronicPaymentOptions: inputElectronicPaymentOptions652.optional(),
	reAssociation: z.boolean().optional(),
	refund: z.boolean().optional(),
	refundAmount: z.number().optional(),
	refundReasonCode: z.string().optional(),
	runBilling: z.boolean().optional(),
	writeOff: z.boolean().optional(),
	writeOffBehavior: inputWriteOffBehavior654.optional(),
});
export const inputSchedulingOptions656 = z.strictObject({
	scheduledDate: z.iso.date().optional(),
	scheduledDatePolicy: z.literal(['SpecificDate']).optional(),
});
export const inputStatus657 = z.literal([
	'Draft',
	'Pending',
	'Completed',
	'Scheduled',
	'Executing',
	'Failed',
]);
export const inputPricing658 = z.strictObject({
	chargeModelData: inputChargeModelData402.optional(),
	discount: inputDiscount403.optional(),
	oneTimeFlatFee: inputOneTimeFlatFee404.optional(),
	oneTimePerUnit: inputOneTimePerUnit405.optional(),
	oneTimeTiered: inputOneTimeTiered406.optional(),
	oneTimeVolume: inputOneTimeTiered406.optional(),
	recurringCalculated: inputRecurringCalculated407.optional(),
	recurringDeliveryBased: inputRecurringDeliveryBased409.optional(),
	recurringFlatFee: inputRecurringFlatFee410.optional(),
	recurringPerUnit: inputRecurringPerUnit411.optional(),
	recurringTiered: inputRecurringTiered412.optional(),
	recurringVolume: inputRecurringTiered412.optional(),
	usageFlatFee: inputRecurringFlatFee475.optional(),
	usageOverage: inputUsageOverage485.optional(),
	usagePerUnit: inputUsagePerUnit487.optional(),
	usageTiered: inputUsageTiered488.optional(),
	usageTieredWithOverage: inputUsageTieredWithOverage489.optional(),
	usageVolume: inputUsageVolume490.optional(),
});
export const inputChargeOverridesItem659 = z.strictObject({
	accountReceivableAccountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	billing: inputBilling395.optional(),
	chargeFunction: z
		.literal(['CommitmentTrueUp', 'CreditCommitment'])
		.optional(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.optional(),
	chargeModel: z.string().optional(),
	chargeNumber: z.string().max(50).optional(),
	chargeType: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	drawdownPriority: z.int().optional(),
	drawdownRate: z.number().optional(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).optional(),
	endDate: inputEndDate399.optional(),
	estimatedStartDate: z.iso.date().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	fundSupportAccountHierarchy: z.boolean().optional(),
	isAllocationEligible: z.boolean().optional(),
	isRollover: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	name: z.string().optional(),
	negotiatedPriceTable: z.array(inputNegotiatedPriceTableItem400).optional(),
	pobPolicy: z.string().optional(),
	prepaidQuantity: z.number().optional(),
	prepaymentUnitType: z.literal(['UNIT']).optional(),
	pricing: inputPricing658.optional(),
	pricingAttributes: z.record(z.string(), z.json()).optional(),
	productCategory: z.string().optional(),
	productClass: z.string().optional(),
	productFamily: z.string().optional(),
	productLine: z.string().optional(),
	productRatePlanChargeId: z.string(),
	productRatePlanChargeNumber: z.string().optional(),
	prorationOption: inputProrationOption414.optional(),
	ratingPropertiesOverride: inputRatingPropertiesOverride415.optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().max(70).optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.optional(),
	revenueRecognitionRuleName: z.string().optional(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).optional(),
	rolloverEndDate: z.iso.date().optional(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.optional(),
	rolloverFundPriority: z.int().optional(),
	rolloverPeriodLength: z.int().optional(),
	rolloverPeriods: z.number().optional(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.optional(),
	specificValidityPeriodLength: z.int().optional(),
	startDate: inputStartDate438.optional(),
	taxCode: z.string().optional(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).optional(),
	taxable: z.boolean().optional(),
	unBilledReceivablesAccountingCode: z.string().optional(),
	uniqueToken: z.string().max(50).optional(),
	upsellOriginChargeNumber: z.string().optional(),
	validityPeriodType: responseValidityPeriodType24.optional(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.optional(),
	validityPeriodAnchorDate: z.iso.date().optional(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.optional(),
});
export const inputAddProduct660 = z.strictObject({
	chargeOverrides: z.array(inputChargeOverridesItem659).optional(),
	clearingExistingFeatures: z.boolean().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	externalCatalogPlanId: z.string().optional(),
	externallyManagedPlanId: z.string().optional(),
	isAddingSubsetCharges: z.boolean().optional(),
	isFromExternalCatalog: z.boolean().optional(),
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanName: z.string().optional(),
	subscriptionProductFeatures: z
		.array(inputSubscriptionProductFeaturesItem420)
		.optional(),
	subscriptionRatePlanNumber: z.string().max(50).optional(),
	uniqueToken: z.string().max(50).optional(),
});
export const inputUsageFlatFee661 = z.strictObject({
	priceChangeOption: z.json().optional(),
	priceIncreasePercentage: z.json().optional(),
	listPrice: z.json().optional(),
	originalListPrice: z.json().optional(),
});
export const inputUsageOverage662 = z.strictObject({
	priceChangeOption: z.json().optional(),
	priceIncreasePercentage: z.json().optional(),
	includedUnits: z.json().optional(),
	numberOfPeriods: z.json().optional(),
	originalListPrice: z.json().optional(),
	overagePrice: z.json().optional(),
	overageUnusedUnitsCreditOption: z.json().optional(),
	unusedUnitsCreditRates: z.json().optional(),
});
export const inputUsagePerUnit663 = z.strictObject({
	priceChangeOption: z.json().optional(),
	priceIncreasePercentage: z.json().optional(),
	listPrice: z.json().optional(),
	originalListPrice: z.json().optional(),
	ratingGroup: z.json().optional(),
	uom: z.json().optional(),
});
export const inputUsageTiered664 = z.strictObject({
	priceChangeOption: z.json().optional(),
	priceIncreasePercentage: z.json().optional(),
	ratingGroup: z.json().optional(),
	tiers: z.json().optional(),
	uom: z.json().optional(),
});
export const inputUsageTieredWithOverage665 = z.strictObject({
	priceChangeOption: z.json().optional(),
	priceIncreasePercentage: z.json().optional(),
	numberOfPeriods: z.json().optional(),
	originalListPrice: z.json().optional(),
	overagePrice: z.json().optional(),
	overageUnusedUnitsCreditOption: z.json().optional(),
	tiers: z.json().optional(),
	unusedUnitsCreditRates: z.json().optional(),
});
export const inputPricing666 = z.strictObject({
	chargeModelData: inputChargeModelData425.optional(),
	discount: inputDiscount426.optional(),
	oneTimeFlatFee: inputOneTimeFlatFee427.optional(),
	oneTimePerUnit: inputOneTimePerUnit428.optional(),
	oneTimeTiered: inputOneTimeTiered429.optional(),
	oneTimeVolume: inputOneTimeTiered429.optional(),
	recurringCalculated: inputRecurringCalculated430.optional(),
	recurringDeliveryBased: inputRecurringDeliveryBased431.optional(),
	recurringFlatFee: inputRecurringFlatFee432.optional(),
	recurringPerUnit: inputRecurringPerUnit433.optional(),
	recurringTiered: inputRecurringTiered434.optional(),
	recurringVolume: inputRecurringTiered434.optional(),
	usageFlatFee: inputUsageFlatFee661.optional(),
	usageOverage: inputUsageOverage662.optional(),
	usagePerUnit: inputUsagePerUnit663.optional(),
	usageTiered: inputUsageTiered664.optional(),
	usageTieredWithOverage: inputUsageTieredWithOverage665.optional(),
	usageVolume: inputUsageTiered664.optional(),
});
export const inputChargeOverridesItem667 = z.strictObject({
	accountReceivableAccountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	billing: inputBilling395.optional(),
	chargeFunction: z
		.literal(['CommitmentTrueUp', 'CreditCommitment'])
		.optional(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.optional(),
	chargeModel: z.string().optional(),
	chargeNumber: z.string().max(50).optional(),
	chargeType: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	drawdownPriority: z.int().optional(),
	drawdownRate: z.number().optional(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).optional(),
	endDate: inputEndDate399.optional(),
	estimatedStartDate: z.iso.date().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	fundSupportAccountHierarchy: z.boolean().optional(),
	isAllocationEligible: z.boolean().optional(),
	isRollover: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	name: z.string().optional(),
	negotiatedPriceTable: z
		.array(z.strictObject({ items: z.json().optional() }))
		.optional(),
	pobPolicy: z.string().optional(),
	prepaidQuantity: z.number().optional(),
	prepaymentUnitType: z.literal(['UNIT']).optional(),
	pricing: inputPricing666.optional(),
	pricingAttributes: z.record(z.string(), z.json()).optional(),
	productCategory: z.string().optional(),
	productClass: z.string().optional(),
	productFamily: z.string().optional(),
	productLine: z.string().optional(),
	productRatePlanChargeId: z.string(),
	productRatePlanChargeNumber: z.string().optional(),
	prorationOption: inputProrationOption414.optional(),
	ratingPropertiesOverride: inputRatingPropertiesOverride415.optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().max(70).optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.optional(),
	revenueRecognitionRuleName: z.string().optional(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).optional(),
	rolloverEndDate: z.iso.date().optional(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.optional(),
	rolloverFundPriority: z.int().optional(),
	rolloverPeriodLength: z.int().optional(),
	rolloverPeriods: z.number().optional(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.optional(),
	specificValidityPeriodLength: z.int().optional(),
	startDate: inputStartDate438.optional(),
	taxCode: z.string().optional(),
	taxMode: z.string().optional(),
	unBilledReceivablesAccountingCode: z.string().optional(),
	uniqueToken: z.string().max(50).optional(),
	upsellOriginChargeNumber: z.string().optional(),
	validityPeriodType: responseValidityPeriodType24.optional(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.optional(),
	validityPeriodAnchorDate: z.iso.date().optional(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.optional(),
});
export const inputNewProductRatePlan668 = z.strictObject({
	chargeOverrides: z.array(inputChargeOverridesItem667).optional(),
	clearingExistingFeatures: z.boolean().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	externalCatalogPlanId: z.string().optional(),
	externallyManagedPlanId: z.string().optional(),
	subscriptionRatePlanNumber: z.string().max(50).optional(),
	isFromExternalCatalog: z.boolean().optional(),
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanName: z.string().optional(),
	subscriptionProductFeatures: z
		.array(inputSubscriptionProductFeaturesItem420)
		.optional(),
	uniqueToken: z.string().max(50).optional(),
});
export const inputChangePlan669 = z.strictObject({
	effectivePolicy: inputEffectivePolicy424.optional(),
	externalCatalogPlanId: z.string().optional(),
	newProductRatePlan: inputNewProductRatePlan668,
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanId: z.string().optional(),
	resetBcd: z.boolean().optional(),
	subType: z
		.literal(['Upgrade', 'Downgrade', 'Crossgrade', 'PlanChanged'])
		.optional(),
	subscriptionRatePlanNumber: z.string().optional(),
});
export const inputNewSubscriptionOwnerAccount670 = z.strictObject({
	accountNumber: z.string().max(70).optional(),
	additionalEmailAddresses: z.string().max(1200).optional(),
	allowInvoiceEdit: z.boolean().optional(),
	associateCommitmentNumber: z.string().max(255).optional(),
	autoPay: z.boolean().optional(),
	batch: z.string().optional(),
	billCycleDay: z.int().min(0).max(31),
	billToContact: inputBillToContact443,
	communicationProfileId: z.string().optional(),
	creditCard: inputCreditCard446.optional(),
	creditMemoTemplateId: z.string().optional(),
	crmId: z.string().max(100).optional(),
	currency: z.string(),
	customFields: z.record(z.string(), z.json()).optional(),
	customerServiceRepName: z.string().max(50).optional(),
	debitMemoTemplateId: z.string().optional(),
	hpmCreditCardPaymentMethodId: z.string().optional(),
	invoiceDeliveryPrefsEmail: z.boolean().optional(),
	invoiceDeliveryPrefsPrint: z.boolean().optional(),
	invoiceTemplateId: z.string().optional(),
	name: z.string().max(255),
	notes: z.string().max(65535).optional(),
	organizationLabel: z.string().optional(),
	parentId: z.string().optional(),
	paymentGateway: z.string().max(40).optional(),
	paymentMethod: inputPaymentMethod321.optional(),
	paymentTerm: z.string().optional(),
	purchaseOrderNumber: z.string().max(100).optional(),
	salesRep: z.string().max(50).optional(),
	soldToContact: inputBillToContact443.optional(),
	taxInfo: inputTaxInfo375.optional(),
});
export const inputPricing671 = z.strictObject({
	chargeModelData: z.json().optional(),
	discount: z.json().optional(),
	oneTimeFlatFee: z.json().optional(),
	oneTimePerUnit: z.json().optional(),
	oneTimeTiered: z.json().optional(),
	oneTimeVolume: z.json().optional(),
	recurringCalculated: z.json().optional(),
	recurringDeliveryBased: z.json().optional(),
	recurringFlatFee: z.json().optional(),
	recurringPerUnit: z.json().optional(),
	recurringTiered: z.json().optional(),
	recurringVolume: z.json().optional(),
	usageFlatFee: z.json().optional(),
	usageOverage: z.json().optional(),
	usagePerUnit: z.json().optional(),
	usageTiered: z.json().optional(),
	usageTieredWithOverage: z.json().optional(),
	usageVolume: z.json().optional(),
});
export const inputStartDate672 = z.strictObject({
	periodsAfterChargeStart: z.json().optional(),
	specificTriggerDate: z.json().optional(),
	startDatePolicy: z.json().optional(),
	startPeriodsType: z.json().optional(),
	triggerEvent: z.json().optional(),
});
export const inputChargeOverridesItem673 = z.strictObject({
	accountReceivableAccountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	billing: inputBilling448.optional(),
	chargeFunction: z
		.literal(['CommitmentTrueUp', 'CreditCommitment'])
		.optional(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.optional(),
	chargeModel: z.string().optional(),
	chargeNumber: z.string().max(50).optional(),
	chargeType: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	drawdownPriority: z.int().optional(),
	drawdownRate: z.number().optional(),
	drawdownScope: z.literal(['SUBSCRIPTION', 'ACCOUNT']).optional(),
	endDate: inputEndDate449.optional(),
	estimatedStartDate: z.iso.date().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	excludeItemBookingFromRevenueAccounting: z.boolean().optional(),
	fundSupportAccountHierarchy: z.boolean().optional(),
	isAllocationEligible: z.boolean().optional(),
	isRollover: z.boolean().optional(),
	isUnbilled: z.boolean().optional(),
	name: z.string().optional(),
	negotiatedPriceTable: z.array(z.json()).optional(),
	pobPolicy: z.string().optional(),
	prepaidQuantity: z.number().optional(),
	prepaymentUnitType: z.literal(['UNIT']).optional(),
	pricing: inputPricing671.optional(),
	pricingAttributes: z.record(z.string(), z.json()).optional(),
	productCategory: z.string().optional(),
	productClass: z.string().optional(),
	productFamily: z.string().optional(),
	productLine: z.string().optional(),
	productRatePlanChargeId: z.string(),
	productRatePlanChargeNumber: z.string().optional(),
	prorationOption: inputProrationOption414.optional(),
	ratingPropertiesOverride: inputRatingPropertiesOverride451.optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().max(70).optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition416.optional(),
	revenueRecognitionRuleName: z.string().optional(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.optional(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.optional(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).optional(),
	rolloverEndDate: z.iso.date().optional(),
	rolloverEndDateType: z
		.literal(['ChargeEndDate', 'SubscriptionTerm', 'SpecificDate'])
		.optional(),
	rolloverFundPriority: z.int().optional(),
	rolloverPeriodLength: z.int().optional(),
	rolloverPeriods: z.number().optional(),
	rolloverPeriodType: z
		.literal(['Day', 'Month', 'Quarter', 'Annual'])
		.optional(),
	specificValidityPeriodLength: z.int().optional(),
	startDate: inputStartDate672.optional(),
	taxCode: z.string().optional(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).optional(),
	taxable: z.boolean().optional(),
	unBilledReceivablesAccountingCode: z.string().optional(),
	uniqueToken: z.string().max(50).optional(),
	upsellOriginChargeNumber: z.string().optional(),
	validityPeriodType: responseValidityPeriodType24.optional(),
	validityPeriodAlignment: z
		.literal(['ChargeStart', 'TermStart', 'TermEnd', 'SpecificDate'])
		.optional(),
	validityPeriodAnchorDate: z.iso.date().optional(),
	validityPeriodProrationOption: z
		.literal(['ProrateUnits', 'NoProrate'])
		.optional(),
});
export const inputSubscribeToRatePlansItem674 = z.strictObject({
	chargeOverrides: z.array(inputChargeOverridesItem673).optional(),
	clearingExistingFeatures: z.boolean().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	externalCatalogPlanId: z.string().optional(),
	externallyManagedPlanId: z.string().optional(),
	isAddingSubsetCharges: z.boolean().optional(),
	isFromExternalCatalog: z.boolean().optional(),
	productRatePlanId: z.string().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanName: z.string().optional(),
	subscriptionProductFeatures: z
		.array(inputSubscriptionProductFeaturesItem420)
		.optional(),
	subscriptionRatePlanNumber: z.string().max(50).optional(),
	uniqueToken: z.string().max(50).optional(),
});
export const inputCreateSubscription675 = z.strictObject({
	billToContact: inputBillToContact442.optional(),
	billToContactId: z.string().optional(),
	currency: z.string().max(3).optional(),
	invoiceGroupNumber: z.string().max(255).nullable().optional(),
	invoiceSeparately: z.boolean().optional(),
	invoiceTemplateId: z.string().optional(),
	newSubscriptionOwnerAccount: inputNewSubscriptionOwnerAccount670.optional(),
	notes: z.string().max(500).optional(),
	paymentProfile: inputPaymentProfile458.optional(),
	paymentTerm: z.string().optional(),
	sequenceSetId: z.string().nullable().optional(),
	shipToContact: inputBillToContact442.optional(),
	shipToContactId: z.string().optional(),
	soldToContactId: z.string().optional(),
	soldToContact: inputBillToContact442.optional(),
	subscribeToRatePlans: z.array(inputSubscribeToRatePlansItem674).optional(),
	subscriptionNumber: z.string().max(100).optional(),
	subscriptionOwnerAccountNumber: z.string().max(70).optional(),
	invoiceOwnerAccountNumber: z.string().max(70).optional(),
	terms: inputTerms456.optional(),
	uniqueToken: z.string().max(50).optional(),
});
export const inputUsageOverage676 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	includedUnits: z.number().optional(),
	overagePrice: z.number().optional(),
});
export const inputUsageTiered677 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	tiers: z.array(z.json()).optional(),
});
export const inputUsageTieredWithOverage678 = z.strictObject({
	priceChangeOption: inputPriceChangeOption65.optional(),
	priceIncreasePercentage: z.number().min(-100).optional(),
	overagePrice: z.number().optional(),
	tiers: z.array(z.json()).optional(),
});
export const inputPricing679 = z.strictObject({
	chargeModelData: inputChargeModelData402.optional(),
	discount: inputDiscount473.optional(),
	recurringCalculated: inputRecurringCalcualated474.optional(),
	recurringDeliveryBased: inputRecurringDeliveryBased409.optional(),
	recurringFlatFee: inputRecurringFlatFee475.optional(),
	recurringPerUnit: inputRecurringPerUnit476.optional(),
	recurringTiered: inputRecurringTiered477.optional(),
	recurringVolume: inputRecurringTiered477.optional(),
	usageFlatFee: inputRecurringFlatFee475.optional(),
	usageOverage: inputUsageOverage676.optional(),
	usagePerUnit: inputRecurringFlatFee475.optional(),
	usageTiered: inputUsageTiered677.optional(),
	usageTieredWithOverage: inputUsageTieredWithOverage678.optional(),
	usageVolume: inputUsageTiered677.optional(),
});
export const inputChargeUpdatesItem680 = z.strictObject({
	billing: inputBilling472.optional(),
	chargeNumber: z.string().optional(),
	estimatedStartDate: z.iso.date().optional(),
	negotiatedPriceTable: z.array(inputNegotiatedPriceTableItem400).optional(),
	pricingAttributes: z.record(z.string(), z.json()).optional(),
	productRatePlanChargeId: z.string().optional(),
	productRatePlanChargeNumber: z.string().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	effectiveDate: inputStartDate418.optional(),
	prepaidQuantity: z.number().optional(),
	pricing: inputPricing679.optional(),
	uniqueToken: z.string().optional(),
});
export const inputUpdateProduct681 = z.strictObject({
	chargeUpdates: z.array(inputChargeUpdatesItem680).optional(),
	chargeOverrides: z.array(inputChargeOverridesItem493).optional(),
	chargeRemovals: z.array(inputChargeRemovalsItem494).optional(),
	clearingExistingFeatures: z.boolean().optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	externalCatalogPlanId: z.string().optional(),
	isAddingSubsetCharges: z.boolean().optional(),
	productRatePlanNumber: z.string().optional(),
	ratePlanId: z.string().optional(),
	specificUpdateDate: z.iso.date().optional(),
	subscriptionProductFeatures: z
		.array(inputSubscriptionProductFeaturesItem420)
		.optional(),
	subscriptionRatePlanNumber: z.string().optional(),
	uniqueToken: z.string().optional(),
});
export const inputOrderActionsItem682 = z.strictObject({
	addProduct: inputAddProduct660.optional(),
	cancelSubscription: inputCancelSubscription423.optional(),
	changePlan: inputChangePlan669.optional(),
	changeReason: z.string().max(255).optional(),
	createSubscription: inputCreateSubscription675.optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	ownerTransfer: inputOwnerTransfer459.optional(),
	removeProduct: inputRemoveProduct461.optional(),
	renewSubscription: inputRenewSubscription462.optional(),
	resume: inputResume464.optional(),
	suspend: inputSuspend466.optional(),
	termsAndConditions: inputTermsAndConditions468.optional(),
	triggerDates: z.array(inputTriggerDatesItem469).optional(),
	type: inputType470,
	updateProduct: inputUpdateProduct681.optional(),
});
export const inputSubscriptionsItem683 = z.strictObject({
	customFields: z.record(z.string(), z.json()).optional(),
	notes: z.string().max(1000).optional(),
	orderActions: z.array(inputOrderActionsItem682).optional(),
	quote: inputQuote497.optional(),
	ramp: inputRamp500.optional(),
	subscriptionNumber: z.string().optional(),
});
export const inputPostOrderBody684 = z.strictObject({
	category: z.literal(['NewSales', 'Return']).optional(),
	commitments: z.array(inputCommitmentsItem649).optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	existingAccountId: z.string().optional(),
	existingAccountNumber: z.string().max(70).optional(),
	newAccount: inputNewAccount650.optional(),
	orderDate: z.iso.date(),
	orderLineItems: z.array(inputOrderLineItemsItem388).optional(),
	orderNumber: z.string().max(100).optional(),
	processingOptions: inputProcessingOptions655.optional(),
	reasonCode: z.string().max(255).optional(),
	schedulingOptions: inputSchedulingOptions656.optional(),
	status: inputStatus657.optional(),
	subscriptions: z.array(inputSubscriptionsItem683).optional(),
});
export const args99 = z.strictObject({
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
	returnIds: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostOrderBody684,
});
export const inputElectronicPaymentOptions685 = z.strictObject({
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
	gatewayOptions: z.record(z.string(), z.string()).optional(),
});
export const inputProcessingOptions686 = z.strictObject({
	allowPaymentFailure: z.boolean().optional(),
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	applyCreditBalance: z.boolean().optional(),
	billingOptions: inputBillingOptions651.optional(),
	collectPayment: z.boolean().optional(),
	electronicPaymentOptions: inputElectronicPaymentOptions685.optional(),
	runBilling: z.boolean().optional(),
});
export const inputPostCreateOrderAsynchronouslyBody687 = z.strictObject({
	category: z.literal(['NewSales', 'Return']).optional(),
	customFields: z.record(z.string(), z.json()).optional(),
	existingAccountId: z.string().optional(),
	existingAccountNumber: z.string().max(70).optional(),
	externallyManagedBy: z
		.literal(['Amazon', 'Apple', 'Google', 'Roku'])
		.optional(),
	newAccount: inputNewAccount650.optional(),
	orderDate: z.iso.date(),
	orderLineItems: z.array(inputOrderLineItemsItem388).optional(),
	orderNumber: z.string().max(100).optional(),
	processingOptions: inputProcessingOptions686.optional(),
	reasonCode: z.string().max(255).optional(),
	subscriptions: z.array(inputSubscriptionsItem683).optional(),
});
export const args100 = z.strictObject({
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
	returnIds: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostCreateOrderAsynchronouslyBody687,
});
export const result100 = z.object({
	jobId: z.string().nullish(),
	success: z.boolean(),
});
export const args101 = z.strictObject({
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
});
export const responseConditionsItem688 = z
	.object({
		field: z.json().nullish(),
		operator: z.json().nullish(),
		value: z.json().nullish(),
		conditions: z.json().nullish(),
		relation: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem689 = z
	.object({
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		value: z.string().nullish(),
		conditions: z.array(responseConditionsItem688).nullish(),
		relation: z.literal(['and', 'or']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem690 = z
	.object({
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		value: z.string().nullish(),
		conditions: z.array(responseConditionsItem689).nullish(),
		relation: z.literal(['and', 'or']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseEligibleAccountConditions691 = z
	.object({
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		value: z.string().nullish(),
		conditions: z.array(responseConditionsItem690).nullish(),
		relation: z.literal(['and', 'or']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
