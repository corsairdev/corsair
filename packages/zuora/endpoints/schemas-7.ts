// Generated from https://developer.zuora.com/yaml/apis/zuora-openapi-full-compact.yaml
import { z } from 'zod';
import {
	responseAccount1715,
	responseBillTo1693,
	responseBillToContactSnapshot1718,
	responseInvoiceItemsItem1746,
	responsePrepaidBalance1790,
	responseRatePlan1825,
	responseStatus1695,
	responseTaxationItemsItem1750,
} from './schemas-6';
export const inputExpandItem1851 = z.literal([
	'account',
	'invoiceowner',
	'billtocontact',
	'soldtocontact',
	'invoiceitems',
	'rateplans',
	'rateplans.rateplancharges',
	'rateplans.rateplancharges.rateplanchargetiers',
	'account.billto',
	'account.soldto',
	'account.paymentmethods',
	'order',
]);
export const responseDataItem1852 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	autoRenew: z.boolean().nullish(),
	cancelledDate: z.string().nullish(),
	contractAcceptanceDate: z.string().nullish(),
	contractEffectiveDate: z.string().nullish(),
	creatorAccountId: z.string().nullish(),
	creatorInvoiceOwnerId: z.string().nullish(),
	currentTerm: z.int().nullish(),
	currentTermPeriodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	initialTerm: z.int().nullish(),
	initialTermPeriodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	invoiceOwnerId: z.string().nullish(),
	isInvoiceSeparate: z.boolean().nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	originalCreatedDate: z.string().nullish(),
	originalId: z.string().nullish(),
	previousSubscriptionId: z.string().nullish(),
	renewalSetting: z
		.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
		.nullish(),
	renewalTerm: z.int().nullish(),
	renewalTermPeriodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	revision: z.string().nullish(),
	serviceActivationDate: z.string().nullish(),
	status: responseStatus1695.nullish(),
	isLatestVersion: z.boolean().nullish(),
	subscriptionEndDate: z.string().nullish(),
	subscriptionStartDate: z.string().nullish(),
	subscriptionVersionAmendmentId: z.string().nullish(),
	termEndDate: z.string().nullish(),
	termStartDate: z.string().nullish(),
	termType: z.literal(['TERMED', 'EVERGREEN']).nullish(),
	version: z.int().nullish(),
	cMRR: z.number().nullish(),
	billToContactSnapshotId: z.string().nullish(),
	billToContactId: z.string().nullish(),
	invoiceTemplateId: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	shipToContactId: z.string().nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	externallyManagedBy: z
		.literal(['Amazon', 'Apple', 'Google', 'Roku'])
		.nullish(),
	lastBookingDate: z.string().nullish(),
	invoiceScheduleId: z.string().nullish(),
	cancelReason: z.string().nullish(),
	prepayment: z.boolean().nullish(),
	currency: z.string().nullish(),
	orderId: z.string().nullish(),
	rampId: z.string().nullish(),
	paymentTerm: z.string().nullish(),
	quoteNumber__QT: z.string().nullish(),
	quoteType__QT: z.string().nullish(),
	quoteBusinessType__QT: z.string().nullish(),
	opportunityName__QT: z.string().nullish(),
	opportunityCloseDate__QT: z.string().nullish(),
	cpqBundleJsonId__QT: z.string().nullish(),
	account: responseAccount1715.nullish(),
	invoiceOwner: responseAccount1715.nullish(),
	billToContact: responseBillTo1693.nullish(),
	soldToContact: responseBillTo1693.nullish(),
	invoiceItems: z.array(responseInvoiceItemsItem1746).nullish(),
	ratePlans: z.array(responseRatePlan1825).nullish(),
});
export const responseQuerySubscriptionsResult1853 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1852).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args625 = z.strictObject({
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
	pageSize: z.int().min(1).max(99).optional(),
	cursor: z.string().optional(),
	'sort[]': z.array(z.string()).optional(),
	'expand[]': z.array(inputExpandItem1851).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args626 = z.strictObject({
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
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	pageSize: z.int().min(1).max(99).optional(),
	cursor: z.string().optional(),
	'sort[]': z.array(z.string()).optional(),
	'expand[]': z.array(inputExpandItem1851).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseQueryTaxationItemsResult1854 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseTaxationItemsItem1750).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDataItem1855 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	accountNumber: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	endDateTime: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	quantity: z.number().nullish(),
	rbeStatus: z.literal(['Importing', 'Pending', 'Processed']).nullish(),
	sourceType: z.literal(['API', 'Import']).nullish(),
	startDateTime: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	submissionDateTime: z.string().nullish(),
	uOM: z.string().nullish(),
	importId: z.string().nullish(),
	uniqueKey: z.string().nullish(),
	fileId: z.string().nullish(),
	fileName: z.string().nullish(),
	account: responseAccount1715.nullish(),
});
export const responseQueryUsagesResult1856 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1855).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDataItem1857 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	prepaidBalanceId: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	totalBalance: z.number().nullish(),
	remainingBalance: z.number().nullish(),
	totalBilledAmount: z.number().nullish(),
	billedBalanceAmount: z.number().nullish(),
	subscriptionNumber: z.string().nullish(),
	uom: z.string().nullish(),
	accountNumber: z.string().nullish(),
	accountId: z.string().nullish(),
	billingTiming: z.literal(['In Advance', 'In Arrears']).nullish(),
	overageRatedQuantity: z.number().nullish(),
	overageRatedAmount: z.number().nullish(),
	account: responseAccount1715.nullish(),
	prepaidBalance: responsePrepaidBalance1790.nullish(),
});
export const responseQueryValidityPeriodSummarysResult1858 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1857).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args631 = z.strictObject({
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
	pageSize: z.int().min(1).max(99).optional(),
	cursor: z.string().optional(),
	'sort[]': z.array(z.string()).optional(),
	'expand[]': z.array(z.literal(['account', 'prepaidbalance'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args632 = z.strictObject({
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
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	pageSize: z.int().min(1).max(99).optional(),
	cursor: z.string().optional(),
	'sort[]': z.array(z.string()).optional(),
	'expand[]': z.array(z.literal(['account', 'prepaidbalance'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseQueryCustomObjectsResult1859 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(z.record(z.string(), z.json())).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args633 = z.strictObject({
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
	'custom-object-name': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	pageSize: z.int().min(1).max(99).optional(),
	cursor: z.string().optional(),
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args634 = z.strictObject({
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
	'custom-object-name': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	pageSize: z.int().min(1).max(99).optional(),
	cursor: z.string().optional(),
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const result634 = z.record(z.string(), z.json());
export const responseQueryContactSnapshotsResult1860 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseBillToContactSnapshot1718).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDataItem1861 = z.object({
	id: z.string().min(1),
	invoiceItemId: z.string().nullish(),
	creditMemoItemId: z.string().nullable().nullish(),
	chargeType: z.string().nullish(),
	chargeModel: z.string().nullish(),
	formula: z.string().nullish(),
	calculation: z.string().nullish(),
	calculatedAmount: z.number().nullish(),
	currency: z.string().nullish(),
	unitOfMeasure: z.string().nullish(),
	quantity: z.number().nullable().nullish(),
	billedQuantity: z.number().nullable().nullish(),
	billedAmount: z.number().nullable().nullish(),
	isProration: z.boolean().nullish(),
	isCredit: z.boolean().nullish(),
	listPriceBase: z.string().nullish(),
	billingCycleDay: z.int().nullish(),
	billingCycleType: z.string().nullish(),
	billingPeriod: z.string().nullish(),
	specificBillingPeriod: z.string().nullish(),
	validityPeriodType: z.string().nullish(),
	billingPeriodAlignment: z.string().nullish(),
	alignmentStartDate: z.string().nullish(),
	amountWithoutTax: z.number().nullish(),
	isInclusiveTaxNoRounding: z.boolean().nullish(),
	isProrationPartialPeriod: z.boolean().nullish(),
	isProrateMonthlyCharges: z.boolean().nullish(),
	isProrateWeeklyCharges: z.boolean().nullish(),
	prorationUnitRule: z.string().nullish(),
	daysInMonthRule: z.string().nullish(),
	recurringCreditProrationOptionRule: z.string().nullish(),
	isCreditWithOriginalCE: z.boolean().nullish(),
	isProrateDiscountCredit: z.boolean().nullish(),
	stackedDiscountClassApplyRule: z.string().nullish(),
	recurringPeriodStart: z.string().nullish(),
	recurringPeriodEnd: z.string().nullish(),
	chargeStartDate: z.string().nullish(),
	chargeEndDate: z.string().nullish(),
	subStartDate: z.string().nullish(),
	subEndDate: z.string().nullish(),
	termStartDate: z.string().nullish(),
	termEndDate: z.string().nullish(),
	creditOption: z.string().nullish(),
	fundingPrice: z.number().nullish(),
	totalBalance: z.number().nullish(),
	remainingBalance: z.number().nullish(),
	originalBillingPeriodStart: z.string().nullish(),
	originalBillingPeriodEnd: z.string().nullish(),
	originalAmount: z.number().nullish(),
	basePrice: z.number().nullish(),
	discountClass: z.string().nullish(),
	discountClassOrder: z.int().nullish(),
	discountLevel: z.string().nullish(),
	discountApplySequence: z.int().nullish(),
	discountSchedulePeriodStart: z.string().nullish(),
	discountSchedulePeriodEnd: z.string().nullish(),
	regularChargeAmount: z.number().nullish(),
	regularChargeAmountLeft: z.number().nullish(),
	originalRegularChargeAmount: z.number().nullish(),
	discountBalanceFormula: z.string().nullish(),
});
export const responseQueryRatingDetailsResult1862 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1861).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputQueryStatus1863 = z.literal([
	'accepted',
	'in_progress',
	'completed',
	'failed',
	'cancelled',
]);
export const responseQueryStatus1864 = z.literal([
	'submitted',
	'accepted',
	'in_progress',
	'completed',
	'failed',
	'cancelled',
]);
export const responseDataItem1865 = z.object({
	createdBy: z.string().nullish(),
	id: z.string().min(1),
	query: z.string().nullish(),
	remainingRetries: z.int().nullish(),
	sourceData: z.string().nullish(),
	updatedOn: z.string().nullish(),
	useIndexJoin: z.boolean().nullish(),
	dataFile: z.string().nullish(),
	outputRows: z.int().nullish(),
	processingTime: z.int().nullish(),
	queryStatus: responseQueryStatus1864.nullish(),
});
export const responseGetDataQueryJobsResult1866 = z
	.object({ data: z.array(responseDataItem1865).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args639 = z.strictObject({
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
	queryStatus: inputQueryStatus1863.optional(),
	pageSize: z.int().max(1000).optional(),
});
export const inputPostDataQueryJobBody1867 = z.strictObject({
	columnSeparator: z.string().optional(),
	compression: z.literal(['NONE', 'GZIP', 'ZIP']),
	encryptionKey: z.string().optional(),
	output: z.strictObject({ target: z.literal(['S3']) }),
	outputFormat: z.literal(['JSON', 'CSV', 'TSV', 'DSV']),
	query: z.string(),
	readDeleted: z.boolean().optional(),
	sourceData: z.literal(['LIVE', 'WAREHOUSE']).optional(),
	useIndexJoin: z.boolean().optional(),
	warehouseSize: z.literal(['xsmall', 'NULL']).optional(),
});
export const responsePostDataQueryJobResult1868 = z
	.object({ data: responseDataItem1865.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args640 = z.strictObject({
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
	body: inputPostDataQueryJobBody1867,
});
export const responseData1869 = z.object({
	createdBy: z.string().nullish(),
	id: z.string().min(1),
	query: z.string().nullish(),
	remainingRetries: z.int().nullish(),
	sourceData: z.string().nullish(),
	updatedOn: z.string().nullish(),
	useIndexJoin: z.boolean().nullish(),
	queryStatus: z.literal(['cancelled']).nullish(),
});
export const responseDeleteDataQueryJobResult1870 = z
	.object({ data: responseData1869.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args641 = z.strictObject({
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
	'job-id': z
		.string()
		.min(64)
		.max(64)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args642 = z.strictObject({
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
	'job-id': z
		.uuid()
		.min(36)
		.max(36)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputDeleted1871 = z.strictObject({
	column: z.string().optional(),
	format: z.string().optional(),
});
export const inputQueriesItem1872 = z.strictObject({
	apiVersion: z.string().optional(),
	convertToCurrencies: z.string().optional(),
	deleted: inputDeleted1871.optional(),
	name: z.string(),
	query: z.string(),
	type: z.literal(['zoql', 'zoqlexport']).optional(),
});
export const inputPostBatchQueryJobBody1873 = z.strictObject({
	dateTimeUtc: z.boolean().optional(),
	format: z.literal(['csv', 'zip', 'gzip']).optional(),
	incrementalTime: z.string().optional(),
	name: z.string().optional(),
	notifyUrl: z.string().optional(),
	nullReplacement: z.string().optional(),
	offset: z.int().optional(),
	partner: z.string().optional(),
	project: z.string().optional(),
	queries: z.array(inputQueriesItem1872).optional(),
	sourceData: z.literal(['LIVE']).optional(),
	useQueryLabels: z.boolean().optional(),
	version: z.number().optional(),
});
export const responseDeleted1874 = z
	.object({ column: z.string().nullish(), format: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStatus1875 = z.literal([
	'submitted',
	'pending',
	'executing',
	'completed',
	'aborted',
	'deleted_notallowed',
]);
export const responseBatchesItem1876 = z.object({
	apiVersion: z.string().nullish(),
	batchId: z.string(),
	batchType: z.literal(['zoql', 'zoqlexport']),
	deleted: responseDeleted1874.nullish(),
	full: z.boolean().nullish(),
	name: z.string(),
	query: z.string(),
	recordCount: z.string().nullish(),
	status: responseStatus1875,
});
export const responseStatus1877 = z.literal([
	'submitted',
	'executing',
	'completed',
	'error',
	'aborted',
	'cancelled',
]);
export const responsePostBatchQueryJobResult1878 = z.object({
	batches: z.array(responseBatchesItem1876).nullish(),
	encrypted: z.literal(['pgp', 'none']).nullish(),
	format: z.literal(['CSV', 'ZIP', 'GZIP']).nullish(),
	id: z.string().min(1),
	incrementalTime: z.string().nullish(),
	name: z.string().nullish(),
	notifyUrl: z.string().nullish(),
	offset: z.int().nullish(),
	partner: z.string().nullish(),
	project: z.string().nullish(),
	sourceData: z.string().nullish(),
	status: responseStatus1877.nullish(),
	useLastCompletedJobQueries: z.boolean().nullish(),
	version: z.number().nullish(),
});
export const args643 = z.strictObject({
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
	body: inputPostBatchQueryJobBody1873,
});
export const responseBatchesItem1879 = z
	.object({
		apiVersion: z.string().nullish(),
		batchId: z.string().nullish(),
		batchType: z.literal(['zoql', 'zoqlexport']).nullish(),
		fileId: z.string().nullish(),
		full: z.boolean().nullish(),
		message: z.string().nullish(),
		name: z.string().nullish(),
		query: z.string().nullish(),
		recordCount: z.string().nullish(),
		segments: z.array(z.json()).nullish(),
		status: responseStatus1875.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetLastBatchQueryJobResult1880 = z.object({
	batches: z.array(responseBatchesItem1879).nullish(),
	encrypted: z.literal(['pgp', 'none']).nullish(),
	format: z.literal(['CSV', 'ZIP', 'GZIP']).nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	partner: z.string().nullish(),
	project: z.string().nullish(),
	sourceData: z.string().nullish(),
	startTime: z.string().nullish(),
	status: responseStatus1877.nullish(),
	version: z.number().nullish(),
});
export const args644 = z.strictObject({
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
	partner: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	project: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseBatchesItem1881 = z
	.object({
		batchId: z.string().nullish(),
		batchType: z.literal(['zoql', 'zoqlexport']).nullish(),
		fileId: z.string().nullish(),
		message: z.string().nullish(),
		name: z.string().nullish(),
		query: z.string().nullish(),
		recordCount: z.string().nullish(),
		segments: z.array(z.json()).nullish(),
		status: responseStatus1875.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDeleteBatchQueryJobResult1882 = z.object({
	batches: z.array(responseBatchesItem1881).nullish(),
	format: z.literal(['CSV', 'ZIP', 'GZIP']).nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	sourceData: z.string().nullish(),
	status: responseStatus1877.nullish(),
	version: z.number().nullish(),
});
export const args645 = z.strictObject({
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
	jobid: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputObjectType1883 = z.literal([
	'account',
	'accountingcode',
	'accountingperiod',
	'account-legacy',
	'advanced-accounts-and-contact',
	'amendment',
	'bill-run',
	'bill-run-batches',
	'bill-run-filters',
	'contact',
	'credit-memo',
	'credit-memo-from-charge',
	'credit-memo-from-invoice',
	'debit-memo',
	'debit-memo-from-charge',
	'debit-memo-from-invoice',
	'invoice',
	'journal-entry',
	'journal-run',
	'omni-channel-subscription',
	'order',
	'order-create-order-line-item',
	'order-create-subscription-existing-account',
	'order-create-subscription-existing-account-with-volume-charge',
	'order-create-subscription-with-new-account',
	'order-remove-product',
	'order-update-subscription-add-product',
	'order-update-subscription-change-plan',
	'order-update-subscription-price-quantity-change',
	'payment',
	'payment-profile',
	'payment-schedule',
	'payment-schedule-item',
	'payments-simple',
	'payments-unapply',
	'product',
	'product-charge-definition',
	'product-rate-plan',
	'product-rate-plan-charge',
	'product-rate-plan-charge-tier',
	'product-rate-plan-definition',
	'refund',
	'refund-legacy',
	'revenue-accounting-code',
	'subscription',
	'subscription-add-rate-plan',
	'subscription-change-rate-plan',
	'subscription-remove-rate-plan',
	'subscription-update-rate-plan',
	'taxation-item',
	'unitofmeasure',
	'usage',
]);
export const inputMappingsItem1884 = z.strictObject({
	source: z.string(),
	target: z.string(),
	type: z.literal(['array', 'string', 'number', 'boolean']).optional(),
	arrayType: z.literal(['string', 'number', 'boolean']).optional(),
});
export const inputCreateBulkJobBody1885 = z.strictObject({
	name: z.string(),
	objectType: inputObjectType1883,
	mappings: z.array(inputMappingsItem1884).optional(),
	headers: z.array(z.string()).optional(),
	rowIdHeader: z.string().optional(),
	delimiter: z.string().optional(),
	hasHeaders: z.boolean().optional(),
	fileType: z.literal(['csv', 'jsonl']).optional(),
	jobType: z.literal(['Import', 'Delete', 'Update', 'Cancel']).optional(),
	isCustomObject: z.boolean().optional(),
	customObjectNamespace: z.string().optional(),
});
export const responseUploadRequest1886 = z
	.object({
		uri: z.string().nullish(),
		fields: z.record(z.string(), z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStatus1887 = z.literal([
	'Created',
	'Submitted',
	'In Progress',
	'Aborting',
	'Completed',
	'Failed',
	'Aborted',
	'Cancelled',
	'Downloading',
]);
export const responseCreateBulkJobResult1888 = z.object({
	id: z.string().min(1),
	uploadUrl: z.string().nullish(),
	uploadRequest: responseUploadRequest1886.nullish(),
	status: responseStatus1887.nullish(),
	jobType: z.literal(['Import', 'Delete', 'Update', 'Cancel']).nullish(),
});
export const args647 = z.strictObject({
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
	body: inputCreateBulkJobBody1885.optional(),
});
export const responseGetBulkJobSummaryResult1889 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	status: responseStatus1887.nullish(),
	rowCount: z.int().nullish(),
	rowsSucceeded: z.int().nullish(),
	rowsFailed: z.int().nullish(),
	lastUpdatedAt: z.string().nullish(),
	failureReason: z.string().nullish(),
	objectType: z.string().nullish(),
	jobType: z.literal(['Import', 'Delete', 'Update', 'Cancel']).nullish(),
	isCustomObject: z.boolean().nullish(),
	customObjectNamespace: z.string().nullish(),
	dataSourceType: z
		.literal(['UserUpload', 'Salesforce', 'Chargebee', 'Stripe'])
		.nullish(),
	systemType: z.literal(['BILLING']).nullish(),
	fileType: z.literal(['csv', 'jsonl']).nullish(),
});
export const args649 = z.strictObject({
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
		.min(64)
		.max(64)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseCancelBulkJobResult1890 = z.object({
	id: z.string().min(1),
	status: responseStatus1887.nullish(),
});
export const responseDataItem1891 = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	status: responseStatus1887.nullish(),
	createdAt: z.int().nullish(),
	createdBy: z.string().nullish(),
	submittedAt: z.int().nullish(),
	submittedBy: z.string().nullish(),
	rowCount: z.int().nullish(),
	rowsSucceeded: z.int().nullish(),
	rowsFailed: z.int().nullish(),
	lastUpdatedAt: z.int().nullish(),
	failureReason: z.string().nullish(),
	objectType: z.string().nullish(),
	jobType: z.literal(['Import', 'Delete', 'Update', 'Cancel']).nullish(),
	isCustomObject: z.boolean().nullish(),
	customObjectNamespace: z.string().nullish(),
	dataSourceType: z
		.literal(['UserUpload', 'Salesforce', 'Chargebee', 'Stripe'])
		.nullish(),
	systemType: z.literal(['BILLING']).nullish(),
	fileType: z.literal(['csv', 'jsonl']).nullish(),
});
export const responseGetBulkJobSummariesResult1892 = z
	.object({
		data: z.array(responseDataItem1891).nullish(),
		nextPageCursor: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args652 = z.strictObject({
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
	limit: z.int().optional(),
	cursor: z.string().optional(),
	status: responseStatus1887.optional(),
});
export const responseMappingsItem1893 = z
	.object({ field: z.string().nullish(), column: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetMappingsForJobResult1894 = z
	.object({ mappings: z.array(responseMappingsItem1893).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const inputPostDataLabelingJobBody1895 = z.strictObject({
	ids: z.array(z.string()).optional(),
	objectType: z.string(),
	orgIds: z.array(z.uuid().min(36).max(36)).optional(),
	orgs: z.array(z.string()).optional(),
	query: z.string().optional(),
	queryType: z.literal(['ByZoql', 'ById']),
});
export const responsePostDataLabelingJobResult1896 = z.object({
	jobId: z.string().nullish(),
	jobStatus: z.literal(['Accepted', 'Dispatched', 'Completed']).nullish(),
	success: z.boolean(),
});
export const args654 = z.strictObject({
	'Idempotency-Key': z
		.string()
		.max(255)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Entity-Ids': z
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
	body: inputPostDataLabelingJobBody1895,
});
export const responseProgress1897 = z
	.object({
		failed: z.int().nullish(),
		labeled: z.int().nullish(),
		timeout: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetDataLabelingJobResult1898 = z.object({
	jobId: z.string().nullish(),
	jobStatus: z.literal(['Accepted', 'Dispatched', 'Completed']).nullish(),
	objectType: z.string().nullish(),
	progress: responseProgress1897.nullish(),
	success: z.boolean(),
	totalObject: z.int().nullish(),
});
export const args655 = z.strictObject({
	'Zuora-Entity-Ids': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'job-id': z
		.string()
		.min(32)
		.max(32)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPostRegenerateBookingTransactionBody1899 = z.strictObject({
	itemNumber: z.string().optional(),
	orderLineItemId: z.string().optional(),
	orderNumber: z.string().optional(),
	subscriptionId: z.string().optional(),
	subscriptionName: z.string().optional(),
	subscriptionVersion: z.int().optional(),
	ratePlanChargeId: z.string().optional(),
	chargeNumber: z.string().optional(),
	type: z
		.literal(['Subscription', 'OrderLineItem', 'DynamicUsageCharge'])
		.optional(),
});
export const responsePostRegenerateBookingTransactionResult1900 = z.object({
	idList: z.array(z.string()).nullish(),
	success: z.boolean(),
});
export const args656 = z.strictObject({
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
	onlyReSend: z.boolean().optional(),
	reMigrate: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostRegenerateBookingTransactionBody1899,
});
export const inputType1901 = z.literal([
	'Invoice',
	'CreditMemo',
	'DebitMemo',
	'InvoiceItemAdjustment',
]);
export const inputPostRegenerateBillingTransactionBody1902 = z.strictObject({
	id: z.string().optional(),
	number: z.string().optional(),
	type: inputType1901.optional(),
});
export const args657 = z.strictObject({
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
	onlyReSend: z.boolean().optional(),
	reMigrate: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostRegenerateBillingTransactionBody1902,
});
export const args658 = z.strictObject({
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
	subscriptionNumber: z.string().optional(),
	mode: z.literal(['Incremental', 'Full']).optional(),
	forRevenueRecollect: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPostGenerateRevRecEventsForDailyConsumptionBody1903 =
	z.strictObject({
		chargeSegmentNumber: z.string().optional(),
		fundId: z.string().optional(),
		originalChargeId: z.string(),
	});
export const args659 = z.strictObject({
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
	forRevenueRecollect: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostGenerateRevRecEventsForDailyConsumptionBody1903,
});
export const responsePostCreateBookingDateBackfillJobResult1904 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	jobId: z.string().nullish(),
});
export const args660 = z.strictObject({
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
});
export const responseStatus1905 = z.literal([
	'ACCEPTED',
	'PROCESSING',
	'COMPLETED',
	'FAILED',
	'STOPPED',
]);
export const responseJobsItem1906 = z.object({
	id: z.string().min(1),
	createdOn: z.int().nullish(),
	createdOnReadable: z.string().nullish(),
	updatedOn: z.int().nullish(),
	updatedOnReadable: z.string().nullish(),
	updatedByUsername: z.string().nullish(),
	status: responseStatus1905.nullish(),
	type: z.literal(['BookingDate', 'RatePlanCharge', 'OrderLineItem']).nullish(),
	batchSentCount: z.int().nullish(),
	batchFinishedCount: z.int().nullish(),
	errorCount: z.int().nullish(),
	progress: z.string().nullish(),
});
export const responseGetListBookingDateBackfillJobsResult1907 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	jobs: z.array(responseJobsItem1906).nullish(),
});
export const args661 = z.strictObject({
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
export const responseGetBookingDateBackfillJobByIdResult1908 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	job: responseJobsItem1906.nullish(),
});
export const args662 = z.strictObject({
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
	jobId: z
		.string()
		.min(32)
		.max(32)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args663 = z.strictObject({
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
	jobId: z
		.string()
		.min(32)
		.max(32)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ status: z.literal(['Stopping']) }).optional(),
});
export const responseImportType1909 = z.literal([
	'ProductRatePlanCharge',
	'RatePlanCharge',
	'InvoiceDetail',
	'MemoDetail',
	'InvoiceItemAdjustment',
]);
export const responseStatus1910 = z.literal([
	'Pending',
	'Processing',
	'Completed',
	'Canceled',
	'Failed',
	'Stopping',
	'Stopped',
]);
export const responseJob1911 = z.object({
	id: z.string().min(1),
	importType: responseImportType1909.nullish(),
	uploadedFileId: z.string().nullish(),
	uploadedFileName: z.string().nullish(),
	uploadedFileUrl: z.string().nullish(),
	uploadedFileSize: z.string().nullish(),
	inputFileSize: z.int().nullish(),
	outputSize: z.string().nullish(),
	outputType: z.string().nullish(),
	outputFileSize: z.int().nullish(),
	resultFileId: z.string().nullish(),
	resultFileName: z.string().nullish(),
	resultFileUrl: z.string().nullish(),
	uploadedBy: z.string().nullish(),
	uploadedOn: z.string().nullish(),
	completedOn: z.string().nullish(),
	startedProcessingOn: z.string().nullish(),
	totalCount: z.int().nullish(),
	failedCount: z.int().nullish(),
	status: responseStatus1910.nullish(),
	failureMessage: z.string().nullish(),
	processedCount: z.int().nullish(),
	successCount: z.int().nullish(),
	remainingTime: z.int().nullish(),
	remainingTimeText: z.string().nullish(),
	completedPercentage: z.int().nullish(),
});
export const responseGetDataBackfillJobByIdResult1912 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	job: responseJob1911.nullish(),
});
export const responseGetListDataBackfillJobsResult1913 = z.object({
	processId: z.string().nullish(),
	requestId: z.string().nullish(),
	success: z.boolean(),
	jobs: z.array(responseJob1911).nullish(),
});
export const args666 = z.strictObject({
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPostCreateAutoBackfillJobBody1914 = z.strictObject({
	type: z.literal(['RatePlanCharge', 'OrderLineItem']),
	batchSize: z.int().min(1).max(1000).optional(),
	dryRun: z.boolean().optional(),
});
export const args668 = z.strictObject({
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
	body: inputPostCreateAutoBackfillJobBody1914,
});
export const inputActionPostcreateBody1915 = z.strictObject({
	objects: z.array(z.record(z.string(), z.json())),
	type: z.string(),
});
export const responseActionPostcreateResult1916 = z.array(
	z.object({ Id: z.string().nullish(), Success: z.boolean() }),
);
export const args671 = z.strictObject({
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
	body: inputActionPostcreateBody1915,
});
export const args672 = z.strictObject({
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
	body: z.strictObject({ ids: z.array(z.string()), type: z.string() }),
});
export const inputActionPostqueryBody1917 = z.strictObject({
	conf: z.strictObject({ batchSize: z.int().optional() }).optional(),
	queryString: z.string(),
});
export const responseActionPostqueryResult1918 = z
	.object({
		done: z.boolean().nullish(),
		queryLocator: z.string().nullish(),
		records: z.array(z.record(z.string(), z.json())).nullish(),
		size: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args673 = z.strictObject({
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
	body: inputActionPostqueryBody1917,
});
export const inputActionPostqueryMoreBody1919 = z.strictObject({
	conf: z.strictObject({ batchSize: z.int().optional() }).optional(),
	queryLocator: z.string(),
});
export const args674 = z.strictObject({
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
	body: inputActionPostqueryMoreBody1919,
});
export const inputObjectsItem1920 = z.strictObject({
	Id: z.string(),
	fieldsToNull: z.array(z.string()).optional(),
});
export const inputActionPostupdateBody1921 = z.strictObject({
	objects: z.array(inputObjectsItem1920),
	type: z.string(),
});
export const args675 = z.strictObject({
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
	body: inputActionPostupdateBody1921,
});
export const responseStatus1922 = z.literal([
	'ACTIVE',
	'ARCHIVING',
	'ARCHIVED',
	'RESTORE_ACCEPTED',
	'RESTORE_IN_PROGRESS',
	'RESTORED',
]);
export const responsePutFilesResult1923 = z.object({
	success: z.boolean(),
	fileId: z.string().nullish(),
	status: responseStatus1922.nullish(),
});
export const args676 = z.strictObject({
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
	'file-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetFileStatusResult1924 = z.object({
	success: z.boolean(),
	accessible: z.boolean().nullish(),
	status: responseStatus1922.nullish(),
});
export const responseObjectGetimportResult1925 = z
	.object({
		CreatedById: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		Id: z.string().nullish(),
		ImportType: z.string().nullish(),
		ImportedCount: z.int().nullish(),
		Md5: z.string().nullish(),
		Name: z.string().nullish(),
		OriginalResourceUrl: z.string().nullish(),
		ResultResourceUrl: z.string().nullish(),
		Status: z.string().nullish(),
		StatusReason: z.string().nullish(),
		TotalCount: z.int().nullish(),
		UpdatedById: z.string().nullish(),
		UpdatedDate: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRatesValue1926 = z
	.object({ providerExchangeRateDate: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetCustomExchangeRatesResult1927 = z.object({
	inverse: z.boolean().nullish(),
	rateSetName: z.string().nullish(),
	rates: z.record(z.string(), responseRatesValue1926).nullish(),
	success: z.boolean(),
});
export const args679 = z.strictObject({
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
	currency: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	startDate: z.string(),
	endDate: z.string(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const args680 = z.strictObject({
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
	'attachment-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseGetAttachmentsResult1928 = z.object({
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	fileContentType: z.string().nullish(),
	fileId: z.string().nullish(),
	fileName: z.string().nullish(),
	id: z.string().min(1),
	organizationLabel: z.string().nullish(),
	success: z.boolean(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
export const args682 = z.strictObject({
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
	'attachment-id': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ fileName: z.string().optional() }).optional(),
});
export const inputObjectType1929 = z.literal([
	'account',
	'invoice',
	'subscription',
	'creditmemo',
	'debitmemo',
]);
export const responseAttachmentsItem1930 = z.object({
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	fileContentType: z.string().nullish(),
	fileId: z.string().nullish(),
	fileName: z.string().nullish(),
	id: z.string().min(1),
	organizationLabel: z.string().nullish(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
export const responseGetAttachmentsListResult1931 = z.object({
	attachments: z.array(responseAttachmentsItem1930).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args683 = z.strictObject({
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
	'object-type': inputObjectType1929.refine((value) =>
		/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
	),
	'object-key': z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseListMetadataObjectsResultItem1932 = z.object({
	objectName: z.string(),
	label: z.string(),
	category: z.string().nullish(),
	supportCustomField: z.boolean(),
	href: z.string().nullish(),
});
export const args684 = z.strictObject({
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
	context: z.literal(['DQ', 'OQ']),
});
export const result684 = z.array(responseListMetadataObjectsResultItem1932);
