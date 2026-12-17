// Generated from https://developer.zuora.com/yaml/apis/zuora-openapi-full-compact.yaml
import { z } from 'zod';
import {
	inputGatewayOptions299,
	inputMandateInfo298,
	responseOrganizationLabelsItem4,
} from './schemas-1';
import { inputPaymentMethod321, responseType353 } from './schemas-2';
import {
	inputCustomRatesItem1051,
	inputFinanceInformation1120,
	inputMethodType1159,
	inputSpecificSubscriptionsItem1295,
	inputStatus1111,
	responseFinanceInformation1161,
	responseGatewayState1162,
} from './schemas-4';
export const responseBillRunFiltersItem1303 = z
	.object({
		accountId: z.string().nullish(),
		filterType: z
			.literal(['Account', 'Subscription', 'InvoiceSchedule'])
			.nullish(),
		subscriptionId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStatus1304 = z.literal([
	'Pending',
	'Processing',
	'Completed',
	'Error',
	'Canceled',
	'Posted',
	'PostInProgress',
	'CancelInProgress',
	'RemoveInProgress',
	'Paused',
]);
export const responsePostExecuteInvoiceScheduleResult1305 = z.object({
	autoEmail: z.boolean().nullish(),
	autoPost: z.boolean().nullish(),
	autoRenewal: z.boolean().nullish(),
	batches: z.array(z.string()).nullish(),
	billCycleDay: z.string().nullish(),
	billRunFilters: z.array(responseBillRunFiltersItem1303).nullish(),
	billRunNumber: z.string().nullish(),
	chargeTypeToExclude: z
		.array(z.literal(['OneTime', 'Recurring', 'Usage']))
		.nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	id: z.string().min(1),
	invoiceDate: z.string().nullish(),
	invoiceDateOffset: z.int().nullish(),
	noEmailForZeroAmountInvoice: z.boolean().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	scheduledExecutionTime: z.string().nullish(),
	status: responseStatus1304.nullish(),
	targetDate: z.string().nullish(),
	targetDateOffset: z.int().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args313 = z.strictObject({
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
	scheduleKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ scheduleItemId: z.string().optional() }),
});
export const inputDetachChargesFromInvoiceScheduleBody1306 = z.strictObject({
	specificSubscriptions: z.array(inputSpecificSubscriptionsItem1295).optional(),
});
export const args316 = z.strictObject({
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
	body: inputDetachChargesFromInvoiceScheduleBody1306,
});
export const inputObjectPosttaxationItemBody1307 = z.strictObject({
	AccountingCode: z.string().optional(),
	ExemptAmount: z.number().optional(),
	InvoiceItemId: z.string(),
	Jurisdiction: z.string(),
	LocationCode: z.string().optional(),
	Name: z.string(),
	TaxAmount: z.number(),
	TaxCode: z.string().optional(),
	TaxCodeDescription: z.string().optional(),
	TaxDate: z.iso.date(),
	TaxRate: z.number(),
	TaxRateDescription: z.string().optional(),
	TaxRateType: z.string(),
});
export const args318 = z.strictObject({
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
	body: inputObjectPosttaxationItemBody1307,
});
export const responseFinanceInformation1308 = z
	.object({
		onAccountAccountingCode: z.string().nullable().nullish(),
		onAccountAccountingCodeType: z.string().nullable().nullish(),
		salesTaxPayableAccountingCode: z.string().nullish(),
		salesTaxPayableAccountingCodeType: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetTaxationItemResult1309 = z.object({
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	exemptAmount: z.number().nullish(),
	financeInformation: responseFinanceInformation1308.nullish(),
	id: z.string().min(1),
	jurisdiction: z.string().nullable().nullish(),
	locationCode: z.string().nullable().nullish(),
	memoItemId: z.string().nullable().nullish(),
	name: z.string().nullish(),
	sourceTaxItemId: z.string().nullable().nullish(),
	success: z.boolean(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullable().nullish(),
	taxCodeDescription: z.string().nullable().nullish(),
	taxDate: z.string().nullish(),
	taxRate: z.number().nullish(),
	taxRateDescription: z.string().nullable().nullish(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const inputPutTaxationItemBody1310 = z.strictObject({
	applicableTaxUnRounded: z.number().optional(),
	country: z.string().optional(),
	exemptAmount: z.number().optional(),
	financeInformation: inputFinanceInformation1120.optional(),
	jurisdiction: z.string().optional(),
	locationCode: z.string().optional(),
	name: z.string().optional(),
	taxAmount: z.number().optional(),
	taxCode: z.string().optional(),
	taxCodeDescription: z.string().optional(),
	taxDate: z.iso.date().optional(),
	taxRate: z.number().optional(),
	taxRateDescription: z.string().optional(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).optional(),
});
export const args321 = z.strictObject({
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
	body: inputPutTaxationItemBody1310,
});
export const responseCreditMemo1311 = z
	.object({ prefix: z.string().nullish(), startNumber: z.int().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSequenceSetsItem1312 = z.object({
	creditMemo: responseCreditMemo1311.nullish(),
	debitMemo: responseCreditMemo1311.nullish(),
	id: z.string().min(1),
	invoice: responseCreditMemo1311.nullish(),
	name: z.string().nullish(),
	payment: responseCreditMemo1311.nullish(),
	refund: responseCreditMemo1311.nullish(),
	sequenceSetNumber: z.string().nullish(),
});
export const responseGetSequenceSetsResult1313 = z.object({
	sequenceSets: z.array(responseSequenceSetsItem1312).nullish(),
	success: z.boolean(),
});
export const args322 = z.strictObject({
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
	pageSize: z.int().optional(),
	page: z.int().min(1).optional(),
	name: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputCreditMemo1314 = z.strictObject({
	prefix: z.string().optional(),
	startNumber: z.int().optional(),
});
export const inputSequenceSetsItem1315 = z.strictObject({
	creditMemo: inputCreditMemo1314,
	debitMemo: inputCreditMemo1314,
	invoice: inputCreditMemo1314,
	name: z.string(),
	sequenceSetNumber: z.string().optional(),
	payment: inputCreditMemo1314.optional(),
	refund: inputCreditMemo1314.optional(),
});
export const inputPostSequenceSetsBody1316 = z.strictObject({
	sequenceSets: z.array(inputSequenceSetsItem1315).optional(),
});
export const args323 = z.strictObject({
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
	body: inputPostSequenceSetsBody1316,
});
export const inputPutSequenceSetBody1317 = z.strictObject({
	creditMemo: inputCreditMemo1314.optional(),
	debitMemo: inputCreditMemo1314.optional(),
	invoice: inputCreditMemo1314.optional(),
	name: z.string().optional(),
	payment: inputCreditMemo1314.optional(),
	refund: inputCreditMemo1314.optional(),
});
export const args326 = z.strictObject({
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
	body: inputPutSequenceSetBody1317.optional(),
});
export const inputPostBillingPreviewBody1318 = z.strictObject({
	accountId: z.string().max(255).optional(),
	accountNumber: z.string().optional(),
	assumeRenewal: z.string().optional(),
	chargeTypeToExclude: z.string().optional(),
	includingDraftItems: z.boolean().optional(),
	includingEvergreenSubscription: z.boolean().optional(),
	targetDate: z.iso.date(),
});
export const responseCreditMemoItemsItem1319 = z.object({
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	appliedToItemId: z.string().nullable().nullish(),
	chargeDate: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	chargeType: z.string().nullish(),
	comment: z.string().nullish(),
	id: z.string().min(1),
	numberOfDeliveries: z.number().nullish(),
	processingType: z.string().nullish(),
	quantity: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	skuName: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	unitOfMeasure: z.string().nullish(),
});
export const responseInvoiceItemsItem1320 = z.object({
	appliedToItemId: z.string().nullable().nullish(),
	chargeAmount: z.string().nullish(),
	chargeDate: z.string().nullish(),
	chargeDescription: z.string().nullish(),
	chargeId: z.string().nullish(),
	chargeName: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	chargeType: z.string().nullish(),
	id: z.string().min(1),
	numberOfDeliveries: z.number().nullish(),
	processingType: z.string().nullish(),
	productName: z.string().nullish(),
	quantity: z.string().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionName: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	taxAmount: z.string().nullish(),
	unitOfMeasure: z.string().nullish(),
});
export const responsePostBillingPreviewResult1321 = z.object({
	accountId: z.string().nullish(),
	creditMemoItems: z.array(responseCreditMemoItemsItem1319).nullish(),
	invoiceItems: z.array(responseInvoiceItemsItem1320).nullish(),
	success: z.boolean(),
});
export const args327 = z.strictObject({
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
	body: inputPostBillingPreviewBody1318,
});
export const inputPostTransactionInvoicePaymentBody1322 = z.strictObject({
	accountKey: z.string(),
	documentDate: z.iso.date().optional(),
	invoiceId: z.string().optional(),
	paymentGateway: z.string().optional(),
	targetDate: z.iso.date().optional(),
	paymentMethodId: z.string().optional(),
});
export const responseCreditMemosItem1323 = z.object({
	id: z.string().min(1),
	totalAmount: z.number().nullish(),
	memoNumber: z.string().nullish(),
});
export const responseInvoicesItem1324 = z
	.object({
		invoiceAmount: z.string().nullish(),
		invoiceId: z.string().nullish(),
		invoiceNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePostTransactionInvoicePaymentResult1325 = z.object({
	amountCollected: z.number().nullish(),
	creditMemos: z.array(responseCreditMemosItem1323).nullish(),
	invoices: z.array(responseInvoicesItem1324).nullish(),
	paymentId: z.string().nullish(),
	success: z.boolean(),
});
export const args328 = z.strictObject({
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
	body: inputPostTransactionInvoicePaymentBody1322,
});
export const responseObjectType1326 = z.literal([
	'Invoice',
	'CreditMemo',
	'DebitMemo',
	'SummaryStatementRun',
]);
export const responseGetOperationJobResult1327 = z.object({
	id: z.string().min(1),
	objectId: z.string().nullish(),
	objectType: responseObjectType1326.nullish(),
	operationType: z.literal(['Delete', 'Reverse']).nullish(),
	status: z.literal(['Pending', 'Processing', 'Failed', 'Completed']).nullish(),
	success: z.boolean(),
});
export const inputDocumentsItem1328 = z.strictObject({
	docType: z.literal(['Invoice', 'CreditMemo', 'DebitMemo']).optional(),
	objectIds: z.array(z.string()).optional(),
});
export const inputCreateBulkPdftoZipgenerationBody1329 = z.strictObject({
	documents: z.array(inputDocumentsItem1328),
	fileName: z.string().max(32),
	name: z.string().max(32).optional(),
	indexFileFormat: z.literal(['JSON', 'CSV']),
	generateMissingPDF: z.boolean().optional(),
	ignoreArchivedFiles: z.boolean().optional(),
	persistIndexFile: z.boolean().optional(),
});
export const responseSkippedDocumentsItem1330 = z
	.object({
		docType: z.literal(['Invoice', 'CreditMemo', 'DebitMemo']).nullish(),
		objectIds: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreateBulkPdftoZipgenerationResult1331 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	jobId: z.string().nullish(),
	invalidIds: z.json().nullish(),
	skippedDocuments: z.array(responseSkippedDocumentsItem1330).nullish(),
});
export const args330 = z.strictObject({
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
	body: inputCreateBulkPdftoZipgenerationBody1329,
});
export const responseStatus1332 = z.literal([
	'Submitted',
	'Executing',
	'Completed',
	'Error',
	'Aborted',
	'Cancelled',
]);
export const responseStepStatus1333 = z.literal([
	'JobCreated',
	'TasksCreated',
	'GenerateMissPDF',
	'PdfToZip',
	'PostProcessing',
]);
export const responseGetBulkPdftoZipgenerationResult1334 = z.object({
	jobId: z.string().nullish(),
	jobName: z.string().nullish(),
	status: responseStatus1332.nullish(),
	stepStatus: responseStepStatus1333.nullish(),
	fileUrls: z.array(z.string()).nullish(),
	failedDocuments: z.array(responseSkippedDocumentsItem1330).nullish(),
	createdOn: z.string().nullish(),
	createdBy: z.string().nullish(),
	success: z.boolean(),
});
export const args331 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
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
export const inputOperator1335 = z
	.literal(['eq', 'neq', 'gt', 'lt', 'gte', 'lte', 'lk', 'in', 'nl', 'nnl'])
	.nullable();
export const inputConditionsItem1336 = z.strictObject({
	conditions: z.array(z.json()).optional(),
	field: z.string().nullable().optional(),
	operator: inputOperator1335.optional(),
	relation: z.literal(['and', 'or']).nullable().optional(),
	value: z.string().nullable().optional(),
});
export const inputConditionsItem1337 = z.strictObject({
	conditions: z.array(inputConditionsItem1336).optional(),
	field: z.string().nullable().optional(),
	operator: inputOperator1335.optional(),
	relation: z.literal(['and', 'or']).nullable().optional(),
	value: z.string().nullable().optional(),
});
export const inputConditionsItem1338 = z.strictObject({
	conditions: z.array(inputConditionsItem1337).optional(),
	field: z.string().nullable().optional(),
	operator: inputOperator1335.optional(),
	relation: z.literal(['and', 'or']).nullable().optional(),
	value: z.string().nullable().optional(),
});
export const inputCondition1339 = z.strictObject({
	conditions: z.array(inputConditionsItem1338).optional(),
	field: z.string().nullable().optional(),
	operator: inputOperator1335.optional(),
	relation: z.literal(['and', 'or']).nullable().optional(),
	value: z.string().nullable().optional(),
});
export const inputBillRunFiltersItem1340 = z.strictObject({
	accountId: z.string(),
	filterType: z.literal(['Account', 'Subscription', 'FilterCondition']),
	condition: inputCondition1339.optional(),
	objectType: z
		.literal(['Account', 'Subscription', 'RatePlanCharge'])
		.optional(),
	subscriptionId: z.string().optional(),
});
export const inputOrganizationLabelsItem1341 = z.strictObject({
	organizationId: z.string().optional(),
	organizationName: z.string().optional(),
});
export const inputSchedule1342 = z.strictObject({
	repeatFrom: z.iso.date(),
	repeatTo: z.iso.date().optional(),
	repeatType: z.literal(['None', 'Daily', 'Weekly', 'Monthly']),
	runTime: z.int(),
	weeklyOnDay: z
		.array(z.literal(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']))
		.optional(),
	monthlyOnEndOfMonth: z.boolean().optional(),
});
export const inputPostCreateBillRunBody1343 = z.strictObject({
	autoEmail: z.boolean().optional(),
	autoPost: z.boolean().optional(),
	autoRenewal: z.boolean().optional(),
	batches: z.array(z.string()).optional(),
	billCycleDay: z.string().optional(),
	billRunFilters: z.array(inputBillRunFiltersItem1340).optional(),
	billRunType: z.string().optional(),
	chargeTypeToExclude: z
		.array(z.literal(['OneTime', 'Recurring', 'Usage']))
		.optional(),
	includeSubscriptions: z.boolean().optional(),
	includeOrderLineItems: z.boolean().optional(),
	invoiceDate: z.iso.date().optional(),
	invoiceDateMonthOffset: z.int().optional(),
	invoiceDateDayOfMonth: z.int().min(1).max(31).optional(),
	name: z.string().optional(),
	noEmailForZeroAmountInvoice: z.boolean().optional(),
	organizationLabels: z.array(inputOrganizationLabelsItem1341).optional(),
	schedule: inputSchedule1342.optional(),
	targetDate: z.iso.date().optional(),
	targetDateMonthOffset: z.int().optional(),
	targetDateDayOfMonth: z.int().min(1).max(31).optional(),
});
export const responseFilterType1344 = z.literal([
	'Account',
	'Subscription',
	'InvoiceSchedule',
	'FilterCondition',
]);
export const responseConditionsItem1345 = z
	.object({
		conditions: z.array(z.json()).nullish(),
		field: z.string().nullable().nullish(),
		operator: inputOperator1335.nullish(),
		relation: z.literal(['and', 'or']).nullable().nullish(),
		value: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem1346 = z
	.object({
		conditions: z.array(responseConditionsItem1345).nullish(),
		field: z.string().nullable().nullish(),
		operator: inputOperator1335.nullish(),
		relation: z.literal(['and', 'or']).nullable().nullish(),
		value: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem1347 = z
	.object({
		conditions: z.array(responseConditionsItem1346).nullish(),
		field: z.string().nullable().nullish(),
		operator: inputOperator1335.nullish(),
		relation: z.literal(['and', 'or']).nullable().nullish(),
		value: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCondition1348 = z
	.object({
		conditions: z.array(responseConditionsItem1347).nullish(),
		field: z.string().nullable().nullish(),
		operator: inputOperator1335.nullish(),
		relation: z.literal(['and', 'or']).nullable().nullish(),
		value: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBillRunFiltersItem1349 = z
	.object({
		accountId: z.string().nullable().nullish(),
		filterType: responseFilterType1344.nullish(),
		condition: responseCondition1348.nullish(),
		objectType: z
			.literal(['Account', 'Subscription', 'RatePlanCharge'])
			.nullish(),
		subscriptionId: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSchedule1350 = z
	.object({
		repeatFrom: z.string().nullish(),
		repeatTo: z.string().nullish(),
		repeatType: z.literal(['None', 'Daily', 'Weekly', 'Monthly']).nullish(),
		runTime: z.int().nullish(),
		weeklyOnDay: z
			.array(z.literal(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']))
			.nullish(),
		monthlyOnEndOfMonth: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
export const responsePostCreateBillRunResult1351 = z.object({
	autoEmail: z.boolean().nullish(),
	autoPost: z.boolean().nullish(),
	autoRenewal: z.boolean().nullish(),
	batches: z.array(z.string()).nullish(),
	billCycleDay: z.string().nullish(),
	billRunFilters: z.array(responseBillRunFiltersItem1349).nullish(),
	billRunNumber: z.string().nullish(),
	chargeTypeToExclude: z
		.array(z.literal(['OneTime', 'Recurring', 'Usage']))
		.nullable()
		.nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	includeSubscriptions: z.boolean().nullish(),
	includeOrderLineItems: z.boolean().nullish(),
	id: z.string().min(1),
	invoiceDate: z.string().nullish(),
	invoiceDateOffset: z.int().nullable().nullish(),
	invoiceDateMonthOffset: z.int().nullable().nullish(),
	invoiceDateDayOfMonth: z.int().nullable().nullish(),
	name: z.string().nullable().nullish(),
	noEmailForZeroAmountInvoice: z.boolean().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	schedule: responseSchedule1350.nullish(),
	scheduledExecutionTime: z.string().nullable().nullish(),
	status: responseStatus1304.nullish(),
	success: z.boolean(),
	targetDate: z.string().nullish(),
	targetDateOffset: z.int().nullable().nullish(),
	targetDateMonthOffset: z.int().nullable().nullish(),
	targetDateDayOfMonth: z.int().nullable().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args332 = z.strictObject({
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
	body: inputPostCreateBillRunBody1343,
});
export const args333 = z.strictObject({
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
	billRunId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseConditionsItem1352 = z
	.object({
		conditions: z.json().nullish(),
		field: z.json().nullish(),
		operator: z.json().nullish(),
		relation: z.json().nullish(),
		value: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem1353 = z
	.object({
		conditions: z.array(responseConditionsItem1352).nullish(),
		field: z.string().nullable().nullish(),
		operator: inputOperator1335.nullish(),
		relation: z.literal(['and', 'or']).nullable().nullish(),
		value: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseConditionsItem1354 = z
	.object({
		conditions: z.array(responseConditionsItem1353).nullish(),
		field: z.string().nullable().nullish(),
		operator: inputOperator1335.nullish(),
		relation: z.literal(['and', 'or']).nullable().nullish(),
		value: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCondition1355 = z
	.object({
		conditions: z.array(responseConditionsItem1354).nullish(),
		field: z.string().nullable().nullish(),
		operator: inputOperator1335.nullish(),
		relation: z.literal(['and', 'or']).nullable().nullish(),
		value: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseBillRunFiltersItem1356 = z
	.object({
		accountId: z.string().nullable().nullish(),
		filterType: responseFilterType1344.nullish(),
		condition: responseCondition1355.nullish(),
		objectType: z
			.literal(['Account', 'Subscription', 'RatePlanCharge'])
			.nullish(),
		subscriptionId: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseNextRun1357 = z.object({
	autoEmail: z.boolean().nullish(),
	autoPost: z.boolean().nullish(),
	autoRenewal: z.boolean().nullish(),
	batches: z.array(z.string()).nullish(),
	billCycleDay: z.string().nullish(),
	billRunFilters: z.array(responseBillRunFiltersItem1356).nullish(),
	billRunNumber: z.string().nullish(),
	chargeTypeToExclude: z
		.array(z.literal(['OneTime', 'Recurring', 'Usage']))
		.nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	id: z.string().min(1),
	invoiceDate: z.string().nullish(),
	invoiceDateOffset: z.int().nullish(),
	noEmailForZeroAmountInvoice: z.boolean().nullish(),
	schedule: responseSchedule1350.nullish(),
	scheduledExecutionTime: z.string().nullish(),
	status: responseStatus1304.nullish(),
	targetDate: z.string().nullish(),
	targetDateOffset: z.int().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responsePutCancelBillRunResult1358 = z.object({
	autoEmail: z.boolean().nullish(),
	autoPost: z.boolean().nullish(),
	autoRenewal: z.boolean().nullish(),
	batches: z.array(z.string()).nullish(),
	billCycleDay: z.string().nullish(),
	billRunFilters: z.array(responseBillRunFiltersItem1349).nullish(),
	billRunNumber: z.string().nullish(),
	chargeTypeToExclude: z
		.array(z.literal(['OneTime', 'Recurring', 'Usage']))
		.nullable()
		.nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	includeSubscriptions: z.boolean().nullish(),
	includeOrderLineItems: z.boolean().nullish(),
	id: z.string().min(1),
	invoiceDate: z.string().nullish(),
	invoiceDateOffset: z.int().nullable().nullish(),
	invoiceDateMonthOffset: z.int().nullable().nullish(),
	invoiceDateDayOfMonth: z.int().nullable().nullish(),
	name: z.string().nullable().nullish(),
	noEmailForZeroAmountInvoice: z.boolean().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	schedule: responseSchedule1350.nullish(),
	scheduledExecutionTime: z.string().nullable().nullish(),
	status: responseStatus1304.nullish(),
	success: z.boolean(),
	targetDate: z.string().nullish(),
	targetDateOffset: z.int().nullable().nullish(),
	targetDateMonthOffset: z.int().nullable().nullish(),
	targetDateDayOfMonth: z.int().nullable().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	nextRun: responseNextRun1357.nullish(),
});
export const args335 = z.strictObject({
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
	billRunId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ cancelOnce: z.boolean().optional() }),
});
export const args336 = z.strictObject({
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
	billRunId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ invoiceDate: z.iso.date() }),
});
export const args337 = z.strictObject({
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
	billRunKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ resend: z.boolean().optional() }),
});
export const inputFiltersItem1359 = z.strictObject({
	filterType: z.literal(['Account']),
	accountId: z.string(),
});
export const inputPostBillingPreviewRunBody1360 = z.strictObject({
	assumeRenewal: z.string().optional(),
	batches: z.string().max(1000).optional(),
	chargeTypeToExclude: z.string().optional(),
	includingDraftItems: z.boolean().optional(),
	includingEvergreenSubscription: z.boolean().optional(),
	organizationLabels: z.array(inputOrganizationLabelsItem1341).optional(),
	storageOption: z.literal(['Csv', 'Database']).optional(),
	storeDifference: z.boolean().optional(),
	comparedBillingPreviewRunId: z.string().optional(),
	targetDate: z.iso.date(),
	filters: z.array(inputFiltersItem1359).max(1).optional(),
});
export const responsePostBillingPreviewRunResult1361 = z.object({
	billingPreviewRunId: z.string().nullish(),
	success: z.boolean(),
});
export const args338 = z.strictObject({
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
	body: inputPostBillingPreviewRunBody1360,
});
export const responseGetBillingPreviewRunResult1362 = z.object({
	assumeRenewal: z.string().nullish(),
	batches: z.string().nullish(),
	chargeTypeToExclude: z.string().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	endDate: z.string().nullish(),
	includingDraftItems: z.boolean().nullish(),
	includingEvergreenSubscription: z.boolean().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	resultFileUrl: z.string().nullish(),
	runNumber: z.string().nullish(),
	startDate: z.string().nullish(),
	status: z.string().nullish(),
	storageOption: z.literal(['Csv', 'Database']).nullish(),
	succeededAccounts: z.int().nullish(),
	success: z.boolean(),
	targetDate: z.string().nullish(),
	totalAccounts: z.int().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args339 = z.strictObject({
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
	billingPreviewRunId: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responsePostPaymentMethodsResult1363 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	id: z.string().min(1),
});
export const args340 = z.strictObject({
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
	body: inputPaymentMethod321,
});
export const inputCardHolderInfo1364 = z.strictObject({
	addressLine1: z.string().max(255).optional(),
	addressLine2: z.string().max(255).optional(),
	cardHolderName: z.string().max(50).optional(),
	city: z.string().max(40).optional(),
	country: z.string().optional(),
	email: z.string().max(80).optional(),
	phone: z.string().max(40).optional(),
	state: z.string().optional(),
	zipCode: z.string().max(20).optional(),
});
export const inputPostPaymentMethodsDecryptionBody1365 = z.strictObject({
	accountID: z.string().optional(),
	cardHolderInfo: inputCardHolderInfo1364.optional(),
	integrationType: z.string(),
	invoiceId: z.string().optional(),
	merchantID: z.string(),
	mitConsentAgreementSrc: z.literal(['External']).optional(),
	mitProfileAction: z.literal(['Activate', 'Persist']).optional(),
	mitProfileType: z.literal(['Recurring', 'Unscheduled']).optional(),
	paymentGateway: z.string().optional(),
	paymentToken: z.record(z.string(), z.json()),
	processPayment: z.boolean().optional(),
});
export const responsePostPaymentMethodsDecryptionResult1366 = z.object({
	amount: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	success: z.boolean(),
});
export const args341 = z.strictObject({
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
	body: inputPostPaymentMethodsDecryptionBody1365,
});
export const args342 = z.strictObject({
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
	'payment-method-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseAccountHolderInfo1367 = z
	.object({
		accountHolderName: z.string().nullish(),
		addressLine1: z.string().nullish(),
		addressLine2: z.string().nullish(),
		city: z.string().nullish(),
		country: z.string().nullish(),
		phone: z.string().nullish(),
		state: z.string().nullish(),
		zipCode: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseMandateInfo1368 = z
	.object({
		existingMandateStatus: z.literal(['Yes', 'No']).nullish(),
		mandateCreationDate: z.string().nullish(),
		mandateId: z.string().nullish(),
		mandateReason: z.string().nullish(),
		mandateReceivedStatus: z.literal(['Yes', 'No']).nullish(),
		mandateStatus: z.string().nullish(),
		mandateUpdateDate: z.string().nullish(),
		mitConsentAgreementRef: z.string().nullable().nullish(),
		mitConsentAgreementSrc: z.literal(['External']).nullable().nullish(),
		mitProfileAction: z.literal(['Activate', 'Persist']).nullable().nullish(),
		mitProfileAgreedOn: z.string().nullable().nullish(),
		mitProfileType: z.string().nullable().nullish(),
		mitTransactionId: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCardClass1369 = z.literal([
	'ChargeCard',
	'Credit',
	'Debit',
	'DeferredDebit',
	'Prepaid',
]);
export const responseCardBinInfo1370 = z
	.object({
		brand: z.string().nullish(),
		cardClass: responseCardClass1369.nullish(),
		productType: z
			.literal(['Commercial_or_Corporate_Card', 'Consumer_Card'])
			.nullish(),
		issuer: z.string().nullish(),
		issuingCountryCode: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetPaymentMethodResult1371 = z.object({
	accountHolderInfo: responseAccountHolderInfo1367.nullish(),
	accountVerificationService: z.string().nullish(),
	accountVerificationStatus: z
		.literal(['Active', 'Expired', 'Expiring', 'Inactive'])
		.nullish(),
	bankIdentificationNumber: z.string().nullish(),
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	creditCardType: z.string().nullish(),
	deviceSessionId: z.string().nullable().nullish(),
	existingMandate: z.literal(['Yes', 'No']).nullable().nullish(),
	id: z.string().min(1),
	ipAddress: z.string().nullable().nullish(),
	isDefault: z.boolean().nullish(),
	lastFailedSaleTransactionDate: z.string().nullable().nullish(),
	lastTransaction: z.string().nullish(),
	lastTransactionTime: z.string().nullish(),
	mandateInfo: responseMandateInfo1368.nullish(),
	maxConsecutivePaymentFailures: z.int().nullable().nullish(),
	numConsecutiveFailures: z.int().nullish(),
	paymentRetryWindow: z.int().nullable().nullish(),
	secondTokenId: z.string().nullish(),
	status: z.literal(['Active', 'Closed', 'Scrubbed']).nullish(),
	totalNumberOfErrorPayments: z.int().nullish(),
	totalNumberOfProcessedPayments: z.int().nullish(),
	type: responseType353.nullish(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
	useDefaultRetryRule: z.boolean().nullish(),
	cardBinInfo: responseCardBinInfo1370.nullish(),
	IBAN: z.string().nullish(),
	accountNumber: z.string().nullish(),
	bankCode: z.string().nullish(),
	bankTransferType: z.string().nullish(),
	branchCode: z.string().nullish(),
	businessIdentificationCode: z.string().nullish(),
	identityNumber: z.string().nullish(),
	bankABACode: z.string().nullish(),
	bankAccountName: z.string().nullish(),
	bankAccountType: z
		.literal(['BusinessChecking', 'Checking', 'Saving'])
		.nullish(),
	bankName: z.string().nullish(),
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
export const inputAccountHolderInfo1372 = z.strictObject({
	addressLine1: z.string().optional(),
	addressLine2: z.string().optional(),
	city: z.string().optional(),
	country: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
	state: z.string().optional(),
	zipCode: z.string().optional(),
});
export const inputPutPaymentMethodBody1373 = z.strictObject({
	accountHolderInfo: inputAccountHolderInfo1372.optional(),
	accountKey: z.string().optional(),
	authGateway: z.string().optional(),
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	ipAddress: z.string().optional(),
	mandateInfo: inputMandateInfo298.optional(),
	processingOptions: z
		.strictObject({ checkDuplicated: z.boolean().optional() })
		.optional(),
	maxConsecutivePaymentFailures: z.int().min(1).max(100).nullable().optional(),
	paymentRetryWindow: z.int().min(1).max(1000).nullable().optional(),
	useDefaultRetryRule: z.boolean().optional(),
	expirationMonth: z.int().optional(),
	expirationYear: z.int().optional(),
	securityCode: z.string().optional(),
});
export const args344 = z.strictObject({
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
	'payment-method-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutPaymentMethodBody1373,
});
export const inputPutVerifyPaymentMethodsBody1374 = z.strictObject({
	currencyCode: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	paymentGatewayName: z.string().optional(),
	securityCode: z.string().optional(),
});
export const responsePutVerifyPaymentMethodsResult1375 = z.object({
	paymentMethodId: z.string().nullish(),
	success: z.boolean(),
});
export const args345 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'payment-method-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutVerifyPaymentMethodsBody1374,
});
export const responseGetBankAccountBalanceResult1376 = z.object({
	success: z.boolean(),
	currency: z.string().nullish(),
	availableBalance: z.number().nullish(),
	currentBalance: z.number().nullish(),
});
export const args347 = z.strictObject({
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
	'payment-method-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputAddGatewayProfileDataBody1377 = z.strictObject({
	authGateway: z.string(),
	networkTransactionId: z.string(),
});
export const args348 = z.strictObject({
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
	'payment-method-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'profile-number': z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputAddGatewayProfileDataBody1377,
});
export const responseDomainsItem1378 = z.object({
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	domainIdentifier: z.string().nullish(),
	domainName: z.string().nullish(),
	domainVerified: z.boolean().nullish(),
	id: z.string().min(1),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
	walletType: z.string().nullish(),
});
export const responseGetWalletDomainsResult1379 = z.object({
	domains: z.array(responseDomainsItem1378).nullish(),
	success: z.boolean(),
});
export const args349 = z.strictObject({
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
	domainName: z.string().optional(),
	walletType: z.literal(['ApplePay', 'GooglePay']),
});
export const inputRegisterWalletDomainBody1380 = z.strictObject({
	domainName: z.string(),
	walletType: z.literal(['ApplePay', 'GooglePay']),
});
export const responseRegisterWalletDomainResult1381 = z.object({
	domainName: z.string().nullish(),
	domainVerified: z.boolean().nullish(),
	id: z.string().min(1),
	domainIdentifier: z.string().nullish(),
	walletType: z.string().nullish(),
	success: z.boolean(),
});
export const args350 = z.strictObject({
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
	body: inputRegisterWalletDomainBody1380,
});
export const args351 = z.strictObject({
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
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseBankTransferType1382 = z.literal([
	'AutomatischIncasso',
	'LastschriftDE',
	'LastschriftAT',
	'DemandeDePrelevement',
	'DirectDebitUK',
	'Domicil',
	'LastschriftCH',
	'RID',
	'OrdenDeDomiciliacion',
	'Autogiro',
	'Betalingsservice',
]);
export const responseType1383 = z.literal([
	'ACH',
	'ApplePay',
	'BankTransfer',
	'Cash',
	'Check',
	'CreditCard',
	'CreditCardReferenceTransaction',
	'DebitCard',
	'Other',
	'PayPal',
	'WireTransfer',
]);
export const responseObjectGetpaymentMethodSnapshotResult1384 = z
	.object({
		AccountId: z.string().nullish(),
		AchAbaCode: z.string().nullish(),
		AchAccountName: z.string().nullish(),
		AchAccountNumberMask: z.string().nullish(),
		AchAccountType: z
			.literal(['BusinessChecking', 'Checking', 'Saving'])
			.nullish(),
		AchBankName: z.string().nullish(),
		BankBranchCode: z.string().nullish(),
		BankCheckDigit: z.string().nullish(),
		BankCity: z.string().nullish(),
		BankCode: z.string().nullish(),
		BankIdentificationNumber: z.string().nullish(),
		BankName: z.string().nullish(),
		BankPostalCode: z.string().nullish(),
		BankStreetName: z.string().nullish(),
		BankStreetNumber: z.string().nullish(),
		BankTransferAccountName: z.string().nullish(),
		BankTransferAccountNumberMask: z.string().nullish(),
		BankTransferAccountType: z.string().nullish(),
		BankTransferType: responseBankTransferType1382.nullish(),
		BusinessIdentificationCode: z.string().nullish(),
		City: z.string().nullish(),
		CompanyName: z.string().nullish(),
		Country: z.string().nullish(),
		CreditCardAddress1: z.string().nullish(),
		CreditCardAddress2: z.string().nullish(),
		CreditCardCity: z.string().nullish(),
		CreditCardCountry: z.string().nullish(),
		CreditCardExpirationMonth: z.int().nullish(),
		CreditCardExpirationYear: z.int().nullish(),
		CreditCardHolderName: z.string().nullish(),
		CreditCardMaskNumber: z.string().nullish(),
		CreditCardPostalCode: z.string().nullish(),
		CreditCardState: z.string().nullish(),
		CreditCardType: z
			.literal(['AmericanExpress', 'Discover', 'MasterCard', 'Visa'])
			.nullish(),
		DeviceSessionId: z.string().nullish(),
		ExistingMandate: z.literal(['Yes', 'No']).nullish(),
		FirstName: z.string().nullish(),
		IBAN: z.string().nullish(),
		IPAddress: z.string().nullish(),
		Id: z.string().nullish(),
		IdentityNumber: z.string().nullish(),
		IsCompany: z.boolean().nullish(),
		LastFailedSaleTransactionDate: z.string().nullish(),
		LastName: z.string().nullish(),
		LastTransactionDateTime: z.string().nullish(),
		LastTransactionStatus: z.string().nullish(),
		MandateCreationDate: z.string().nullish(),
		MandateID: z.string().nullish(),
		MandateReceived: z.string().nullish(),
		MandateUpdateDate: z.string().nullish(),
		MaxConsecutivePaymentFailures: z.int().nullish(),
		Name: z.string().nullish(),
		NumConsecutiveFailures: z.int().nullish(),
		PaymentMethodId: z.string().nullish(),
		PaymentMethodStatus: z.literal(['Active', 'Closed']).nullish(),
		PaymentRetryWindow: z.int().nullish(),
		PaypalBaid: z.string().nullish(),
		PaypalEmail: z.string().nullish(),
		PaypalPreapprovalKey: z.string().nullish(),
		PaypalType: z.literal(['ExpressCheckout', 'AdaptivePayments']).nullish(),
		Phone: z.string().nullish(),
		PostalCode: z.string().nullish(),
		SecondTokenId: z.string().nullish(),
		State: z.string().nullish(),
		StreetName: z.string().nullish(),
		StreetNumber: z.string().nullish(),
		TokenId: z.string().nullish(),
		TotalNumberOfErrorPayments: z.int().nullish(),
		TotalNumberOfProcessedPayments: z.int().nullish(),
		Type: responseType1383.nullish(),
		UseDefaultRetryRule: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseObjectGetpaymentMethodTransactionLogResult1385 = z
	.object({
		Gateway: z.string().nullish(),
		GatewayReasonCode: z.string().nullish(),
		GatewayReasonCodeDescription: z.string().nullish(),
		GatewayTransactionType: z.string().nullish(),
		Id: z.string().nullish(),
		PaymentMethodId: z.string().nullish(),
		PaymentMethodType: z.string().nullish(),
		RequestString: z.string().nullish(),
		ResponseString: z.string().nullish(),
		TransactionDate: z.string().nullish(),
		TransactionId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUpdaters1386 = z.object({
	daysToUpdateBeforeBcd: z.int().nullish(),
	id: z.string().min(1),
	isActive: z.boolean().nullish(),
	isDefault: z.boolean().nullish(),
	isTest: z.string().nullish(),
	processAssociatedGwOnly: z.boolean().nullish(),
	processAutopayDefaultPmOnly: z.boolean().nullish(),
	processMastercard: z.boolean().nullish(),
	processVisa: z.boolean().nullish(),
	updaterGatewayType: z.string().nullish(),
	updaterName: z.string().nullish(),
});
export const responseGetPaymentMethodUpdaterInstancesResult1387 = z.object({
	success: z.boolean(),
	updaters: responseUpdaters1386.nullish(),
});
export const inputPostPaymentMethodUpdaterBatchBody1388 = z.strictObject({
	billingCycleDay: z.int(),
	updaterAccountId: z.string(),
});
export const args355 = z.strictObject({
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
	body: inputPostPaymentMethodUpdaterBatchBody1388,
});
export const inputFieldsItem1389 = z.strictObject({
	checksum: z.boolean().optional(),
	defaultValue: z.string().max(255).nullable().optional(),
	editable: z.boolean().optional(),
	index: z.int().optional(),
	label: z.string().max(30).optional(),
	maxLength: z.int().optional(),
	minLength: z.int().optional(),
	name: z.string().max(30).optional(),
	representer: z.boolean().optional(),
	required: z.boolean().optional(),
	type: z
		.literal(['string', 'date', 'datetime', 'number', 'boolean'])
		.optional(),
	visible: z.boolean().optional(),
});
export const inputPostCreateDraftOpenPaymentMethodTypeBody1390 = z.strictObject(
	{
		entityId: z.string().optional(),
		fields: z.array(inputFieldsItem1389),
		internalName: z.string().max(19),
		isSupportAsyncPayment: z.boolean().optional(),
		label: z.string().max(40),
		methodReferenceIdField: z.string(),
		subTypeField: z.string().optional(),
		tenantId: z.string(),
		userReferenceIdField: z.string().optional(),
	},
);
export const responsePostCreateDraftOpenPaymentMethodTypeResult1391 = z
	.object({
		paymentMethodType: z.string().nullish(),
		publishDate: z.string().nullish(),
		revision: z.int().nullish(),
		status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args356 = z.strictObject({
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
	body: inputPostCreateDraftOpenPaymentMethodTypeBody1390,
});
export const responseFieldsItem1392 = z
	.object({
		checksum: z.boolean().nullish(),
		defaultValue: z.string().nullable().nullish(),
		editable: z.boolean().nullish(),
		index: z.int().nullish(),
		label: z.string().nullish(),
		maxLength: z.int().nullish(),
		minLength: z.int().nullish(),
		name: z.string().nullish(),
		representer: z.boolean().nullish(),
		required: z.boolean().nullish(),
		type: z
			.literal(['string', 'date', 'datetime', 'number', 'boolean'])
			.nullish(),
		visible: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePutPublishOpenPaymentMethodTypeResult1393 = z
	.object({
		entityId: z.string().nullish(),
		fields: z.array(responseFieldsItem1392).nullish(),
		internalName: z.string().nullish(),
		label: z.string().nullish(),
		methodReferenceIdField: z.string().nullish(),
		revision: z.int().nullish(),
		status: z.string().nullish(),
		subTypeField: z.string().nullish(),
		tenantId: z.string().nullish(),
		userReferenceIdField: z.string().nullish(),
		version: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args357 = z.strictObject({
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
	paymentMethodTypeName: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args358 = z.strictObject({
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
	paymentMethodTypeName: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPostCreateDraftOpenPaymentMethodTypeBody1390,
});
export const args359 = z.strictObject({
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
	paymentMethodTypeName: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	revisionNumber: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputMitTransactionSource1394 = z.literal([
	'C_Unscheduled',
	'M_Recurring',
	'M_Unscheduled',
	'M_MOTO',
]);
export const inputPostCreateAuthorizationBody1395 = z.strictObject({
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	amount: z.number(),
	currency: z.string().min(3).max(3).optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	gatewayOrderId: z.string(),
	mitTransactionSource: inputMitTransactionSource1394.optional(),
	paymentGatewayId: z.string().optional(),
	softDescriptor: z.string().optional(),
	softDescriptorPhone: z.string().optional(),
});
export const responsePaymentGatewayResponse1396 = z
	.object({
		additionalInfo: z.record(z.string(), z.json()).nullish(),
		gatewayResponseCode: z.string().nullish(),
		gatewayResponseMessage: z.string().nullish(),
		gatewayType: z.string().nullish(),
		gatewayVersion: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePostCreateAuthorizationResult1397 = z.object({
	currency: z.string().nullish(),
	gatewayOrderId: z.string().nullish(),
	paymentGatewayResponse: responsePaymentGatewayResponse1396.nullish(),
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	resultCode: z.string().nullish(),
	resultMessage: z.string().nullish(),
	success: z.boolean(),
	transactionId: z.string().nullish(),
});
export const args361 = z.strictObject({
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
	'payment-method-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostCreateAuthorizationBody1395,
});
export const inputPostCancelAuthorizationBody1398 = z.strictObject({
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	gatewayOrderId: z.string(),
	paymentGatewayId: z.string().nullable().optional(),
	transactionId: z.string(),
});
export const responsePostCancelAuthorizationResult1399 = z.object({
	gatewayOrderId: z.string().nullish(),
	resultCode: z.string().nullish(),
	resultMessage: z.string().nullish(),
	success: z.boolean(),
	transactionId: z.string().nullish(),
});
export const args362 = z.strictObject({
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
	'payment-method-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostCancelAuthorizationBody1398,
});
export const responsePaymentgatewaysItem1400 = z.object({
	id: z.string().min(1),
	isActive: z.boolean().nullish(),
	isDefault: z.boolean().nullish(),
	name: z.string().nullish(),
	number: z.string().nullable().nullish(),
	type: z.string().nullish(),
});
export const responseGetPaymentgatewaysResult1401 = z.object({
	paymentgateways: z.array(responsePaymentgatewaysItem1400).nullish(),
	success: z.boolean(),
});
export const inputTriggerPreDebitNotificationBody1402 = z.strictObject({
	invoiceKey: z.string(),
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
});
export const responseTriggerPreDebitNotificationResult1403 = z.object({
	success: z.boolean(),
	invoiceId: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	gatewayId: z.string().nullish(),
	gatewayType: z.string().nullish(),
	gatewayVersion: z.string().nullish(),
	notificationReferenceId: z.string().nullish(),
	secondNotificationReferenceId: z.string().nullable().nullish(),
	thirdNotificationReferenceId: z.string().nullable().nullish(),
	extraParameters: z.string().nullable().nullish(),
});
export const args364 = z.strictObject({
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
	body: inputTriggerPreDebitNotificationBody1402,
});
export const inputPostReversePaymentBody1404 = z.strictObject({
	amount: z.number(),
	gatewayReconciliationReason: z.string().optional(),
	gatewayReconciliationStatus: z.string().optional(),
	gatewayResponse: z.string().optional(),
	gatewayResponseCode: z.string().optional(),
	payoutId: z.string().optional(),
	referenceId: z.string().max(100).optional(),
	secondReferenceId: z.string().max(100).optional(),
	settledOn: z.string().optional(),
});
export const responseFinanceInformation1405 = z
	.object({
		bankAccountAccountingCode: z.string().nullable().nullish(),
		bankAccountAccountingCodeType: z.string().nullable().nullish(),
		transferredToAccounting: z
			.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
			.nullish(),
		unappliedPaymentAccountingCode: z.string().nullish(),
		unappliedPaymentAccountingCodeType: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGatewayState1406 = z.literal([
	'Submitted',
	'NotSubmitted',
	'Settled',
	'FailedToSettle',
]);
export const responsePostReversePaymentResult1407 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	financeInformation: responseFinanceInformation1405.nullish(),
	gatewayId: z.string().nullable().nullish(),
	gatewayReconciliationReason: z.string().nullable().nullish(),
	gatewayReconciliationStatus: z.string().nullable().nullish(),
	gatewayResponse: z.string().nullable().nullish(),
	gatewayResponseCode: z.string().nullable().nullish(),
	gatewayState: responseGatewayState1406.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	methodType: inputMethodType1159.nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullable().nullish(),
	payoutId: z.string().nullable().nullish(),
	reasonCode: z.string().nullish(),
	referenceId: z.string().nullable().nullish(),
	refundDate: z.string().nullish(),
	refundTransactionTime: z.string().nullable().nullish(),
	secondRefundReferenceId: z.string().nullable().nullish(),
	settledOn: z.string().nullish(),
	softDescriptor: z.string().nullable().nullish(),
	softDescriptorPhone: z.string().nullable().nullish(),
	status: z.string().nullish(),
	submittedOn: z.string().nullable().nullish(),
	success: z.boolean(),
	type: z.literal(['External', 'Electronic']).nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args365 = z.strictObject({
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
	'payment-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostReversePaymentBody1404,
});
export const inputPostRejectPaymentBody1408 = z.strictObject({
	gatewayReconciliationReason: z.string().optional(),
	gatewayReconciliationStatus: z.string().optional(),
	gatewayResponse: z.string().optional(),
	gatewayResponseCode: z.string().optional(),
	referenceId: z.string().max(100).optional(),
	secondReferenceId: z.string().max(100).optional(),
	settledOn: z.string().optional(),
});
export const args366 = z.strictObject({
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
	'payment-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostRejectPaymentBody1408,
});
export const inputPostSettlePaymentBody1409 = z.strictObject({
	gatewayReconciliationReason: z.string().optional(),
	gatewayReconciliationStatus: z.string().optional(),
	payoutId: z.string().optional(),
	settledOn: z.string().optional(),
});
export const responsePostSettlePaymentResult1410 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	amount: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	authTransactionId: z.string().nullable().nullish(),
	bankIdentificationNumber: z.string().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditBalanceAmount: z.number().nullish(),
	currency: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	paymentGatewayNumber: z.string().nullable().nullish(),
	financeInformation: responseFinanceInformation1405.nullish(),
	gatewayId: z.string().nullish(),
	gatewayOrderId: z.string().nullable().nullish(),
	gatewayReconciliationReason: z.string().nullish(),
	gatewayReconciliationStatus: z.string().nullable().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	gatewayState: responseGatewayState1406.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullish(),
	payoutId: z.string().nullable().nullish(),
	referenceId: z.string().nullish(),
	refundAmount: z.number().nullish(),
	secondPaymentReferenceId: z.string().nullable().nullish(),
	settledOn: z.string().nullish(),
	softDescriptor: z.string().nullable().nullish(),
	softDescriptorPhone: z.string().nullable().nullish(),
	status: z.string().nullish(),
	submittedOn: z.string().nullish(),
	success: z.boolean(),
	type: z.literal(['External', 'Electronic']).nullish(),
	unappliedAmount: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args367 = z.strictObject({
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
	'payment-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostSettlePaymentBody1409,
});
export const inputPostReconcileRefundBody1411 = z.strictObject({
	action: z.literal(['settle', 'reject']).optional(),
	actionDate: z.string().optional(),
	gatewayReconciliationReason: z.string().optional(),
	gatewayReconciliationStatus: z.string().optional(),
	payoutId: z.string().optional(),
});
export const responsePostReconcileRefundResult1412 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	financeInformation: responseFinanceInformation1405.nullish(),
	gatewayId: z.string().nullish(),
	gatewayReconciliationReason: z.string().nullable().nullish(),
	gatewayReconciliationStatus: z.string().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	gatewayState: z.literal(['Settled', 'FailedToSettle']).nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	methodType: inputMethodType1159.nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentMethodId: z.string().nullable().nullish(),
	paymentMethodSnapshotId: z.string().nullish(),
	payoutId: z.string().nullable().nullish(),
	reasonCode: z.string().nullish(),
	referenceId: z.string().nullish(),
	refundDate: z.string().nullish(),
	refundTransactionTime: z.string().nullish(),
	secondRefundReferenceId: z.string().nullable().nullish(),
	settledOn: z.string().nullish(),
	softDescriptor: z.string().nullable().nullish(),
	softDescriptorPhone: z.string().nullable().nullish(),
	status: z.string().nullish(),
	submittedOn: z.string().nullish(),
	success: z.boolean(),
	type: z.literal(['External', 'Electronic']).nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args368 = z.strictObject({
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
	'refund-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostReconcileRefundBody1411,
});
export const inputStatus1413 = z.literal([
	'Draft',
	'Processing',
	'Processed',
	'Error',
	'Canceled',
	'Posted',
]);
export const responseDetail1414 = z
	.object({ key: z.string().nullish(), value: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePaymentOptionItem1415 = z
	.object({ detail: responseDetail1414.nullish(), type: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePaymentsItem1416 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	amount: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	authTransactionId: z.string().nullable().nullish(),
	bankIdentificationNumber: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditBalanceAmount: z.number().nullish(),
	currency: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	financeInformation: responseFinanceInformation1161.nullish(),
	gatewayId: z.string().nullable().nullish(),
	gatewayOrderId: z.string().nullable().nullish(),
	gatewayReconciliationReason: z.string().nullable().nullish(),
	gatewayReconciliationStatus: z.string().nullable().nullish(),
	gatewayResponse: z.string().nullable().nullish(),
	gatewayResponseCode: z.string().nullable().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentGatewayNumber: z.string().nullable().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullable().nullish(),
	paymentOption: z.array(responsePaymentOptionItem1415).nullish(),
	paymentScheduleKey: z.string().nullish(),
	payoutId: z.string().nullable().nullish(),
	prepayment: z.boolean().nullish(),
	referenceId: z.string().nullable().nullish(),
	refundAmount: z.number().nullish(),
	secondPaymentReferenceId: z.string().nullable().nullish(),
	settledOn: z.string().nullable().nullish(),
	softDescriptor: z.string().nullable().nullish(),
	softDescriptorPhone: z.string().nullable().nullish(),
	standalone: z.boolean().nullish(),
	status: inputStatus1413.nullish(),
	submittedOn: z.string().nullable().nullish(),
	type: z.literal(['External', 'Electronic']).nullish(),
	unappliedAmount: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Origin__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
	Transaction__NS: z.string().nullish(),
});
export const responseGetRetrieveAllPaymentsResult1417 = z.object({
	nextPage: z.string().nullish(),
	payments: z.array(responsePaymentsItem1416).nullish(),
	success: z.boolean(),
});
export const args369 = z.strictObject({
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
	amount: z.number().optional(),
	appliedAmount: z.number().optional(),
	createdById: z.string().optional(),
	createdDate: z.iso.datetime({ offset: true }).optional(),
	creditBalanceAmount: z.number().optional(),
	currency: z.string().optional(),
	effectiveDate: z.iso.datetime({ offset: true }).optional(),
	number: z.string().optional(),
	refundAmount: z.number().optional(),
	status: inputStatus1413.optional(),
	type: z.literal(['External', 'Electronic']).optional(),
	unappliedAmount: z.number().optional(),
	updatedById: z.string().optional(),
	updatedDate: z.iso.datetime({ offset: true }).optional(),
	sort: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputItemsItem1418 = z.strictObject({
	amount: z.number(),
	debitMemoItemId: z.string().optional(),
	taxItemId: z.string().optional(),
});
export const inputDebitMemosItem1419 = z.strictObject({
	amount: z.number().optional(),
	debitMemoId: z.string().optional(),
	items: z.array(inputItemsItem1418).optional(),
});
export const inputFinanceInformation1420 = z.strictObject({
	bankAccountAccountingCode: z.string().max(100).optional(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.optional(),
	unappliedPaymentAccountingCode: z.string().max(100).optional(),
});
export const inputGatewayOptions1421 = z.strictObject({
	key: z.string().max(255).optional(),
	value: z.string().max(255).optional(),
});
export const inputItemsItem1422 = z.strictObject({
	amount: z.number(),
	invoiceItemId: z.string().optional(),
	taxItemId: z.string().optional(),
});
export const inputInvoicesItem1423 = z.strictObject({
	amount: z.number().optional(),
	invoiceId: z.string().optional(),
	items: z.array(inputItemsItem1422).optional(),
});
export const inputPaymentOptionItem1424 = z.strictObject({
	detail: inputGatewayOptions299.optional(),
	type: z.string().optional(),
});
export const inputPostCreatePaymentBody1425 = z.strictObject({
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	amount: z.number(),
	authTransactionId: z.string().max(50).optional(),
	comment: z.string().max(255).optional(),
	currency: z.string(),
	customRates: z.array(inputCustomRatesItem1051).max(2).optional(),
	debitMemos: z.array(inputDebitMemosItem1419).optional(),
	effectiveDate: z.iso.date().optional(),
	financeInformation: inputFinanceInformation1420.optional(),
	gatewayId: z.string().optional(),
	gatewayOptions: inputGatewayOptions1421.optional(),
	gatewayOrderId: z.string().max(50).optional(),
	invoices: z.array(inputInvoicesItem1423).optional(),
	mitTransactionSource: inputMitTransactionSource1394.optional(),
	paymentGatewayNumber: z.string().optional(),
	paymentMethodId: z.string().optional(),
	paymentMethodType: z.string().optional(),
	paymentOption: z.array(inputPaymentOptionItem1424).optional(),
	paymentScheduleKey: z.string().optional(),
	prepayment: z.boolean().optional(),
	referenceId: z.string().max(100).optional(),
	softDescriptor: z.string().max(35).optional(),
	softDescriptorPhone: z.string().max(20).optional(),
	standalone: z.boolean().optional(),
	type: z.literal(['External', 'Electronic']),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	Transaction__NS: z.string().max(255).optional(),
});
export const responseStatus1426 = z.literal([
	'Draft',
	'Processing',
	'Processed',
	'Error',
	'Canceled',
	'Posted',
	'Pending',
]);
export const responsePostCreatePaymentResult1427 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	amount: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	authTransactionId: z.string().nullable().nullish(),
	bankIdentificationNumber: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditBalanceAmount: z.number().nullish(),
	currency: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	financeInformation: responseFinanceInformation1161.nullish(),
	gatewayId: z.string().nullable().nullish(),
	gatewayOrderId: z.string().nullable().nullish(),
	gatewayReconciliationReason: z.string().nullable().nullish(),
	gatewayReconciliationStatus: z.string().nullable().nullish(),
	gatewayResponse: z.string().nullable().nullish(),
	gatewayResponseCode: z.string().nullable().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentGatewayNumber: z.string().nullable().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullable().nullish(),
	paymentOption: z.array(responsePaymentOptionItem1415).nullish(),
	paymentScheduleKey: z.string().nullish(),
	payoutId: z.string().nullable().nullish(),
	prepayment: z.boolean().nullish(),
	referenceId: z.string().nullable().nullish(),
	refundAmount: z.number().nullish(),
	secondPaymentReferenceId: z.string().nullable().nullish(),
	settledOn: z.string().nullable().nullish(),
	softDescriptor: z.string().nullable().nullish(),
	softDescriptorPhone: z.string().nullable().nullish(),
	standalone: z.boolean().nullish(),
	status: responseStatus1426.nullish(),
	submittedOn: z.string().nullable().nullish(),
	success: z.boolean(),
	type: z.literal(['External', 'Electronic']).nullish(),
	unappliedAmount: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Origin__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
	Transaction__NS: z.string().nullish(),
});
export const args370 = z.strictObject({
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
	body: inputPostCreatePaymentBody1425,
});
export const inputGatewayState1428 = z.literal([
	'NotSubmitted',
	'Submitted',
	'Settled',
	'FailedToSettle',
]);
export const inputPutUpdatePaymentBody1429 = z.strictObject({
	comment: z.string().max(255).optional(),
	financeInformation: inputFinanceInformation1420.optional(),
	gatewayState: inputGatewayState1428.optional(),
	paymentScheduleKey: z.string().optional(),
	referenceId: z.string().max(100).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	Transaction__NS: z.string().max(255).optional(),
});
export const responseFinanceInformation1430 = z
	.object({
		bankAccountAccountingCode: z.string().nullable().nullish(),
		bankAccountAccountingCodeType: z.string().nullable().nullish(),
		transferredToAccounting: z
			.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
			.nullish(),
		unappliedPaymentAccountingCode: z.string().nullable().nullish(),
		unappliedPaymentAccountingCodeType: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePutUpdatePaymentResult1431 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	amount: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	authTransactionId: z.string().nullable().nullish(),
	bankIdentificationNumber: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditBalanceAmount: z.number().nullish(),
	currency: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	financeInformation: responseFinanceInformation1430.nullish(),
	gatewayId: z.string().nullable().nullish(),
	gatewayOrderId: z.string().nullable().nullish(),
	gatewayReconciliationReason: z.string().nullable().nullish(),
	gatewayReconciliationStatus: z.string().nullable().nullish(),
	gatewayResponse: z.string().nullable().nullish(),
	gatewayResponseCode: z.string().nullable().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentGatewayNumber: z.string().nullable().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullable().nullish(),
	paymentScheduleKey: z.string().nullish(),
	payoutId: z.string().nullable().nullish(),
	prepayment: z.boolean().nullish(),
	referenceId: z.string().nullable().nullish(),
	refundAmount: z.number().nullish(),
	secondPaymentReferenceId: z.string().nullable().nullish(),
	settledOn: z.string().nullable().nullish(),
	softDescriptor: z.string().nullable().nullish(),
	softDescriptorPhone: z.string().nullable().nullish(),
	standalone: z.boolean().nullish(),
	status: inputStatus1413.nullish(),
	submittedOn: z.string().nullable().nullish(),
	success: z.boolean(),
	type: z.literal(['External', 'Electronic']).nullish(),
	unappliedAmount: z.number().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Origin__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
	Transaction__NS: z.string().nullish(),
});
export const args371 = z.strictObject({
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
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdatePaymentBody1429,
});
export const args372 = z.strictObject({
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
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputDebitMemosItem1432 = z.strictObject({
	amount: z.number(),
	debitMemoId: z.string().optional(),
	debitMemoNumber: z.string().optional(),
	items: z.array(inputItemsItem1418).optional(),
});
export const inputInvoicesItem1433 = z.strictObject({
	amount: z.number(),
	invoiceId: z.string().optional(),
	invoiceNumber: z.string().optional(),
	items: z.array(inputItemsItem1422).optional(),
});
export const inputPutApplyPaymentBody1434 = z.strictObject({
	debitMemos: z.array(inputDebitMemosItem1432).optional(),
	effectiveDate: z.iso.date().optional(),
	invoices: z.array(inputInvoicesItem1433).optional(),
});
export const args374 = z.strictObject({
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
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutApplyPaymentBody1434,
});
export const responsePartsItem1435 = z.object({
	amount: z.number().nullish(),
	billingDocumentOwnerId: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	debitMemoId: z.string().nullable().nullish(),
	id: z.string().min(1),
	invoiceId: z.string().nullable().nullish(),
	organizationLabel: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseGetPaymentPartsResult1436 = z.object({
	nextPage: z.string().nullish(),
	parts: z.array(responsePartsItem1435).nullish(),
	success: z.boolean(),
});
export const args376 = z.strictObject({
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
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetPaymentPartResult1437 = z.object({
	amount: z.number().nullish(),
	billingDocumentOwnerId: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	debitMemoId: z.string().nullish(),
	id: z.string().min(1),
	invoiceId: z.string().nullable().nullish(),
	organizationLabel: z.string().nullish(),
	success: z.boolean(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args377 = z.strictObject({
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
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseItemPartsItem1438 = z.object({
	amount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	debitMemoItemId: z.string().nullable().nullish(),
	id: z.string().min(1),
	invoiceItemId: z.string().nullable().nullish(),
	organizationLabel: z.string().nullish(),
	taxItemId: z.string().nullable().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseGetPaymentItemPartsResult1439 = z.object({
	itemParts: z.array(responseItemPartsItem1438).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args378 = z.strictObject({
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
	partid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetPaymentItemPartResult1440 = z.object({
	amount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	debitMemoItemId: z.string().nullish(),
	id: z.string().min(1),
	invoiceItemId: z.string().nullable().nullish(),
	organizationLabel: z.string().nullish(),
	success: z.boolean(),
	taxItemId: z.string().nullable().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args379 = z.strictObject({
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
	itempartid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPostRefundPaymentBody1441 = z.strictObject({
	comment: z.string().max(255).optional(),
	customRates: z.array(inputCustomRatesItem1051).max(2).optional(),
	financeInformation: inputFinanceInformation1420.optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	methodType: inputMethodType1159.optional(),
	reasonCode: z.string().optional(),
	referenceId: z.string().max(100).optional(),
	refundDate: z.iso.date().optional(),
	secondRefundReferenceId: z.string().max(100).optional(),
	softDescriptor: z.string().max(35).optional(),
	softDescriptorPhone: z.string().max(20).optional(),
	totalAmount: z.number(),
	type: z.literal(['External', 'Electronic']),
	refundTransactionType: z
		.literal(['Chargeback', 'PaymentReversal'])
		.optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	SynctoNetSuite__NS: z.string().max(255).optional(),
});
export const responsePostRefundPaymentResult1442 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	financeInformation: responseFinanceInformation1430.nullish(),
	gatewayId: z.string().nullish(),
	gatewayReconciliationReason: z.string().nullable().nullish(),
	gatewayReconciliationStatus: z.string().nullable().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	methodType: inputMethodType1159.nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentGatewayNumber: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullish(),
	payoutId: z.string().nullable().nullish(),
	reasonCode: z.string().nullable().nullish(),
	referenceId: z.string().nullable().nullish(),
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
export const args380 = z.strictObject({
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
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostRefundPaymentBody1441,
});
export const inputWriteOffOptions1443 = z.strictObject({
	comment: z.string().max(100).optional(),
	memoDate: z.iso.date().optional(),
	reasonCode: z.string().optional(),
	taxAutoCalculation: z.boolean().optional(),
});
export const inputPostRefundPaymentwithAutoUnapplyBody1444 = z.strictObject({
	comment: z.string().max(255).optional(),
	debitMemos: z.array(inputDebitMemosItem1432).optional(),
	financeInformation: inputFinanceInformation1420.optional(),
	gatewayOptions: inputGatewayOptions299.optional(),
	invoices: z.array(inputInvoicesItem1433).optional(),
	methodType: inputMethodType1159.optional(),
	reasonCode: z.string().optional(),
	referenceId: z.string().max(100).optional(),
	refundDate: z.iso.date().optional(),
	secondRefundReferenceId: z.string().max(100).optional(),
	softDescriptor: z.string().max(35).optional(),
	softDescriptorPhone: z.string().max(20).optional(),
	totalAmount: z.number().optional(),
	type: z.literal(['External', 'Electronic']),
	refundTransactionType: z
		.literal(['Chargeback', 'PaymentReversal'])
		.optional(),
	writeOff: z.boolean().optional(),
	writeOffOptions: inputWriteOffOptions1443.optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	SynctoNetSuite__NS: z.string().max(255).optional(),
});
export const responseTransactions1445 = z
	.object({
		appliedAmount: z.number().nullish(),
		creditMemoAmount: z.string().nullish(),
		creditMemoNumber: z.string().nullish(),
		creditMemoStatus: inputStatus1111.nullish(),
		invoiceNumber: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseWriteOffResults1446 = z
	.object({ transactions: responseTransactions1445.nullish() })
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
export const responsePostRefundPaymentwithAutoUnapplyResult1447 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	financeInformation: responseFinanceInformation1430.nullish(),
	gatewayId: z.string().nullish(),
	gatewayReconciliationReason: z.string().nullable().nullish(),
	gatewayReconciliationStatus: z.string().nullable().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	methodType: inputMethodType1159.nullish(),
	number: z.string().nullish(),
	paymentGatewayNumber: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullish(),
	payoutId: z.string().nullable().nullish(),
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
	writeOffResults: responseWriteOffResults1446.nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Origin__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
	SynctoNetSuite__NS: z.string().nullish(),
});
export const args381 = z.strictObject({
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
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostRefundPaymentwithAutoUnapplyBody1444,
});
export const inputPutTransferPaymentBody1448 = z.strictObject({
	accountId: z.string().optional(),
	effectiveDate: z.string().optional(),
});
export const args382 = z.strictObject({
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
	paymentKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutTransferPaymentBody1448,
});
export const responseObjectGetpaymentTransactionLogResult1449 = z
	.object({
		AVSResponseCode: z.string().nullish(),
		BatchId: z.string().nullish(),
		CVVResponseCode: z.string().nullish(),
		Gateway: z.string().nullish(),
		GatewayReasonCode: z.string().nullish(),
		GatewayReasonCodeDescription: z.string().nullish(),
		GatewayState: responseGatewayState1162.nullish(),
		GatewayTransactionType: z
			.literal(['Authorization', 'Sale', 'Void', 'Inquiry', 'VoidAuth'])
			.nullish(),
		Id: z.string().nullish(),
		PaymentId: z.string().nullish(),
		RequestString: z.string().nullish(),
		ResponseString: z.string().nullish(),
		TransactionDate: z.string().nullish(),
		TransactionId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputStatus1450 = z.literal([
	'Pending',
	'Processing',
	'Completed',
	'Error',
	'Canceled',
]);
export const responsePaymentRunsItem1451 = z.object({
	accountId: z.string().nullish(),
	applyCreditBalance: z.boolean().nullish(),
	autoApplyCreditMemo: z.boolean().nullish(),
	autoApplyUnappliedPayment: z.boolean().nullish(),
	batch: z.string().nullish(),
	billCycleDay: z.string().nullish(),
	billingRunId: z.string().nullish(),
	collectPayment: z.boolean().nullish(),
	completedOn: z.string().nullable().nullish(),
	consolidatedPayment: z.boolean().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	currency: z.string().nullish(),
	executedOn: z.string().nullable().nullish(),
	id: z.string().min(1),
	number: z.string().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	paymentGatewayId: z.string().nullable().nullish(),
	processPaymentWithClosedPM: z.boolean().nullish(),
	runDate: z.string().nullable().nullish(),
	status: inputStatus1450.nullish(),
	success: z.boolean(),
	targetDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	useCustomPaymentMethods: z.boolean().nullish(),
});
export const responseGetPaymentRunsResult1452 = z.object({
	nextPage: z.string().nullish(),
	paymentRuns: z.array(responsePaymentRunsItem1451).nullish(),
	success: z.boolean(),
});
export const args385 = z.strictObject({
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
	createdById: z.string().optional(),
	createdDate: z.iso.datetime({ offset: true }).optional(),
	status: inputStatus1450.optional(),
	targetDate: z.iso.date().optional(),
	updatedById: z.string().optional(),
	updatedDate: z.iso.datetime({ offset: true }).optional(),
	sort: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputDataItems1453 = z.strictObject({
	amount: z.number().optional(),
	documentItemId: z.string().optional(),
	taxItemId: z.string().optional(),
});
export const inputDataItem1454 = z.strictObject({
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	amount: z.number().optional(),
	comment: z.string().optional(),
	currency: z.string().optional(),
	dataItems: inputDataItems1453.optional(),
	documentId: z.string().optional(),
	documentNumber: z.string().optional(),
	documentType: z.literal(['Invoice', 'DebitMemo']).optional(),
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
	standalone: z.boolean().optional(),
});
export const inputPostPaymentRunBody1455 = z.strictObject({
	accountId: z.string().optional(),
	applyCreditBalance: z.boolean().optional(),
	autoApplyCreditMemo: z.boolean().optional(),
	autoApplyUnappliedPayment: z.boolean().optional(),
	batch: z.string().optional(),
	billCycleDay: z.string().optional(),
	billingRunId: z.uuid().optional(),
	collectPayment: z.boolean().optional(),
	consolidatedPayment: z.boolean().optional(),
	currency: z.string().optional(),
	data: z.array(inputDataItem1454).optional(),
	organizationLabels: z.array(inputOrganizationLabelsItem1341).optional(),
	paymentGatewayId: z.string().optional(),
	processPaymentWithClosedPM: z.boolean().optional(),
	runDate: z.string().optional(),
	targetDate: z.iso.date().optional(),
	useCustomPaymentMethods: z.boolean().optional(),
});
export const args386 = z.strictObject({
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
	body: inputPostPaymentRunBody1455,
});
export const args387 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	paymentRunKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args388 = z.strictObject({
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
	paymentRunKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutPaymentRunBody1456 = z.strictObject({
	accountId: z.uuid().optional(),
	applyCreditBalance: z.boolean().optional(),
	autoApplyCreditMemo: z.boolean().optional(),
	autoApplyUnappliedPayment: z.boolean().optional(),
	batch: z.string().optional(),
	billCycleDay: z.string().optional(),
	billingRunId: z.uuid().optional(),
	collectPayment: z.boolean().optional(),
	consolidatedPayment: z.boolean().optional(),
	currency: z.string().optional(),
	organizationLabels: z.array(inputOrganizationLabelsItem1341).optional(),
	paymentGatewayId: z.string().nullable().optional(),
	processPaymentWithClosedPM: z.boolean().optional(),
	runDate: z.string().optional(),
	targetDate: z.iso.date().optional(),
});
export const args389 = z.strictObject({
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
	paymentRunKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutPaymentRunBody1456,
});
export const responseType1457 = z.literal([
	'Payment',
	'CreditMemo',
	'UnappliedPayment',
	'CreditBalanceAdjustment',
]);
export const responseTransactionsItem1458 = z.object({
	amount: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	errorCode: z.string().nullish(),
	id: z.string().min(1),
	status: z.literal(['Processed', 'Processing', 'Error']).nullish(),
	type: responseType1457.nullish(),
});
export const responseDataItem1459 = z
	.object({
		accountId: z.string().nullish(),
		accountNumber: z.string().nullish(),
		amount: z.number().nullish(),
		amountCollected: z.number().nullish(),
		amountToCollect: z.number().nullish(),
		comment: z.string().nullable().nullish(),
		currency: z.string().nullish(),
		documentId: z.string().nullish(),
		documentNumber: z.string().nullish(),
		documentType: z.literal(['Invoice', 'DebitMemo']).nullish(),
		errorCode: z.string().nullish(),
		paymentGatewayId: z.string().nullable().nullish(),
		paymentMethodId: z.string().nullish(),
		result: z.literal(['Processed', 'Error']).nullish(),
		standalone: z.boolean().nullish(),
		transactions: z.array(responseTransactionsItem1458).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetPaymentRunDataResult1460 = z.object({
	data: z.array(responseDataItem1459).nullish(),
	success: z.boolean(),
});
export const responseTotalValuesItem1461 = z
	.object({
		totalValueOfCreditBalance: z.string().nullish(),
		totalValueOfCreditMemos: z.string().nullish(),
		totalValueOfDebitMemos: z.string().nullish(),
		totalValueOfErrors: z.string().nullish(),
		totalValueOfInvoices: z.string().nullish(),
		totalValueOfPayments: z.string().nullish(),
		totalValueOfReceivables: z.string().nullish(),
		totalValueOfUnappliedPayments: z.int().nullish(),
		totalValueOfUnprocessedDebitMemos: z.string().nullish(),
		totalValueOfUnprocessedInvoices: z.string().nullish(),
		totalValueOfUnprocessedReceivables: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetPaymentRunSummaryResult1462 = z.object({
	numberOfCreditBalanceAdjustments: z.int().nullish(),
	numberOfCreditMemos: z.int().nullish(),
	numberOfDebitMemos: z.int().nullish(),
	numberOfErrorInputData: z.int().nullish(),
	numberOfErrors: z.int().nullish(),
	numberOfInputData: z.int().nullish(),
	numberOfInvoices: z.int().nullish(),
	numberOfPayments: z.int().nullish(),
	numberOfProcessedInputData: z.int().nullish(),
	numberOfReceivables: z.int().nullish(),
	numberOfUnappliedPayments: z.int().nullish(),
	numberOfUnprocessedDebitMemos: z.int().nullish(),
	numberOfUnprocessedInvoices: z.int().nullish(),
	numberOfUnprocessedReceivables: z.int().nullish(),
	success: z.boolean(),
	totalValues: z.array(responseTotalValuesItem1461).nullish(),
});
export const inputItemsItem1463 = z.strictObject({
	id: z.string().optional(),
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
});
export const responseBillingDocument1464 = z
	.object({
		id: z.string().min(1),
		number: z.string().nullish(),
		type: z.string().nullish(),
	})
	.nullable();
export const responsePsiPaymentsItem1465 = z
	.object({ paymentId: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseItemsItem1466 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullable().nullish(),
	balance: z.number().nullish(),
	billingDocument: responseBillingDocument1464.nullish(),
	createdById: z.string().nullable().nullish(),
	createdDate: z.string().nullable().nullish(),
	currency: z.string().nullable().nullish(),
	id: z.string().min(1),
	number: z.string().nullish(),
	paymentGatewayId: z.string().nullable().nullish(),
	paymentMethodId: z.string().nullable().nullish(),
	paymentOption: z.array(responsePaymentOptionItem1415).nullish(),
	paymentScheduleId: z.string().nullish(),
	paymentScheduleNumber: z.string().nullish(),
	psiPayments: z.array(responsePsiPaymentsItem1465).nullish(),
	runHour: z.int().nullable().nullish(),
	scheduledDate: z.string().nullable().nullish(),
	standalone: z.boolean().nullish(),
	status: z
		.literal(['Pending', 'Processed', 'Error', 'Canceled'])
		.nullable()
		.nullish(),
	updatedById: z.string().nullable().nullish(),
	updatedDate: z.string().nullable().nullish(),
});
export const responsePostRetryPaymentScheduleItemResult1467 = z.object({
	items: z.array(responseItemsItem1466).nullish(),
	success: z.boolean(),
});
export const args392 = z.strictObject({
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
	body: z.strictObject({ items: z.array(inputItemsItem1463).optional() }),
});
export const responseBillingDocument1468 = z.object({
	id: z.string().min(1),
	number: z.string().nullish(),
	type: z.string().nullish(),
});
export const responsePutCancelPaymentScheduleItemResult1469 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	balance: z.number().nullish(),
	billingDocument: responseBillingDocument1468.nullish(),
	cancellationReason: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	currency: z.string().nullish(),
	id: z.string().min(1),
	number: z.string().nullish(),
	paymentGatewayId: z.string().nullable().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentOption: z.array(responsePaymentOptionItem1415).nullish(),
	paymentScheduleId: z.string().nullish(),
	paymentScheduleNumber: z.string().nullish(),
	psiPayments: z.array(responsePsiPaymentsItem1465).nullish(),
	runHour: z.int().nullish(),
	scheduledDate: z.string().nullish(),
	standalone: z.boolean().nullish(),
	status: z.literal(['Pending', 'Processed', 'Error', 'Canceled']).nullish(),
	success: z.boolean(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args393 = z.strictObject({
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
	'item-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responsePutSkipPaymentScheduleItemResult1470 = z.object({
	amount: z.number().nullish(),
	billingDocument: responseBillingDocument1464.nullish(),
	cancellationReason: z.string().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	currency: z.string().nullish(),
	id: z.string().min(1),
	number: z.string().nullish(),
	paymentGatewayId: z.string().nullable().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentOption: z.array(responsePaymentOptionItem1415).nullish(),
	paymentScheduleId: z.string().nullish(),
	paymentScheduleNumber: z.string().nullish(),
	psiPayments: z.array(responsePsiPaymentsItem1465).nullish(),
	runHour: z.int().nullish(),
	scheduledDate: z.string().nullish(),
	standalone: z.boolean().nullish(),
	status: z.literal(['Pending', 'Processed', 'Error', 'Canceled']).nullish(),
	success: z.boolean(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseGetPaymentScheduleItemResult1471 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	balance: z.number().nullish(),
	billingDocument: responseBillingDocument1468.nullish(),
	cancellationReason: z.string().nullable().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	currency: z.string().nullish(),
	id: z.string().min(1),
	number: z.string().nullish(),
	paymentGatewayId: z.string().nullable().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentOption: z.array(responsePaymentOptionItem1415).nullish(),
	paymentScheduleId: z.string().nullish(),
	paymentScheduleNumber: z.string().nullish(),
	psiPayments: z.array(responsePsiPaymentsItem1465).nullish(),
	runHour: z.int().nullish(),
	scheduledDate: z.string().nullish(),
	standalone: z.boolean().nullish(),
	status: z.literal(['Pending', 'Processed', 'Error', 'Canceled']).nullish(),
	success: z.boolean(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args395 = z.strictObject({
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
	'psi-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputPutPaymentScheduleItemBody1472 = z.strictObject({
	amount: z.number().optional(),
	currency: z.string().optional(),
	linkPayments: z.array(z.string()).optional(),
	paymentGatewayId: z.string().nullable().optional(),
	paymentMethodId: z.string().optional(),
	paymentOption: z.array(inputPaymentOptionItem1424).optional(),
	runHour: z.int().optional(),
	scheduledDate: z.iso.date().optional(),
	unlinkPayments: z.array(z.string()).optional(),
});
export const args396 = z.strictObject({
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
	'psi-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPutPaymentScheduleItemBody1472,
});
export const args397 = z.strictObject({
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
	'psi-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseBillingDocumentsItem1473 = z.object({
	id: z.string().min(1),
	number: z.string().nullish(),
	type: z.literal(['Invoice', 'DebitMemo']).nullish(),
});
export const responseGetPaymentSchedulesResultItem1474 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	billingDocument: responseBillingDocument1464.nullish(),
	billingDocuments: z.array(responseBillingDocumentsItem1473).nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	id: z.string().min(1),
	isCustom: z.boolean().nullish(),
	items: z.array(responseItemsItem1466).nullish(),
	nextPaymentDate: z.string().nullish(),
	occurrences: z.int().nullish(),
	paymentOption: z.array(responsePaymentOptionItem1415).nullish(),
	paymentScheduleNumber: z.string().nullish(),
	period: z.string().nullable().nullish(),
	prepayment: z.boolean().nullish(),
	recentPaymentDate: z.string().nullable().nullish(),
	runHour: z.int().nullish(),
	standalone: z.boolean().nullish(),
	startDate: z.string().nullish(),
	status: z.literal(['Active', 'Canceled', 'Completed']).nullish(),
	totalAmount: z.number().nullish(),
	totalPaymentsErrored: z.int().nullish(),
	totalPaymentsProcessed: z.int().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args398 = z.strictObject({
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
	lastProcessedItems: z.int().optional(),
	nextPendingItems: z.int().optional(),
	accountId: z.string().optional(),
	accountNumber: z.int().optional(),
});
export const result398 = z.array(responseGetPaymentSchedulesResultItem1474);
export const inputBillingDocument1475 = z.strictObject({
	id: z.string().optional(),
	number: z.string().optional(),
	type: z.literal(['Invoice', 'DebitMemo']),
});
export const inputItemsItem1476 = z.strictObject({
	amount: z.number().optional(),
	billingDocument: inputBillingDocument1475.optional(),
	currency: z.string().optional(),
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
	paymentOption: z.array(inputPaymentOptionItem1424).optional(),
	runHour: z.string().optional(),
	scheduledDate: z.iso.date().optional(),
});
export const inputPostPaymentScheduleBody1477 = z.strictObject({
	accountId: z.string().optional(),
	accountNumber: z.string().optional(),
	amount: z.number().optional(),
	billingDocument: inputBillingDocument1475.optional(),
	billingDocuments: z.array(inputBillingDocument1475).optional(),
	currency: z.string().optional(),
	items: z.array(inputItemsItem1476).optional(),
	occurrences: z.int().optional(),
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
	paymentOption: z.array(inputPaymentOptionItem1424).optional(),
	paymentScheduleNumber: z.string().optional(),
	period: z.literal(['Monthly', 'Weekly', 'BiWeekly']).optional(),
	prepayment: z.boolean().optional(),
	runHour: z.int().optional(),
	standalone: z.boolean().optional(),
	startDate: z.iso.date().optional(),
	totalAmount: z.number().optional(),
});
export const responsePostPaymentScheduleResult1478 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	billingDocument: responseBillingDocument1468.nullish(),
	billingDocuments: z.array(responseBillingDocumentsItem1473).nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	id: z.string().min(1),
	isCustom: z.boolean().nullish(),
	items: z.array(responseItemsItem1466).nullish(),
	nextPaymentDate: z.string().nullish(),
	occurrences: z.int().nullish(),
	paymentOption: z.array(responsePaymentOptionItem1415).nullish(),
	paymentScheduleNumber: z.string().nullish(),
	period: z.string().nullable().nullish(),
	prepayment: z.boolean().nullish(),
	recentPaymentDate: z.string().nullable().nullish(),
	runHour: z.int().nullish(),
	standalone: z.boolean().nullish(),
	startDate: z.string().nullish(),
	status: z.literal(['Active', 'Canceled', 'Completed']).nullish(),
	success: z.boolean(),
	totalAmount: z.number().nullish(),
	totalPaymentsErrored: z.int().nullish(),
	totalPaymentsProcessed: z.int().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args399 = z.strictObject({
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
	body: inputPostPaymentScheduleBody1477,
});
export const inputPostPaymentSchedulesBody1479 = z.strictObject({
	paymentSchedules: z.array(inputPostPaymentScheduleBody1477).optional(),
});
export const responsePaymentSchedulesItem1480 = z.object({
	id: z.string().min(1),
	paymentScheduleNumber: z.string().nullish(),
});
export const responsePostPaymentSchedulesResult1481 = z.object({
	paymentSchedules: z.array(responsePaymentSchedulesItem1480).nullish(),
	success: z.boolean(),
});
export const args400 = z.strictObject({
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
	body: inputPostPaymentSchedulesBody1479,
});
export const responsePaymentRunsItem1482 = z
	.object({
		completedOn: z.string().nullish(),
		executedOn: z.string().nullable().nullish(),
		number: z.string().nullish(),
		numberOfErrors: z.int().nullish(),
		numberOfPayments: z.int().nullish(),
		status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePaymentScheduleItems1483 = z
	.object({
		error: z.int().nullish(),
		pending: z.int().nullish(),
		processed: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetPaymentScheduleStatisticResult1484 = z.object({
	date: z.string().nullish(),
	paymentRuns: z.array(responsePaymentRunsItem1482).nullish(),
	paymentScheduleItems: responsePaymentScheduleItems1483.nullish(),
	success: z.boolean(),
});
export const args401 = z.strictObject({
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
	'yyyy-mm-dd': z.iso
		.date()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetPaymentScheduleResult1485 = z.object({
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	billingDocument: responseBillingDocument1464.nullish(),
	billingDocuments: z.array(responseBillingDocumentsItem1473).nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	cancellationReason: z.string().nullable().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	cancelDate: z.string().nullable().nullish(),
	id: z.string().min(1),
	isCustom: z.boolean().nullish(),
	items: z.array(responseItemsItem1466).nullish(),
	nextPaymentDate: z.string().nullish(),
	occurrences: z.int().nullish(),
	paymentOption: z.array(responsePaymentOptionItem1415).nullish(),
	paymentScheduleNumber: z.string().nullish(),
	period: z.string().nullable().nullish(),
	prepayment: z.boolean().nullish(),
	recentPaymentDate: z.string().nullable().nullish(),
	runHour: z.int().nullish(),
	standalone: z.boolean().nullish(),
	startDate: z.string().nullish(),
	status: z.literal(['Active', 'Canceled', 'Completed']).nullish(),
	success: z.boolean(),
	totalAmount: z.number().nullish(),
	totalPaymentsErrored: z.int().nullish(),
	totalPaymentsProcessed: z.int().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args402 = z.strictObject({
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
	nextPendingItems: z.int().optional(),
	lastProcessedItems: z.int().optional(),
	paymentScheduleKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputPutPaymentScheduleBody1486 = z.strictObject({
	amount: z.number().optional(),
	currency: z.string().optional(),
	occurrences: z.int().optional(),
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
	paymentOption: z.array(inputPaymentOptionItem1424).optional(),
	period: z.literal(['Monthly', 'Weekly', 'BiWeekly']).optional(),
	periodStartDate: z.iso.date().optional(),
	runHour: z.int().optional(),
});
export const args403 = z.strictObject({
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
	paymentScheduleKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPutPaymentScheduleBody1486,
});
export const args404 = z.strictObject({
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
	paymentScheduleKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args405 = z.strictObject({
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
	paymentScheduleKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ cancelDate: z.iso.date() }),
});
export const inputItemsItem1487 = z.strictObject({
	amount: z.number(),
	currency: z.string().optional(),
	paymentGatewayId: z.string().optional(),
	paymentMethodId: z.string().optional(),
	paymentOption: z.array(inputPaymentOptionItem1424).optional(),
	runHour: z.string().optional(),
	scheduledDate: z.iso.date(),
});
export const args406 = z.strictObject({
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
	paymentScheduleKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ items: z.array(inputItemsItem1487).optional() }),
});
export const responseRefundsItem1488 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	financeInformation: responseFinanceInformation1430.nullish(),
	gatewayId: z.string().nullable().nullish(),
	gatewayReconciliationReason: z.string().nullable().nullish(),
	gatewayReconciliationStatus: z.string().nullable().nullish(),
	gatewayResponse: z.string().nullable().nullish(),
	gatewayResponseCode: z.string().nullable().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	methodType: inputMethodType1159.nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentMethodId: z.string().nullable().nullish(),
	paymentMethodSnapshotId: z.string().nullable().nullish(),
	payoutId: z.string().nullable().nullish(),
	reasonCode: z.string().nullish(),
	referenceId: z.string().nullable().nullish(),
	refundDate: z.string().nullish(),
	refundTransactionTime: z.string().nullable().nullish(),
	secondRefundReferenceId: z.string().nullable().nullish(),
	settledOn: z.string().nullable().nullish(),
	softDescriptor: z.string().nullable().nullish(),
	softDescriptorPhone: z.string().nullable().nullish(),
	status: z.literal(['Processed', 'Canceled', 'Error', 'Processing']).nullish(),
	submittedOn: z.string().nullable().nullish(),
	type: z.literal(['External', 'Electronic']).nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	IntegrationId__NS: z.string().nullish(),
	IntegrationStatus__NS: z.string().nullish(),
	Origin__NS: z.string().nullish(),
	SyncDate__NS: z.string().nullish(),
	SynctoNetSuite__NS: z.string().nullish(),
});
export const responseGetRefundsResult1489 = z.object({
	nextPage: z.string().nullish(),
	refunds: z.array(responseRefundsItem1488).nullish(),
	success: z.boolean(),
});
export const args408 = z.strictObject({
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
	amount: z.number().optional(),
	createdById: z.string().optional(),
	createdDate: z.iso.datetime({ offset: true }).optional(),
	methodType: inputMethodType1159.optional(),
	number: z.string().optional(),
	paymentId: z.string().optional(),
	refundDate: z.iso.date().optional(),
	status: z
		.literal(['Processed', 'Canceled', 'Error', 'Processing'])
		.optional(),
	type: z.literal(['External', 'Electronic']).optional(),
	updatedById: z.string().optional(),
	updatedDate: z.iso.datetime({ offset: true }).optional(),
	sort: z.string().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPutUpdateRefundBody1490 = z.strictObject({
	comment: z.string().max(255).optional(),
	financeInformation: inputFinanceInformation1420.optional(),
	reasonCode: z.string().optional(),
	referenceId: z.string().max(100).optional(),
	IntegrationId__NS: z.string().max(255).optional(),
	IntegrationStatus__NS: z.string().max(255).optional(),
	Origin__NS: z.string().max(255).optional(),
	SyncDate__NS: z.string().max(255).optional(),
	SynctoNetSuite__NS: z.string().max(255).optional(),
});
export const responsePutUpdateRefundResult1491 = z.object({
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	financeInformation: responseFinanceInformation1430.nullish(),
	gatewayId: z.string().nullable().nullish(),
	gatewayReconciliationReason: z.string().nullable().nullish(),
	gatewayReconciliationStatus: z.string().nullable().nullish(),
	gatewayResponse: z.string().nullable().nullish(),
	gatewayResponseCode: z.string().nullable().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	id: z.string().min(1),
	markedForSubmissionOn: z.string().nullable().nullish(),
	methodType: inputMethodType1159.nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	paymentId: z.string().nullish(),
	paymentMethodId: z.string().nullable().nullish(),
	paymentMethodSnapshotId: z.string().nullable().nullish(),
	payoutId: z.string().nullable().nullish(),
	reasonCode: z.string().nullish(),
	referenceId: z.string().nullable().nullish(),
	refundDate: z.string().nullish(),
	refundTransactionTime: z.string().nullable().nullish(),
	secondRefundReferenceId: z.string().nullable().nullish(),
	settledOn: z.string().nullable().nullish(),
	softDescriptor: z.string().nullable().nullish(),
	softDescriptorPhone: z.string().nullable().nullish(),
	status: z.literal(['Processed', 'Canceled', 'Error', 'Processing']).nullish(),
	submittedOn: z.string().nullable().nullish(),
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
export const args409 = z.strictObject({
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
	refundKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateRefundBody1490,
});
export const args410 = z.strictObject({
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
	refundKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responsePartsItem1492 = z.object({
	amount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	id: z.string().min(1),
	organizationLabel: z.string().nullish(),
	paymentId: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseGetRefundPartsResult1493 = z.object({
	parts: z.array(responsePartsItem1492).nullish(),
	success: z.boolean(),
});
export const responseGetRefundPartResult1494 = z.object({
	amount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	id: z.string().min(1),
	organizationLabel: z.string().nullish(),
	paymentId: z.string().nullish(),
	success: z.boolean(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args414 = z.strictObject({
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
	refundpartid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	refundKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseItemPartsItem1495 = z.object({
	amount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoItemId: z.string().nullable().nullish(),
	creditTaxItemId: z.string().nullable().nullish(),
	id: z.string().min(1),
	organizationLabel: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseGetRefundItemPartsResult1496 = z.object({
	itemParts: z.array(responseItemPartsItem1495).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args415 = z.strictObject({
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
	refundpartid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	refundKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetRefundItemPartResult1497 = z.object({
	amount: z.number().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	creditMemoItemId: z.string().nullable().nullish(),
	creditTaxItemId: z.string().nullable().nullish(),
	id: z.string().min(1),
	organizationLabel: z.string().nullish(),
	success: z.boolean(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args416 = z.strictObject({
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
	itempartid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	refundpartid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	refundKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputBulkPaymentOptionItemsItem1498 = z.strictObject({
	subscriptionId: z.string().optional(),
	paymentMethodId: z.string().optional(),
	paymentGatewayId: z.string().optional(),
});
export const inputUpsertPaymentProfilesBody1499 = z.strictObject({
	bulkPaymentOptionItems: z
		.array(inputBulkPaymentOptionItemsItem1498)
		.optional(),
});
export const args417 = z.strictObject({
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
	body: inputUpsertPaymentProfilesBody1499.optional(),
});
export const responseActionInfo1500 = z
	.object({ action: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRetryInfo1501 = z
	.object({ next: z.string().nullish(), criteria: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseMappingInfo1502 = z
	.object({
		label: z.string().nullish(),
		level: z.string().nullish(),
		customer_group_id: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGatewayInfo1503 = z.object({
	id: z.string().min(1),
	code: z.string().nullish(),
	response: z.string().nullish(),
});
export const responseAttemptsItem1504 = z.object({
	attempt_number: z.number().nullish(),
	zuora_payment_id: z.string().nullish(),
	time_of_execution: z.string().nullish(),
	source: z.string().nullish(),
	cpr_generated: z.boolean().nullish(),
	success: z.boolean(),
	amount_collected: z.number().nullish(),
	action_info: responseActionInfo1500.nullish(),
	retry_info: responseRetryInfo1501.nullish(),
	mapping_info: responseMappingInfo1502.nullish(),
	gateway_info: responseGatewayInfo1503.nullish(),
});
export const responseCyclesItem1505 = z
	.object({
		account_id: z.string().nullish(),
		invoice_id: z.string().nullish(),
		payment_method_id: z.string().nullish(),
		currency: z.string().nullish(),
		status: z.string().nullish(),
		current_attempt_number: z.number().nullish(),
		next_attempt: z.string().nullable().nullish(),
		customer_group: z.string().nullish(),
		attempts: z.array(responseAttemptsItem1504).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetActiveInvoiceCycleResult1506 = z
	.object({ cycles: z.array(responseCyclesItem1505).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args418 = z.strictObject({
	invoice_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseCyclesItem1507 = z
	.object({
		account_id: z.string().nullish(),
		debit_memo_id: z.string().nullish(),
		payment_method_id: z.string().nullish(),
		currency: z.string().nullish(),
		status: z.string().nullish(),
		current_attempt_number: z.number().nullish(),
		next_attempt: z.string().nullable().nullish(),
		customer_group: z.string().nullish(),
		attempts: z.array(responseAttemptsItem1504).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetActiveDebitMemoCycleResult1508 = z
	.object({ cycles: z.array(responseCyclesItem1507).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args419 = z.strictObject({
	debit_memo_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseCyclesItem1509 = z
	.object({
		account_id: z.string().nullish(),
		invoice_id: z.string().nullish(),
		debit_memo_id: z.string().nullish(),
		payment_method_id: z.string().nullish(),
		currency: z.string().nullish(),
		status: z.string().nullish(),
		current_attempt_number: z.number().nullish(),
		next_attempt: z.string().nullish(),
		customer_group: z.string().nullish(),
		attempts: z.array(responseAttemptsItem1504).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetActiveAccountCycleResult1510 = z
	.object({ cycles: z.array(responseCyclesItem1509).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args420 = z.strictObject({
	account_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputPostExecutePaymentsBody1511 = z.strictObject({
	account_ids: z.array(z.string()).optional(),
	debit_memo_ids: z.array(z.string()).optional(),
	invoice_ids: z.array(z.string()).optional(),
});
export const args427 = z.strictObject({
	body: inputPostExecutePaymentsBody1511.optional(),
});
export const args431 = z.strictObject({
	body: z.strictObject({ payment_id: z.string().optional() }).optional(),
});
export const responseGetBaselineMetricsResult1512 = z.object({
	retry_success_rate: z.number().nullish(),
	retry_success_rate_trend: z.string().nullish(),
	document_success_rate: z.number().nullish(),
	document_success_rate_trend: z.string().nullish(),
	average_days_outstanding: z.number().nullish(),
	average_days_outstanding_trend: z.string().nullish(),
	success: z.boolean(),
});
export const args432 = z.strictObject({});
export const responseGetAmountRecoveredResult1513 = z.object({
	currency: z.array(z.record(z.string(), z.json())).nullish(),
	success: z.boolean(),
});
export const responseGetDocumentSuccessRateByCustomerGroupResult1514 = z.object(
	{
		customer_groups: z.array(z.record(z.string(), z.json())).nullish(),
		success: z.boolean(),
	},
);
export const inputTargetAccountCategory1515 = z.literal([
	'SingleAccount',
	'AllAccounts',
	'AccountsWithOpenInvoices',
	'AccountsWithOpenBalances',
	'AccountsWithoutInvoices',
	'AccountsWithoutInvoicesAndOpenBalances',
]);
export const inputDateRangeType1516 = z.literal([
	'Custom',
	'PreviousThreeCalendarMonth',
	'PreviousOneCalendarMonth',
]);
export const inputCreateSummaryStatementRunBody1517 = z.strictObject({
	runType: z.literal(['AdHoc']),
	targetAccountCategory: inputTargetAccountCategory1515,
	accountKey: z.string().nullable().optional(),
	batchName: z.string().optional(),
	billCycleDay: z.string().nullable().optional(),
	dateRangeType: inputDateRangeType1516,
	startDate: z.iso.date().optional(),
	endDate: z.iso.date().optional(),
	autoEmailEnabled: z.boolean().optional(),
});
export const responseDateRangeType1518 = z.literal([
	'PreviousThreeCalendarMonth',
	'PreviousOneCalendarMonth',
]);
export const responseStatus1519 = z.literal([
	'Pending',
	'Processing',
	'Completed',
	'Error',
	'Terminated',
]);
export const responseCreateSummaryStatementRunResult1520 = z.object({
	id: z.string().min(1),
	statementRunNumber: z.string().nullish(),
	runType: z.literal(['AdHoc']).nullish(),
	targetAccountCategory: inputTargetAccountCategory1515.nullish(),
	accountKey: z.string().nullable().nullish(),
	batchName: z.string().nullish(),
	billCycleDay: z.string().nullable().nullish(),
	dateRangeType: responseDateRangeType1518.nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	autoEmailEnabled: z.boolean().nullish(),
	status: responseStatus1519.nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	success: z.boolean(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const args436 = z.strictObject({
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
	body: inputCreateSummaryStatementRunBody1517,
});
export const args437 = z.strictObject({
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
	summaryStatementRunKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args438 = z.strictObject({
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
	summaryStatementKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseCategory1521 = z.literal([
	'Assets',
	'Liabilities',
	'Equity',
	'Revenue',
	'Expenses',
]);
export const responseType1522 = z.literal([
	'AccountsReceivable',
	'OnAccountReceivable',
	'Cash',
	'OtherAssets',
	'CustomerCashOnAccount',
	'DeferredRevenue',
	'SalesTaxPayable',
	'OtherLiabilities',
	'SalesRevenue',
	'SalesDiscounts',
	'OtherRevenue',
	'OtherEquity',
	'BadDebt',
	'OtherExpenses',
]);
export const responseAccountingCodesItem1523 = z.object({
	category: responseCategory1521.nullish(),
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	glAccountName: z.string().nullable().nullish(),
	glAccountNumber: z.string().nullable().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	notes: z.string().nullable().nullish(),
	status: z.literal(['Active', 'Inactive']).nullish(),
	type: responseType1522.nullish(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
	segmentConstantValues: z.record(z.string(), z.json()).nullish(),
});
export const responseGetAllAccountingCodesResult1524 = z.object({
	accountingCodes: z.array(responseAccountingCodesItem1523).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args439 = z.strictObject({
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
	pageSize: z.int().max(300).optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPostAccountingCodeBody1525 = z.strictObject({
	glAccountName: z.string().optional(),
	glAccountNumber: z.string().optional(),
	name: z.string(),
	notes: z.string().optional(),
	type: responseType1522,
	segmentConstantValues: z.record(z.string(), z.json()).optional(),
});
export const args440 = z.strictObject({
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
	body: inputPostAccountingCodeBody1525,
});
export const args441 = z.strictObject({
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
	'ac-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetAccountingCodeResult1526 = z.object({
	category: responseCategory1521.nullish(),
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	glAccountName: z.string().nullable().nullish(),
	glAccountNumber: z.string().nullable().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	notes: z.string().nullable().nullish(),
	status: z.literal(['Active', 'Inactive']).nullish(),
	success: z.boolean(),
	type: responseType1522.nullish(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
	segmentConstantValues: z.record(z.string(), z.json()).nullish(),
});
export const inputPutAccountingCodeBody1527 = z.strictObject({
	glAccountName: z.string().optional(),
	glAccountNumber: z.string().optional(),
	name: z.string().optional(),
	notes: z.string().optional(),
	type: responseType1522.optional(),
	segmentConstantValues: z.record(z.string(), z.json()).optional(),
});
export const args443 = z.strictObject({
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
	'ac-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutAccountingCodeBody1527,
});
export const responseFileIds1528 = z
	.object({
		accountsReceivableAccountAgingDetailExportFileId: z
			.string()
			.nullable()
			.nullish(),
		accountsReceivableInvoiceAgingDetailExportFileId: z
			.string()
			.nullable()
			.nullish(),
		arRollForwardDetailExportFileId: z.string().nullable().nullish(),
		fxRealizedGainAndLossDetailExportFileId: z.string().nullable().nullish(),
		fxUnrealizedGainAndLossDetailExportFileId: z.string().nullable().nullish(),
		revenueDetailCsvFileId: z.string().nullable().nullish(),
		revenueDetailExcelFileId: z.string().nullable().nullish(),
		unprocessedChargesFileId: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseAccountingPeriodsItem1529 = z.object({
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	endDate: z.string().nullable().nullish(),
	fileIds: responseFileIds1528.nullish(),
	fiscalYear: z.int().nullish(),
	fiscalQuarter: z.int().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	notes: z.string().nullable().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	runTrialBalanceEnd: z.string().nullable().nullish(),
	runTrialBalanceErrorMessage: z.string().nullable().nullish(),
	runTrialBalanceStart: z.string().nullable().nullish(),
	runTrialBalanceStatus: z.string().nullish(),
	startDate: z.string().nullish(),
	status: z.string().nullish(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
export const responseGetAllAccountingPeriodsResult1530 = z.object({
	accountingPeriods: z.array(responseAccountingPeriodsItem1529).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const inputPostAccountingPeriodBody1531 = z.strictObject({
	endDate: z.iso.date(),
	fiscalYear: z.int(),
	fiscalQuarter: z.int().min(1).max(4).optional(),
	name: z.string(),
	notes: z.string().optional(),
	organizationLabels: z.array(inputOrganizationLabelsItem1341).optional(),
	startDate: z.iso.date(),
});
export const args447 = z.strictObject({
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
	body: inputPostAccountingPeriodBody1531,
});
export const args448 = z.strictObject({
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
	'ap-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseFileIds1532 = z
	.object({
		accountsReceivableAccountAgingDetailExportFileId: z.string().nullish(),
		accountsReceivableInvoiceAgingDetailExportFileId: z.string().nullish(),
		accountsReceivableDebitMemoAgingDetailExportFileId: z.string().nullish(),
		arRollForwardDetailExportFileId: z.string().nullish(),
		fxRealizedGainAndLossDetailExportFileId: z.string().nullish(),
		fxUnrealizedGainAndLossDetailExportFileId: z.string().nullish(),
		revenueDetailCsvFileId: z.string().nullish(),
		revenueDetailExcelFileId: z.string().nullish(),
		unprocessedChargesFileId: z.string().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetAccountingPeriodResult1533 = z.object({
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	endDate: z.string().nullish(),
	fileIds: responseFileIds1532.nullish(),
	fiscalYear: z.int().nullish(),
	fiscalQuarter: z.int().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	runTrialBalanceEnd: z.string().nullish(),
	runTrialBalanceErrorMessage: z.string().nullable().nullish(),
	runTrialBalanceStart: z.string().nullish(),
	runTrialBalanceStatus: z.string().nullish(),
	startDate: z.string().nullish(),
	status: z.string().nullish(),
	success: z.boolean(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
export const inputPutUpdateAccountingPeriodBody1534 = z.strictObject({
	endDate: z.iso.date().optional(),
	fiscalYear: z.int().optional(),
	fiscalQuarter: z.int().min(1).max(4).optional(),
	name: z.string().optional(),
	notes: z.string().optional(),
	startDate: z.iso.date().optional(),
});
export const args450 = z.strictObject({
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
	'ap-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutUpdateAccountingPeriodBody1534,
});
export const inputAccountingCodeType1535 = z.literal([
	'AccountsReceivable',
	'On-Account Receivable',
	'Cash',
	'OtherAssets',
	'CustomerCashOnAccount',
	'DeferredRevenue',
	'SalesTaxPayable',
	'OtherLiabilities',
	'SalesRevenue',
	'SalesDiscounts',
	'OtherRevenue',
	'OtherEquity',
	'BadDebt',
	'OtherExpenses',
]);
export const inputJournalEntryItemsItem1536 = z.strictObject({
	accountingCodeName: z.string(),
	accountingCodeType: inputAccountingCodeType1535.optional(),
	amount: z.string(),
	homeCurrencyAmount: z.string().optional(),
	type: z.literal(['Credit', 'Debit']),
});
export const inputSegmentsItem1537 = z.strictObject({
	segmentName: z.string(),
	segmentValue: z.string(),
});
export const inputPostSummaryJournalEntryBody1538 = z.strictObject({
	accountingPeriodName: z.string(),
	currency: z.string(),
	journalEntryDate: z.iso.date(),
	journalEntryItems: z.array(inputJournalEntryItemsItem1536),
	notes: z.string().optional(),
	organizationLabel: z.string().optional(),
	segments: z.array(inputSegmentsItem1537).optional(),
	transferredToAccounting: z
		.literal(['No', 'Processing', 'Yes', 'Error', 'Ignore'])
		.optional(),
});
export const responsePostSummaryJournalEntryResult1539 = z.object({
	journalEntryNumber: z.string().nullish(),
	success: z.boolean(),
});
export const args455 = z.strictObject({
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
	body: inputPostSummaryJournalEntryBody1538,
});
export const responseJournalEntryItemsItem1540 = z
	.object({
		accountingCodeName: z.string().nullish(),
		accountingCodeType: inputAccountingCodeType1535.nullish(),
		amount: z.string().nullish(),
		glAccountName: z.string().nullable().nullish(),
		glAccountNumber: z.string().nullable().nullish(),
		homeCurrencyAmount: z.string().nullish(),
		type: z.literal(['Credit', 'Debit']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSegmentsItem1541 = z
	.object({
		segmentName: z.string().nullish(),
		segmentValue: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseJournalEntriesItem1542 = z
	.object({
		accountingPeriodName: z.string().nullish(),
		aggregateCurrency: z.boolean().nullish(),
		currency: z.string().nullish(),
		homeCurrency: z.string().nullish(),
		journalEntryDate: z.string().nullish(),
		journalEntryItems: z.array(responseJournalEntryItemsItem1540).nullish(),
		notes: z.string().nullish(),
		number: z.string().nullish(),
		organizationLabel: z.string().nullish(),
		segments: z.array(responseSegmentsItem1541).nullish(),
		status: z.literal(['Created', 'Cancelled']).nullish(),
		timePeriodEnd: z.string().nullish(),
		timePeriodStart: z.string().nullish(),
		transactionType: z.string().nullish(),
		transferDateTime: z.string().nullish(),
		transferredBy: z.string().nullish(),
		transferredToAccounting: z
			.literal(['No', 'Processing', 'Yes', 'Error', 'Ignore'])
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetAllSummaryJournalEntriesResult1543 = z.object({
	journalEntries: z.array(responseJournalEntriesItem1542).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args456 = z.strictObject({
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
	pageSize: z.int().max(300).optional(),
	'jr-number': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args457 = z.strictObject({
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
	'je-number': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetSummaryJournalEntryResult1544 = z.object({
	accountingPeriodName: z.string().nullish(),
	aggregateCurrency: z.boolean().nullish(),
	currency: z.string().nullish(),
	homeCurrency: z.string().nullish(),
	journalEntryDate: z.string().nullish(),
	journalEntryItems: z.array(responseJournalEntryItemsItem1540).nullish(),
	notes: z.string().nullable().nullish(),
	number: z.string().nullish(),
	organizationLabel: z.string().nullish(),
	segments: z.array(responseSegmentsItem1541).nullish(),
	status: z.literal(['Created', 'Cancelled']).nullish(),
	success: z.boolean(),
	timePeriodEnd: z.string().nullish(),
	timePeriodStart: z.string().nullish(),
	transactionType: z.string().nullish(),
	transferDateTime: z.string().nullable().nullish(),
	transferredBy: z.string().nullable().nullish(),
	transferredToAccounting: z
		.literal(['No', 'Processing', 'Yes', 'Error', 'Ignore'])
		.nullable()
		.nullish(),
});
export const inputJournalEntryItemsItem1545 = z.strictObject({
	accountingCodeName: z.string(),
	accountingCodeType: inputAccountingCodeType1535.optional(),
	type: z.literal(['Credit', 'Debit']),
});
export const inputPutBasicSummaryJournalEntryBody1546 = z.strictObject({
	journalEntryItems: z.array(inputJournalEntryItemsItem1545).optional(),
	notes: z.string().optional(),
	transferredToAccounting: z
		.literal(['No', 'Processing', 'Yes', 'Error', 'Ignore'])
		.optional(),
});
export const args459 = z.strictObject({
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
	'je-number': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPutBasicSummaryJournalEntryBody1546,
});
export const inputType1547 = z.literal([
	'Invoice Item',
	'Taxation Item',
	'Invoice Item Adjustment (Invoice)',
	'Invoice Item Adjustment (Tax)',
	'Invoice Adjustment',
	'Electronic Payment',
	'External Payment',
	'Electronic Refund',
	'External Refund',
	'Electronic Credit Balance Payment',
	'External Credit Balance Payment',
	'Electronic Credit Balance Refund',
	'External Credit Balance Refund',
	'Credit Balance Adjustment (Applied from Credit Balance)',
	'Credit Balance Adjustment (Transferred to Credit Balance)',
	'Revenue Event Item',
	'Debit Memo Item (Charge)',
	'Debit Memo Item (Tax)',
	'Credit Memo Item (Charge)',
	'Credit Memo Item (Tax)',
	'Credit Memo Application Item',
	'Electronic Payment Application',
	'External Payment Application',
	'Electronic Refund Application',
	'External Refund Application',
	'Electronic Payment Application Item',
	'External Payment Application Item',
	'Electronic Refund Application Item',
	'External Refund Application Item',
]);
export const inputPostJournalRunBody1548 = z.strictObject({
	accountingPeriodName: z.string().optional(),
	journalEntryDate: z.iso.date(),
	organizationLabels: inputOrganizationLabelsItem1341.optional(),
	targetEndDate: z.iso.date().optional(),
	targetStartDate: z.iso.date().optional(),
	transactionTypes: z.array(z.strictObject({ type: inputType1547 })),
});
export const responsePostJournalRunResult1549 = z.object({
	journalRunNumber: z.string().nullish(),
	success: z.boolean(),
});
export const args461 = z.strictObject({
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
	body: inputPostJournalRunBody1548,
});
export const args462 = z.strictObject({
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
	'jr-number': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseStatus1550 = z.literal([
	'Pending',
	'Processing',
	'Completed',
	'Error',
	'CancelInprogress',
	'Cancelled',
	'DeleteInprogress',
]);
export const responseTransactionTypesItem1551 = z
	.object({ type: inputType1547.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetJournalRunResult1552 = z.object({
	aggregateCurrency: z.boolean().nullish(),
	executedOn: z.string().nullish(),
	journalEntryDate: z.string().nullish(),
	number: z.string().nullish(),
	organizationLabels: z.array(responseOrganizationLabelsItem4).nullish(),
	segmentationRuleName: z.string().nullish(),
	status: responseStatus1550.nullish(),
	success: z.boolean(),
	targetEndDate: z.string().nullish(),
	targetStartDate: z.string().nullish(),
	totalJournalEntryCount: z.int().nullish(),
	transactionTypes: z.array(responseTransactionTypesItem1551).nullish(),
});
export const responseGetMassUpdaterResult1553 = z.object({
	actionType: z.string().nullish(),
	endedOn: z.string().nullish(),
	errorCount: z.string().nullish(),
	inputSize: z.int().nullish(),
	outputSize: z.int().nullish(),
	outputType: z.string().nullish(),
	outputURL: z.string().nullish(),
	processedCount: z.string().nullish(),
	startedOn: z.string().nullish(),
	status: z.string().nullish(),
	success: z.boolean(),
	successCount: z.string().nullish(),
	totalCount: z.string().nullish(),
	uploadedBy: z.string().nullish(),
	uploadedOn: z.string().nullish(),
});
export const args465 = z.strictObject({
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
	'bulk-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputEventType1554 = z.strictObject({
	displayName: z.string().min(1).max(500),
	name: z.string().min(1).max(200),
	namespace: z
		.literal(['user.notification', 'com.zuora.notification'])
		.optional(),
});
export const inputPostEventTriggerBody1555 = z.strictObject({
	active: z.boolean(),
	baseObject: z.string().min(1).max(100),
	condition: z.string().min(1).max(5000),
	eventType: inputEventType1554,
});
export const responseEventType1556 = z.object({
	displayName: z.string(),
	name: z.string(),
	namespace: z
		.literal(['user.notification', 'com.zuora.notification'])
		.nullish(),
});
export const responsePostEventTriggerResult1557 = z.object({
	active: z.boolean().nullish(),
	baseObject: z.string().nullish(),
	condition: z.string().nullish(),
	eventType: responseEventType1556.nullish(),
	id: z.string().min(1),
});
export const args467 = z.strictObject({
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
	body: inputPostEventTriggerBody1555,
});
export const responseGetEventTriggersResult1558 = z
	.object({
		data: z.array(responsePostEventTriggerResult1557).nullish(),
		next: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args468 = z.strictObject({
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
	baseObject: z.string().optional(),
	eventTypeName: z.string().optional(),
	active: z.string().optional(),
	start: z.int().min(0).optional(),
	limit: z.int().min(1).optional(),
});
export const args469 = z.strictObject({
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
});
export const inputEventType1559 = z.strictObject({
	displayName: z.string().min(1).max(500).optional(),
});
export const inputPutEventTriggerBody1560 = z.strictObject({
	active: z.boolean().optional(),
	condition: z.string().min(1).max(5000).optional(),
	eventType: inputEventType1559.optional(),
});
export const args470 = z.strictObject({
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
	body: inputPutEventTriggerBody1560,
});
export const result471 = z.object({ status: z.literal(204) });
export const inputValueType1561 = z.literal([
	'STRING',
	'BYTE',
	'SHORT',
	'CHARACTER',
	'INTEGER',
	'LONG',
	'FLOAT',
	'DOUBLE',
	'BOOLEAN',
	'BIG_INTEGER',
	'BIG_DECIMAL',
	'LOCAL_DATE',
	'LOCAL_DATE_TIME',
	'TIMESTAMP',
	'BYTE_ARRAY',
	'SHORT_ARRAY',
	'CHARACTER_ARRAY',
	'INTEGER_ARRAY',
	'FLOAT_ARRAY',
	'DOUBLE_ARRAY',
	'BOOLEAN_ARRAY',
	'STRING_ARRAY',
	'BIG_INTEGER_ARRAY',
	'BIG_DECIMAL_ARRAY',
	'LOCAL_DATE_ARRAY',
	'LOCAL_DATE_TIME_ARRAY',
	'TIMESTAMP_ARRAY',
]);
export const inputParametersValue1562 = z.strictObject({
	displayName: z.string().max(255).optional(),
	options: z.array(z.string()).optional(),
	valueType: inputValueType1561.optional(),
});
export const inputPostScheduledEventBody1563 = z.strictObject({
	active: z.boolean().optional(),
	apiField: z.string(),
	apiObject: z.string(),
	condition: z.string().max(65535).optional(),
	displayName: z.string().min(1).max(500),
	hours: z.int().min(0).max(23),
	minutes: z.int().min(0).max(59),
	name: z.string().min(1).max(200),
	parameters: z.record(z.string(), inputParametersValue1562).optional(),
});
export const responseParametersValue1564 = z
	.object({
		displayName: z.string().nullish(),
		options: z.array(z.string()).nullish(),
		valueType: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePostScheduledEventResult1565 = z.object({
	active: z.boolean().nullish(),
	apiField: z.string().nullish(),
	apiObject: z.string().nullish(),
	condition: z.string().nullish(),
	cronExpression: z.string().nullish(),
	displayName: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	namespace: z.string().nullish(),
	parameters: z.record(z.string(), responseParametersValue1564).nullish(),
});
export const args472 = z.strictObject({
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
	body: inputPostScheduledEventBody1563,
});
export const responseGetScheduledEventsResult1566 = z
	.object({
		data: z.array(responsePostScheduledEventResult1565).nullish(),
		next: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args473 = z.strictObject({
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
	eventTypeName: z.string().optional(),
	apiObject: z.string().optional(),
	apiField: z.string().optional(),
	active: z.boolean().optional(),
	start: z.int().min(0).optional(),
	limit: z.int().min(1).optional(),
});
export const inputUpdateScheduledEventByIdBody1567 = z.strictObject({
	active: z.boolean().optional(),
	condition: z.string().max(65535).optional(),
	displayName: z.string().min(1).max(500).optional(),
	hours: z.int().min(0).max(23).optional(),
	minutes: z.int().min(0).max(59).optional(),
	parameters: z.record(z.string(), inputParametersValue1562).optional(),
});
export const args475 = z.strictObject({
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
	body: inputUpdateScheduledEventByIdBody1567,
});
export const inputCallout1568 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	eventTypeName: z.string().min(1).optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']),
	name: z.string().max(255),
});
export const inputCalloutAuth1569 = z
	.strictObject({
		domain: z.string().nullable().optional(),
		password: z.string().optional(),
		preemptive: z.boolean().optional(),
		username: z.string().optional(),
	})
	.nullable();
export const inputCallout1570 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	eventTypeName: z.string().min(1).optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']),
	name: z.string().max(255),
	requiredAuth: z.boolean(),
	calloutAuth: inputCalloutAuth1569.optional(),
});
export const inputCallout1571 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	eventTypeName: z.string().min(1).optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']),
	name: z.string().max(255),
	requiredOauth2: z.boolean(),
	oauth2ProviderId: z.json().optional(),
});
export const inputFilterRule1572 = z.strictObject({
	condition: z.string(),
	parameters: z.record(z.string(), inputParametersValue1562),
});
export const inputPostCreateNotificationDefinitionBody1573 = z.strictObject({
	active: z.boolean().optional(),
	associatedAccount: z.string().optional(),
	callout: z
		.union([inputCallout1568, inputCallout1570, inputCallout1571])
		.optional(),
	calloutActive: z.boolean().optional(),
	calloutTemplateIds: z.array(z.string()).optional(),
	communicationProfileId: z.string().optional(),
	communicationProfileIds: z.array(z.string()).optional(),
	emailActive: z.boolean().optional(),
	emailTemplateId: z.string().optional(),
	eventCategory: z.number().optional(),
	eventTypeName: z.string().min(1).optional(),
	eventTypeNamespace: z
		.literal(['user.notification', 'com.zuora.notification'])
		.optional(),
	filterRule: inputFilterRule1572.optional(),
	filterRuleParams: z.record(z.string(), z.string()).nullable().optional(),
	name: z.string().max(255),
});
export const responseCalloutAuth1574 = z
	.object({
		domain: z.string().nullable().nullish(),
		preemptive: z.boolean().nullish(),
		username: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0)
	.nullable();
export const responseHmacAlgorithm1575 = z
	.literal(['MD5', 'SHA-1', 'SHA-224', 'SHA-256', 'SHA-384', 'SHA-512', null])
	.nullable();
export const responseCallout1576 = z
	.object({
		active: z.boolean().nullish(),
		calloutAuth: responseCalloutAuth1574.nullish(),
		calloutBaseurl: z.string().nullish(),
		calloutHeaders: z.record(z.string(), z.string()).nullable().nullish(),
		calloutParams: z.record(z.string(), z.string()).nullish(),
		calloutRetry: z.boolean().nullish(),
		confirmSuccessFromResponseContent: z.boolean().nullish(),
		contentType: z.string().nullish(),
		createdBy: z.string().nullish(),
		createdOn: z.string().nullish(),
		customRequestBody: z.string().nullable().nullish(),
		eventTypeName: z.string().nullish(),
		eventTypeNamespace: z
			.literal(['user.notification', 'com.zuora.notification'])
			.nullish(),
		hmacAlgorithm: responseHmacAlgorithm1575.nullish(),
		hmacData: z.string().nullable().nullish(),
		hmacKey: z.string().nullable().nullish(),
		hmacOutputFormat: z.literal(['BASE64', 'HEX', null]).nullable().nullish(),
		hmacValue: z.string().nullable().nullish(),
		httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']).nullish(),
		id: z.string().min(1),
		name: z.string().nullish(),
		oauth2ProviderId: z.string().nullable().nullish(),
		requiredAuth: z.boolean().nullish(),
		requiredOauth2: z.boolean().nullish(),
		updatedBy: z.string().nullish(),
		updatedOn: z.string().nullish(),
		useCustomRequestBody: z.boolean().nullish(),
	})
	.nullable();
export const responseParametersValue1577 = z
	.object({
		displayName: z.string().nullish(),
		options: z.array(z.string()).nullish(),
		valueType: inputValueType1561.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseFilterRule1578 = z
	.object({
		condition: z.string().nullish(),
		createdBy: z.string().nullish(),
		createdOn: z.string().nullish(),
		eventTypeName: z.string().nullish(),
		id: z.string().min(1),
		parameters: z.record(z.string(), responseParametersValue1577).nullish(),
		scheduled: z.boolean().nullish(),
		updatedBy: z.string().nullable().nullish(),
		updatedOn: z.string().nullable().nullish(),
	})
	.nullable();
export const responsePostCreateNotificationDefinitionResult1579 = z.object({
	active: z.boolean().nullish(),
	associatedAccount: z.string().nullable().nullish(),
	callout: responseCallout1576.nullish(),
	calloutActive: z.boolean().nullish(),
	calloutTemplateIds: z.array(z.string()).nullish(),
	communicationProfileId: z.string().nullish(),
	communicationProfileIds: z.array(z.string()).nullish(),
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	emailActive: z.boolean().nullish(),
	emailTemplateId: z.string().nullable().nullish(),
	eventCategory: z.number().nullish(),
	eventId: z.string().nullish(),
	eventTypeName: z.string().nullish(),
	eventTypeNamespace: z
		.literal(['user.notification', 'com.zuora.notification'])
		.nullish(),
	filterRule: responseFilterRule1578.nullish(),
	filterRuleParams: z.record(z.string(), z.string()).nullable().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
export const args477 = z.strictObject({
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
	body: inputPostCreateNotificationDefinitionBody1573,
});
export const responseGetQueryNotificationDefinitionsResult1580 = z
	.object({
		data: z.array(responsePostCreateNotificationDefinitionResult1579).nullish(),
		next: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args478 = z.strictObject({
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
	start: z.int().optional(),
	limit: z.int().min(1).max(100).optional(),
	profileId: z.string().optional(),
	eventCategory: z.number().optional(),
	eventTypeName: z.string().optional(),
	emailTemplateId: z.string().optional(),
});
