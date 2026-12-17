// Generated from https://developer.zuora.com/yaml/apis/zuora-openapi-full-compact.yaml
import { z } from 'zod';
import {
	inputGatewayOptions299,
	responseRevRecTriggerCondition22,
} from './schemas-1';
import {
	inputFinanceInformation653,
	responseOperator541,
	responsePeriodType537,
	responsePrepaymentDefinition539,
} from './schemas-2';
import { responseStatus1005, responseStatus1016 } from './schemas-3';
export const responsePeriodsItem1017 = z.object({
	id: z.string().min(1),
	commitmentId: z.string().nullish(),
	commitmentNumber: z.string().nullish(),
	version: z.int().nullish(),
	type: z.literal(['MinCommitment', 'MaxCommitment']).nullish(),
	priority: z.int().nullish(),
	currency: z.string().nullish(),
	isProrated: z.boolean().nullish(),
	amount: z.number().nullish(),
	balance: z.number().nullish(),
	trueUpAmount: z.number().nullable().nullish(),
	expiredAmount: z.number().nullable().nullish(),
	billedTotalSpending: z.number().nullish(),
	consumedAmount: z.number().nullish(),
	overage: z.number().nullish(),
	status: responseStatus1016.nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
});
export const responseGetCommitmentPeriodsResult1018 = z
	.object({
		total: z.int().nullish(),
		page: z.int().nullish(),
		pageSize: z.int().nullish(),
		periods: z.array(responsePeriodsItem1017).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args177 = z.strictObject({
	commitmentKey: z.string().optional(),
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
	accountNumber: z.string().optional(),
	page: z.int().min(1).optional(),
	pageSize: z.int().min(1).max(100).optional(),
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
export const responseStatus1019 = z.literal([
	'ACTIVE',
	'EVALUATED',
	'ACTIVE_WITH_DRAWDOWN',
	'CANCELLED_PENDING_EVALUATION',
]);
export const responsePeriodsItem1020 = z.object({
	id: z.string().min(1),
	committedAmount: z.number().nullish(),
	balance: z.number().nullish(),
	totalSpend: z.number().nullish(),
	trueUpAmount: z.number().nullable().nullish(),
	expiredAmount: z.number().nullable().nullish(),
	billedTotalSpending: z.number().nullish(),
	consumedAmount: z.number().nullish(),
	totalConsumedAmount: z.number().nullish(),
	status: responseStatus1019.nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
});
export const responseGetCommitmentBalancePreviewResult1021 = z
	.object({
		total: z.int().nullish(),
		page: z.int().nullish(),
		pageSize: z.int().nullish(),
		periods: z.array(responsePeriodsItem1020).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args178 = z.strictObject({
	commitmentId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.int().min(1).optional(),
	pageSize: z.int().min(1).max(100).optional(),
	asOfDate: z.iso.date().optional(),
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
export const responseSchedulesItem1022 = z.object({
	id: z.string().min(1),
	commitmentId: z.string().nullish(),
	commitmentNumber: z.string().nullish(),
	version: z.int().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	prepaymentDefinition: responsePrepaymentDefinition539.nullish(),
	totalAmount: z.number().nullish(),
	amount: z.number().nullish(),
	amountBase: z.literal(['CommitmentPeriod']).nullish(),
	periodType: responsePeriodType537.nullish(),
	specificPeriodLength: z.int().nullish(),
	status: responseStatus1005.nullish(),
});
export const responseListCommitmentSchedulesResult1023 = z
	.object({
		schedules: z.array(responseSchedulesItem1022).nullish(),
		total: z.int().nullish(),
		page: z.int().nullish(),
		pageSize: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args179 = z.strictObject({
	commitmentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.int().min(1).optional(),
	pageSize: z.int().min(1).max(100).optional(),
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
export const responseExpirePrepaymentResult1024 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	id: z.string().min(1),
	prepaymentDefinitionId: z.string().nullish(),
	commitmentId: z.string().nullish(),
	commitmentNumber: z.string().nullish(),
	commitmentScheduleId: z.string().nullish(),
	commitmentPeriodId: z.string().nullish(),
	amount: z.number().nullish(),
	billedAmount: z.number().nullish(),
	spendAmount: z.number().nullish(),
	balance: z.number().nullish(),
	overageAmount: z.number().nullish(),
	currency: z.string().nullish(),
});
export const args180 = z.strictObject({
	prepaymentId: z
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
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseChangesValue1025 = z
	.object({ oldValue: z.json().nullish(), newValue: z.json().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePeriodChangesItem1026 = z
	.object({
		periodId: z.string().nullish(),
		version: z.int().nullish(),
		changes: z.record(z.string(), responseChangesValue1025).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseScheduleChangesItem1027 = z
	.object({
		scheduleId: z.string().nullish(),
		version: z.int().nullish(),
		changes: z.record(z.string(), responseChangesValue1025).nullish(),
		periodChanges: z.array(responsePeriodChangesItem1026).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseAssociatedItemChangesItem1028 = z
	.object({
		itemId: z.string().nullish(),
		version: z.int().nullish(),
		changes: z.record(z.string(), responseChangesValue1025).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseAssociatedAccountChangesItem1029 = z
	.object({
		accountId: z.string().nullish(),
		version: z.int().nullish(),
		changes: z.record(z.string(), responseChangesValue1025).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseAssociatedCommitmentChangesItem1030 = z
	.object({
		action: z.literal(['ADD', 'REMOVE']).nullish(),
		commitmentNumbers: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCommitmentChangesItem1031 = z
	.object({
		commitmentNumber: z.string().nullish(),
		orderNumber: z.string().nullish(),
		version: z.int().nullish(),
		changeDate: z.string().nullish(),
		changes: z.record(z.string(), responseChangesValue1025).nullish(),
		scheduleChanges: z.array(responseScheduleChangesItem1027).nullish(),
		associatedItemChanges: z
			.array(responseAssociatedItemChangesItem1028)
			.nullish(),
		associatedAccountChanges: z
			.array(responseAssociatedAccountChangesItem1029)
			.nullish(),
		associatedCommitmentChanges: z
			.array(responseAssociatedCommitmentChangesItem1030)
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseListCommitmentHistoricalChangesResult1032 = z
	.object({
		commitmentChanges: z.array(responseCommitmentChangesItem1031).nullish(),
		total: z.int().nullish(),
		page: z.int().nullish(),
		pageSize: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseAdjustmentsItem1033 = z
	.object({
		adjustmentId: z.string().nullish(),
		adjustmentNumber: z.string().nullish(),
		amount: z.number().nullish(),
		billingDate: z.string().nullish(),
		chargeNumber: z.string().nullish(),
		creditMemoNumber: z.string().nullish(),
		debitMemoNumber: z.string().nullish(),
		deferredRevenueAccountingCode: z.string().nullish(),
		deliveryDate: z.string().nullish(),
		deliveryDay: z.string().nullish(),
		reason: z.string().nullish(),
		recognizedRevenueAccountingCode: z.string().nullish(),
		revenueRecognitionRuleName: z.string().nullish(),
		status: z.string().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetSubscriptionAdjustmentsResult1034 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	adjustments: z.array(responseAdjustmentsItem1033).nullish(),
});
export const args182 = z.strictObject({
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
	'subscription-number': z.string(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputExclusionItem1035 = z.strictObject({
	chargeNumbers: z.array(z.string()).optional(),
	deliveryDate: z.iso.date().optional(),
});
export const inputCreateAdjustmentBody1036 = z.strictObject({
	accountNumber: z.string().optional(),
	chargeNumbers: z.array(z.string()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	endDate: z.iso.date(),
	exclusion: z.array(inputExclusionItem1035).optional(),
	reason: z.string().optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revenueRecognitionRuleName: z.string().optional(),
	startDate: z.iso.date(),
	subscriptionNumber: z.string().optional(),
	type: z.literal(['DeliveryCredit']).optional(),
	creditMemoCustomFields: z
		.record(z.string(), z.record(z.string(), z.json()))
		.optional(),
});
export const responseAdjustmentsItem1037 = z
	.object({
		adjustmentId: z.string().nullish(),
		adjustmentNumber: z.string().nullish(),
		amount: z.number().nullish(),
		billingDate: z.string().nullish(),
		chargeNumber: z.string().nullish(),
		creditMemoNumber: z.string().nullable().nullish(),
		deferredRevenueAccountingCode: z.string().nullish(),
		deliveryDate: z.string().nullish(),
		deliveryDay: z.string().nullish(),
		eligible: z.boolean().nullish(),
		reason: z.string().nullish(),
		recognizedRevenueAccountingCode: z.string().nullish(),
		revenueRecognitionRuleName: z.string().nullish(),
		status: z.string().nullable().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseIneligibleAdjustmentsItem1038 = z
	.object({
		adjustmentId: z.string().nullable().nullish(),
		adjustmentNumber: z.string().nullable().nullish(),
		amount: z.number().nullable().nullish(),
		billingDate: z.string().nullable().nullish(),
		chargeNumber: z.string().nullish(),
		deferredRevenueAccountingCode: z.string().nullish(),
		deliveryDate: z.string().nullish(),
		deliveryDay: z.string().nullish(),
		eligible: z.boolean().nullish(),
		reason: z.string().nullish(),
		recognizedRevenueAccountingCode: z.string().nullish(),
		revenueRecognitionRuleName: z.string().nullish(),
		status: z.string().nullable().nullish(),
		subscriptionNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreateAdjustmentResult1039 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	adjustments: z.array(responseAdjustmentsItem1037).nullish(),
	ineligibleAdjustments: z
		.array(responseIneligibleAdjustmentsItem1038)
		.nullish(),
	totalAmount: z.number().nullish(),
	totalNumberOfDeliveries: z.number().nullish(),
});
export const args183 = z.strictObject({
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
	body: inputCreateAdjustmentBody1036,
});
export const inputPreviewAdjustmentBody1040 = z.strictObject({
	accountNumber: z.string().optional(),
	chargeNumbers: z.array(z.string()).optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	endDate: z.iso.date(),
	reason: z.string().optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revenueRecognitionRuleName: z.string().optional(),
	startDate: z.iso.date(),
	subscriptionNumber: z.string().optional(),
	type: z.literal(['DeliveryCredit']).optional(),
});
export const args184 = z.strictObject({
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
	body: inputPreviewAdjustmentBody1040,
});
export const args185 = z.strictObject({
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
	'adjustment-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutCancelAdjustmentBody1041 = z.strictObject({
	debitMemoCustomFields: z
		.record(z.string(), z.record(z.string(), z.json()))
		.optional(),
});
export const responsePutCancelAdjustmentResult1042 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	debitMemoNumber: z.string().nullish(),
});
export const args186 = z.strictObject({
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
	adjustmentId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutCancelAdjustmentBody1041,
});
export const responseDocumentsItem1043 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	amount: z.number().nullish(),
	balance: z.number().nullish(),
	documentDate: z.string().nullish(),
	documentNumber: z.string().nullish(),
	documentType: z.literal(['Invoice', 'CreditMemo', 'DebitMemo']).nullish(),
	id: z.string().min(1),
	status: z.literal(['Draft', 'Posted', 'Canceled', 'Error']).nullish(),
	currency: z.string().nullable().nullish(),
});
export const responseGetBillingDocumentsResult1044 = z.object({
	documents: z.array(responseDocumentsItem1043).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args187 = z.strictObject({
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
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	documentDate: z.iso.date().optional(),
	status: z.literal(['Draft', 'Posted', 'Canceled', 'Error']).optional(),
	sort: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPostBillingDocumentFilesDeletionJobBody1045 = z.strictObject({
	accountIds: z.array(z.string()).optional(),
	accountKeys: z.array(z.string()).optional(),
});
export const responsePostBillingDocumentFilesDeletionJobResult1046 = z.object({
	id: z.string().min(1),
	status: z.literal(['Pending']).nullish(),
	success: z.boolean(),
});
export const args188 = z.strictObject({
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
	body: inputPostBillingDocumentFilesDeletionJobBody1045,
});
export const responseGetBillingDocumentFilesDeletionJobResult1047 = z.object({
	id: z.string().min(1),
	status: z.literal(['Pending', 'Processing', 'Completed', 'Error']).nullish(),
	success: z.boolean(),
});
export const args189 = z.strictObject({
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
export const inputPostGenerateBillingDocumentsBody1048 = z.strictObject({
	autoPost: z.literal([true, false]).optional(),
	autoRenew: z.literal([true, false]).optional(),
	chargeTypeToExclude: z.array(z.string()).optional(),
	commitmentKeys: z.array(z.string()).optional(),
	creditMemoReasonCode: z.string().optional(),
	effectiveDate: z.iso.date(),
	includeSubscriptions: z.boolean().optional(),
	includeOrderLineItems: z.boolean().optional(),
	subscriptionIds: z.array(z.string()).optional(),
	targetDate: z.iso.date(),
});
export const responsePostGenerateBillingDocumentsResult1049 = z.object({
	creditMemos: z.array(z.object({ id: z.string().min(1) })).nullish(),
	invoices: z.array(z.object({ id: z.string().min(1) })).nullish(),
	success: z.boolean(),
});
export const args190 = z.strictObject({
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
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostGenerateBillingDocumentsBody1048,
});
export const inputBillToContact1050 = z.strictObject({
	address1: z.string().max(255).optional(),
	address2: z.string().optional(),
	city: z.string().max(40).optional(),
	country: z.string().optional(),
	county: z.string().max(32).optional(),
	fax: z.string().max(40).optional(),
	firstName: z.string().max(100),
	homePhone: z.string().max(40).optional(),
	lastName: z.string().max(100),
	mobilePhone: z.string().max(40).optional(),
	nickname: z.string().optional(),
	otherPhone: z.string().max(40).optional(),
	otherPhoneType: z.string().optional(),
	personalEmail: z.email().max(80).optional(),
	state: z.string().optional(),
	taxRegion: z.string().optional(),
	workEmail: z.string().max(80).optional(),
	workPhone: z.string().max(40).optional(),
	zipCode: z.string().max(20).optional(),
});
export const inputCustomRatesItem1051 = z.strictObject({
	currency: z.string(),
	customFxRate: z.number(),
	rateDate: z.iso.date().optional(),
});
export const inputRevRecTriggerCondition1052 = z.literal([
	'ContractEffectiveDate',
	'ServiceActivationDate',
	'CustomerAcceptanceDate',
]);
export const inputTaxItemsItem1053 = z.strictObject({
	exemptAmount: z.string().optional(),
	jurisdiction: z.string().optional(),
	locationCode: z.string().optional(),
	name: z.string(),
	taxAmount: z.string(),
	taxCode: z.string().optional(),
	taxCodeDescription: z.string().optional(),
	taxDate: z.iso.date(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']),
	taxRate: z.string(),
	taxRateDescription: z.string().optional(),
	taxRateType: z.literal(['Percentage', 'FlatFee']),
});
export const inputDiscountItemsItem1054 = z.strictObject({
	accountingCode: z.string().optional(),
	accountsReceivableAccountingCode: z.string().optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	amount: z.number(),
	bookingReference: z.string().optional(),
	chargeDate: z.string().optional(),
	chargeName: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	itemType: z.string().optional(),
	productRatePlanChargeId: z.string().optional(),
	purchaseOrderNumber: z.string().optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition1052.optional(),
	revenueRecognitionRuleName: z.string().optional(),
	sku: z.string().optional(),
	taxItems: z.array(inputTaxItemsItem1053).optional(),
	unbilledReceivablesAccountingCode: z.string().optional(),
	unitPrice: z.number().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const inputInvoiceItemsItem1055 = z.strictObject({
	accountingCode: z.string().optional(),
	accountsReceivableAccountingCode: z.string().max(100).optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	amount: z.number(),
	bookingReference: z.string().optional(),
	chargeDate: z.string().optional(),
	chargeName: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	discountItems: z.array(inputDiscountItemsItem1054).optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	itemType: z.string().optional(),
	productRatePlanChargeId: z.string().optional(),
	purchaseOrderNumber: z.string().optional(),
	quantity: z.number().optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition1052.optional(),
	revRecStartDate: z.iso.date().optional(),
	revenueRecognitionRuleName: z.string().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date(),
	sku: z.string().optional(),
	taxCode: z.string().optional(),
	taxItems: z.array(inputTaxItemsItem1053).optional(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).optional(),
	unbilledReceivablesAccountingCode: z.string().optional(),
	unitPrice: z.number().optional(),
	uom: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const inputPostStandaloneInvoiceBody1056 = z.strictObject({
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	autoPay: z.boolean().optional(),
	billToContact: inputBillToContact1050.optional(),
	billToContactId: z.string().optional(),
	comments: z.string().optional(),
	communicationProfileId: z.string().optional(),
	currency: z.string().optional(),
	customRates: z.array(inputCustomRatesItem1051).max(2).optional(),
	dueDate: z.iso.date().optional(),
	invoiceDate: z.iso.date(),
	invoiceItems: z.array(inputInvoiceItemsItem1055).optional(),
	invoiceNumber: z.string().optional(),
	paymentTerm: z.string().optional(),
	sequenceSet: z.string().optional(),
	shipToContact: inputBillToContact1050.optional(),
	shipToContactId: z.string().optional(),
	shipToSameAsBillTo: z.boolean().optional(),
	soldToContact: inputBillToContact1050.optional(),
	soldToContactId: z.string().optional(),
	soldToSameAsBillTo: z.boolean().optional(),
	status: z.literal(['Draft', 'Posted']).optional(),
	templateId: z.string().optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Error', 'Ignore', 'Yes', 'No'])
		.nullable()
		.optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const responseEinvoiceStatus1057 = z.literal([
	'Processing',
	'RetrieveTimeOut',
	'Generated',
	'Success',
	'Failed',
	'ConditionalSuccess',
	'ApprovedByAuthority',
	'Rejected',
]);
export const responseTaxStatus1058 = z.literal([
	'Complete',
	'Error',
	'UnknownError',
	'DuplicateDoc',
	'InvalidRequest',
	'InvalidResponse',
	'TaxEngineError',
	'ConcurrentModify',
	'InternalServerError',
	'TaxCodeTemplateError',
	'Voided',
]);
export const responsePostStandaloneInvoiceResult1059 = z.object({
	accountId: z.string().nullish(),
	adjustmentAmount: z.number().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	billRunId: z.string().nullable().nullish(),
	billToContactId: z.string().nullable().nullish(),
	billToContactSnapshotId: z.string().nullable().nullish(),
	comments: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditBalanceAdjustmentAmount: z.number().nullish(),
	creditMemoAmount: z.number().nullish(),
	currency: z.string().nullable().nullish(),
	discount: z.number().nullish(),
	dueDate: z.string().nullish(),
	einvoiceErrorCode: z.string().nullish(),
	einvoiceErrorMessage: z.string().nullish(),
	einvoiceFileId: z.string().nullish(),
	einvoiceStatus: responseEinvoiceStatus1057.nullish(),
	id: z.string().min(1),
	includesOneTime: z.boolean().nullish(),
	includesRecurring: z.boolean().nullish(),
	includesUsage: z.boolean().nullish(),
	invoiceDate: z.string().nullish(),
	invoiceGroupNumber: z.string().nullable().nullish(),
	invoiceNumber: z.string().nullish(),
	lastEmailSentDate: z.string().nullable().nullish(),
	organizationLabel: z.string().nullish(),
	paymentAmount: z.number().nullish(),
	paymentTerm: z.string().nullable().nullish(),
	postedBy: z.string().nullable().nullish(),
	postedDate: z.string().nullable().nullish(),
	refundAmount: z.number().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	shipToContactId: z.string().nullable().nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactId: z.string().nullable().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	source: z.literal(['BillRun', 'API', 'ApiSubscribe', 'ApiAmend']).nullish(),
	sourceId: z.string().nullable().nullish(),
	sourceType: z
		.literal(['Subscription', 'Standalone', 'Order', 'Consolidation'])
		.nullish(),
	status: z.literal(['Draft', 'Posted']).nullish(),
	success: z.boolean(),
	targetDate: z.string().nullable().nullish(),
	taxAmount: z.number().nullish(),
	taxExemptAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1058.nullish(),
	templateId: z.string().nullable().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Error', 'Ignore', 'Yes', 'No'])
		.nullable()
		.nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const args191 = z.strictObject({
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
	body: inputPostStandaloneInvoiceBody1056,
});
export const inputDiscountItemsItem1060 = z.strictObject({
	accountingCode: z.string().optional(),
	accountsReceivableAccountingCode: z.string().max(100).optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	amount: z.string(),
	bookingReference: z.string().optional(),
	chargeDate: z.string().optional(),
	chargeName: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	id: z.string().optional(),
	itemType: z.string().optional(),
	purchaseOrderNumber: z.string().optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition1052.optional(),
	revenueRecognitionRuleName: z.string().optional(),
	sku: z.string().optional(),
	unbilledReceivablesAccountingCode: z.string().optional(),
	unitPrice: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const inputInvoiceItemsItem1061 = z.strictObject({
	accountingCode: z.string().optional(),
	accountsReceivableAccountingCode: z.string().max(100).optional(),
	adjustmentLiabilityAccountingCode: z.string().optional(),
	adjustmentRevenueAccountingCode: z.string().optional(),
	amount: z.number().optional(),
	bookingReference: z.string().optional(),
	chargeDate: z.string().optional(),
	chargeName: z.string().optional(),
	contractAssetAccountingCode: z.string().optional(),
	contractLiabilityAccountingCode: z.string().optional(),
	contractRecognizedRevenueAccountingCode: z.string().optional(),
	deferredRevenueAccountingCode: z.string().optional(),
	delete: z.boolean().optional(),
	discountItems: z.array(inputDiscountItemsItem1060).optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	id: z.string().optional(),
	itemType: z.string().optional(),
	productRatePlanChargeId: z.string().optional(),
	purchaseOrderNumber: z.string().optional(),
	quantity: z.string().optional(),
	recognizedRevenueAccountingCode: z.string().optional(),
	revRecCode: z.string().optional(),
	revRecTriggerCondition: inputRevRecTriggerCondition1052.optional(),
	revRecStartDate: z.iso.date().optional(),
	revenueRecognitionRuleName: z.string().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
	sku: z.string().optional(),
	taxCode: z.string().optional(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).optional(),
	unbilledReceivablesAccountingCode: z.string().optional(),
	unitPrice: z.string().optional(),
	uom: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const inputInvoicesItem1062 = z.strictObject({
	autoPay: z.boolean().optional(),
	comments: z.string().max(255).optional(),
	dueDate: z.iso.date().optional(),
	id: z.string().optional(),
	invoiceDate: z.iso.date().optional(),
	invoiceItems: z.array(inputInvoiceItemsItem1061).optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.optional(),
	templateId: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const inputPutBatchUpdateInvoicesBody1063 = z.strictObject({
	invoices: z.array(inputInvoicesItem1062).optional(),
});
export const args192 = z.strictObject({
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
	body: inputPutBatchUpdateInvoicesBody1063,
});
export const inputPostStandaloneInvoicesBody1064 = z.strictObject({
	invoices: z.array(inputPostStandaloneInvoiceBody1056).optional(),
	useSingleTransaction: z.boolean().optional(),
});
export const responseInvoicesItem1065 = z.object({
	success: z.boolean(),
	accountId: z.string().nullish(),
	adjustmentAmount: z.number().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	billRunId: z.string().nullable().nullish(),
	billToContactId: z.string().nullable().nullish(),
	billToContactSnapshotId: z.string().nullable().nullish(),
	comments: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditBalanceAdjustmentAmount: z.number().nullish(),
	creditMemoAmount: z.number().nullish(),
	currency: z.string().nullable().nullish(),
	discount: z.number().nullish(),
	dueDate: z.string().nullish(),
	einvoiceErrorCode: z.string().nullish(),
	einvoiceErrorMessage: z.string().nullish(),
	einvoiceFileId: z.string().nullish(),
	einvoiceStatus: responseEinvoiceStatus1057.nullish(),
	id: z.string().min(1),
	includesOneTime: z.boolean().nullish(),
	includesRecurring: z.boolean().nullish(),
	includesUsage: z.boolean().nullish(),
	invoiceDate: z.string().nullish(),
	invoiceGroupNumber: z.string().nullable().nullish(),
	invoiceNumber: z.string().nullish(),
	lastEmailSentDate: z.string().nullable().nullish(),
	organizationLabel: z.string().nullish(),
	paymentAmount: z.number().nullish(),
	paymentTerm: z.string().nullable().nullish(),
	postedBy: z.string().nullable().nullish(),
	postedDate: z.string().nullable().nullish(),
	refundAmount: z.number().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	shipToContactId: z.string().nullable().nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactId: z.string().nullable().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	source: z.literal(['BillRun', 'API', 'ApiSubscribe', 'ApiAmend']).nullish(),
	sourceId: z.string().nullable().nullish(),
	sourceType: z
		.literal(['Subscription', 'Standalone', 'Order', 'Consolidation'])
		.nullish(),
	status: z.literal(['Draft', 'Posted']).nullish(),
	targetDate: z.string().nullable().nullish(),
	taxAmount: z.number().nullish(),
	taxExemptAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1058.nullish(),
	templateId: z.string().nullable().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Error', 'Ignore', 'Yes', 'No'])
		.nullable()
		.nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const responsePostStandaloneInvoicesResult1066 = z.object({
	invoices: z.array(responseInvoicesItem1065).nullish(),
	success: z.boolean(),
});
export const args193 = z.strictObject({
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
	body: inputPostStandaloneInvoicesBody1064,
});
export const inputInvoicesItem1067 = z.strictObject({
	id: z.string().optional(),
	invoiceDate: z.iso.date().optional(),
});
export const inputPostPostInvoicesBody1068 = z.strictObject({
	invoices: z.array(inputInvoicesItem1067).optional(),
});
export const responseInvoices1069 = z.array(
	z.object({ id: z.string().min(1), success: z.boolean() }),
);
export const responsePostPostInvoicesResult1070 = z.object({
	invoices: responseInvoices1069.nullish(),
	success: z.boolean(),
});
export const args194 = z.strictObject({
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
	body: inputPostPostInvoicesBody1068,
});
export const responsePdfGenerationStatus1071 = z.literal([
	'None',
	'Pending',
	'Processing',
	'Generated',
	'Error',
	'Obsolete',
	'Archived',
]);
export const responseInvoiceFilesItem1072 = z
	.object({
		invoiceId: z.string().nullish(),
		invoiceNumber: z.string().nullish(),
		pdfGenerationStatus: responsePdfGenerationStatus1071.nullish(),
		createdOn: z.string().nullish(),
		updatedOn: z.string().nullish(),
		pdfFileURL: z.string().nullish(),
		errorCategory: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetInvoicePdfStatusResult1073 = z.object({
	invoiceFiles: z.array(responseInvoiceFilesItem1072).nullish(),
	success: z.boolean(),
});
export const args195 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	invoiceKeys: z.string(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseDeleteDeleteInvoiceResult1074 = z.object({
	id: z.string().min(1),
	jobId: z.string().nullish(),
	jobStatus: z.literal(['Pending', 'Completed']).nullish(),
	success: z.boolean(),
});
export const args196 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetGetInvoiceResult1075 = z.object({
	accountId: z.string().nullish(),
	adjustmentAmount: z.number().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	billRunId: z.string().nullish(),
	billToContactId: z.string().nullable().nullish(),
	billToContactSnapshotId: z.string().nullable().nullish(),
	comments: z.string().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditBalanceAdjustmentAmount: z.number().nullish(),
	creditMemoAmount: z.number().nullish(),
	currency: z.string().nullable().nullish(),
	discount: z.number().nullish(),
	dueDate: z.string().nullish(),
	einvoiceErrorCode: z.string().nullish(),
	einvoiceErrorMessage: z.string().nullish(),
	einvoiceFileId: z.string().nullish(),
	einvoiceStatus: responseEinvoiceStatus1057.nullish(),
	id: z.string().min(1),
	includesOneTime: z.boolean().nullish(),
	includesRecurring: z.boolean().nullish(),
	includesUsage: z.boolean().nullish(),
	invoiceDate: z.string().nullish(),
	invoiceGroupNumber: z.string().nullable().nullish(),
	invoiceNumber: z.string().nullish(),
	lastEmailSentDate: z.string().nullable().nullish(),
	organizationLabel: z.string().nullish(),
	paymentAmount: z.number().nullish(),
	paymentTerm: z.string().nullable().nullish(),
	postedBy: z.string().nullable().nullish(),
	postedDate: z.string().nullable().nullish(),
	refundAmount: z.number().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	shipToContactId: z.string().nullable().nullish(),
	shipToContactSnapshotId: z.string().nullable().nullish(),
	soldToContactId: z.string().nullable().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	source: z.literal(['BillRun', 'API', 'ApiSubscribe', 'ApiAmend']).nullish(),
	sourceId: z.string().nullish(),
	sourceType: z
		.literal(['Subscription', 'Standalone', 'Order', 'Consolidation'])
		.nullish(),
	status: z
		.literal(['Draft', 'Posted', 'Canceled', 'Error', 'Split'])
		.nullish(),
	success: z.boolean(),
	targetDate: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxExemptAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1058.nullish(),
	templateId: z.string().nullable().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Error', 'Ignore', 'Yes', 'No'])
		.nullable()
		.nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const inputPutUpdateInvoiceBody1076 = z.strictObject({
	autoPay: z.boolean().optional(),
	comments: z.string().max(255).optional(),
	dueDate: z.iso.date().optional(),
	invoiceDate: z.iso.date().optional(),
	invoiceItems: z.array(inputInvoiceItemsItem1061).optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.optional(),
	templateId: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const responsePutUpdateInvoiceResult1077 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditBalanceAdjustmentAmount: z.number().nullish(),
	currency: z.string().nullish(),
	discount: z.number().nullish(),
	dueDate: z.string().nullish(),
	id: z.string().min(1),
	invoiceDate: z.string().nullish(),
	number: z.string().nullish(),
	postedById: z.string().nullable().nullish(),
	postedOn: z.string().nullable().nullish(),
	status: z
		.literal(['Draft', 'Posted', 'Canceled', 'Error', 'Split'])
		.nullish(),
	success: z.boolean(),
	targetDate: z.string().nullable().nullish(),
	taxAmount: z.number().nullish(),
	templateId: z.string().nullable().nullish(),
	totalTaxExemptAmount: z.number().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const args198 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateInvoiceBody1076,
});
export const responseCancelInvoiceResult1078 = z.object({
	id: z.string().min(1),
	jobId: z.string().nullish(),
	jobStatus: z
		.literal(['Pending', 'Processing', 'Failed', 'Completed'])
		.nullish(),
	success: z.boolean(),
});
export const args199 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseApplicationPartsItem1079 = z
	.object({
		appliedAmount: z.number().nullish(),
		createdById: z.string().nullish(),
		createdDate: z.string().nullish(),
		creditMemoId: z.string().nullable().nullish(),
		paymentId: z.string().nullable().nullish(),
		updatedById: z.string().nullish(),
		updatedDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetInvoiceApplicationPartsResult1080 = z.object({
	applicationParts: z.array(responseApplicationPartsItem1079).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const inputPostEmailInvoiceBody1081 = z.strictObject({
	emailAddresses: z.string().optional(),
	includeAdditionalEmailAddresses: z.literal([true, false]).optional(),
	pdfFileId: z.string().optional(),
	useEmailTemplateSetting: z.literal([true, false]).optional(),
});
export const args201 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostEmailInvoiceBody1081,
});
export const responseInvoiceFilesItem1082 = z.object({
	id: z.string().min(1),
	pdfFileUrl: z.string().nullish(),
	versionNumber: z.int().nullish(),
});
export const responseGetInvoiceFilesResult1083 = z.object({
	invoiceFiles: z.array(responseInvoiceFilesItem1082).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args202 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseSourceItemType1084 = z.literal([
	'SubscriptionComponent',
	'Rounding',
	'ProductRatePlanCharge',
	'None',
	'OrderLineItem',
]);
export const responseDataItem1085 = z.object({
	availableToCreditAmount: z.number().nullish(),
	applicableTaxUnRounded: z.number().nullish(),
	country: z.string().nullish(),
	balance: z.number().nullish(),
	creditAmount: z.number().nullish(),
	exemptAmount: z.number().nullish(),
	id: z.string().min(1),
	jurisdiction: z.string().nullish(),
	locationCode: z.string().nullish(),
	name: z.string().nullish(),
	paymentAmount: z.number().nullish(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxCodeDescription: z.string().nullable().nullish(),
	taxDate: z.string().nullish(),
	taxRate: z.number().nullish(),
	taxRateDescription: z.string().nullish(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).nullish(),
});
export const responseTaxationItems1086 = z
	.object({
		data: z.array(responseDataItem1085).nullish(),
		nextPage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoiceItemsItem1087 = z.object({
	accountingCode: z.string().nullable().nullish(),
	adjustmentLiabilityAccountingCode: z.string().nullish(),
	adjustmentRevenueAccountingCode: z.string().nullish(),
	appliedToItemId: z.string().nullable().nullish(),
	availableToCreditAmount: z.number().nullish(),
	balance: z.number().nullish(),
	bookingReference: z.string().nullable().nullish(),
	chargeAmount: z.number().nullish(),
	chargeDate: z.string().nullish(),
	chargeDescription: z.string().nullish(),
	chargeId: z.string().nullish(),
	chargeName: z.string().nullish(),
	chargeType: z.literal(['OneTime', 'Recurring', 'Usage']).nullish(),
	commitmentId: z.string().nullish(),
	commitmentPeriodId: z.string().nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCode: z.string().nullish(),
	deferredRevenueAccountingCode: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	fulfillmentId: z.string().nullable().nullish(),
	id: z.string().min(1),
	invoiceScheduleId: z.string().nullish(),
	invoiceScheduleItemId: z.string().nullish(),
	itemType: z.string().nullable().nullish(),
	numberOfDeliveries: z.number().nullish(),
	orderLineItemId: z.string().nullable().nullish(),
	processingType: z
		.literal(['Charge', 'Discount', 'Prepayment', 'Tax', 'Rounding'])
		.nullish(),
	productName: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	purchaseOrderNumber: z.string().nullable().nullish(),
	quantity: z.number().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revRecCode: z.string().nullable().nullish(),
	revRecTriggerCondition: responseRevRecTriggerCondition22.nullish(),
	revRecStartDate: z.string().nullable().nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullable().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	sourceItemType: responseSourceItemType1084.nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionName: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.string().nullish(),
	taxationItems: responseTaxationItems1086.nullish(),
	unbilledReceivablesAccountingCode: z.string().nullish(),
	unitOfMeasure: z.string().nullish(),
	unitPrice: z.number().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const responseGetInvoiceItemsResult1088 = z.object({
	invoiceItems: z.array(responseInvoiceItemsItem1087).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const responseGetTaxationItemsOfInvoiceItemResult1089 = z.object({
	data: z.array(responseDataItem1085).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args204 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	itemId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutReverseInvoiceBody1090 = z.strictObject({
	applyEffectiveDate: z.iso.date().optional(),
	comment: z.string().max(255).optional(),
	memoDate: z.iso.date().optional(),
	reasonCode: z.string().optional(),
});
export const responseJobStatus1091 = z
	.literal(['Pending', 'Processing', 'Failed', 'Completed'])
	.nullable();
export const responsePutReverseInvoiceResult1092 = z.object({
	creditMemo: z.object({ id: z.string().min(1) }).nullish(),
	creditMemos: z.array(z.object({ id: z.string().min(1) })).nullish(),
	debitMemo: z.object({ id: z.string().min(1) }).nullish(),
	id: z.string().min(1).nullable(),
	jobId: z.string().nullable().nullish(),
	jobStatus: responseJobStatus1091.nullish(),
	success: z.boolean(),
});
export const args205 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutReverseInvoiceBody1090,
});
export const inputSplitsItem1093 = z.strictObject({
	splitAmount: z.number().optional(),
	splitPercentage: z.number().optional(),
	invoiceDate: z.iso.date().optional(),
	paymentTerm: z.record(z.string(), z.json()).optional(),
});
export const inputSplitInvoiceBody1094 = z.strictObject({
	splitType: z.literal(['Percentage', 'Amount']).optional(),
	splits: z.array(inputSplitsItem1093).min(2).max(50).optional(),
});
export const responseInvoicesItem1095 = z.object({
	id: z.string().min(1),
	invoiceNumber: z.string().nullish(),
	invoiceDate: z.string().nullish(),
	amount: z.number().nullish(),
});
export const responseSplitInvoiceResult1096 = z.object({
	success: z.boolean(),
	id: z.string().min(1),
	jobId: z.string().nullish(),
	jobStatus: z
		.literal(['Pending', 'Processing', 'Failed', 'Completed'])
		.nullish(),
	invoices: z.array(responseInvoicesItem1095).nullish(),
});
export const args206 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSplitInvoiceBody1094,
});
export const inputFinanceInformation1097 = z.strictObject({
	accountsReceivableAccountingCode: z.string().max(100).optional(),
	salesTaxPayableAccountingCode: z.string().max(100).optional(),
});
export const inputTaxationItemsItem1098 = z.strictObject({
	exemptAmount: z.string().optional(),
	financeInformation: inputFinanceInformation1097.optional(),
	invoiceItemId: z.string(),
	jurisdiction: z.string(),
	locationCode: z.string().optional(),
	name: z.string(),
	taxAmount: z.string(),
	taxCode: z.string().optional(),
	taxCodeDescription: z.string().optional(),
	taxDate: z.iso.date(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).optional(),
	taxRate: z.string(),
	taxRateDescription: z.string().optional(),
	taxRateType: z.literal(['Percentage', 'FlatFee']),
});
export const inputPostInvTaxationItemsBody1099 = z.strictObject({
	taxationItems: z.array(inputTaxationItemsItem1098).optional(),
});
export const responseFinanceInformation1100 = z
	.object({
		accountsReceivableAccountingCode: z.string().nullish(),
		accountsReceivableAccountingCodeType: z.string().nullish(),
		salesTaxPayableAccountingCode: z.string().nullish(),
		salesTaxPayableAccountingCodeType: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseTaxationItemsItem1101 = z.object({
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	exemptAmount: z.number().nullish(),
	financeInformation: responseFinanceInformation1100.nullish(),
	id: z.string().min(1),
	invoiceItemId: z.string().nullable().nullish(),
	jurisdiction: z.string().nullish(),
	locationCode: z.string().nullable().nullish(),
	name: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxCodeDescription: z.string().nullable().nullish(),
	taxDate: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
	taxRate: z.number().nullish(),
	taxRateDescription: z.string().nullable().nullish(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responsePostInvTaxationItemsResult1102 = z.object({
	success: z.boolean(),
	taxationItems: z.array(responseTaxationItemsItem1101).nullish(),
});
export const args207 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostInvTaxationItemsBody1099,
});
export const inputTaxationItemsItem1103 = z.strictObject({
	amount: z.number().optional(),
	taxationItemId: z.string().optional(),
});
export const inputItemsItem1104 = z.strictObject({
	comment: z.string().optional(),
	financeInformation: inputFinanceInformation653.optional(),
	invoiceItemId: z.string().optional(),
	serviceEndDate: z.iso.date().optional(),
	amountWithoutTax: z.number().optional(),
	serviceStartDate: z.iso.date().optional(),
	skuName: z.string().optional(),
	unitOfMeasure: z.string().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	taxationItems: z.array(inputTaxationItemsItem1103).optional(),
});
export const inputWriteOffInvoiceAsyncBody1105 = z.strictObject({
	comment: z.string().max(255).optional(),
	amount: z.number().optional(),
	revenueImpacting: z.literal(['Yes', 'No']).optional(),
	nonRevenueWriteOffAccountingCode: z.string().optional(),
	items: z.array(inputItemsItem1104).optional(),
	memoDate: z.iso.date().optional(),
	reasonCode: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	Transaction__NS: z.string().max(255).optional(),
});
export const responseWriteOffInvoiceAsyncResult1106 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	id: z.string().min(1),
	status: z.literal(['Pending', 'Processing', 'Processed', 'Error']).nullish(),
	operationType: z
		.literal(['AsyncCreditMemoApply', 'AsyncCreditMemoUnapply'])
		.nullish(),
	referenceId: z.string().nullish(),
	referenceType: z.literal(['CreditMemo']).nullish(),
	error: z.string().nullable().nullish(),
	creditMemo: z.object({ id: z.string().min(1) }).nullish(),
});
export const args208 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	invoiceKey: z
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
	body: inputWriteOffInvoiceAsyncBody1105,
});
export const args209 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	asyncJobId: z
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
export const inputPutWriteOffInvoiceBody1107 = z.strictObject({
	comment: z.string().max(255).optional(),
	items: z.array(inputItemsItem1104).optional(),
	memoDate: z.iso.date().optional(),
	revenueImpacting: z.literal(['Yes', 'No']).optional(),
	amount: z.number().optional(),
	nonRevenueWriteOffAccountingCode: z.string().optional(),
	reasonCode: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	Transaction__NS: z.string().max(255).optional(),
});
export const responsePutWriteOffInvoiceResult1108 = z.object({
	creditMemo: z.object({ id: z.string().min(1) }).nullish(),
	success: z.boolean(),
});
export const args210 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutWriteOffInvoiceBody1107,
});
export const responseInvoice1109 = z
	.object({
		id: z.string().min(1),
		accountId: z.string().nullish(),
		invoiceNumber: z.string().nullish(),
		status: z.string().nullish(),
		invoiceDate: z.string().nullish(),
		dueDate: z.string().nullish(),
		amount: z.string().nullish(),
		balance: z.string().nullish(),
	})
	.nullable();
export const responseUnpostInvoiceResult1110 = z.object({
	invoice: responseInvoice1109.nullish(),
	jobId: z.string().nullish(),
	jobStatus: z.literal(['Pending', 'Completed']).nullish(),
	success: z.boolean(),
});
export const inputStatus1111 = z.literal([
	'Draft',
	'Posted',
	'Canceled',
	'Error',
	'PendingForTax',
	'Generating',
	'CancelInProgress',
]);
export const responseEinvoiceStatus1112 = z
	.literal([
		'Processing',
		'RetrieveTimeOut',
		'Generated',
		'Success',
		'Failed',
		'ConditionalSuccess',
		'ApprovedByAuthority',
		'Rejected',
	])
	.nullable();
export const responseSourceType1113 = z.literal([
	'Subscription',
	'Standalone',
	'Invoice',
	'Order',
	'CreditMemo',
	'Consolidation',
]);
export const responseTaxStatus1114 = z
	.literal([
		'Complete',
		'Error',
		'UnknownError',
		'DuplicateDoc',
		'InvalidRequest',
		'InvalidResponse',
		'TaxEngineError',
		'ConcurrentModify',
		'InternalServerError',
		'TaxCodeTemplateError',
		'Voided',
	])
	.nullable();
export const responseCreditmemosItem1115 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	amount: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	autoApplyUponPosting: z.boolean().nullish(),
	billToContactId: z.string().nullable().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoDate: z.string().nullish(),
	currency: z.string().nullable().nullish(),
	einvoiceErrorCode: z.string().nullable().nullish(),
	einvoiceErrorMessage: z.string().nullable().nullish(),
	einvoiceFileId: z.string().nullable().nullish(),
	einvoiceStatus: responseEinvoiceStatus1112.nullish(),
	excludeFromAutoApplyRules: z.boolean().nullish(),
	id: z.string().min(1),
	invoiceGroupNumber: z.string().nullable().nullish(),
	latestPDFFileId: z.string().nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	postedById: z.string().nullable().nullish(),
	postedOn: z.string().nullable().nullish(),
	reasonCode: z.string().nullish(),
	referredInvoiceId: z.string().nullable().nullish(),
	refundAmount: z.number().nullish(),
	revenueImpacting: z.literal(['Yes', 'No']).nullish(),
	reversed: z.boolean().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	source: z.string().nullish(),
	sourceId: z.string().nullable().nullish(),
	sourceType: responseSourceType1113.nullish(),
	status: inputStatus1111.nullish(),
	targetDate: z.string().nullable().nullish(),
	taxAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1114.nullish(),
	totalTaxExemptAmount: z.number().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	unappliedAmount: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Origin__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
	Transaction__NS: z.string().nullish(),
});
export const responseGetCreditMemosResult1116 = z.object({
	creditmemos: z.array(responseCreditmemosItem1115).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args212 = z.strictObject({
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
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	amount: z.number().optional(),
	appliedAmount: z.number().optional(),
	autoApplyUponPosting: z.boolean().optional(),
	createdById: z.string().optional(),
	createdDate: z.string().optional(),
	creditMemoDate: z.iso.date().optional(),
	currency: z.string().optional(),
	excludeFromAutoApplyRules: z.boolean().optional(),
	number: z.string().optional(),
	referredInvoiceId: z.string().optional(),
	refundAmount: z.number().optional(),
	sourceId: z.string().optional(),
	status: inputStatus1111.optional(),
	targetDate: z.iso.date().optional(),
	taxAmount: z.number().optional(),
	totalTaxExemptAmount: z.number().optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.optional(),
	unappliedAmount: z.number().optional(),
	updatedById: z.string().optional(),
	updatedDate: z.string().optional(),
	sort: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputChargesItem1117 = z.strictObject({
	amount: z.number().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	financeInformation: inputFinanceInformation653.optional(),
	productRatePlanChargeId: z.string(),
	quantity: z.number().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
});
export const inputPostCreditMemoFromPrpcBody1118 = z.strictObject({
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	autoPost: z.boolean().optional(),
	charges: z.array(inputChargesItem1117).max(1000).optional(),
	comment: z.string().optional(),
	currency: z.string().optional(),
	customRates: z.array(inputCustomRatesItem1051).max(2).optional(),
	effectiveDate: z.iso.date().optional(),
	excludeFromAutoApplyRules: z.boolean().optional(),
	number: z.string().max(32).optional(),
	reasonCode: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	Transaction__NS: z.string().max(255).optional(),
});
export const responsePostCreditMemoFromPrpcResult1119 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	amount: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	autoApplyUponPosting: z.boolean().nullish(),
	billToContactId: z.string().nullable().nullish(),
	billToContactSnapshotId: z.string().nullable().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoDate: z.string().nullish(),
	currency: z.string().nullable().nullish(),
	einvoiceErrorCode: z.string().nullable().nullish(),
	einvoiceErrorMessage: z.string().nullable().nullish(),
	einvoiceFileId: z.string().nullable().nullish(),
	einvoiceStatus: responseEinvoiceStatus1112.nullish(),
	excludeFromAutoApplyRules: z.boolean().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	id: z.string().min(1),
	invoiceGroupNumber: z.string().nullable().nullish(),
	latestPDFFileId: z.string().nullable().nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	postedById: z.string().nullable().nullish(),
	postedOn: z.string().nullable().nullish(),
	reasonCode: z.string().nullish(),
	referredInvoiceId: z.string().nullable().nullish(),
	refundAmount: z.number().nullish(),
	revenueImpacting: z.literal(['Yes', 'No']).nullish(),
	reversed: z.boolean().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	source: z.string().nullish(),
	sourceId: z.string().nullable().nullish(),
	sourceType: responseSourceType1113.nullish(),
	status: inputStatus1111.nullish(),
	success: z.boolean(),
	targetDate: z.string().nullable().nullish(),
	taxAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1114.nullish(),
	totalTaxExemptAmount: z.number().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	unappliedAmount: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Origin__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
	Transaction__NS: z.string().nullish(),
});
export const args213 = z.strictObject({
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
	body: inputPostCreditMemoFromPrpcBody1118,
});
export const inputFinanceInformation1120 = z.strictObject({
	onAccountAccountingCode: z.string().max(100).optional(),
	salesTaxPayableAccountingCode: z.string().max(100).optional(),
});
export const inputTaxItemsItem1121 = z.strictObject({
	amount: z.number().optional(),
	financeInformation: inputFinanceInformation1120.optional(),
	jurisdiction: z.string().optional(),
	locationCode: z.string().optional(),
	sourceTaxItemId: z.string().optional(),
	taxCode: z.string().optional(),
	taxCodeDescription: z.string().optional(),
	taxDate: z.iso.date().optional(),
	taxExemptAmount: z.number().optional(),
	taxName: z.string().optional(),
	taxRate: z.number().optional(),
	taxRateDescription: z.string().optional(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).optional(),
});
export const inputItemsItem1122 = z.strictObject({
	amount: z.number(),
	financeInformation: inputFinanceInformation653.optional(),
	invoiceItemId: z.string(),
	quantity: z.number().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
	skuName: z.string(),
	taxItems: z.array(inputTaxItemsItem1121).optional(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).optional(),
	unitOfMeasure: z.string().optional(),
});
export const inputMemosItem1123 = z.strictObject({
	autoApplyToInvoiceUponPosting: z.boolean().optional(),
	autoPost: z.boolean().optional(),
	comment: z.string().max(255).optional(),
	effectiveDate: z.iso.date().optional(),
	excludeFromAutoApplyRules: z.boolean().optional(),
	invoiceId: z.string(),
	items: z.array(inputItemsItem1122).max(1000).optional(),
	reasonCode: z.string().optional(),
	taxAutoCalculation: z.boolean().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	Transaction__NS: z.string().max(255).optional(),
});
export const inputPostCreateCreditMemosBody1124 = z.strictObject({
	sourceType: z.literal(['Invoice']),
	memos: z.array(inputMemosItem1123).max(50).optional(),
});
export const inputPostCreateCreditMemosBody1125 = z.strictObject({
	sourceType: z.literal(['Standalone', 'Invoice']),
	memos: z.array(inputPostCreditMemoFromPrpcBody1118).max(50).optional(),
});
export const inputPostCreateCreditMemosBody1126 = z.union([
	inputPostCreateCreditMemosBody1124,
	inputPostCreateCreditMemosBody1125,
]);
export const responsePostCreateCreditMemosResult1127 = z.object({
	memos: z.array(responsePostCreditMemoFromPrpcResult1119).nullish(),
	success: z.boolean(),
});
export const args214 = z.strictObject({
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
	body: inputPostCreateCreditMemosBody1126,
});
export const inputTaxItemsItem1128 = z.strictObject({
	amount: z.number().optional(),
	financeInformation: inputFinanceInformation1120.optional(),
	id: z.string(),
	jurisdiction: z.string().optional(),
	locationCode: z.string().optional(),
	taxCode: z.string().optional(),
	taxCodeDescription: z.string().optional(),
	taxDate: z.iso.date().optional(),
	taxExemptAmount: z.number().optional(),
	taxName: z.string().optional(),
	taxRate: z.number().optional(),
	taxRateDescription: z.string().optional(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).optional(),
});
export const inputItemsItem1129 = z.strictObject({
	amount: z.number().optional(),
	comment: z.string().optional(),
	delete: z.boolean().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	financeInformation: inputFinanceInformation653.optional(),
	id: z.string().min(32).max(32).optional(),
	quantity: z.number().optional(),
	productRatePlanChargeId: z.string().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
	skuName: z.string().optional(),
	taxItems: z.array(inputTaxItemsItem1128).optional(),
	unitOfMeasure: z.string().optional(),
});
export const inputMemosItem1130 = z.strictObject({
	id: z.string().optional(),
	autoApplyUponPosting: z.boolean().optional(),
	comment: z.string().max(255).optional(),
	effectiveDate: z.iso.date().optional(),
	excludeFromAutoApplyRules: z.boolean().optional(),
	items: z.array(inputItemsItem1129).optional(),
	reasonCode: z.string().optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	Transaction__NS: z.string().max(255).optional(),
});
export const inputPutUpdateCreditMemosBody1131 = z.strictObject({
	memos: z.array(inputMemosItem1130).max(50).optional(),
});
export const args215 = z.strictObject({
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
	body: inputPutUpdateCreditMemosBody1131,
});
export const responsePdfGenerationStatus1132 = z.literal([
	'None',
	'Pending',
	'Processing',
	'Generated',
	'Error',
	'Obsolete',
]);
export const responseCreditMemoFilesItem1133 = z
	.object({
		creditMemoId: z.string().nullish(),
		creditMemoNumber: z.string().nullish(),
		pdfGenerationStatus: responsePdfGenerationStatus1132.nullish(),
		createdOn: z.string().nullish(),
		updatedOn: z.string().nullish(),
		pdfFileURL: z.string().nullish(),
		errorCategory: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetCreditMemoPdfStatusResult1134 = z.object({
	creditMemoFiles: z.array(responseCreditMemoFilesItem1133).nullish(),
	success: z.boolean(),
});
export const args216 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	creditMemoKeys: z.string(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseFinanceInformation1135 = z
	.object({
		onAccountAccountingCode: z.string().nullable().nullish(),
		onAccountAccountingCodeType: z.string().nullable().nullish(),
		salesTaxPayableAccountingCode: z.string().nullable().nullish(),
		salesTaxPayableAccountingCodeType: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDataItem1136 = z.object({
	appliedAmount: z.number().nullish(),
	exemptAmount: z.number().nullish(),
	financeInformation: responseFinanceInformation1135.nullish(),
	id: z.string().min(1),
	jurisdiction: z.string().nullish(),
	locationCode: z.string().nullish(),
	name: z.string().nullish(),
	refundAmount: z.number().nullish(),
	sourceTaxItemId: z.string().nullable().nullish(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxCodeDescription: z.string().nullish(),
	taxDate: z.string().nullish(),
	taxRate: z.number().nullish(),
	taxRateDescription: z.string().nullish(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).nullish(),
	unappliedAmount: z.number().nullish(),
});
export const responseGetTaxationItemsOfCreditMemoItemResult1137 = z.object({
	data: z.array(responseDataItem1136).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args217 = z.strictObject({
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
	cmitemid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	creditMemoId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutWriteOffCreditMemoBody1138 = z.strictObject({
	comment: z.string().optional(),
	memoDate: z.iso.date().optional(),
	reasonCode: z.string().optional(),
});
export const responsePutWriteOffCreditMemoResult1139 = z.object({
	debitMemo: z.object({ id: z.string().min(1) }).nullish(),
	success: z.boolean(),
});
export const args218 = z.strictObject({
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
	creditMemoId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutWriteOffCreditMemoBody1138,
});
export const args219 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutUpdateCreditMemoBody1140 = z.strictObject({
	autoApplyUponPosting: z.boolean().optional(),
	comment: z.string().max(255).optional(),
	effectiveDate: z.iso.date().optional(),
	excludeFromAutoApplyRules: z.boolean().optional(),
	items: z.array(inputItemsItem1129).optional(),
	reasonCode: z.string().optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	Transaction__NS: z.string().max(255).optional(),
});
export const args221 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateCreditMemoBody1140,
});
export const inputItemsItem1141 = z.strictObject({
	amount: z.number(),
	creditMemoItemId: z.string().optional(),
	creditTaxItemId: z.string().optional(),
	debitMemoItemId: z.string().optional(),
	taxItemId: z.string().optional(),
});
export const inputDebitMemosItem1142 = z.strictObject({
	amount: z.number(),
	debitMemoId: z.string(),
	items: z.array(inputItemsItem1141).optional(),
});
export const inputItemsItem1143 = z.strictObject({
	amount: z.number(),
	creditMemoItemId: z.string().optional(),
	creditTaxItemId: z.string().optional(),
	invoiceItemId: z.string().optional(),
	taxItemId: z.string().optional(),
});
export const inputInvoicesItem1144 = z.strictObject({
	amount: z.number(),
	invoiceId: z.string(),
	items: z.array(inputItemsItem1143).optional(),
});
export const inputPutApplyCreditMemoBody1145 = z.strictObject({
	applicationRule: z.literal(['ApplyCreditToSourceItemRule']).optional(),
	debitMemos: z.array(inputDebitMemosItem1142).optional(),
	effectiveDate: z.iso.date().optional(),
	invoices: z.array(inputInvoicesItem1144).optional(),
});
export const args222 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutApplyCreditMemoBody1145,
});
export const args224 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostEmailInvoiceBody1081,
});
export const responseGetCreditMemoFilesResult1146 = z.object({
	creditMemoFiles: z.array(responseInvoiceFilesItem1082).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args225 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseFinanceInformation1147 = z
	.object({
		deferredRevenueAccountingCode: z.string().nullable().nullish(),
		deferredRevenueAccountingCodeType: z.string().nullable().nullish(),
		nonRevenueWriteOffAccountingCode: z.string().nullable().nullish(),
		nonRevenueWriteOffAccountingCodeType: z.string().nullable().nullish(),
		onAccountAccountingCode: z.string().nullable().nullish(),
		onAccountAccountingCodeType: z.string().nullable().nullish(),
		recognizedRevenueAccountingCode: z.string().nullable().nullish(),
		recognizedRevenueAccountingCodeType: z.string().nullable().nullish(),
		revenueRecognitionRuleName: z.string().nullish(),
		revenueScheduleNumber: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSourceItemType1148 = z.literal([
	'SubscriptionComponent',
	'InvoiceDetail',
	'ProductRatePlanCharge',
	'OrderLineItem',
]);
export const responseTaxationItems1149 = z
	.object({
		data: z.array(responseDataItem1136).nullish(),
		nextPage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseItemsItem1150 = z.object({
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	appliedToItemId: z.string().nullable().nullish(),
	commitmentId: z.string().nullish(),
	commitmentPeriodId: z.string().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditFromItemId: z.string().nullish(),
	creditFromItemSource: z.literal(['InvoiceItem', 'CreditMemoItem']).nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	financeInformation: responseFinanceInformation1147.nullish(),
	id: z.string().min(1),
	invoiceScheduleId: z.string().nullish(),
	invoiceScheduleItemId: z.string().nullish(),
	numberOfDeliveries: z.number().nullish(),
	processingType: z.string().nullish(),
	quantity: z.number().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	refundAmount: z.number().nullish(),
	revenueImpacting: z.literal(['Yes', 'No']).nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	skuName: z.string().nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullable().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	sourceItemId: z.string().nullish(),
	sourceItemType: responseSourceItemType1148.nullish(),
	subscriptionId: z.string().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	taxationItems: responseTaxationItems1149.nullish(),
	unappliedAmount: z.number().nullish(),
	unitOfMeasure: z.string().nullish(),
	unitPrice: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseGetCreditMemoItemsResult1151 = z.object({
	items: z.array(responseItemsItem1150).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args226 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	amount: z.number().optional(),
	appliedAmount: z.number().optional(),
	createdById: z.string().optional(),
	createdDate: z.iso.datetime({ offset: true }).optional(),
	id: z.string().optional(),
	refundAmount: z.number().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
	sku: z.string().optional(),
	skuName: z.string().optional(),
	sourceItemId: z.string().optional(),
	subscriptionId: z.string().optional(),
	updatedById: z.string().optional(),
	updatedDate: z.iso.datetime({ offset: true }).optional(),
	sort: z.string().optional(),
});
export const responseFinanceInformation1152 = z
	.object({
		deferredRevenueAccountingCode: z.string().nullable().nullish(),
		deferredRevenueAccountingCodeType: z.string().nullable().nullish(),
		nonRevenueWriteOffAccountingCode: z.string().nullable().nullish(),
		nonRevenueWriteOffAccountingCodeType: z.string().nullable().nullish(),
		onAccountAccountingCode: z.string().nullable().nullish(),
		onAccountAccountingCodeType: z.string().nullable().nullish(),
		recognizedRevenueAccountingCode: z.string().nullable().nullish(),
		recognizedRevenueAccountingCodeType: z.string().nullable().nullish(),
		revenueRecognitionRuleName: z.string().nullish(),
		revenueScheduleNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetCreditMemoItemResult1153 = z.object({
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	appliedToItemId: z.string().nullable().nullish(),
	commitmentId: z.string().nullish(),
	commitmentPeriodId: z.string().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditFromItemId: z.string().nullish(),
	creditFromItemSource: z.literal(['InvoiceItem', 'CreditMemoItem']).nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	financeInformation: responseFinanceInformation1152.nullish(),
	id: z.string().min(1),
	invoiceScheduleId: z.string().nullish(),
	invoiceScheduleItemId: z.string().nullish(),
	numberOfDeliveries: z.number().nullish(),
	organizationLabel: z.string().nullish(),
	processingType: z.string().nullish(),
	quantity: z.number().nullish(),
	refundAmount: z.number().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	revenueImpacting: z.literal(['Yes', 'No']).nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	skuName: z.string().nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	sourceItemId: z.string().nullish(),
	sourceItemType: responseSourceItemType1148.nullish(),
	subscriptionId: z.string().nullish(),
	success: z.boolean(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	taxationItems: responseTaxationItems1149.nullish(),
	unappliedAmount: z.number().nullish(),
	unitOfMeasure: z.string().nullish(),
	unitPrice: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args227 = z.strictObject({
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
	cmitemid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responsePartsItem1154 = z.object({
	amount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	debitMemoId: z.string().nullable().nullish(),
	id: z.string().min(1),
	invoiceId: z.string().nullable().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseGetCreditMemoPartsResult1155 = z.object({
	nextPage: z.string().nullish(),
	parts: z.array(responsePartsItem1154).nullish(),
	success: z.boolean(),
});
export const args228 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetCreditMemoPartResult1156 = z.object({
	amount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	debitMemoId: z.string().nullable().nullish(),
	id: z.string().min(1),
	invoiceId: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	success: z.boolean(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args229 = z.strictObject({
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
	partid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args230 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputFinanceInformation1157 = z.strictObject({
	bankAccountAccountingCode: z.string().max(100).optional(),
	onAccountAccountingCode: z.string().max(100).optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.optional(),
	unappliedPaymentAccountingCode: z.string().max(100).optional(),
});
export const inputItemsItem1158 = z.strictObject({
	amount: z.number(),
	creditMemoItemId: z.string().optional(),
	creditTaxItemId: z.string().optional(),
});
export const inputMethodType1159 = z.literal([
	'ACH',
	'Cash',
	'Check',
	'CreditCard',
	'PayPal',
	'WireTransfer',
	'DebitCard',
	'CreditCardReferenceTransaction',
	'BankTransfer',
	'Other',
]);
export const inputPostRefundCreditMemoBody1160 = z.strictObject({
	comment: z.string().max(255).optional(),
	customRates: z.array(inputCustomRatesItem1051).max(2).optional(),
	financeInformation: inputFinanceInformation1157.optional(),
	gatewayId: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	items: z.array(inputItemsItem1158).optional(),
	methodType: inputMethodType1159.optional(),
	paymentMethodId: z.string().optional(),
	reasonCode: z.string().optional(),
	referenceId: z.string().max(100).optional(),
	refundDate: z.iso.date().optional(),
	secondRefundReferenceId: z.string().max(100).optional(),
	softDescriptor: z.string().max(35).optional(),
	softDescriptorPhone: z.string().max(20).optional(),
	totalAmount: z.number(),
	type: z.literal(['External', 'Electronic']),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	SynctoNetSuite__NS: z.string().max(255).optional(),
});
export const responseFinanceInformation1161 = z
	.object({
		bankAccountAccountingCode: z.string().nullable().nullish(),
		bankAccountAccountingCodeType: z.string().nullable().nullish(),
		transferredToAccounting: z
			.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
			.nullable()
			.nullish(),
		unappliedPaymentAccountingCode: z.string().nullable().nullish(),
		unappliedPaymentAccountingCodeType: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGatewayState1162 = z.literal([
	'MarkedForSubmission',
	'Submitted',
	'Settled',
	'NotSubmitted',
	'FailedToSettle',
]);
export const responsePostRefundCreditMemoResult1163 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	financeInformation: responseFinanceInformation1161.nullish(),
	gatewayId: z.string().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	methodType: inputMethodType1159.nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentId: z.string().nullable().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullish(),
	reasonCode: z.string().nullable().nullish(),
	referenceId: z.string().nullish(),
	refundDate: z.string().nullish(),
	refundTransactionTime: z.string().nullish(),
	secondRefundReferenceId: z.string().nullable().nullish(),
	settledOn: z.string().nullable().nullish(),
	softDescriptor: z.string().nullable().nullish(),
	softDescriptorPhone: z.string().nullable().nullish(),
	status: z.literal(['Processed', 'Canceled', 'Error', 'Processing']).nullish(),
	submittedOn: z.string().nullish(),
	success: z.boolean(),
	type: z.literal(['External', 'Electronic']).nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Origin__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
	SynctoNetSuite__NS: z.string().nullish(),
});
export const args232 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostRefundCreditMemoBody1160,
});
export const responsePutReverseCreditMemoResult1164 = z.object({
	creditMemo: z.object({ id: z.string().min(1) }).nullish(),
	debitMemo: z.object({ id: z.string().min(1) }).nullish(),
	success: z.boolean(),
});
export const args233 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutReverseInvoiceBody1090,
});
export const inputTaxationItemsItem1165 = z.strictObject({
	exemptAmount: z.number().optional(),
	financeInformation: inputFinanceInformation1120.optional(),
	jurisdiction: z.string(),
	locationCode: z.string().optional(),
	memoItemId: z.string().optional(),
	name: z.string(),
	sourceTaxItemId: z.string().optional(),
	taxAmount: z.number(),
	taxCode: z.string().optional(),
	taxCodeDescription: z.string().optional(),
	taxDate: z.iso.date().optional(),
	taxRate: z.number(),
	taxRateDescription: z.string().optional(),
	taxRateType: z.literal(['Percentage', 'FlatFee']),
});
export const inputPostCmTaxationItemsBody1166 = z.strictObject({
	taxationItems: z.array(inputTaxationItemsItem1165).optional(),
});
export const args234 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostCmTaxationItemsBody1166,
});
export const inputPutUnapplyCreditMemoBody1167 = z.strictObject({
	debitMemos: z.array(inputDebitMemosItem1142).optional(),
	effectiveDate: z.iso.date().optional(),
	invoices: z.array(inputInvoicesItem1144).optional(),
});
export const args235 = z.strictObject({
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
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUnapplyCreditMemoBody1167,
});
export const args237 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputMemosItem1123,
});
export const responseGetUnapplyCreditMemoAsyncJobResult1168 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	id: z.string().min(1),
	status: z.literal(['Pending', 'Processing', 'Processed', 'Error']).nullish(),
	operationType: z
		.literal(['AsyncCreditMemoApply', 'AsyncCreditMemoUnapply'])
		.nullish(),
	referenceId: z.string().nullish(),
	referenceType: z.literal(['CreditMemo']).nullish(),
	error: z.string().nullable().nullish(),
});
export const args238 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	unapplyAsyncJobId: z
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
export const args239 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	applyAsyncJobId: z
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
export const inputInvoices1169 = z.array(
	z.strictObject({ amount: z.number(), invoiceId: z.string() }),
);
export const inputApplyCreditMemoAsyncBody1170 = z.strictObject({
	effectiveDate: z.iso.date().optional(),
	invoices: inputInvoices1169.optional(),
});
export const args240 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	creditMemoKey: z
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
	body: inputApplyCreditMemoAsyncBody1170,
});
export const responseSourceType1171 = z.literal([
	'Subscription',
	'Standalone',
	'Order',
	'Consolidation',
	'Invoice',
	'CreditMemo',
]);
export const responseDebitmemosItem1172 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	amount: z.number().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	beAppliedAmount: z.number().nullish(),
	billToContactId: z.string().nullable().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	currency: z.string().nullable().nullish(),
	debitMemoDate: z.string().nullish(),
	dueDate: z.string().nullish(),
	einvoiceErrorCode: z.string().nullable().nullish(),
	einvoiceErrorMessage: z.string().nullable().nullish(),
	einvoiceFileId: z.string().nullable().nullish(),
	einvoiceStatus: responseEinvoiceStatus1112.nullish(),
	id: z.string().min(1),
	invoiceGroupNumber: z.string().nullable().nullish(),
	latestPDFFileId: z.string().nullish(),
	number: z.string().nullish(),
	paymentTerm: z.string().nullable().nullish(),
	postedById: z.string().nullable().nullish(),
	postedOn: z.string().nullable().nullish(),
	reasonCode: z.string().nullish(),
	referredCreditMemoId: z.string().nullable().nullish(),
	referredInvoiceId: z.string().nullable().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	sourceType: responseSourceType1171.nullish(),
	status: inputStatus1111.nullish(),
	targetDate: z.string().nullable().nullish(),
	taxAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1114.nullish(),
	totalTaxExemptAmount: z.number().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const responseGetDebitMemosResult1173 = z.object({
	debitmemos: z.array(responseDebitmemosItem1172).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args242 = z.strictObject({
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
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	amount: z.number().optional(),
	balance: z.number().optional(),
	beAppliedAmount: z.number().optional(),
	createdById: z.string().optional(),
	createdDate: z.string().optional(),
	currency: z.string().optional(),
	debitMemoDate: z.iso.date().optional(),
	dueDate: z.iso.date().optional(),
	number: z.string().optional(),
	referredInvoiceId: z.string().optional(),
	status: inputStatus1111.optional(),
	targetDate: z.iso.date().optional(),
	taxAmount: z.number().optional(),
	totalTaxExemptAmount: z.number().optional(),
	updatedById: z.string().optional(),
	updatedDate: z.string().optional(),
	sort: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputFinanceInformation1174 = z.strictObject({
	deferredRevenueAccountingCode: z.string().max(100).nullable().optional(),
	recognizedRevenueAccountingCode: z.string().max(100).nullable().optional(),
	revenueRecognitionRuleName: z.string().max(100).nullable().optional(),
});
export const inputChargesItem1175 = z.strictObject({
	amount: z.number().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	financeInformation: inputFinanceInformation1174.optional(),
	productRatePlanChargeId: z.string(),
	quantity: z.number().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
});
export const inputPostDebitMemoFromPrpcBody1176 = z.strictObject({
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	autoPay: z.boolean().optional(),
	autoPost: z.boolean().optional(),
	charges: z.array(inputChargesItem1175).max(1000).optional(),
	comment: z.string().max(255).optional(),
	currency: z.string().optional(),
	customRates: z.array(inputCustomRatesItem1051).max(2).optional(),
	dueDate: z.iso.date().optional(),
	effectiveDate: z.iso.date().optional(),
	number: z.string().max(32).optional(),
	reasonCode: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const responsePostDebitMemoFromPrpcResult1177 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	amount: z.number().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	beAppliedAmount: z.number().nullish(),
	billToContactId: z.string().nullable().nullish(),
	billToContactSnapshotId: z.string().nullable().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	currency: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	debitMemoDate: z.string().nullish(),
	dueDate: z.string().nullish(),
	einvoiceErrorCode: z.string().nullable().nullish(),
	einvoiceErrorMessage: z.string().nullable().nullish(),
	einvoiceFileId: z.string().nullable().nullish(),
	einvoiceStatus: responseEinvoiceStatus1112.nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	id: z.string().min(1),
	invoiceGroupNumber: z.string().nullable().nullish(),
	latestPDFFileId: z.string().nullable().nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentTerm: z.string().nullable().nullish(),
	postedById: z.string().nullable().nullish(),
	postedOn: z.string().nullable().nullish(),
	reasonCode: z.string().nullish(),
	referredCreditMemoId: z.string().nullable().nullish(),
	referredInvoiceId: z.string().nullable().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	soldToContactId: z.string().nullable().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	sourceType: responseSourceType1171.nullish(),
	status: inputStatus1111.nullish(),
	success: z.boolean(),
	targetDate: z.string().nullable().nullish(),
	taxAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1114.nullish(),
	totalTaxExemptAmount: z.number().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
});
export const args243 = z.strictObject({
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
	body: inputPostDebitMemoFromPrpcBody1176,
});
export const inputDebitMemosItem1178 = z.strictObject({
	dueDate: z.iso.date().optional(),
	id: z.string().optional(),
});
export const inputPutUpdateDebitMemosDueDatesBody1179 = z.strictObject({
	debitMemos: z.array(inputDebitMemosItem1178).optional(),
});
export const args244 = z.strictObject({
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
	body: inputPutUpdateDebitMemosDueDatesBody1179,
});
export const inputFinanceInformation1180 = z.strictObject({
	deferredRevenueAccountingCode: z.string().max(100).optional(),
	recognizedRevenueAccountingCode: z.string().max(100).optional(),
	revenueRecognitionRuleName: z.string().max(100).optional(),
});
export const inputFinanceInformation1181 = z.strictObject({
	salesTaxPayableAccountingCode: z.string().max(100).optional(),
});
export const inputTaxItemsItem1182 = z.strictObject({
	amount: z.number(),
	financeInformation: inputFinanceInformation1181.optional(),
	jurisdiction: z.string().optional(),
	locationCode: z.string().optional(),
	sourceTaxItemId: z.string().optional(),
	taxCode: z.string().optional(),
	taxCodeDescription: z.string().optional(),
	taxDate: z.iso.date().optional(),
	taxExemptAmount: z.number().optional(),
	taxName: z.string().optional(),
	taxRate: z.number().optional(),
	taxRateDescription: z.string().optional(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).optional(),
});
export const inputItemsItem1183 = z.strictObject({
	amount: z.number(),
	financeInformation: inputFinanceInformation1180.optional(),
	invoiceItemId: z.string().optional(),
	quantity: z.number().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
	skuName: z.string(),
	taxItems: z.array(inputTaxItemsItem1182).optional(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).optional(),
	unitOfMeasure: z.string().optional(),
});
export const inputMemosItem1184 = z.strictObject({
	autoPay: z.boolean().optional(),
	autoPost: z.boolean().optional(),
	billToContactId: z.string().optional(),
	comment: z.string().max(255).optional(),
	effectiveDate: z.iso.date().optional(),
	invoiceId: z.string(),
	items: z.array(inputItemsItem1183).max(1000).optional(),
	reasonCode: z.string().optional(),
	soldToContactId: z.string().optional(),
	soldToSameAsBillTo: z.boolean().optional(),
	taxAutoCalculation: z.boolean().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const inputPostCreateDebitMemosBody1185 = z.strictObject({
	sourceType: z.literal(['Invoice']),
	memos: z.array(inputMemosItem1184).max(50).optional(),
});
export const inputPostCreateDebitMemosBody1186 = z.strictObject({
	sourceType: z.literal(['Standalone']),
	memos: z.array(inputPostDebitMemoFromPrpcBody1176).max(50).optional(),
});
export const inputPostCreateDebitMemosBody1187 = z.union([
	inputPostCreateDebitMemosBody1185,
	inputPostCreateDebitMemosBody1186,
]);
export const responsePostCreateDebitMemosResult1188 = z.object({
	memos: z.array(responsePostDebitMemoFromPrpcResult1177).nullish(),
	success: z.boolean(),
});
export const args245 = z.strictObject({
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
	body: inputPostCreateDebitMemosBody1187,
});
export const inputTaxItemsItem1189 = z.strictObject({
	amount: z.number().optional(),
	financeInformation: inputFinanceInformation1181.optional(),
	id: z.string(),
	jurisdiction: z.string().optional(),
	locationCode: z.string().optional(),
	taxCode: z.string().optional(),
	taxCodeDescription: z.string().optional(),
	taxDate: z.iso.date().optional(),
	taxExemptAmount: z.number().optional(),
	taxName: z.string().optional(),
	taxRate: z.number().optional(),
	taxRateDescription: z.string().optional(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).optional(),
});
export const inputItemsItem1190 = z.strictObject({
	amount: z.number().optional(),
	comment: z.string().optional(),
	delete: z.boolean().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	financeInformation: inputFinanceInformation1180.optional(),
	id: z.string().min(32).max(32).optional(),
	productRatePlanChargeId: z.string().optional(),
	quantity: z.number().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
	skuName: z.string().optional(),
	taxItems: z.array(inputTaxItemsItem1189).optional(),
	unitOfMeasure: z.string().optional(),
});
export const inputMemosItem1191 = z.strictObject({
	id: z.string().optional(),
	autoPay: z.boolean().optional(),
	comment: z.string().max(255).optional(),
	dueDate: z.iso.date().optional(),
	effectiveDate: z.iso.date().optional(),
	items: z.array(inputItemsItem1190).optional(),
	reasonCode: z.string().optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const inputPutUpdateDebitMemosBody1192 = z.strictObject({
	memos: z.array(inputMemosItem1191).max(50).optional(),
});
export const args246 = z.strictObject({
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
	body: inputPutUpdateDebitMemosBody1192,
});
export const responseDebitMemoFilesItem1193 = z
	.object({
		debitMemoId: z.string().nullish(),
		debitMemoNumber: z.string().nullish(),
		pdfGenerationStatus: responsePdfGenerationStatus1132.nullish(),
		createdOn: z.string().nullish(),
		updatedOn: z.string().nullish(),
		pdfFileURL: z.string().nullish(),
		errorCategory: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetDebitMemoPdfStatusResult1194 = z.object({
	debitMemoFiles: z.array(responseDebitMemoFilesItem1193).nullish(),
	success: z.boolean(),
});
export const args247 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	debitMemoKeys: z.string(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args248 = z.strictObject({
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
	debitMemoId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseFinanceInformation1195 = z
	.object({
		salesTaxPayableAccountingCode: z.string().nullish(),
		salesTaxPayableAccountingCodeType: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDataItem1196 = z.object({
	balance: z.number().nullish(),
	creditAmount: z.number().nullish(),
	exemptAmount: z.number().nullish(),
	financeInformation: responseFinanceInformation1195.nullish(),
	id: z.string().min(1),
	jurisdiction: z.string().nullish(),
	locationCode: z.string().nullish(),
	name: z.string().nullish(),
	paymentAmount: z.number().nullish(),
	sourceTaxItemId: z.string().nullable().nullish(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxCodeDescription: z.string().nullish(),
	taxDate: z.string().nullish(),
	taxRate: z.number().nullish(),
	taxRateDescription: z.string().nullish(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).nullish(),
});
export const responseGetTaxationItemsOfDebitMemoItemResult1197 = z.object({
	data: z.array(responseDataItem1196).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args249 = z.strictObject({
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
	dmitemid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	debitMemoId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args250 = z.strictObject({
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
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutDebitMemoBody1198 = z.strictObject({
	autoPay: z.boolean().optional(),
	comment: z.string().max(255).optional(),
	dueDate: z.iso.date().optional(),
	effectiveDate: z.iso.date().optional(),
	items: z.array(inputItemsItem1190).optional(),
	reasonCode: z.string().optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
});
export const args252 = z.strictObject({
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
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutDebitMemoBody1198,
});
export const inputPayment1199 = z.strictObject({
	gatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
});
export const inputPostDebitMemoCollectBody1200 = z.strictObject({
	applicationOrder: z.array(z.string()).optional(),
	applyCredit: z.boolean().optional(),
	collect: z.boolean().optional(),
	payment: inputPayment1199.optional(),
});
export const responseAppliedCreditMemosItem1201 = z.object({
	appliedAmount: z.number().nullish(),
	id: z.string().min(1),
	number: z.string().nullish(),
	unappliedAmount: z.number().nullish(),
});
export const responseProcessedPayment1202 = z.object({
	amount: z.number().nullish(),
	gatewayId: z.string().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	id: z.string().min(1),
	number: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	status: z.literal(['Processing', 'Processed', 'Error', 'Canceled']).nullish(),
});
export const responsePostDebitMemoCollectResult1203 = z.object({
	appliedCreditMemos: z.array(responseAppliedCreditMemosItem1201).nullish(),
	appliedPayments: z.array(responseAppliedCreditMemosItem1201).nullish(),
	debitMemo: z
		.object({ id: z.string().min(1), number: z.string().nullish() })
		.nullish(),
	organizationLabel: z.string().nullish(),
	processedPayment: responseProcessedPayment1202.nullish(),
	success: z.boolean(),
});
export const args254 = z.strictObject({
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
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostDebitMemoCollectBody1200,
});
export const args255 = z.strictObject({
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
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostEmailInvoiceBody1081,
});
export const responseGetDebitMemoFilesResult1204 = z.object({
	debitMemoFiles: z.array(responseInvoiceFilesItem1082).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args256 = z.strictObject({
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
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseFinanceInformation1205 = z
	.object({
		deferredRevenueAccountingCode: z.string().nullish(),
		deferredRevenueAccountingCodeType: z.string().nullish(),
		recognizedRevenueAccountingCode: z.string().nullish(),
		recognizedRevenueAccountingCodeType: z.string().nullish(),
		revenueRecognitionRuleName: z.string().nullish(),
		revenueScheduleNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSourceItemType1206 = z.literal([
	'CreditMemoItem',
	'SubscriptionComponent',
	'InvoiceDetail',
	'ProductRatePlanCharge',
]);
export const responseTaxationItems1207 = z
	.object({
		data: z.array(responseDataItem1196).nullish(),
		nextPage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseItemsItem1208 = z.object({
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	appliedToItemId: z.string().nullish(),
	balance: z.number().nullish(),
	beAppliedAmount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	financeInformation: responseFinanceInformation1205.nullish(),
	id: z.string().min(1),
	processingType: z.string().nullish(),
	quantity: z.number().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	skuName: z.string().nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	sourceItemId: z.string().nullish(),
	sourceItemType: responseSourceItemType1206.nullish(),
	subscriptionId: z.string().nullable().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	taxationItems: responseTaxationItems1207.nullish(),
	unitOfMeasure: z.string().nullish(),
	unitPrice: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseGetDebitMemoItemsResult1209 = z.object({
	items: z.array(responseItemsItem1208).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args257 = z.strictObject({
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
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	amount: z.number().optional(),
	beAppliedAmount: z.number().optional(),
	createdById: z.string().optional(),
	createdDate: z.string().optional(),
	id: z.string().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
	sku: z.string().optional(),
	skuName: z.string().optional(),
	sourceItemId: z.string().optional(),
	subscriptionId: z.string().optional(),
	updatedById: z.string().optional(),
	updatedDate: z.string().optional(),
	sort: z.string().optional(),
});
export const responseGetDebitMemoItemResult1210 = z.object({
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	appliedToItemId: z.string().nullish(),
	balance: z.number().nullish(),
	beAppliedAmount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	financeInformation: responseFinanceInformation1205.nullish(),
	id: z.string().min(1),
	processingType: z.string().nullish(),
	quantity: z.number().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	skuName: z.string().nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	sourceItemId: z.string().nullish(),
	sourceItemType: responseSourceItemType1206.nullish(),
	subscriptionId: z.string().nullable().nullish(),
	success: z.boolean(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	taxationItems: responseTaxationItems1207.nullish(),
	unitOfMeasure: z.string().nullish(),
	unitPrice: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args258 = z.strictObject({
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
	dmitemid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args259 = z.strictObject({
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
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputTaxationItemsItem1211 = z.strictObject({
	exemptAmount: z.number().optional(),
	financeInformation: inputFinanceInformation1181.optional(),
	jurisdiction: z.string(),
	locationCode: z.string().optional(),
	memoItemId: z.string().optional(),
	name: z.string(),
	sourceTaxItemId: z.string().optional(),
	taxAmount: z.number(),
	taxCode: z.string().optional(),
	taxCodeDescription: z.string().optional(),
	taxDate: z.iso.date().optional(),
	taxRate: z.number(),
	taxRateDescription: z.string().optional(),
	taxRateType: z.literal(['Percentage', 'FlatFee']),
});
export const inputPostDmTaxationItemsBody1212 = z.strictObject({
	taxationItems: z.array(inputTaxationItemsItem1211).optional(),
});
export const args261 = z.strictObject({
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
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostDmTaxationItemsBody1212,
});
export const args263 = z.strictObject({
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
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputMemosItem1184,
});
export const inputItemsItem1213 = z.strictObject({
	comment: z.string().optional(),
	amountWithoutTax: z.number().optional(),
	debitMemoItemId: z.string().optional(),
	serviceEndDate: z.iso.date().optional(),
	serviceStartDate: z.iso.date().optional(),
	skuName: z.string().optional(),
	unitOfMeasure: z.string().optional(),
	excludeItemBillingFromRevenueAccounting: z.boolean().optional(),
	taxationItems: z.array(inputTaxationItemsItem1103).optional(),
});
export const inputPutWriteOffDebitMemoBody1214 = z.strictObject({
	comment: z.string().max(255).optional(),
	amount: z.number().optional(),
	revenueImpacting: z.literal(['Yes', 'No']).optional(),
	nonRevenueWriteOffAccountingCode: z.string().optional(),
	items: z.array(inputItemsItem1213).optional(),
	memoDate: z.iso.date().optional(),
	reasonCode: z.string().optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	Transaction__NS: z.string().max(255).optional(),
});
export const args264 = z.strictObject({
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
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutWriteOffDebitMemoBody1214,
});
export const responseServiceProvidersItem1215 = z.object({
	companyIdentifier: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	provider: z.literal(['Sovos', 'PEPPOL', 'Avalara']).nullish(),
	serviceProviderNumber: z.string().nullish(),
	test: z.boolean().nullish(),
	use_certificate: z.boolean().nullish(),
	clientCertificate: z.string().nullish(),
	clientCertificateType: z.string().nullish(),
});
export const responseGetEinvoicingServiceProvidersResult1216 = z.object({
	serviceProviders: z.array(responseServiceProvidersItem1215).nullish(),
	success: z.boolean(),
});
export const inputPostEinvoicingServiceProviderBody1217 = z.strictObject({
	companyIdentifier: z.string().optional(),
	name: z.string().max(100),
	provider: z.literal(['Sovos', 'PEPPOL', 'Avalara']),
	test: z.boolean().optional(),
	apiKey: z.string().optional(),
	secretKey: z.string().optional(),
	use_certificate: z.boolean().optional(),
	clientCertificate: z.string().optional(),
	clientCertificateType: z.string().optional(),
	clientCertificatePassword: z.string().optional(),
});
export const args266 = z.strictObject({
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
	body: inputPostEinvoicingServiceProviderBody1217,
});
export const inputPutUpdateEinvoicingServiceProviderBody1218 = z.strictObject({
	companyIdentifier: z.string().optional(),
	name: z.string().max(100).optional(),
	test: z.boolean().optional(),
	apiKey: z.string().optional(),
	secretKey: z.string().optional(),
	use_certificate: z.boolean().optional(),
	clientCertificate: z.string().optional(),
	clientCertificateType: z.string().optional(),
	clientCertificatePassword: z.string().optional(),
});
export const args269 = z.strictObject({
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
	body: inputPutUpdateEinvoicingServiceProviderBody1218,
});
export const responseProcessType1219 = z.literal([
	'Clearance',
	'ClearanceWithCancellation',
	'PEPPOLNetwork',
	'Unknown',
]);
export const responseConditionsItem1220 = z
	.object({
		conditions: z.array(z.json()).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['Invoice', 'InvoiceItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem1221 = z
	.object({
		conditions: z.array(responseConditionsItem1220).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['Invoice', 'InvoiceItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCondition1222 = z
	.object({
		conditions: z.array(responseConditionsItem1221).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['Invoice', 'InvoiceItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoiceFiltersItem1223 = z
	.object({ condition: responseCondition1222.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem1224 = z
	.object({
		conditions: z.array(z.json()).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['CreditMemo', 'CreditMemoItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem1225 = z
	.object({
		conditions: z.array(responseConditionsItem1224).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['CreditMemo', 'CreditMemoItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCondition1226 = z
	.object({
		conditions: z.array(responseConditionsItem1225).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['CreditMemo', 'CreditMemoItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreditMemoFiltersItem1227 = z
	.object({ condition: responseCondition1226.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem1228 = z
	.object({
		conditions: z.array(z.json()).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['DebitMemo', 'DebitMemoItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem1229 = z
	.object({
		conditions: z.array(responseConditionsItem1228).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['DebitMemo', 'DebitMemoItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCondition1230 = z
	.object({
		conditions: z.array(responseConditionsItem1229).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['DebitMemo', 'DebitMemoItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDebitMemoFiltersItem1231 = z
	.object({ condition: responseCondition1230.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRegionsItem1232 = z.object({
	id: z.string().min(1),
	country: z.string().nullish(),
	businessName: z.string().nullish(),
	businessNumber: z.string().nullish(),
	businessNumberSchemaId: z.string().nullish(),
	tradeName: z.string().nullable().nullish(),
	endpointId: z.string().nullish(),
	endpointSchemeId: z.string().nullish(),
	taxRegisterNumber: z.string().nullable().nullish(),
	state: z.string().nullable().nullish(),
	city: z.string().nullish(),
	postalCode: z.string().nullish(),
	addressLine1: z.string().nullable().nullish(),
	addressLine2: z.string().nullable().nullish(),
	contactName: z.string().nullable().nullish(),
	phoneNumber: z.string().nullable().nullish(),
	serviceProviderId: z.string().nullish(),
	businessRegionNumber: z.string().nullish(),
	digitalSignatureEnable: z.boolean().nullish(),
	digitalSignatureBoxEnable: z.boolean().nullish(),
	digitalSignatureBoxPosX: z.number().nullish(),
	digitalSignatureBoxPosY: z.number().nullish(),
	responseMapping: z.record(z.string(), z.string()).nullish(),
	processType: responseProcessType1219.nullish(),
	invoiceEnabled: z.boolean().nullish(),
	creditMemoEnabled: z.boolean().nullish(),
	debitMemoEnabled: z.boolean().nullish(),
	invoiceFilters: z.array(responseInvoiceFiltersItem1223).nullable().nullish(),
	creditMemoFilters: z
		.array(responseCreditMemoFiltersItem1227)
		.nullable()
		.nullish(),
	debitMemoFilters: z
		.array(responseDebitMemoFiltersItem1231)
		.nullable()
		.nullish(),
	fileFormat: z.array(z.string()).nullable().nullish(),
	success: z.boolean(),
});
export const responseGetEinvoicingBusinessRegionsResult1233 = z.object({
	regions: z.array(responseRegionsItem1232).nullish(),
	success: z.boolean(),
});
export const inputProcessType1234 = z.literal([
	'Clearance',
	'ClearanceWithCancellation',
	'PEPPOLNetwork',
]);
export const inputConditionsItem1235 = z.strictObject({
	conditions: z.array(z.json()).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['Invoice', 'InvoiceItem']).optional(),
});
export const inputConditionsItem1236 = z.strictObject({
	conditions: z.array(inputConditionsItem1235).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['Invoice', 'InvoiceItem']).optional(),
});
export const inputConditionsItem1237 = z.strictObject({
	conditions: z.array(inputConditionsItem1236).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['Invoice', 'InvoiceItem']).optional(),
});
export const inputCondition1238 = z.strictObject({
	conditions: z.array(inputConditionsItem1237).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['Invoice', 'InvoiceItem']).optional(),
});
export const inputInvoiceFiltersItem1239 = z.strictObject({
	condition: inputCondition1238.optional(),
	filterType: z.literal(['FilterCondition']),
});
export const inputConditionsItem1240 = z.strictObject({
	conditions: z.array(z.json()).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['CreditMemo', 'CreditMemoItem']).optional(),
});
export const inputConditionsItem1241 = z.strictObject({
	conditions: z.array(inputConditionsItem1240).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['CreditMemo', 'CreditMemoItem']).optional(),
});
export const inputConditionsItem1242 = z.strictObject({
	conditions: z.array(inputConditionsItem1241).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['CreditMemo', 'CreditMemoItem']).optional(),
});
export const inputCondition1243 = z.strictObject({
	conditions: z.array(inputConditionsItem1242).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['CreditMemo', 'CreditMemoItem']).optional(),
});
export const inputCreditMemoFiltersItem1244 = z.strictObject({
	condition: inputCondition1243.optional(),
	filterType: z.literal(['FilterCondition']),
});
export const inputConditionsItem1245 = z.strictObject({
	conditions: z.array(z.json()).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['DebitMemo', 'DebitMemoItem']).optional(),
});
export const inputConditionsItem1246 = z.strictObject({
	conditions: z.array(inputConditionsItem1245).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['DebitMemo', 'DebitMemoItem']).optional(),
});
export const inputConditionsItem1247 = z.strictObject({
	conditions: z.array(inputConditionsItem1246).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['DebitMemo', 'DebitMemoItem']).optional(),
});
export const inputCondition1248 = z.strictObject({
	conditions: z.array(inputConditionsItem1247).optional(),
	field: z.string().optional(),
	operator: responseOperator541.optional(),
	relation: z.literal(['and', 'or']).optional(),
	value: z.string().optional(),
	objectType: z.literal(['DebitMemo', 'DebitMemoItem']).optional(),
});
export const inputDebitMemoFiltersItem1249 = z.strictObject({
	condition: inputCondition1248.optional(),
	filterType: z.literal(['FilterCondition']),
});
export const inputPostCreateEinvoicingBusinessRegionBody1250 = z.strictObject({
	addressLine1: z.string().optional(),
	addressLine2: z.string().optional(),
	businessName: z.string().max(255),
	businessNumber: z.string().optional(),
	businessNumberSchemaId: z.string().optional(),
	city: z.string().optional(),
	contactName: z.string().max(255).optional(),
	country: z.string(),
	digitalSignatureEnable: z.boolean().optional(),
	digitalSignatureBoxEnable: z.boolean().optional(),
	digitalSignatureBoxPosX: z.number().min(0).optional(),
	digitalSignatureBoxPosY: z.number().min(0).optional(),
	email: z.string().optional(),
	endpointId: z.string().optional(),
	endpointSchemeId: z.string().optional(),
	phoneNumber: z.string().optional(),
	postalCode: z.string().optional(),
	responseMapping: z.record(z.string(), z.string()).optional(),
	processType: inputProcessType1234.optional(),
	invoiceEnabled: z.boolean().optional(),
	creditMemoEnabled: z.boolean().optional(),
	debitMemoEnabled: z.boolean().optional(),
	invoiceFilters: z.array(inputInvoiceFiltersItem1239).optional(),
	creditMemoFilters: z.array(inputCreditMemoFiltersItem1244).optional(),
	debitMemoFilters: z.array(inputDebitMemoFiltersItem1249).optional(),
	serviceProviderId: z.string().optional(),
	state: z.string().optional(),
	taxRegisterNumber: z.string().optional(),
	tradeName: z.string().max(100).optional(),
	fileFormat: z.array(z.string()).optional(),
});
export const responseCondition1251 = z
	.object({
		conditions: z.array(responseCondition1222).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['Invoice', 'InvoiceItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseInvoiceFiltersItem1252 = z
	.object({ condition: responseCondition1251.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCondition1253 = z
	.object({
		conditions: z.array(responseCondition1226).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['CreditMemo', 'CreditMemoItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreditMemoFiltersItem1254 = z
	.object({ condition: responseCondition1253.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCondition1255 = z
	.object({
		conditions: z.array(responseCondition1230).nullish(),
		field: z.string().nullish(),
		operator: responseOperator541.nullish(),
		relation: z.literal(['and', 'or']).nullish(),
		value: z.string().nullish(),
		objectType: z.literal(['DebitMemo', 'DebitMemoItem']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDebitMemoFiltersItem1256 = z
	.object({ condition: responseCondition1255.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePostCreateEinvoicingBusinessRegionResult1257 = z.object({
	id: z.string().min(1),
	country: z.string().nullish(),
	businessName: z.string().nullish(),
	businessNumber: z.string().nullish(),
	businessNumberSchemaId: z.string().nullish(),
	tradeName: z.string().nullable().nullish(),
	endpointId: z.string().nullish(),
	endpointSchemeId: z.string().nullish(),
	taxRegisterNumber: z.string().nullable().nullish(),
	state: z.string().nullable().nullish(),
	city: z.string().nullish(),
	postalCode: z.string().nullish(),
	addressLine1: z.string().nullable().nullish(),
	addressLine2: z.string().nullable().nullish(),
	contactName: z.string().nullable().nullish(),
	phoneNumber: z.string().nullable().nullish(),
	serviceProviderId: z.string().nullish(),
	businessRegionNumber: z.string().nullish(),
	digitalSignatureEnable: z.boolean().nullish(),
	digitalSignatureBoxEnable: z.boolean().nullish(),
	digitalSignatureBoxPosX: z.number().nullish(),
	digitalSignatureBoxPosY: z.number().nullish(),
	responseMapping: z.record(z.string(), z.string()).nullish(),
	processType: responseProcessType1219.nullish(),
	invoiceEnabled: z.boolean().nullish(),
	creditMemoEnabled: z.boolean().nullish(),
	debitMemoEnabled: z.boolean().nullish(),
	invoiceFilters: z.array(responseInvoiceFiltersItem1252).nullable().nullish(),
	creditMemoFilters: z
		.array(responseCreditMemoFiltersItem1254)
		.nullable()
		.nullish(),
	debitMemoFilters: z
		.array(responseDebitMemoFiltersItem1256)
		.nullable()
		.nullish(),
	fileFormat: z.array(z.string()).nullable().nullish(),
	success: z.boolean(),
});
export const args271 = z.strictObject({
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
	body: inputPostCreateEinvoicingBusinessRegionBody1250,
});
export const inputPutUpdateEinvoicingBusinessRegionBody1258 = z.strictObject({
	addressLine1: z.string().optional(),
	addressLine2: z.string().optional(),
	businessName: z.string().max(255).optional(),
	businessNumber: z.string().optional(),
	businessNumberSchemaId: z.string().optional(),
	city: z.string().optional(),
	contactName: z.string().max(255).optional(),
	country: z.string().optional(),
	digitalSignatureEnable: z.boolean().optional(),
	digitalSignatureBoxEnable: z.boolean().optional(),
	digitalSignatureBoxPosX: z.number().min(0).optional(),
	digitalSignatureBoxPosY: z.number().min(0).optional(),
	email: z.string().optional(),
	endpointId: z.string().optional(),
	endpointSchemeId: z.string().optional(),
	phoneNumber: z.string().optional(),
	postalCode: z.string().optional(),
	responseMapping: z.record(z.string(), z.string()).optional(),
	processType: z
		.literal(['Clearance', 'Cancellation', 'PostAudit', 'PEPPOL'])
		.optional(),
	invoiceEnabled: z.boolean().optional(),
	creditMemoEnabled: z.boolean().optional(),
	debitMemoEnabled: z.boolean().optional(),
	invoiceFilters: z.array(inputInvoiceFiltersItem1239).optional(),
	creditMemoFilters: z.array(inputCreditMemoFiltersItem1244).optional(),
	debitMemoFilters: z.array(inputDebitMemoFiltersItem1249).optional(),
	serviceProviderId: z.string().optional(),
	state: z.string().optional(),
	taxRegisterNumber: z.string().optional(),
	tradeName: z.string().max(100).optional(),
	fileFormat: z.array(z.string()).optional(),
});
export const args274 = z.strictObject({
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
	body: inputPutUpdateEinvoicingBusinessRegionBody1258,
});
export const responseDataItem1259 = z
	.object({
		countryCode: z.string().nullish(),
		fileFormats: z.array(z.string()).nullish(),
		category: z.literal(['B2B', 'B2C', 'B2G']).nullish(),
		processType: responseProcessType1219.nullish(),
		defaultFileFormats: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseErrorItem1260 = z.object({
	success: z.boolean(),
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
});
export const responseGetEinvoiceMandatesResult1261 = z.object({
	data: z.array(responseDataItem1259).nullish(),
	error: z.array(responseErrorItem1260).nullish(),
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
});
export const args275 = z.strictObject({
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
	countryCode: z.string().optional(),
	processType: responseProcessType1219.optional(),
	provider: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetEinvoiceMandateOnInvoiceResult1262 = z.object({
	success: z.array(responseDataItem1259),
	error: z.array(responseErrorItem1260).nullish(),
});
export const result278 = z.object({ success: z.array(responseDataItem1259) });
export const inputCancelEinvoiceByInvoiceKeyBody1263 = z.strictObject({
	reason: z.literal(['01', '02', '03', '04']).optional(),
	documentReferenceID: z.string().optional(),
});
export const args279 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	invoiceKey: z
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
	body: inputCancelEinvoiceByInvoiceKeyBody1263,
});
export const responseTemplatesItem1264 = z.object({
	content: z.string().nullish(),
	country: z.boolean().nullish(),
	documentType: z.literal(['Invoice', 'CreditMemo', 'DebitMemo']).nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	provider: z.literal(['Sovos']).nullish(),
	templateNumber: z.string().nullish(),
});
export const responseGetEinvoiceFileTemplatesResult1265 = z.object({
	success: z.boolean(),
	templates: z.array(responseTemplatesItem1264).nullish(),
});
export const args280 = z.strictObject({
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
	country: z.string(),
	documentType: z.literal(['Invoice', 'CreditMemo', 'DebitMemo']),
	provider: z.string(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPostCreateEinvoiceFileTemplateBody1266 = z.strictObject({
	content: z.string(),
	country: z.string(),
	documentType: z.literal(['Invoice', 'CreditMemo', 'DebitMemo']),
	name: z.string().max(255),
	provider: z.literal(['Sovos']),
});
export const args281 = z.strictObject({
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
	body: inputPostCreateEinvoiceFileTemplateBody1266,
});
export const inputPutEinvoiceFileTemplateBody1267 = z.strictObject({
	content: z.string().optional(),
	country: z.string().optional(),
	documentType: z.literal(['Invoice', 'CreditMemo', 'DebitMemo']).optional(),
	name: z.string().max(255).optional(),
	provider: z.literal(['Sovos']).optional(),
});
export const args284 = z.strictObject({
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
	body: inputPutEinvoiceFileTemplateBody1267,
});
export const args285 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	invoiceKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	shouldIncludeAcknowledged: z.boolean().optional(),
	transactionId: z.string().optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args286 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	debitMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	shouldIncludeAcknowledged: z.boolean().optional(),
	transactionId: z.string().optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args287 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	creditMemoKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	shouldIncludeAcknowledged: z.boolean().optional(),
	transactionId: z.string().optional(),
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputRequestedStatus1268 = z.literal([
	'Completed',
	'Cancelled',
	'DirectPaymentRequest',
	'Affidaute',
	'AffiledConfidential',
	'ChangeOfAccountToPay',
	'NotBilled',
]);
export const inputCreateEinvoiceLifecycleStatusUpdateBody1269 = z.strictObject({
	sourceObjectId: z.string(),
	sourceObjectType: z.literal(['INVOICE', 'CREDIT_MEMO', 'DEBIT_MEMO']),
	requestedStatus: inputRequestedStatus1268,
	reason: z.json().optional(),
});
export const responseStatus1270 = z.literal([
	'Scheduled',
	'Submitted',
	'UnderReconciliation',
	'Completed',
	'Failed',
	'ChangeDetected',
]);
export const responseCreateEinvoiceLifecycleStatusUpdateResult1271 = z.object({
	id: z.string().min(1),
	sourceObjectId: z.string().nullish(),
	sourceObjectType: z
		.literal(['INVOICE', 'CREDIT_MEMO', 'DEBIT_MEMO'])
		.nullish(),
	requestedStatus: inputRequestedStatus1268.nullish(),
	status: responseStatus1270.nullish(),
	createdOn: z.string().nullish(),
});
export const args291 = z.strictObject({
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
	body: inputCreateEinvoiceLifecycleStatusUpdateBody1269,
});
export const responseSourceObjectType1272 = z.literal([
	'INVOICE',
	'CREDIT_MEMO',
	'DEBIT_MEMO',
	'PAYMENT',
	'REFUND',
	'CREDIT_MEMO_APPLICATION',
]);
export const responseStatus1273 = z.literal([
	'Scheduled',
	'Submitted',
	'UnderReconciliation',
	'Completed',
	'Failed',
	'Rejected',
	'RetrieveTimeout',
	'ChangeDetected',
]);
export const responseStatusUpdatesItem1274 = z.object({
	id: z.string().min(1),
	sourceObjectId: z.string().nullish(),
	sourceObjectNumber: z.string().nullish(),
	sourceObjectType: responseSourceObjectType1272.nullish(),
	paymentId: z.string().nullish(),
	paymentNumber: z.string().nullish(),
	refundId: z.string().nullish(),
	refundNumber: z.string().nullish(),
	parentObjectId: z.string().nullish(),
	parentObjectNumber: z.string().nullish(),
	parentObjectType: z.string().nullish(),
	serviceProviderId: z.string().nullish(),
	serviceProviderType: z.string().nullish(),
	sequenceId: z.string().nullish(),
	userRequestedAction: z.string().nullish(),
	userRequestStatus: z.string().nullish(),
	status: responseStatus1273.nullish(),
	reason: z.string().nullish(),
	triggeredBy: z.string().nullish(),
	einvoiceBusinessStatus: z.string().nullish(),
	einvoiceBusinessStatusCode: z.string().nullish(),
	einvoiceBusinessStatusReason: z.string().nullish(),
	authorityStatus: z.string().nullish(),
	businessReasonCode: z.string().nullish(),
	transactionId: z.string().nullish(),
	taskExecutionId: z.string().nullish(),
	snapshotFileId: z.string().nullish(),
	errorCode: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseGetEinvoiceLifecycleStatusUpdatesResult1275 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	statusUpdates: z.array(responseStatusUpdatesItem1274).nullish(),
	page: z.int().nullish(),
	pageSize: z.int().nullish(),
	total: z.int().nullish(),
});
export const args292 = z.strictObject({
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
	documentId: z.string().optional(),
	status: z.string().optional(),
	userRequestedAction: z.string().optional(),
	page: z.int().min(1).optional(),
	pageSize: z.int().min(1).max(100).optional(),
});
export const responseGetEinvoiceLifecycleStatusUpdateResult1276 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	statusUpdates: z.array(responseStatusUpdatesItem1274).nullish(),
});
export const args293 = z.strictObject({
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
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputReconcileEcomplianceBody1277 = z.strictObject({
	complianceType: z.literal(['EReporting', 'EInvoiceBusinessLifecycle']),
	sourceObjectKey: z.string(),
	sourceObjectType: responseSourceObjectType1272,
	transactionId: z.string().optional(),
});
export const responseEReportingRequest1278 = z.object({
	id: z.string().min(1),
	status: z.string().nullish(),
	sourceObjectId: z.string().nullish(),
	sourceObjectNumber: z.string().nullish(),
	sourceObjectType: responseSourceObjectType1272.nullish(),
	paymentId: z.string().nullish(),
	paymentNumber: z.string().nullish(),
	refundId: z.string().nullish(),
	refundNumber: z.string().nullish(),
	parentObjectId: z.string().nullish(),
	parentObjectNumber: z.string().nullish(),
	parentObjectType: responseSourceObjectType1272.nullish(),
	reportingScheme: z.string().nullish(),
	mandateId: z.string().nullish(),
	triggeredBy: z.string().nullish(),
	mode: z.string().nullish(),
	countryId: z.string().nullish(),
	serviceProviderId: z.string().nullish(),
	serviceProviderType: z.string().nullish(),
	transactionId: z.string().nullish(),
	businessStatus: z.string().nullish(),
	authorityStatus: z.string().nullish(),
	userRequestedAction: z.string().nullish(),
	snapshotFileId: z.string().nullish(),
	fileId: z.string().nullish(),
	errorCode: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedDate: z.string().nullish(),
	templateId: z.string().nullish(),
});
export const responseLifecycleStatusUpdate1279 = z.object({
	id: z.string().min(1),
	status: responseStatus1270.nullish(),
	requestedStatus: z.string().nullish(),
	createdOn: z.string().nullish(),
	sourceObjectId: z.string().nullish(),
	sourceObjectType: z
		.literal(['INVOICE', 'CREDIT_MEMO', 'DEBIT_MEMO'])
		.nullish(),
});
export const responseReconcileEcomplianceResult1280 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	eReportingRequest: responseEReportingRequest1278.nullish(),
	lifecycleStatusUpdate: responseLifecycleStatusUpdate1279.nullish(),
});
export const args294 = z.strictObject({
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
	body: inputReconcileEcomplianceBody1277,
});
export const responseTemplatesItem1281 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	ereportingSupplierId: z.string().nullish(),
	sourceObjectType: responseSourceObjectType1272.nullish(),
	businessCategory: z
		.literal(['B2B', 'B2B_CROSS_BORDER', 'B2C', 'B2G', 'ANY'])
		.nullish(),
	status: z.literal(['DRAFT', 'ACTIVE', 'INACTIVE']).nullish(),
});
export const responseGetEreportingTemplatesResult1282 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	templates: z.array(responseTemplatesItem1281).nullish(),
});
export const args295 = z.strictObject({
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
});
export const inputCreateEreportingTemplateBody1283 = z.strictObject({
	name: z.string().min(1).max(100),
	ereportingSupplierId: z.string().min(1),
	sourceObjectType: responseSourceObjectType1272,
	businessCategory: z.literal(['B2B', 'B2B_CROSS_BORDER', 'B2C', 'B2G', 'ANY']),
	status: z.literal(['DRAFT', 'ACTIVE', 'INACTIVE']),
	content: z.string().min(1),
});
export const responseCreateEreportingTemplateResult1284 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	id: z.string().min(1),
	name: z.string().nullish(),
	ereportingSupplierId: z.string().nullish(),
	sourceObjectType: responseSourceObjectType1272.nullish(),
	businessCategory: z
		.literal(['B2B', 'B2B_CROSS_BORDER', 'B2C', 'B2G', 'ANY'])
		.nullish(),
	status: z.literal(['DRAFT', 'ACTIVE', 'INACTIVE']).nullish(),
	content: z.string().nullish(),
	templateNumber: z.string().nullish(),
	createdOn: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
export const args296 = z.strictObject({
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
	body: inputCreateEreportingTemplateBody1283,
});
export const args297 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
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
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputUpdateEreportingTemplateBody1285 = z.strictObject({
	name: z.string().max(100).optional(),
	ereportingSupplierId: z.string().optional(),
	sourceObjectType: responseSourceObjectType1272.optional(),
	businessCategory: z
		.literal(['B2B', 'B2B_CROSS_BORDER', 'B2C', 'B2G', 'ANY'])
		.optional(),
	status: z.literal(['DRAFT', 'ACTIVE', 'INACTIVE']).optional(),
	content: z.string().optional(),
});
export const args299 = z.strictObject({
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
	key: z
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
	body: inputUpdateEreportingTemplateBody1285,
});
export const responseListEreportingBusinessRegionsResult1286 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	id: z.string().min(1),
	country: z.string().nullish(),
	state: z.string().nullish(),
	city: z.string().nullish(),
	postalCode: z.string().nullish(),
	addressLine1: z.string().nullish(),
	addressLine2: z.string().nullish(),
	businessName: z.string().nullish(),
	businessNumber: z.string().nullish(),
	businessNumberSchemeId: z.string().nullish(),
	tradeName: z.string().nullish(),
	endpointId: z.string().nullish(),
	endpointSchemeId: z.string().nullish(),
	taxRegisterNumber: z.string().nullish(),
	contactName: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	engineId: z.string().nullish(),
	reportingScheme: z
		.literal(['GENERIC_EREPORTING', 'SII', 'TICKETBAI'])
		.nullish(),
	mode: z.literal(['INDIVIDUAL', 'BATCH']).nullish(),
	natureKey: z.string().nullish(),
	invoiceEnabled: z.boolean().nullish(),
	creditMemoEnabled: z.boolean().nullish(),
	debitMemoEnabled: z.boolean().nullish(),
	paymentEnabled: z.boolean().nullish(),
	refundEnabled: z.boolean().nullish(),
	creditMemoApplicationEnabled: z.boolean().nullish(),
	invoicePostedTriggerEnabled: z.boolean().nullish(),
	cmPostedTriggerEnabled: z.boolean().nullish(),
	dmPostedTriggerEnabled: z.boolean().nullish(),
	paymentAppliedTriggerEnabled: z.boolean().nullish(),
	refundAppliedTriggerEnabled: z.boolean().nullish(),
	creditMemoApplicationTriggerEnabled: z.boolean().nullish(),
	einvoiceSuccessTriggerEnabled: z.boolean().nullish(),
	invoiceFilters: z.array(z.record(z.string(), z.json())).nullish(),
	creditMemoFilters: z.array(z.record(z.string(), z.json())).nullish(),
	debitMemoFilters: z.array(z.record(z.string(), z.json())).nullish(),
	paymentFilters: z.array(z.record(z.string(), z.json())).nullish(),
	refundFilters: z.array(z.record(z.string(), z.json())).nullish(),
	creditMemoApplicationFilters: z
		.array(z.record(z.string(), z.json()))
		.nullish(),
	b2bFileFormat: z.string().nullish(),
	b2cFileFormat: z.string().nullish(),
	b2gFileFormat: z.string().nullish(),
	responseMapping: z.record(z.string(), z.json()).nullish(),
});
export const inputCreateEreportingBusinessRegionBody1287 = z.strictObject({
	country: z.string(),
	reportingScheme: z.literal(['GENERIC_EREPORTING', 'SII', 'TICKETBAI']),
	engineId: z.string().min(1).max(50),
	businessName: z.string().min(1).max(255),
	state: z.string().max(40).optional(),
	city: z.string().max(40).optional(),
	postalCode: z.string().max(20).optional(),
	addressLine1: z.string().max(255).optional(),
	addressLine2: z.string().max(255).optional(),
	businessNumber: z.string().max(50).optional(),
	businessNumberSchemeId: z.string().max(20).optional(),
	tradeName: z.string().max(100).optional(),
	endpointId: z.string().max(50).optional(),
	endpointSchemeId: z.string().max(20).optional(),
	taxRegisterNumber: z.string().max(50).optional(),
	contactName: z.string().max(255).optional(),
	phoneNumber: z.string().max(40).optional(),
	email: z.email().max(80).optional(),
	mode: z.literal(['INDIVIDUAL', 'BATCH']).optional(),
	natureKey: z.string().optional(),
	invoiceEnabled: z.boolean().optional(),
	creditMemoEnabled: z.boolean().optional(),
	debitMemoEnabled: z.boolean().optional(),
	paymentEnabled: z.boolean().optional(),
	refundEnabled: z.boolean().optional(),
	creditMemoApplicationEnabled: z.boolean().optional(),
	invoicePostedTriggerEnabled: z.boolean().optional(),
	cmPostedTriggerEnabled: z.boolean().optional(),
	dmPostedTriggerEnabled: z.boolean().optional(),
	paymentAppliedTriggerEnabled: z.boolean().optional(),
	refundAppliedTriggerEnabled: z.boolean().optional(),
	creditMemoApplicationTriggerEnabled: z.boolean().optional(),
	einvoiceSuccessTriggerEnabled: z.boolean().optional(),
	invoiceFilters: z.array(z.record(z.string(), z.json())).optional(),
	creditMemoFilters: z.array(z.record(z.string(), z.json())).optional(),
	debitMemoFilters: z.array(z.record(z.string(), z.json())).optional(),
	paymentFilters: z.array(z.record(z.string(), z.json())).optional(),
	refundFilters: z.array(z.record(z.string(), z.json())).optional(),
	creditMemoApplicationFilters: z
		.array(z.record(z.string(), z.json()))
		.optional(),
	b2bFileFormat: z.string().optional(),
	b2cFileFormat: z.string().optional(),
	b2gFileFormat: z.string().optional(),
	responseMapping: z.record(z.string(), z.json()).optional(),
});
export const responseRegionsItem1288 = z.object({
	id: z.string().min(1),
	country: z.string().nullish(),
	state: z.string().nullish(),
	city: z.string().nullish(),
	postalCode: z.string().nullish(),
	addressLine1: z.string().nullish(),
	addressLine2: z.string().nullish(),
	businessName: z.string().nullish(),
	businessNumber: z.string().nullish(),
	businessNumberSchemeId: z.string().nullish(),
	tradeName: z.string().nullish(),
	endpointId: z.string().nullish(),
	endpointSchemeId: z.string().nullish(),
	taxRegisterNumber: z.string().nullish(),
	contactName: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	engineId: z.string().nullish(),
	reportingScheme: z
		.literal(['GENERIC_EREPORTING', 'SII', 'TICKETBAI'])
		.nullish(),
	mode: z.literal(['INDIVIDUAL', 'BATCH']).nullish(),
	natureKey: z.string().nullish(),
	invoiceEnabled: z.boolean().nullish(),
	creditMemoEnabled: z.boolean().nullish(),
	debitMemoEnabled: z.boolean().nullish(),
	paymentEnabled: z.boolean().nullish(),
	refundEnabled: z.boolean().nullish(),
	creditMemoApplicationEnabled: z.boolean().nullish(),
	invoicePostedTriggerEnabled: z.boolean().nullish(),
	cmPostedTriggerEnabled: z.boolean().nullish(),
	dmPostedTriggerEnabled: z.boolean().nullish(),
	paymentAppliedTriggerEnabled: z.boolean().nullish(),
	refundAppliedTriggerEnabled: z.boolean().nullish(),
	creditMemoApplicationTriggerEnabled: z.boolean().nullish(),
	einvoiceSuccessTriggerEnabled: z.boolean().nullish(),
	invoiceFilters: z.array(z.record(z.string(), z.json())).nullish(),
	creditMemoFilters: z.array(z.record(z.string(), z.json())).nullish(),
	debitMemoFilters: z.array(z.record(z.string(), z.json())).nullish(),
	paymentFilters: z.array(z.record(z.string(), z.json())).nullish(),
	refundFilters: z.array(z.record(z.string(), z.json())).nullish(),
	creditMemoApplicationFilters: z
		.array(z.record(z.string(), z.json()))
		.nullish(),
	b2bFileFormat: z.string().nullish(),
	b2cFileFormat: z.string().nullish(),
	b2gFileFormat: z.string().nullish(),
	responseMapping: z.record(z.string(), z.json()).nullish(),
});
export const responseCreateEreportingBusinessRegionResult1289 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	regions: z.array(responseRegionsItem1288).nullish(),
});
export const args301 = z.strictObject({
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
	body: inputCreateEreportingBusinessRegionBody1287,
});
export const inputUpdateEreportingBusinessRegionBody1290 = z.strictObject({
	country: z.string().optional(),
	engineId: z.string().max(50).optional(),
	state: z.string().max(40).optional(),
	city: z.string().max(40).optional(),
	postalCode: z.string().max(20).optional(),
	addressLine1: z.string().max(255).optional(),
	addressLine2: z.string().max(255).optional(),
	businessName: z.string().max(255).optional(),
	businessNumber: z.string().max(50).optional(),
	businessNumberSchemeId: z.string().max(20).optional(),
	tradeName: z.string().max(100).optional(),
	endpointId: z.string().max(50).optional(),
	endpointSchemeId: z.string().max(20).optional(),
	taxRegisterNumber: z.string().max(50).optional(),
	contactName: z.string().max(255).optional(),
	phoneNumber: z.string().max(40).optional(),
	email: z.email().max(80).optional(),
	mode: z.literal(['INDIVIDUAL', 'BATCH']).optional(),
	natureKey: z.string().optional(),
	invoiceEnabled: z.boolean().optional(),
	creditMemoEnabled: z.boolean().optional(),
	debitMemoEnabled: z.boolean().optional(),
	paymentEnabled: z.boolean().optional(),
	refundEnabled: z.boolean().optional(),
	creditMemoApplicationEnabled: z.boolean().optional(),
	invoicePostedTriggerEnabled: z.boolean().optional(),
	cmPostedTriggerEnabled: z.boolean().optional(),
	dmPostedTriggerEnabled: z.boolean().optional(),
	paymentAppliedTriggerEnabled: z.boolean().optional(),
	refundAppliedTriggerEnabled: z.boolean().optional(),
	creditMemoApplicationTriggerEnabled: z.boolean().optional(),
	einvoiceSuccessTriggerEnabled: z.boolean().optional(),
	invoiceFilters: z.array(z.record(z.string(), z.json())).optional(),
	creditMemoFilters: z.array(z.record(z.string(), z.json())).optional(),
	debitMemoFilters: z.array(z.record(z.string(), z.json())).optional(),
	paymentFilters: z.array(z.record(z.string(), z.json())).optional(),
	refundFilters: z.array(z.record(z.string(), z.json())).optional(),
	creditMemoApplicationFilters: z
		.array(z.record(z.string(), z.json()))
		.optional(),
	b2bFileFormat: z.string().optional(),
	b2cFileFormat: z.string().optional(),
	b2gFileFormat: z.string().optional(),
	responseMapping: z.record(z.string(), z.json()).optional(),
});
export const args304 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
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
	'Zuora-Org-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateEreportingBusinessRegionBody1290,
});
export const responseGetEreportingRequestsResult1291 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	requests: z.array(responseEReportingRequest1278).nullish(),
	page: z.int().nullish(),
	pageSize: z.int().nullish(),
	total: z.int().nullish(),
});
export const args305 = z.strictObject({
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
	sourceObjectId: z.string().optional(),
	sourceObjectType: responseSourceObjectType1272.optional(),
	status: z.string().optional(),
	page: z.int().min(1).optional(),
	pageSize: z.int().min(1).max(100).optional(),
});
export const inputTriggerEcomplianceRequestBody1292 = z.strictObject({
	complianceType: z.literal(['EReporting', 'EInvoiceBusinessLifecycle']),
	sourceObjectKey: z.string(),
	sourceObjectType: responseSourceObjectType1272,
	supplierId: z.string().optional(),
	templateId: z.string().optional(),
	inputParameters: z.record(z.string(), z.json()).optional(),
	action: z.literal(['SUBMIT', 'CANCEL']).optional(),
});
export const args307 = z.strictObject({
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
	body: inputTriggerEcomplianceRequestBody1292,
});
export const inputRegenerateEcomplianceRequestBody1293 = z.strictObject({
	complianceType: z.literal(['EReporting', 'EInvoiceBusinessLifecycle']),
	requestId: z.string(),
});
export const args308 = z.strictObject({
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
	body: inputRegenerateEcomplianceRequestBody1293,
});
export const inputScheduleItemsItem1294 = z.strictObject({
	amount: z.number().optional(),
	name: z.string().max(100).optional(),
	percentage: z.number().max(100).optional(),
	runDate: z.iso.date().optional(),
	targetDateForAdditionalSubscriptions: z.iso.date().optional(),
});
export const inputSpecificSubscriptionsItem1295 = z.strictObject({
	chargeNumbers: z.string().optional(),
	orderKey: z.string().optional(),
	subscriptionKey: z.string().optional(),
});
export const inputPostCreateInvoiceScheduleBody1296 = z.strictObject({
	accountKey: z.string().optional(),
	additionalSubscriptionsToBill: z.array(z.string()).optional(),
	invoiceSeparately: z.boolean().optional(),
	notes: z.string().max(255).optional(),
	orders: z.array(z.string()).optional(),
	scheduleItems: z.array(inputScheduleItemsItem1294).optional(),
	specificSubscriptions: z.array(inputSpecificSubscriptionsItem1295).optional(),
});
export const responseScheduleItemsItem1297 = z.object({
	actualAmount: z.string().nullish(),
	amount: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	id: z.string().min(1),
	invoiceId: z.string().nullish(),
	name: z.string().nullish(),
	percentage: z.json().nullish(),
	runDate: z.string().nullish(),
	status: z.literal(['Pending', 'Executing', 'Processed']).nullish(),
	targetDateForAdditionalSubscriptions: z.string().nullish(),
	organizationLabel: z.string().nullish(),
});
export const responseSpecificSubscriptionsItem1298 = z
	.object({
		chargeNumbers: z.string().nullish(),
		orderKey: z.string().nullish(),
		subscriptionKey: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStatus1299 = z.literal([
	'Pending',
	'PartiallyProcessed',
	'Paused',
	'FullyProcessed',
]);
export const responsePostCreateInvoiceScheduleResult1300 = z.object({
	accountId: z.string().nullish(),
	actualAmount: z.number().nullish(),
	additionalSubscriptionsToBill: z.array(z.string()).nullish(),
	billedAmount: z.number().nullish(),
	currency: z.string().nullish(),
	id: z.string().min(1),
	invoiceSeparately: z.boolean().nullish(),
	nextRunDate: z.string().nullish(),
	notes: z.string().nullish(),
	number: z.string().nullish(),
	orders: z.array(z.string()).nullish(),
	scheduleItems: z.array(responseScheduleItemsItem1297).nullish(),
	specificSubscriptions: z
		.array(responseSpecificSubscriptionsItem1298)
		.nullish(),
	status: responseStatus1299.nullish(),
	totalAmount: z.number().nullish(),
	unbilledAmount: z.number().nullish(),
	organizationLabel: z.string().nullish(),
});
export const args309 = z.strictObject({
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
	body: inputPostCreateInvoiceScheduleBody1296,
});
export const args310 = z.strictObject({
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
	scheduleKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args311 = z.strictObject({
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
	scheduleKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputScheduleItemsItem1301 = z.strictObject({
	amount: z.string().optional(),
	id: z.string().optional(),
	name: z.string().max(100).optional(),
	percentage: z.json().optional(),
	runDate: z.iso.date().optional(),
	targetDateForAdditionalSubscriptions: z.iso.date().optional(),
});
export const inputPutUpdateInvoiceScheduleBody1302 = z.strictObject({
	additionalSubscriptionsToBill: z.array(z.string()).optional(),
	invoiceSeparately: z.boolean().optional(),
	nextRunDate: z.iso.date().optional(),
	notes: z.string().max(255).optional(),
	orders: z.array(z.string()).optional(),
	scheduleItems: z.array(inputScheduleItemsItem1301).optional(),
	specificSubscriptions: z.array(inputSpecificSubscriptionsItem1295).optional(),
});
export const args312 = z.strictObject({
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
	scheduleKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateInvoiceScheduleBody1302,
});
