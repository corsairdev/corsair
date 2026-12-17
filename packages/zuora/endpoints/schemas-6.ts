// Generated from https://developer.zuora.com/yaml/apis/zuora-openapi-full-compact.yaml
import { z } from 'zod';
import {
	inputBillCycleType59,
	inputBillingPeriod60,
	inputChargeModel74,
	inputListPriceBase64,
	inputUpToPeriodsType68,
	inputWeeklyBillCycleDay70,
	responseApplyDiscountTo40,
	responseBillingPeriodAlignment41,
	responseChargeFunction15,
	responseOverageCalculationOption49,
	responseRevenueRecognitionTiming45,
	responseRevRecTriggerCondition22,
	responseValidityPeriodType24,
} from './schemas-1';
import {
	inputBillingRule386,
	inputCancellationPolicy422,
	inputEffectivePolicy424,
	inputTriggerEvent417,
} from './schemas-2';
import { responseError970, responseState803 } from './schemas-3';
import {
	inputMethodType1159,
	inputRevRecTriggerCondition1052,
	inputStatus1111,
	responseEinvoiceStatus1057,
	responseGatewayState1162,
	responseSourceItemType1084,
	responseSourceItemType1148,
	responseSourceItemType1206,
	responseSourceType1113,
	responseSourceType1171,
	responseStatus1299,
	responseTaxStatus1058,
} from './schemas-4';
import {
	inputCalloutAuth1569,
	inputDateRangeType1516,
	inputFilterRule1572,
	inputMitTransactionSource1394,
	inputStatus1413,
	inputStatus1450,
	inputTargetAccountCategory1515,
	responseBankTransferType1382,
	responseCalloutAuth1574,
	responseCardClass1369,
	responseHmacAlgorithm1575,
	responseStatus1304,
	responseStatus1519,
} from './schemas-5';
export const args479 = z.strictObject({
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
export const inputCallout1581 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10).optional(),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']).optional(),
	name: z.string().max(255).optional(),
});
export const inputCallout1582 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10).optional(),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']).optional(),
	name: z.string().max(255).optional(),
	requiredAuth: z.boolean().optional(),
	calloutAuth: inputCalloutAuth1569.optional(),
});
export const inputCallout1583 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10).optional(),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']).optional(),
	name: z.string().max(255).optional(),
	requiredOauth2: z.boolean().optional(),
	oauth2ProviderId: z.json().optional(),
});
export const inputPutUpdateNotificationDefinitionBody1584 = z.strictObject({
	active: z.boolean().optional(),
	associatedAccount: z.string().optional(),
	callout: z
		.union([inputCallout1581, inputCallout1582, inputCallout1583])
		.optional(),
	calloutActive: z.boolean().optional(),
	calloutTemplateIds: z.array(z.string()).optional(),
	communicationProfileId: z.string().optional(),
	communicationProfileIds: z.array(z.string()).optional(),
	emailActive: z.boolean().optional(),
	emailTemplateId: z.string().optional(),
	filterRule: inputFilterRule1572.optional(),
	filterRuleParams: z.record(z.string(), z.string()).nullable().optional(),
	name: z.string().max(255).optional(),
});
export const args480 = z.strictObject({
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
	body: inputPutUpdateNotificationDefinitionBody1584,
});
export const inputCcEmailType1585 = z.literal([
	'BillToContact',
	'SoldToContact',
	'ShipToContact',
	'SpecificEmails',
	'TenantAdmin',
	'BillToAndSoldToContacts',
	'RunOwner',
	'AllContacts',
	'InvoiceOwnerBillToContact',
	'InvoiceOwnerSoldToContact',
	'InvoiceOwnerShipToContact',
	'InvoiceOwnerBillToAndSoldToContacts',
	'InvoiceOwnerAllContacts',
]);
export const inputEncodingType1586 = z.literal([
	'UTF8',
	'Shift_JIS',
	'ISO_2022_JP',
	'EUC_JP',
	'X_SJIS_0213',
]);
export const inputPostCreateEmailTemplateBody1587 = z.strictObject({
	active: z.boolean().optional(),
	bccEmailAddress: z.email().optional(),
	ccEmailAddress: z.string().optional(),
	ccEmailType: inputCcEmailType1585.optional(),
	emailBody: z.string(),
	emailHeaders: z.record(z.string(), z.string()).optional(),
	emailSubject: z.string(),
	encodingType: inputEncodingType1586.optional(),
	eventCategory: z.number().optional(),
	eventTypeName: z.string().optional(),
	eventTypeNamespace: z.string().optional(),
	fromEmailAddress: z.string().optional(),
	fromEmailType: z.literal(['TenantEmail', 'RunOwner', 'SpecificEmail']),
	fromName: z.string().optional(),
	isHtml: z.boolean().optional(),
	name: z.string().max(255),
	replyToEmailAddress: z.string().optional(),
	replyToEmailType: z
		.literal(['TenantEmail', 'RunOwner', 'SpecificEmail'])
		.optional(),
	toEmailAddress: z.string().optional(),
	toEmailType: inputCcEmailType1585,
});
export const responsePostCreateEmailTemplateResult1588 = z.object({
	active: z.boolean().nullish(),
	bccEmailAddress: z.string().nullish(),
	ccEmailAddress: z.string().nullish(),
	ccEmailType: inputCcEmailType1585.nullish(),
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	emailBody: z.string().nullish(),
	emailHeaders: z.record(z.string(), z.string()).nullish(),
	emailSubject: z.string().nullish(),
	encodingType: inputEncodingType1586.nullish(),
	eventCategory: z.number().nullish(),
	eventTypeName: z.string().nullish(),
	eventTypeNamespace: z.string().nullish(),
	fromEmailAddress: z.string().nullish(),
	fromEmailType: z
		.literal(['TenantEmail', 'RunOwner', 'SpecificEmail'])
		.nullish(),
	fromName: z.string().nullish(),
	id: z.string().min(1),
	isHtml: z.boolean().nullish(),
	name: z.string().nullish(),
	replyToEmailAddress: z.string().nullish(),
	replyToEmailType: z
		.literal(['TenantEmail', 'RunOwner', 'SpecificEmail'])
		.nullish(),
	toEmailAddress: z.string().nullish(),
	toEmailType: inputCcEmailType1585.nullish(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
export const args482 = z.strictObject({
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
	body: inputPostCreateEmailTemplateBody1587,
});
export const responseGetQueryEmailTemplatesResult1589 = z
	.object({
		data: z.array(responsePostCreateEmailTemplateResult1588).nullish(),
		next: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args483 = z.strictObject({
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
	eventCategory: z.number().optional(),
	eventTypeName: z.string().optional(),
	name: z.string().optional(),
});
export const inputPutUpdateEmailTemplateBody1590 = z.strictObject({
	active: z.boolean().optional(),
	bccEmailAddress: z.email().optional(),
	ccEmailAddress: z.string().optional(),
	ccEmailType: inputCcEmailType1585.optional(),
	emailBody: z.string().optional(),
	emailHeaders: z.record(z.string(), z.string()).optional(),
	emailSubject: z.string().optional(),
	encodingType: inputEncodingType1586.optional(),
	fromEmailAddress: z.string().optional(),
	fromEmailType: z
		.literal(['TenantEmail', 'RunOwner', 'SpecificEmail'])
		.optional(),
	fromName: z.string().optional(),
	isHtml: z.boolean().optional(),
	name: z.string().max(255).optional(),
	replyToEmailAddress: z.string().optional(),
	replyToEmailType: z
		.literal(['TenantEmail', 'RunOwner', 'SpecificEmail'])
		.optional(),
	toEmailAddress: z.string().optional(),
	toEmailType: inputCcEmailType1585.optional(),
});
export const args485 = z.strictObject({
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
	body: inputPutUpdateEmailTemplateBody1590,
});
export const inputHmacAlgorithm1591 = z.literal([
	'MD5',
	'SHA-1',
	'SHA-224',
	'SHA-256',
	'SHA-384',
	'SHA-512',
]);
export const inputCreateCalloutTemplateBody1592 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10),
	calloutHeaders: z.record(z.string(), z.string()).optional(),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	certificate: z.string().optional(),
	confirmSuccessFromResponseContent: z.boolean().optional(),
	customRequestBody: z.string().optional(),
	eventCategory: z.number().optional(),
	eventTypeName: z.string().min(1).optional(),
	eventTypeNamespace: z
		.literal(['user.notification', 'com.zuora.notification'])
		.optional(),
	hmacAlgorithm: inputHmacAlgorithm1591.optional(),
	hmacData: z.string().optional(),
	hmacKey: z.string().optional(),
	hmacOutputFormat: z.literal(['BASE64', 'HEX']).optional(),
	hmacSecret: z.string().optional(),
	hmacValue: z.string().optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']),
	name: z.string().max(255),
	useCustomRequestBody: z.boolean().optional(),
});
export const inputCreateCalloutTemplateBody1593 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10),
	calloutHeaders: z.record(z.string(), z.string()).optional(),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	certificate: z.string().optional(),
	confirmSuccessFromResponseContent: z.boolean().optional(),
	customRequestBody: z.string().optional(),
	eventCategory: z.number().optional(),
	eventTypeName: z.string().min(1).optional(),
	eventTypeNamespace: z
		.literal(['user.notification', 'com.zuora.notification'])
		.optional(),
	hmacAlgorithm: inputHmacAlgorithm1591.optional(),
	hmacData: z.string().optional(),
	hmacKey: z.string().optional(),
	hmacOutputFormat: z.literal(['BASE64', 'HEX']).optional(),
	hmacSecret: z.string().optional(),
	hmacValue: z.string().optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']),
	name: z.string().max(255),
	useCustomRequestBody: z.boolean().optional(),
	requiredAuth: z.boolean(),
	calloutAuth: inputCalloutAuth1569.optional(),
});
export const inputCreateCalloutTemplateBody1594 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10),
	calloutHeaders: z.record(z.string(), z.string()).optional(),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	certificate: z.string().optional(),
	confirmSuccessFromResponseContent: z.boolean().optional(),
	customRequestBody: z.string().optional(),
	eventCategory: z.number().optional(),
	eventTypeName: z.string().min(1).optional(),
	eventTypeNamespace: z
		.literal(['user.notification', 'com.zuora.notification'])
		.optional(),
	hmacAlgorithm: inputHmacAlgorithm1591.optional(),
	hmacData: z.string().optional(),
	hmacKey: z.string().optional(),
	hmacOutputFormat: z.literal(['BASE64', 'HEX']).optional(),
	hmacSecret: z.string().optional(),
	hmacValue: z.string().optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']),
	name: z.string().max(255),
	useCustomRequestBody: z.boolean().optional(),
	requiredOauth2: z.boolean(),
	oauth2ProviderId: z.json().optional(),
});
export const inputCreateCalloutTemplateBody1595 = z.union([
	inputCreateCalloutTemplateBody1592,
	inputCreateCalloutTemplateBody1593,
	inputCreateCalloutTemplateBody1594,
]);
export const responseCreateCalloutTemplateResult1596 = z.object({
	active: z.boolean().nullish(),
	calloutAuth: responseCalloutAuth1574.nullish(),
	calloutBaseurl: z.string().nullish(),
	calloutHeaders: z.record(z.string(), z.string()).nullable().nullish(),
	calloutParams: z.record(z.string(), z.string()).nullable().nullish(),
	calloutRetry: z.boolean().nullish(),
	confirmSuccessFromResponseContent: z.boolean().nullish(),
	contentType: z.string().nullish(),
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	customRequestBody: z.string().nullable().nullish(),
	eventCategory: z.number().nullish(),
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
});
export const args487 = z.strictObject({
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
	body: inputCreateCalloutTemplateBody1595,
});
export const responseGetCalloutTemplatesResult1597 = z
	.object({
		data: z.array(responseCreateCalloutTemplateResult1596).nullish(),
		next: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputUpdateCalloutTemplateBody1598 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10).optional(),
	calloutHeaders: z.record(z.string(), z.string()).optional(),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	certificate: z.string().optional(),
	confirmSuccessFromResponseContent: z.boolean().optional(),
	customRequestBody: z.string().optional(),
	hmacAlgorithm: inputHmacAlgorithm1591.optional(),
	hmacData: z.string().optional(),
	hmacKey: z.string().optional(),
	hmacOutputFormat: z.literal(['BASE64', 'HEX']).optional(),
	hmacSecret: z.string().optional(),
	hmacValue: z.string().optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']).optional(),
	name: z.string().max(255).optional(),
	useCustomRequestBody: z.boolean().optional(),
});
export const inputUpdateCalloutTemplateBody1599 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10).optional(),
	calloutHeaders: z.record(z.string(), z.string()).optional(),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	certificate: z.string().optional(),
	confirmSuccessFromResponseContent: z.boolean().optional(),
	customRequestBody: z.string().optional(),
	hmacAlgorithm: inputHmacAlgorithm1591.optional(),
	hmacData: z.string().optional(),
	hmacKey: z.string().optional(),
	hmacOutputFormat: z.literal(['BASE64', 'HEX']).optional(),
	hmacSecret: z.string().optional(),
	hmacValue: z.string().optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']).optional(),
	name: z.string().max(255).optional(),
	useCustomRequestBody: z.boolean().optional(),
	requiredAuth: z.boolean().optional(),
	calloutAuth: inputCalloutAuth1569.optional(),
});
export const inputUpdateCalloutTemplateBody1600 = z.strictObject({
	active: z.boolean().optional(),
	calloutBaseurl: z.string().min(10).optional(),
	calloutHeaders: z.record(z.string(), z.string()).optional(),
	calloutParams: z.record(z.string(), z.string()).optional(),
	calloutRetry: z.boolean().optional(),
	certificate: z.string().optional(),
	confirmSuccessFromResponseContent: z.boolean().optional(),
	customRequestBody: z.string().optional(),
	hmacAlgorithm: inputHmacAlgorithm1591.optional(),
	hmacData: z.string().optional(),
	hmacKey: z.string().optional(),
	hmacOutputFormat: z.literal(['BASE64', 'HEX']).optional(),
	hmacSecret: z.string().optional(),
	hmacValue: z.string().optional(),
	httpMethod: z.literal(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']).optional(),
	name: z.string().max(255).optional(),
	useCustomRequestBody: z.boolean().optional(),
	requiredOauth2: z.boolean().optional(),
	oauth2ProviderId: z.json().optional(),
});
export const inputUpdateCalloutTemplateBody1601 = z.union([
	inputUpdateCalloutTemplateBody1598,
	inputUpdateCalloutTemplateBody1599,
	inputUpdateCalloutTemplateBody1600,
]);
export const args490 = z.strictObject({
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
	body: inputUpdateCalloutTemplateBody1601,
});
export const inputCreateReusableBlockBody1602 = z.strictObject({
	active: z.boolean().optional(),
	category: z.literal(['Headers', 'Footers', 'Other']),
	content: z.string(),
	name: z.string(),
	number: z.string().optional(),
	tags: z.array(z.string()).optional(),
});
export const responseCreateReusableBlockResult1603 = z.object({
	active: z.boolean().nullish(),
	category: z.literal(['Headers', 'Footers', 'Other']).nullish(),
	content: z.string().nullish(),
	createdBy: z.string().nullish(),
	createdOn: z.string().nullish(),
	id: z.string().min(1),
	name: z.string().nullish(),
	number: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	updatedBy: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
export const args492 = z.strictObject({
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
	body: inputCreateReusableBlockBody1602,
});
export const responseGetReusableBlocksResult1604 = z
	.object({
		data: z.array(responseCreateReusableBlockResult1603).nullish(),
		next: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args493 = z.strictObject({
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
	limit: z.int().min(1).max(5000).optional(),
	activeOnly: z.boolean().optional(),
	category: z.literal(['Headers', 'Footers', 'Other']).optional(),
	name: z.string().optional(),
	tag: z.array(z.string()).optional(),
});
export const args494 = z.strictObject({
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
	blockKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputUpdateReusableBlockBody1605 = z.strictObject({
	active: z.boolean().optional(),
	category: z.literal(['Headers', 'Footers', 'Other']).optional(),
	content: z.string().optional(),
	name: z.string().optional(),
	number: z.string().optional(),
	tags: z.array(z.string()).optional(),
});
export const args495 = z.strictObject({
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
	blockKey: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateReusableBlockBody1605,
});
export const responseDeleteDeleteNotificationHistoryForAccountResult1606 =
	z.object({
		accountId: z.string().nullish(),
		createdBy: z.string().nullish(),
		createdOn: z.int().nullish(),
		id: z.string().min(1),
		status: z.literal(['RUNNING', 'FINISHED', 'FAILED']).nullish(),
		tenantId: z.string().nullish(),
	});
export const args497 = z.strictObject({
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
	accountId: z.string(),
});
export const args499 = z.strictObject({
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
	body: z.array(z.string()),
});
export const result499 = z.record(z.string(), responseError970);
export const responseCalloutHistoriesItem1607 = z.object({
	attemptedNum: z.int().nullish(),
	createTime: z.string().nullish(),
	eventCategory: z.string().nullish(),
	eventContext: z.record(z.string(), z.json()).nullish(),
	notification: z.string().nullish(),
	requestMethod: z.string().nullish(),
	requestUrl: z.string().nullish(),
	responseCode: z.int().nullish(),
	responseContent: z.string().nullish(),
	success: z.boolean(),
});
export const responseGetCalloutHistoryResult1608 = z.object({
	calloutHistories: z.array(responseCalloutHistoriesItem1607).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args501 = z.strictObject({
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
	endTime: z.string().optional(),
	startTime: z.string().optional(),
	objectId: z.string().optional(),
	failedOnly: z.boolean().optional(),
	eventCategory: z.string().optional(),
	includeResponseContent: z.boolean().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const responseEmailHistoriesItem1609 = z
	.object({
		accountId: z.string().nullish(),
		bcc: z.string().nullish(),
		cc: z.string().nullish(),
		eventCategory: z.string().nullish(),
		fromEmail: z.string().nullish(),
		notification: z.string().nullish(),
		replyTo: z.string().nullish(),
		result: z.string().nullish(),
		sendTime: z.string().nullish(),
		subject: z.string().nullish(),
		toEmail: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetEmailHistoryResult1610 = z.object({
	emailHistories: z.array(responseEmailHistoriesItem1609).nullish(),
	nextPage: z.string().nullish(),
	success: z.boolean(),
});
export const args502 = z.strictObject({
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
	endTime: z.string().optional(),
	startTime: z.string().optional(),
	objectId: z.string().optional(),
	failedOnly: z.boolean().optional(),
	eventCategory: z.number().optional(),
	'Zuora-Version': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
export const inputPropertiesValue1611 = z.strictObject({
	displayName: z.boolean().optional(),
	format: z.string().optional(),
	label: z.string(),
	maxLength: z.int().optional(),
	multiselect: z.boolean().optional(),
	type: z.string(),
});
export const inputRecordConstraints1612 = z.strictObject({
	create: z
		.strictObject({ enforceValidMapping: z.boolean().optional() })
		.optional(),
});
export const inputRelationshipsItem1613 = z.strictObject({
	cardinality: z.literal(['manyToOne']).optional(),
	fields: z.record(z.string(), z.string()),
	namespace: z.string(),
	object: z.string(),
	recordConstraints: inputRecordConstraints1612.optional(),
});
export const inputDefinitionsValue1614 = z.strictObject({
	auditable: z.array(z.string()).optional(),
	enableCreateRecordAuditing: z.boolean().optional(),
	enableDeleteRecordAuditing: z.boolean().optional(),
	filterable: z.array(z.string()).optional(),
	label: z.string(),
	object: z.string(),
	properties: z.record(z.string(), inputPropertiesValue1611).optional(),
	relationships: z.array(inputRelationshipsItem1613).optional(),
	required: z.array(z.string()).optional(),
	unique: z.array(z.string()).optional(),
});
export const inputPostCustomObjectDefinitionsBody1615 = z.strictObject({
	definitions: z.record(z.string(), inputDefinitionsValue1614).optional(),
});
export const responseCreatedById1616 = z
	.object({
		format: z.literal(['uuid']).nullish(),
		label: z.string().nullish(),
		origin: z.literal(['system']).nullish(),
		type: z.literal(['string']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreatedDate1617 = z
	.object({
		format: z.literal(['date-time']).nullish(),
		origin: z.literal(['system']).nullish(),
		type: z.literal(['string']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseProperties1618 = z
	.object({
		CreatedById: responseCreatedById1616.nullish(),
		CreatedDate: responseCreatedDate1617.nullish(),
		Id: responseCreatedById1616.nullish(),
		UpdatedById: responseCreatedById1616.nullish(),
		UpdatedDate: responseCreatedDate1617.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseCreate1619 = z
	.object({ enforceValidMapping: z.boolean().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRecordConstraints1620 = z
	.object({ create: responseCreate1619.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseRelationshipsItem1621 = z
	.object({
		cardinality: z.literal(['manyToOne', 'oneToMany']).nullish(),
		fields: z.record(z.string(), z.string()).nullish(),
		namespace: z.string().nullish(),
		object: z.string().nullish(),
		recordConstraints: responseRecordConstraints1620.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseSchema1622 = z
	.object({
		auditable: z.array(z.string()).nullish(),
		enableCreateRecordAuditing: z.boolean().nullish(),
		enableDeleteRecordAuditing: z.boolean().nullish(),
		filterable: z.array(z.string()).nullish(),
		label: z.string().nullish(),
		object: z.string().nullish(),
		properties: responseProperties1618.nullish(),
		relationships: z.array(responseRelationshipsItem1621).nullish(),
		required: z.array(z.string()).nullish(),
		type: z.literal(['object']).nullish(),
		unique: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDefinitionsValue1623 = z
	.object({
		CreatedById: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		Id: z.string().nullish(),
		UpdatedById: z.string().nullish(),
		UpdatedDate: z.string().nullish(),
		schema: responseSchema1622.nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePostCustomObjectDefinitionsResult1624 = z
	.object({
		count: z.int().nullish(),
		definitions: z.record(z.string(), responseDefinitionsValue1623).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args503 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostCustomObjectDefinitionsBody1615,
});
export const args504 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	select: z.literal(['type']).optional(),
});
export const inputDefinition1625 = z.strictObject({
	default: z.string().optional(),
	displayName: z.boolean().optional(),
	format: z.string().optional(),
	label: z.string().optional(),
	maxLength: z.int().optional(),
	multiselect: z.boolean().optional(),
	origin: z.literal(['custom']).optional(),
	type: z.string().optional(),
});
export const inputField1626 = z.strictObject({
	auditable: z.boolean().optional(),
	definition: inputDefinition1625.optional(),
	filterable: z.boolean().optional(),
	name: z.string().optional(),
	required: z.boolean().optional(),
	targetName: z.string().optional(),
	unique: z.boolean().optional(),
});
export const inputType1627 = z.literal([
	'addField',
	'deleteField',
	'updateField',
	'updateObject',
	'renameField',
	'addRelationship',
	'deleteRelationship',
]);
export const inputActionsItem1628 = z.strictObject({
	enableCreateRecordAuditing: z.boolean().optional(),
	enableDeleteRecordAuditing: z.boolean().optional(),
	field: inputField1626.optional(),
	label: z.string().optional(),
	namespace: z.string(),
	object: z.string(),
	relationship: inputRelationshipsItem1613.optional(),
	type: inputType1627,
});
export const inputUpdateObjectDefinitionBody1629 = z.strictObject({
	actions: z.array(inputActionsItem1628).min(1).max(1),
});
export const responseDefinition1630 = z
	.object({
		default: z.string().nullish(),
		displayName: z.boolean().nullish(),
		format: z.string().nullish(),
		label: z.string().nullish(),
		maxLength: z.int().nullish(),
		multiselect: z.boolean().nullish(),
		origin: z.literal(['custom']).nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseField1631 = z
	.object({
		auditable: z.boolean().nullish(),
		definition: responseDefinition1630.nullish(),
		filterable: z.boolean().nullish(),
		name: z.string().nullish(),
		required: z.boolean().nullish(),
		targetName: z.string().nullish(),
		unique: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseActionsItem1632 = z
	.object({
		enableCreateRecordAuditing: z.boolean().nullish(),
		enableDeleteRecordAuditing: z.boolean().nullish(),
		field: responseField1631.nullish(),
		label: z.string().nullish(),
		namespace: z.string().nullish(),
		object: z.string().nullish(),
		relationship: responseRelationshipsItem1621.nullish(),
		type: inputType1627.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseUpdateObjectDefinitionResult1633 = z
	.object({
		actions: z.array(responseActionsItem1632).nullish(),
		jobId: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args505 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputUpdateObjectDefinitionBody1629,
});
export const args506 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	object: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const inputPostCustomObjectRecordsBody1634 = z.strictObject({
	allowPartialSuccess: z.boolean().optional(),
	records: z.array(z.record(z.string(), z.json())),
});
export const responseCode1635 = z.literal([
	71012520, 71012521, 71012522, 71012523, 71012524, 71012525, 71012526,
	71012530,
]);
export const responseRecord1636 = z
	.object({
		CreatedById: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		Id: z.string().nullish(),
		UpdatedById: z.string().nullish(),
		UpdatedDate: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDetailsItem1637 = z
	.object({
		code: responseCode1635.nullish(),
		message: z.string().nullish(),
		record: responseRecord1636.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseError1638 = z
	.object({
		code: z.int().nullish(),
		details: z.array(responseDetailsItem1637).nullish(),
		message: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responsePostCustomObjectRecordsResult1639 = z
	.object({
		error: responseError1638.nullish(),
		records: z.array(responseRecord1636).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args507 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	object: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPostCustomObjectRecordsBody1634,
});
export const responseGetAllRecordsForCustomObjectTypeResult1640 = z.object({
	count: z.int(),
	records: z.array(responseRecord1636),
	cursor: z.string().nullish(),
});
export const args508 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	object: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	q: z.string().optional(),
	ids: z.string().optional(),
	pageSize: z.int().min(1).max(1000).optional(),
	cursor: z.uuid().optional(),
});
export const args509 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	object: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z
		.uuid()
		.min(36)
		.max(36)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args510 = z.strictObject({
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
	'If-Match': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	object: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z
		.uuid()
		.min(36)
		.max(36)
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.record(z.string(), z.json()),
});
export const inputAction1641 = z.strictObject({
	allowPartialSuccess: z.boolean().optional(),
	ids: z.array(z.uuid()).optional(),
	records: z.record(z.string(), z.record(z.string(), z.json())).optional(),
	type: z.literal(['delete', 'update']),
});
export const responsePostCustomObjectRecordsBatchUpdateOrDeleteResult1642 = z
	.object({ error: responseError1638.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args511 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	object: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ action: inputAction1641 }),
});
export const inputConditionsItem1643 = z.strictObject({
	field: z.string(),
	operator: z.literal(['EQ', 'GT', 'LT', 'GE', 'LE']),
	value: z.json(),
});
export const inputPostCustomObjectBulkJobBody1644 = z.strictObject({
	filter: z
		.strictObject({ conditions: z.array(inputConditionsItem1643) })
		.optional(),
	namespace: z.literal(['default', 'com_zuora']),
	object: z.string(),
	operation: z.literal(['delete', 'create', 'update']),
});
export const responseError1645 = z
	.object({ code: z.int().nullish(), message: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseStatus1646 = z.literal([
	'accepted',
	'pending',
	'in_progress',
	'completed',
	'failed',
	'cancelled',
]);
export const responsePostCustomObjectBulkJobResult1647 = z
	.object({
		CreatedById: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		Id: z.string().nullish(),
		UpdatedById: z.string().nullish(),
		UpdatedDate: z.string().nullish(),
		error: responseError1645.nullish(),
		namespace: z.literal(['default', 'com_zuora']).nullish(),
		object: z.string().nullish(),
		operation: z.literal(['delete', 'create', 'update']).nullish(),
		processingTime: z.int().nullish(),
		recordsProcessed: z.int().nullish(),
		status: responseStatus1646.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args512 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPostCustomObjectBulkJobBody1644,
});
export const inputStatus1648 = z.literal([
	'pending',
	'accepted',
	'in_progress',
	'completed',
	'failed',
	'cancelled',
]);
export const responseGetAllCustomObjectBulkJobsResult1649 = z.object({
	count: z.int().nullish(),
	cursor: z.string().nullish(),
	jobs: z.array(responsePostCustomObjectBulkJobResult1647),
});
export const args513 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	pageSize: z.int().max(100).optional(),
	cursor: z.string().optional(),
	status: inputStatus1648.optional(),
});
export const args514 = z.strictObject({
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
	'Zuora-Version': z.iso
		.date()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	id: z
		.uuid()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseDataItem1650 = z.object({
	api: z.string().nullish(),
	error: z.int().nullish(),
	httpMethod: z.string().nullish(),
	success: z.int(),
	total: z.int().nullish(),
});
export const responseGetSystemHealthApiVolumeSummaryResult1651 = z
	.object({ data: z.array(responseDataItem1650).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args516 = z.strictObject({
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
	path: z.string().optional(),
	httpMethod: z.string().optional(),
	startTime: z.string(),
	endTime: z.string(),
});
export const responseDataItem1652 = z
	.object({
		tracing_identifier: z.string().nullable().nullish(),
		latency: z.int().nullish(),
		ip: z.string().nullish(),
		response_body: z.string().nullish(),
		request_body: z.string().nullish(),
		user_id: z.string().nullish(),
		track_id: z.string().nullable().nullish(),
		request_path: z.string().nullish(),
		http_status: z.string().nullish(),
		zuora_response_code: z.string().nullish(),
		api: z.string().nullish(),
		request_id: z.string().nullish(),
		user_agent: z.string().nullish(),
		timestamp: z.string().nullish(),
		status: z.literal(['Error']).nullish(),
		http_method: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetSystemHealthApiFailureRecordsResult1653 = z
	.object({
		data: z.array(responseDataItem1652).nullish(),
		nextPage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args517 = z.strictObject({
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
	page: z.int().min(1).optional(),
	pageSize: z.int().max(40).optional(),
	path: z.string().optional(),
	httpMethod: z.string().optional(),
	responseCode: z.string().optional(),
	requestId: z.string().optional(),
	trackId: z.string().optional(),
	sort: z.string().optional(),
	startTime: z.string(),
	endTime: z.string(),
});
export const responseDataItem1654 = z
	.object({
		tracing_identifier: z.string().nullable().nullish(),
		latency: z.int().nullish(),
		ip: z.string().nullable().nullish(),
		response_body: z.string().nullable().nullish(),
		request_body: z.string().nullable().nullish(),
		user_id: z.string().nullish(),
		track_id: z.string().nullable().nullish(),
		request_path: z.string().nullish(),
		http_status: z.string().nullish(),
		zuora_response_code: z.string().nullish(),
		api: z.string().nullish(),
		request_id: z.string().nullish(),
		user_agent: z.string().nullish(),
		timestamp: z.string().nullish(),
		status: z.literal(['Error', 'Success']).nullish(),
		http_method: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetSystemHealthApiPerformanceRecordsResult1655 = z
	.object({
		data: z.array(responseDataItem1654).nullish(),
		nextPage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDataItem1656 = z
	.object({
		totalFailedAccounts: z.int().nullish(),
		totalGeneratedCreditMemos: z.int().nullish(),
		totalGeneratedInvoices: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetSystemHealthBillingDocVolumeSummaryResult1657 = z
	.object({ data: z.array(responseDataItem1656).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args519 = z.strictObject({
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
	startTime: z.string(),
	endTime: z.string(),
});
export const responseDataItem1658 = z.object({
	error: z.int().nullish(),
	paymentGatewayType: z.string().nullish(),
	paymentMethodType: z.string().nullish(),
	success: z.int(),
	total: z.int().nullish(),
});
export const responseGetSystemHealthPaymentVolumeSummaryResult1659 = z
	.object({ data: z.array(responseDataItem1658).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args520 = z.strictObject({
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
	paymentGatewayType: z.string().optional(),
	paymentMethodType: z.string().optional(),
	startTime: z.string(),
	endTime: z.string(),
});
export const responseDataItem1660 = z
	.object({
		payment_method_type: z.string().nullish(),
		amount: z.number().nullish(),
		payment_status: z.literal(['Success', 'Error']).nullish(),
		source_type: z.string().nullish(),
		payment_gateway_response_code: z.string().nullish(),
		payment_gateway_response_msg: z.string().nullish(),
		request_duration: z.int().nullish(),
		payment_number: z.string().nullish(),
		payment_id: z.string().nullish(),
		zuora_response_code: z.string().nullish(),
		currency: z.string().nullish(),
		source_id: z.string().nullish(),
		payment_gateway_type: z.string().nullish(),
		payment_date: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetSystemHealthPaymentRecordsResult1661 = z
	.object({
		data: z.array(responseDataItem1660).nullish(),
		nextPage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args521 = z.strictObject({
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
	page: z.int().min(1).optional(),
	pageSize: z.int().max(40).optional(),
	paymentGatewayType: z.string().optional(),
	paymentMethodType: z.string().optional(),
	paymentStatus: z.string().optional(),
	paymentGatewayResponseCode: z.string().optional(),
	currency: z.string().optional(),
	sort: z.string().optional(),
	startTime: z.string(),
	endTime: z.string(),
});
export const responseDataItem1662 = z
	.object({
		error_message: z.string().nullable().nullish(),
		document_number: z.string().nullish(),
		vendor_name: z.string().nullish(),
		event_source: z.string().nullish(),
		error_category: z.string().nullable().nullish(),
		account_id: z.string().nullish(),
		event_type: z.string().nullish(),
		total_duration: z.int().nullish(),
		zuora_request_id: z.string().nullish(),
		account_name: z.string().nullish(),
		vendor_duration: z.number().nullish(),
		sub_error_category: z.string().nullable().nullish(),
		status: z.literal(['Success', 'Error']).nullish(),
		timestamp: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetSystemHealthTaxRecordsResult1663 = z
	.object({
		data: z.array(responseDataItem1662).nullish(),
		nextPage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args522 = z.strictObject({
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
	page: z.int().min(1).optional(),
	pageSize: z.int().max(40).optional(),
	vendorName: z.string().optional(),
	eventType: z.string().optional(),
	status: z.string().optional(),
	sort: z.string().optional(),
	startTime: z.string(),
	endTime: z.string(),
});
export const args523 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	version_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const result523 = z.object({ id: z.int(), success: z.boolean() });
export const responseCreatedBy1664 = z
	.object({
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		work_email: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseActiveVersion1665 = z.object({
	calloutTrigger: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	created_by: responseCreatedBy1664.nullish(),
	definitionId: z.int().nullish(),
	definitionName: z.string().nullish(),
	id: z.int(),
	inputFields: z.array(z.record(z.string(), z.json())).nullish(),
	interval: z.string().nullable().nullish(),
	name: z.string().nullish(),
	ondemandTrigger: z.boolean().nullish(),
	priority: z.string().nullish(),
	scheduledTrigger: z.boolean().nullish(),
	status: z.string().nullable().nullish(),
	timezone: z.string().nullable().nullish(),
	type: z.literal(['Workflow::Setup', 'Workflow::Instance']).nullish(),
	updatedAt: z.string().nullish(),
	updated_by: responseCreatedBy1664.nullish(),
	version: z.string().nullable().nullish(),
});
export const responseDataItem1666 = z.object({
	active_version: responseActiveVersion1665.nullish(),
	callType: z.string().nullish(),
	calloutTrigger: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	id: z.int(),
	interval: z.string().nullable().nullish(),
	latest_inactive_versions: z.array(responseActiveVersion1665).nullish(),
	name: z.string().nullish(),
	ondemandTrigger: z.boolean().nullish(),
	priority: z.string().nullish(),
	scheduledTrigger: z.boolean().nullish(),
	status: z.string().nullish(),
	timezone: z.string().nullable().nullish(),
	uiPages: z.record(z.string(), z.json()).nullish(),
	ui_page_roles: z.array(z.string()).nullish(),
	updatedAt: z.string().nullish(),
	zuora_org_ids: z.array(z.string()).nullish(),
});
export const responsePagination1667 = z
	.object({
		next_page: z.string().nullish(),
		page: z.int().nullish(),
		page_length: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetWorkflowsResult1668 = z
	.object({
		data: z.array(responseDataItem1666).nullish(),
		pagination: responsePagination1667.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args524 = z.strictObject({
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
	callout_trigger: z.boolean().optional(),
	interval: z.string().optional(),
	name: z.string().optional(),
	ondemand_trigger: z.boolean().optional(),
	scheduled_trigger: z.boolean().optional(),
	page: z.int().optional(),
	page_length: z.int().optional(),
});
export const inputLinkageType1669 = z.literal([
	'Start',
	'Success',
	'Failure',
	'Iterate',
	'True',
	'False',
	'Approve',
	'Reject',
	'For Each',
]);
export const inputLinkagesItem1670 = z.strictObject({
	linkage_type: inputLinkageType1669.optional(),
	source_task_id: z.int().nullable().optional(),
	source_workflow_id: z.int().nullable().optional(),
	target_task_id: z.int().optional(),
});
export const inputActionType1671 = z.literal([
	'Ai::Llm',
	'Ai::McpCall',
	'Approval',
	'AsynchronousCallout',
	'Attachment',
	'Billing::BillRun',
	'Billing::CurrencyConversion',
	'Billing::CustomBillingDocument',
	'Billing::ReverseInvoice',
	'Callout',
	'Cancel',
	'Create',
	'CustomObject::Create',
	'CustomObject::Delete',
	'CustomObject::Query',
	'CustomObject::Update',
	'Data::Aqua',
	'Data::BillingPreviewRun',
	'Data::Link',
	'Data::Warehouse',
	'Delay',
	'Delete',
	'Download::S3',
	'Download::SFTP',
	'Email',
	'Execute::WorkflowTask',
	'Export',
	'File::BulkDataLoader',
	'File::CustomPDF::CustomDocument',
	'File::DownloadFile',
	'File::FileOperations',
	'File::FileStreamingUpload',
	'File::ZuoraImport',
	'GraphQuery',
	'If',
	'InvoiceGenerate',
	'Iterate',
	'Logic::CSVTranslator',
	'Logic::Case',
	'Logic::JSONTransform',
	'Logic::Lambda',
	'Logic::Liquid',
	'Logic::Merge',
	'Logic::ResponseFormatter',
	'Logic::XMLTransform',
	'Mediation::SendEvents',
	'NewProduct',
	'Notifications::SMS',
	'Payment::GatewayReconciliation',
	'Payment::PaymentRun',
	'Query',
	'RemoveProduct',
	'Reporting::OracleFusionReport',
	'Reporting::RunReport',
	'Resume',
	'Revenue::AllocateAction',
	'Revenue::ApplyImpairment',
	'Revenue::ApplyVc',
	'Revenue::CloseRcTask',
	'Revenue::CreateManualRc',
	'Revenue::DeferCost',
	'Revenue::DeferRevenue',
	'Revenue::EditLine',
	'Revenue::EditPobAttributes',
	'Revenue::ExpireVc',
	'Revenue::GenerateForecast',
	'Revenue::Hold',
	'Revenue::LinkDelink',
	'Revenue::MovePob',
	'Revenue::OpenRcTask',
	'Revenue::ReleaseCost',
	'Revenue::ReleaseRevenue',
	'Revenue::SwitchAllocation',
	'Revenue::SwitchLeadLine',
	'Revenue::UnfreezeRc',
	'Revenue::VoidBilling',
	'Script::JavaScript',
	'Suspend',
	'UI::Page',
	'UI::Stop',
	'UI::WebShare',
	'Update',
	'Upload::FTP',
	'Upload::S3',
	'Upload::SFTP',
	'Usage::ImportUsage',
	'UsageMediation::Filter',
	'UsageMediation::Group',
	'UsageMediation::Map',
	'UsageMediation::Sink',
	'UsageMediation::Source',
	'UsageMediation::Watermark',
	'WriteOff',
]);
export const inputStatus1672 = z
	.literal(['Queued', 'Processing', 'Pending', 'Success', 'Stopped', 'Error'])
	.nullable();
export const inputTasksItem1673 = z.strictObject({
	action_type: inputActionType1671.optional(),
	call_type: z.string().optional(),
	assignment: z.array(z.string()).optional(),
	concurrent_limit: z.int().optional(),
	created_at: z.iso.datetime({ offset: true }).optional(),
	css: z.record(z.string(), z.json()).optional(),
	data: z.record(z.string(), z.json()).optional(),
	end_time: z.string().optional(),
	error: z.string().nullable().optional(),
	error_class: z.string().nullable().optional(),
	error_details: z.string().nullable().optional(),
	id: z.int().optional(),
	instance: z.boolean().optional(),
	name: z.string().optional(),
	notes: z.string().nullable().optional(),
	object: z.string().nullable().optional(),
	object_id: z.string().nullable().optional(),
	original_task_id: z.int().nullable().optional(),
	original_workflow_id: z.int().nullable().optional(),
	parameters: z.record(z.string(), z.json()).optional(),
	priority: z.string().optional(),
	start_time: z.string().optional(),
	status: inputStatus1672.optional(),
	tags: z.array(z.string()).optional(),
	task_id: z.int().nullable().optional(),
	transient_fields: z.record(z.string(), z.json()).optional(),
	updated_at: z.iso.datetime({ offset: true }).optional(),
	workflow_id: z.int().optional(),
});
export const inputWorkflow1674 = z.strictObject({
	call_type: z.string().nullable().optional(),
	callout_trigger: z.boolean().optional(),
	created_at: z.iso.datetime({ offset: true }).optional(),
	finished_at: z.iso.datetime({ offset: true }).nullable().optional(),
	id: z.int().optional(),
	interval: z.string().nullable().optional(),
	name: z.string().optional(),
	ondemand_trigger: z.boolean().optional(),
	original_workflow_id: z.int().nullable().optional(),
	priority: z.string().optional(),
	scheduled_trigger: z.boolean().optional(),
	started_at: z.iso.datetime({ offset: true }).nullable().optional(),
	status: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	type: z.literal(['Workflow::Setup', 'Workflow::Instance']).optional(),
	updated_at: z.iso.datetime({ offset: true }).optional(),
	version: z.string().optional(),
});
export const inputPostWorkflowImportBody1675 = z.strictObject({
	linkages: z.array(inputLinkagesItem1670).optional(),
	tasks: z.array(inputTasksItem1673).optional(),
	workflow: inputWorkflow1674.optional(),
});
export const args525 = z.strictObject({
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
	workflow_definition_id: z.int().optional(),
	version: z.string().optional(),
	activate: z.boolean().optional(),
	body: inputPostWorkflowImportBody1675.optional(),
});
export const responseValues1676 = z
	.object({
		entities: z.array(z.string()).nullish(),
		platformWorkflow: z.int().nullish(),
		taskCount: z.int().nullish(),
		workflowCount: z.int().nullish(),
		workflowUniq7Days: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseMetricsItem1677 = z
	.object({ date: z.string().nullish(), values: responseValues1676.nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetWorkflowsUsagesResult1678 = z
	.object({ metrics: z.array(responseMetricsItem1677).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args526 = z.strictObject({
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
	startDate: z.iso.date(),
	endDate: z.iso.date(),
	metrics: z.string(),
});
export const responseDataItem1679 = z.object({
	action_type: inputActionType1671.nullish(),
	call_type: z.string().nullish(),
	assignment: z.array(z.string()).nullish(),
	concurrent_limit: z.int().nullish(),
	created_at: z.string().nullish(),
	css: z.record(z.string(), z.json()).nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	end_time: z.string().nullish(),
	error: z.string().nullable().nullish(),
	error_class: z.string().nullable().nullish(),
	error_details: z.string().nullable().nullish(),
	id: z.int(),
	instance: z.boolean().nullish(),
	name: z.string().nullish(),
	notes: z.string().nullable().nullish(),
	object: z.string().nullable().nullish(),
	object_id: z.string().nullable().nullish(),
	original_task_id: z.int().nullable().nullish(),
	original_workflow_id: z.int().nullable().nullish(),
	parameters: z.record(z.string(), z.json()).nullish(),
	priority: z.string().nullish(),
	start_time: z.string().nullish(),
	status: inputStatus1672.nullish(),
	tags: z.array(z.string()).nullish(),
	task_id: z.int().nullable().nullish(),
	transient_fields: z.record(z.string(), z.json()).nullish(),
	updated_at: z.string().nullish(),
	workflow_id: z.int().nullish(),
	success: z.boolean(),
});
export const responsePagination1680 = z
	.object({
		next_page: z.string().nullish(),
		page: z.int().nullable().nullish(),
		page_length: z.int().nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseGetWorkflowsTasksResult1681 = z
	.object({
		data: z.array(responseDataItem1679).nullish(),
		pagination: responsePagination1680.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args527 = z.strictObject({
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
	id: z.string().optional(),
	name: z.string().optional(),
	instance: z.boolean().optional(),
	action_type: z.string().optional(),
	object: z.string().optional(),
	object_id: z.string().optional(),
	call_type: z.string().optional(),
	workflow_id: z.string().optional(),
	tags: z.array(z.string()).optional(),
	page: z.int().optional(),
	page_length: z.int().optional(),
});
export const inputStatus1682 = z.literal([
	'Queued',
	'Processing',
	'Pending',
	'Success',
	'Stopped',
	'Error',
]);
export const inputDataItem1683 = z.strictObject({
	action_type: z.string().optional(),
	call_type: z.string().optional(),
	concurrent_limit: z.int().min(1).max(9999999).optional(),
	id: z.int(),
	name: z.string().optional(),
	object: z.string().optional(),
	object_id: z.string().optional(),
	status: inputStatus1682.optional(),
	tags: z.array(z.string()).optional(),
	workflow_id: z.int().optional(),
});
export const args528 = z.strictObject({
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
	body: z
		.strictObject({ data: z.array(inputDataItem1683).optional() })
		.optional(),
});
export const args529 = z.strictObject({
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
	task_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args530 = z.strictObject({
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
	task_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseStatus1684 = z.literal([
	'Queued',
	'Processing',
	'Pending',
	'Stopping',
	'Stopped',
	'Finished',
]);
export const responseTasks1685 = z.object({
	error: z.int().nullish(),
	expected: z.int().nullish(),
	pending: z.int().nullish(),
	processing: z.int().nullish(),
	queued: z.int().nullish(),
	stopped: z.int().nullish(),
	success: z.int(),
	total: z.int().nullish(),
});
export const responseGetWorkflowRunResult1686 = z.object({
	cpuTime: z.number().nullish(),
	createdAt: z.string().nullish(),
	definitionId: z.int().nullish(),
	definitionName: z.string().nullish(),
	finishedAt: z.string().nullable().nullish(),
	id: z.int(),
	messages: z.record(z.string(), z.json()).nullish(),
	name: z.string().nullish(),
	originalWorkflowId: z.int().nullish(),
	runTime: z.number().nullable().nullish(),
	status: responseStatus1684.nullish(),
	tasks: responseTasks1685.nullish(),
	tags: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
export const responseGetWorkflowRunResult1687 = z.union([
	responseGetWorkflowRunResult1686,
	responseActiveVersion1665,
]);
export const args531 = z.strictObject({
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
	workflow_run_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args532 = z.strictObject({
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
	workflow_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const responseGetWorkflowResult1688 = z.object({
	active_version: responseActiveVersion1665.nullish(),
	callType: z.string().nullish(),
	calloutTrigger: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	id: z.int(),
	interval: z.string().nullable().nullish(),
	name: z.string().nullish(),
	ondemandTrigger: z.boolean().nullish(),
	priority: z.string().nullish(),
	scheduledTrigger: z.boolean().nullish(),
	status: z.string().nullish(),
	timezone: z.string().nullable().nullish(),
	uiPages: z.record(z.string(), z.json()).nullish(),
	ui_page_roles: z.array(z.string()).nullish(),
	updatedAt: z.string().nullish(),
	zuora_org_ids: z.array(z.string()).nullish(),
});
export const inputPatchUpdateWorkflowBody1689 = z.strictObject({
	active_workflow_version_id: z.int().optional(),
	name: z.string().optional(),
	status: z.string().optional(),
});
export const args534 = z.strictObject({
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
	workflow_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPatchUpdateWorkflowBody1689.optional(),
});
export const responsePostRunWorkflowResult1690 = z.object({
	createdAt: z.string().nullish(),
	definitionId: z.int().nullish(),
	definitionName: z.string().nullish(),
	id: z.int(),
	name: z.string().nullish(),
	originalWorkflowId: z.int().nullish(),
	status: responseStatus1684.nullish(),
	tags: z.array(z.string()).nullish(),
	type: z.literal(['Workflow::Instance']).nullish(),
	updatedAt: z.string().nullish(),
});
export const args535 = z.strictObject({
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
	workflow_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.record(z.string(), z.json()).optional(),
});
export const responseGetWorkflowVersionsResult1691 = z
	.object({ data: z.array(responseActiveVersion1665).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
export const args536 = z.strictObject({
	'Zuora-Track-Id': z
		.string()
		.max(64)
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	workflow_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
export const args537 = z.strictObject({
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
	workflow_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	version: z.string(),
	activate: z.boolean().optional(),
	body: inputPostWorkflowImportBody1675.optional(),
});
export const inputExpandItem1692 = z.literal([
	'billto',
	'soldto',
	'shipto',
	'defaultpaymentmethod',
	'subscriptions',
	'payments',
	'refunds',
	'creditmemos',
	'debitmemos',
	'invoices',
	'usages',
	'paymentmethods',
	'subscriptions.rateplans',
	'subscriptions.rateplans.rateplancharges',
]);
export const responseBillTo1693 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	asBillTo: z.boolean().nullish(),
	asShipTo: z.boolean().nullish(),
	asSoldTo: z.boolean().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	county: z.string().nullish(),
	fax: z.string().nullish(),
	firstName: z.string().nullish(),
	homePhone: z.string().nullish(),
	lastName: z.string().nullish(),
	mobilePhone: z.string().nullish(),
	nickname: z.string().nullish(),
	otherPhone: z.string().nullish(),
	otherPhoneType: z.literal(['Work', 'Mobile', 'Home', 'Other']).nullish(),
	state: z.string().nullish(),
	postalCode: z.string().nullish(),
	taxRegion: z.string().nullish(),
	workPhone: z.string().nullish(),
});
export const responseDefaultPaymentMethod1694 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	achAbaCode: z.string().nullish(),
	achAccountName: z.string().nullish(),
	achAccountNumberMask: z.string().nullish(),
	achAccountType: z
		.literal(['BusinessChecking', 'Checking', 'Saving'])
		.nullish(),
	achAddress1: z.string().nullish(),
	achAddress2: z.string().nullish(),
	achBankName: z.string().nullish(),
	achCity: z.string().nullish(),
	achCountry: z.string().nullish(),
	achPostalCode: z.string().nullish(),
	achState: z.string().nullish(),
	active: z.boolean().nullish(),
	isSystem: z.boolean().nullish(),
	bankBranchCode: z.string().nullish(),
	bankCheckDigit: z.string().nullish(),
	bankCity: z.string().nullish(),
	bankCode: z.string().nullish(),
	bankIdentificationNumber: z.string().nullish(),
	bankName: z.string().nullish(),
	bankPostalCode: z.string().nullish(),
	bankStreetName: z.string().nullish(),
	bankStreetNumber: z.string().nullish(),
	bankTransferAccountName: z.string().nullish(),
	bankTransferAccountNumberMask: z.string().nullish(),
	bankTransferAccountType: z.string().nullish(),
	bankTransferType: responseBankTransferType1382.nullish(),
	businessIdentificationCode: z.string().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	creditCardAddress1: z.string().nullish(),
	creditCardAddress2: z.string().nullish(),
	creditCardCity: z.string().nullish(),
	creditCardCountry: z.string().nullish(),
	creditCardExpirationMonth: z.int().nullish(),
	creditCardExpirationYear: z.int().nullish(),
	creditCardHolderName: z.string().nullish(),
	creditCardPostalCode: z.string().nullish(),
	creditCardState: z.string().nullish(),
	creditCardType: z.string().nullish(),
	deviceSessionId: z.string().nullish(),
	existingMandate: z.literal(['Yes', 'No']).nullish(),
	firstName: z.string().nullish(),
	iBAN: z.string().nullish(),
	iPAddress: z.string().nullish(),
	identityNumber: z.string().nullish(),
	companyName: z.string().nullish(),
	isCompany: z.boolean().nullish(),
	lastFailedSaleTransactionDate: z.string().nullish(),
	lastName: z.string().nullish(),
	lastTransactionDateTime: z.string().nullish(),
	lastTransactionStatus: z.string().nullish(),
	mandateCreationDate: z.string().nullish(),
	mandateId: z.string().nullish(),
	mandateReason: z.string().nullish(),
	mandateReceived: z.literal(['Yes', 'No']).nullish(),
	mandateStatus: z.string().nullish(),
	mandateUpdateDate: z.string().nullish(),
	maxConsecutivePaymentFailures: z.int().nullish(),
	name: z.string().nullish(),
	numConsecutiveFailures: z.int().nullish(),
	paymentMethodStatus: z.literal(['Active', 'Closed', 'Scrubbed']).nullish(),
	paymentRetryWindow: z.int().nullish(),
	paypalBaid: z.string().nullish(),
	paypalEmail: z.string().nullish(),
	paypalPreapprovalKey: z.string().nullish(),
	paypalType: z.string().nullish(),
	phone: z.string().nullish(),
	postalCode: z.string().nullish(),
	secondTokenId: z.string().nullish(),
	state: z.string().nullish(),
	streetName: z.string().nullish(),
	streetNumber: z.string().nullish(),
	totalNumberOfErrorPayments: z.int().nullish(),
	totalNumberOfProcessedPayments: z.int().nullish(),
	type: z.string().nullish(),
	useDefaultRetryRule: z.boolean().nullish(),
	methodReferenceId: z.string().nullish(),
	userReferenceId: z.string().nullish(),
	subType: z.string().nullish(),
	methodSpecificData: z.string().nullish(),
	cardBrand: z.string().nullish(),
	cardClass: responseCardClass1369.nullish(),
	cardIssuingBank: z.string().nullish(),
	cardIssuingCountry: z.string().nullish(),
	cardProductType: z
		.literal(['Commercial_or_Corporate_Card', 'Consumer_Card'])
		.nullish(),
	account: z.record(z.string(), z.json()).nullish(),
});
export const responseStatus1695 = z.literal([
	'Draft',
	'Pending Activation',
	'Pending Acceptance',
	'Active',
	'Cancelled',
	'Suspended',
]);
export const responseSubscriptionsItem1696 = z.object({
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
	account: z.record(z.string(), z.json()).nullish(),
	invoiceOwner: z.record(z.string(), z.json()).nullish(),
	invoiceItems: z.array(z.record(z.string(), z.json())).nullish(),
	ratePlans: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responsePaymentsItem1697 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	accountingCode: z.string().nullish(),
	amount: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	authTransactionId: z.string().nullish(),
	appliedCreditBalanceAmount: z.number().nullish(),
	bankIdentificationNumber: z.string().nullish(),
	cancelledOn: z.string().nullish(),
	comment: z.string().nullable().nullish(),
	currency: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	gatewayOrderId: z.string().nullish(),
	gatewayReconciliationReason: z.string().nullish(),
	gatewayReconciliationStatus: z.string().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	gatewayTransactionState: z.string().nullish(),
	isStandalone: z.boolean().nullish(),
	markedForSubmissionOn: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullish(),
	paymentOptionId: z.string().nullish(),
	paymentNumber: z.string().nullish(),
	payoutId: z.string().nullish(),
	prepayment: z.boolean().nullish(),
	referencedPaymentID: z.string().nullish(),
	referenceId: z.string().nullish(),
	refundAmount: z.number().nullish(),
	secondPaymentReferenceId: z.string().nullish(),
	settledOn: z.string().nullish(),
	softDescriptor: z.string().nullish(),
	softDescriptorPhone: z.string().nullish(),
	source: z
		.literal(['PaymentRun', 'Import', 'Manually', 'API', 'Checkout'])
		.nullish(),
	sourceName: z.string().nullish(),
	status: inputStatus1413.nullish(),
	submittedOn: z.string().nullish(),
	type: z.literal(['External', 'Electronic']).nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	transactionSource: inputMitTransactionSource1394.nullish(),
	unappliedAmount: z.number().nullish(),
	lastEmailDateTime: z.string().nullish(),
	gateway: z.string().nullish(),
	account: z.record(z.string(), z.json()).nullish(),
	paymentMethod: z.record(z.string(), z.json()).nullish(),
	paymentApplications: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseRefundsItem1698 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	cancelledOn: z.string().nullish(),
	comment: z.string().nullable().nullish(),
	paymentMethodSnapshotId: z.string().nullish(),
	accountingCode: z.string().nullish(),
	currency: z.string().nullish(),
	gatewayReconciliationReason: z.string().nullish(),
	gatewayReconciliationStatus: z.string().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	markedForSubmissionOn: z.string().nullish(),
	methodType: inputMethodType1159.nullish(),
	paymentMethodId: z.string().nullish(),
	payoutId: z.string().nullish(),
	reasonCode: z.string().nullish(),
	refundNumber: z.string().nullish(),
	referenceID: z.string().nullish(),
	refundDate: z.string().nullish(),
	refundTransactionTime: z.string().nullish(),
	sourceType: z.literal(['Payment', 'CreditBalance', 'CreditMemo']).nullish(),
	secondRefundReferenceId: z.string().nullish(),
	settledOn: z.string().nullish(),
	softDescriptor: z.string().nullish(),
	softDescriptorPhone: z.string().nullish(),
	status: z.literal(['Processed', 'Canceled', 'Error', 'Processing']).nullish(),
	submittedOn: z.string().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	type: z.literal(['External', 'Electronic']).nullish(),
	associatedTransactionNumber: z.string().nullish(),
	gateway: z.string().nullish(),
	account: z.record(z.string(), z.json()).nullish(),
	paymentMethod: z.record(z.string(), z.json()).nullish(),
	refundApplications: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseEinvoiceStatus1699 = z.literal([
	'Processing',
	'Generated',
	'Success',
	'Failed',
	'ConditionalSuccess',
	'ApprovedByAuthority',
	'Rejected',
]);
export const responseSource1700 = z.literal([
	'BillRun',
	'API',
	'ApiSubscribe',
	'ApiAmend',
	'AdhocFromPrpc',
	'AdhocFromInvoice',
]);
export const responseCreditMemosItem1701 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	appliedAmount: z.number().nullish(),
	balance: z.number().nullish(),
	billToContactId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullable().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	currency: z.string().nullable().nullish(),
	discountAmount: z.number().nullish(),
	einvoiceErrorCode: z.string().nullish(),
	einvoiceErrorMessage: z.string().nullish(),
	einvoiceFileId: z.string().nullish(),
	einvoiceStatus: responseEinvoiceStatus1699.nullish(),
	excludeFromAutoApplyRules: z.boolean().nullish(),
	exchangeRateDate: z.string().nullish(),
	autoApplyUponPosting: z.boolean().nullish(),
	memoDate: z.string().nullish(),
	memoNumber: z.string().nullish(),
	postedById: z.string().nullable().nullish(),
	postedOn: z.string().nullish(),
	reasonCode: z.string().nullish(),
	refundAmount: z.number().nullish(),
	revenueImpacting: z.literal(['Yes', 'No']).nullish(),
	reversed: z.boolean().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	source: responseSource1700.nullish(),
	sourceId: z.string().nullish(),
	sourceType: responseSourceType1113.nullish(),
	status: inputStatus1111.nullish(),
	targetDate: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1058.nullish(),
	shipToContactSnapshotId: z.string().nullable().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	taxAutoCalculation: z.boolean().nullish(),
	totalAmount: z.number().nullish(),
	totalAmountWithoutTax: z.number().nullish(),
	totalTaxExemptAmount: z.number().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	invoiceId: z.string().nullish(),
	accountId: z.string().nullish(),
	account: z.record(z.string(), z.json()).nullish(),
	billToContact: z.record(z.string(), z.json()).nullish(),
	creditMemoItems: z.array(z.record(z.string(), z.json())).nullish(),
	creditMemoApplications: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseDebitMemosItem1702 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	autoPay: z.boolean().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	balance: z.number().nullish(),
	billToContactId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullable().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comments: z.string().nullish(),
	currency: z.string().nullable().nullish(),
	discountAmount: z.number().nullish(),
	dueDate: z.string().nullish(),
	einvoiceErrorCode: z.string().nullish(),
	einvoiceErrorMessage: z.string().nullish(),
	einvoiceFileId: z.string().nullish(),
	einvoiceStatus: responseEinvoiceStatus1699.nullish(),
	exchangeRateDate: z.string().nullish(),
	memoDate: z.string().nullish(),
	memoNumber: z.string().nullish(),
	postedById: z.string().nullable().nullish(),
	postedOn: z.string().nullish(),
	reasonCode: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	source: responseSource1700.nullish(),
	sourceId: z.string().nullish(),
	sourceType: responseSourceType1171.nullish(),
	status: inputStatus1111.nullish(),
	targetDate: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1058.nullish(),
	shipToContactSnapshotId: z.string().nullable().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	taxAutoCalculation: z.boolean().nullish(),
	totalAmount: z.number().nullish(),
	totalAmountWithoutTax: z.number().nullish(),
	totalTaxExemptAmount: z.number().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	invoiceId: z.string().nullish(),
	accountId: z.string().nullish(),
	paymentTerm: z.string().nullish(),
	account: z.record(z.string(), z.json()).nullish(),
	billToContact: z.record(z.string(), z.json()).nullish(),
	debitMemoItems: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseInvoicesItem1703 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	adjustmentAmount: z.number().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	billToContactId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullable().nullish(),
	comments: z.string().nullish(),
	creditBalanceAdjustmentAmount: z.number().nullish(),
	creditMemoAmount: z.number().nullish(),
	currency: z.string().nullable().nullish(),
	dueDate: z.string().nullish(),
	includesOneTime: z.boolean().nullish(),
	includesRecurring: z.boolean().nullish(),
	includesUsage: z.boolean().nullish(),
	invoiceDate: z.string().nullish(),
	invoiceNumber: z.string().nullish(),
	lastEmailSentDate: z.string().nullable().nullish(),
	organizationId: z.string().nullish(),
	paymentAmount: z.number().nullish(),
	postedBy: z.string().nullable().nullish(),
	postedDate: z.string().nullish(),
	refundAmount: z.number().nullish(),
	sequenceSetId: z.string().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	shipToContactId: z.string().nullish(),
	shipToContactSnapshotId: z.string().nullable().nullish(),
	soldToContactId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	source: z.literal(['BillRun', 'API', 'ApiSubscribe', 'ApiAmend']).nullish(),
	sourceId: z.string().nullish(),
	reversed: z.boolean().nullish(),
	sourceType: z
		.literal(['Subscription', 'Standalone', 'Order', 'Consolidation'])
		.nullish(),
	status: z.literal(['Draft', 'Posted', 'Split']).nullish(),
	targetDate: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxExemptAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1058.nullish(),
	templateId: z.string().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Error', 'Ignore', 'Yes', 'No'])
		.nullable()
		.nullish(),
	eInvoiceStatus: responseEinvoiceStatus1057.nullish(),
	eInvoiceFileId: z.string().nullish(),
	eInvoiceErrorCode: z.string().nullish(),
	eInvoiceErrorMessage: z.string().nullish(),
	paymentLink: z.string().nullish(),
	paymentTerm: z.string().nullish(),
	account: z.record(z.string(), z.json()).nullish(),
	billToContact: z.record(z.string(), z.json()).nullish(),
});
export const responseUsagesItem1704 = z.object({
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
	account: z.record(z.string(), z.json()).nullish(),
});
export const responseDataItem1705 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountNumber: z.string().nullish(),
	allowInvoiceEdit: z.boolean().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	batch: z.string().nullish(),
	bcdSettingOption: z.literal(['ManualSet', 'AutoSet']).nullish(),
	billCycleDay: z.int().nullish(),
	billToId: z.string().nullish(),
	communicationProfileId: z.string().nullish(),
	creditBalance: z.number().nullish(),
	crmId: z.string().nullish(),
	currency: z.string().nullish(),
	customerServiceRepName: z.string().nullish(),
	defaultPaymentMethodId: z.string().nullish(),
	eInvoiceProfileId: z.string().nullish(),
	invoiceDeliveryPrefsEmail: z.boolean().nullish(),
	invoiceDeliveryPrefsPrint: z.boolean().nullish(),
	invoiceTemplateId: z.string().nullish(),
	lastInvoiceDate: z.string().nullish(),
	lastMetricsUpdate: z.string().nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	organizationId: z.string().nullish(),
	parentId: z.string().nullish(),
	partnerAccount: z.boolean().nullish(),
	paymentMethodCascadingConsent: z.boolean().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	salesRepName: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	shipToId: z.string().nullish(),
	soldToId: z.string().nullish(),
	status: z.literal(['Active', 'Draft', 'Canceled']).nullish(),
	taxCompanyCode: z.string().nullish(),
	taxExemptCertificateID: z.string().nullish(),
	taxExemptCertificateType: z.string().nullish(),
	taxExemptDescription: z.string().nullish(),
	taxExemptEffectiveDate: z.string().nullish(),
	taxExemptEntityUseCode: z.string().nullish(),
	taxExemptExpirationDate: z.string().nullish(),
	taxExemptIssuingJurisdiction: z.string().nullish(),
	taxExemptStatus: z.literal(['No', 'Yes', 'PendingVerification']).nullish(),
	totalInvoiceBalance: z.number().nullish(),
	unappliedBalance: z.number().nullish(),
	vATId: z.string().nullish(),
	mrr: z.number().nullish(),
	totalDebitMemoBalance: z.number().nullish(),
	unappliedCreditMemoAmount: z.number().nullish(),
	creditMemoTemplateId: z.string().nullish(),
	debitMemoTemplateId: z.string().nullish(),
	paymentGateway: z.string().nullish(),
	paymentTerm: z.string().nullish(),
	billTo: responseBillTo1693.nullish(),
	shipTo: responseBillTo1693.nullish(),
	soldTo: responseBillTo1693.nullish(),
	defaultPaymentMethod: responseDefaultPaymentMethod1694.nullish(),
	subscriptions: z.array(responseSubscriptionsItem1696).nullish(),
	payments: z.array(responsePaymentsItem1697).nullish(),
	refunds: z.array(responseRefundsItem1698).nullish(),
	creditMemos: z.array(responseCreditMemosItem1701).nullish(),
	debitMemos: z.array(responseDebitMemosItem1702).nullish(),
	invoices: z.array(responseInvoicesItem1703).nullish(),
	usages: z.array(responseUsagesItem1704).nullish(),
	paymentMethods: z.array(responseDefaultPaymentMethod1694).nullish(),
});
export const responseQueryAccountsResult1706 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1705).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args539 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1692).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args540 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1692).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseStatus1707 = z.literal([
	'Draft',
	'Pending Activation',
	'Pending Acceptance',
	'Completed',
]);
export const responseType1708 = z.literal([
	'Cancellation',
	'NewProduct',
	'OwnerTransfer',
	'RemoveProduct',
	'Renewal',
	'UpdateProduct',
	'TermsAndConditions',
	'ChangePlan',
	'Composite',
]);
export const responseDataItem1709 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	autoRenew: z.boolean().nullish(),
	code: z.string().nullish(),
	contractEffectiveDate: z.string().nullish(),
	currentTerm: z.int().nullish(),
	currentTermPeriodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	customerAcceptanceDate: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	effectivePolicy: inputEffectivePolicy424.nullish(),
	name: z.string().nullish(),
	newRatePlanId: z.string().nullish(),
	removedRatePlanId: z.string().nullish(),
	renewalSetting: z
		.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
		.nullish(),
	renewalTerm: z.int().nullish(),
	renewalTermPeriodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	resumeDate: z.string().nullish(),
	serviceActivationDate: z.string().nullish(),
	specificUpdateDate: z.string().nullish(),
	status: responseStatus1707.nullish(),
	subscriptionId: z.string().nullish(),
	suspendDate: z.string().nullish(),
	termStartDate: z.string().nullish(),
	termType: z.literal(['TERMED', 'EVERGREEN']).nullish(),
	type: responseType1708.nullish(),
	subType: z
		.literal(['Upgrade', 'Downgrade', 'Crossgrade', 'PlanChanged'])
		.nullish(),
	bookingDate: z.string().nullish(),
});
export const responseQueryAmendmentsResult1710 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1709).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args541 = z.strictObject({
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
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args542 = z.strictObject({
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
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1711 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	billingRunNumber: z.string().nullish(),
	billingRunType: z.literal(['Regular', 'CatchUp']).nullish(),
	endDate: z.string().nullish(),
	executedDate: z.string().nullish(),
	invoiceDate: z.string().nullish(),
	name: z.string().nullish(),
	numberOfAccounts: z.int().nullish(),
	numberOfInvoices: z.int().nullish(),
	numberOfCreditMemos: z.int().nullish(),
	postedDate: z.string().nullish(),
	startDate: z.string().nullish(),
	status: responseStatus1304.nullish(),
	targetDate: z.string().nullish(),
	targetType: z.literal(['SingleAccount', 'AllAccount']).nullish(),
	totalTime: z.int().nullish(),
	accountId: z.string().nullish(),
	batches: z.array(z.string()).nullish(),
	billCycleDay: z.literal(['AllBillCycleDays', 'AsRunDay']).nullish(),
	noEmailForZeroAmountInvoice: z.boolean().nullish(),
	autoEmail: z.boolean().nullish(),
	autoPost: z.boolean().nullish(),
	autoRenewal: z.boolean().nullish(),
	invoicesEmailed: z.boolean().nullish(),
	lastEmailSentTime: z.string().nullish(),
	targetDateOffSet: z.int().nullish(),
	invoiceDateOffSet: z.int().nullish(),
	chargeTypeToExclude: z.literal(['OneTime', 'Recurring', 'Usage']).nullish(),
	scheduledExecutionTime: z.string().nullish(),
	repeatType: z.literal(['None', 'Daily', 'Weekly', 'Monthly']).nullish(),
	repeatFrom: z.string().nullish(),
	repeatTo: z.string().nullish(),
	runTime: z.int().nullish(),
	timeZone: z.string().nullish(),
	monthlyOnDay: z.string().nullish(),
	weeklyOnDay: z
		.literal(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])
		.nullish(),
	includeSubscriptions: z.boolean().nullish(),
	includeOrderLineItems: z.boolean().nullish(),
});
export const responseQueryBillingRunsResult1712 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1711).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseQueryContactsResult1713 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseBillTo1693).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputExpandItem1714 = z.literal([
	'account',
	'billtocontact',
	'billtocontactsnapshot',
	'soldtocontactsnapshot',
	'shiptocontactsnapshot',
	'creditmemoitems',
	'creditmemoitems.subscription',
	'creditmemoitems.subscription.account',
	'creditmemoapplications',
]);
export const responseAccount1715 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountNumber: z.string().nullish(),
	allowInvoiceEdit: z.boolean().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	batch: z.string().nullish(),
	bcdSettingOption: z.literal(['ManualSet', 'AutoSet']).nullish(),
	billCycleDay: z.int().nullish(),
	billToId: z.string().nullish(),
	communicationProfileId: z.string().nullish(),
	creditBalance: z.number().nullish(),
	crmId: z.string().nullish(),
	currency: z.string().nullish(),
	customerServiceRepName: z.string().nullish(),
	defaultPaymentMethodId: z.string().nullish(),
	eInvoiceProfileId: z.string().nullish(),
	invoiceDeliveryPrefsEmail: z.boolean().nullish(),
	invoiceDeliveryPrefsPrint: z.boolean().nullish(),
	invoiceTemplateId: z.string().nullish(),
	lastInvoiceDate: z.string().nullish(),
	lastMetricsUpdate: z.string().nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	organizationId: z.string().nullish(),
	parentId: z.string().nullish(),
	partnerAccount: z.boolean().nullish(),
	paymentMethodCascadingConsent: z.boolean().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	salesRepName: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	shipToId: z.string().nullish(),
	soldToId: z.string().nullish(),
	status: z.literal(['Active', 'Draft', 'Canceled']).nullish(),
	taxCompanyCode: z.string().nullish(),
	taxExemptCertificateID: z.string().nullish(),
	taxExemptCertificateType: z.string().nullish(),
	taxExemptDescription: z.string().nullish(),
	taxExemptEffectiveDate: z.string().nullish(),
	taxExemptEntityUseCode: z.string().nullish(),
	taxExemptExpirationDate: z.string().nullish(),
	taxExemptIssuingJurisdiction: z.string().nullish(),
	taxExemptStatus: z.literal(['No', 'Yes', 'PendingVerification']).nullish(),
	totalInvoiceBalance: z.number().nullish(),
	unappliedBalance: z.number().nullish(),
	vATId: z.string().nullish(),
	mrr: z.number().nullish(),
	totalDebitMemoBalance: z.number().nullish(),
	unappliedCreditMemoAmount: z.number().nullish(),
	creditMemoTemplateId: z.string().nullish(),
	debitMemoTemplateId: z.string().nullish(),
	paymentGateway: z.string().nullish(),
	paymentTerm: z.string().nullish(),
	billTo: z.record(z.string(), z.json()).nullish(),
	shipTo: z.record(z.string(), z.json()).nullish(),
	soldTo: z.record(z.string(), z.json()).nullish(),
	defaultPaymentMethod: z.record(z.string(), z.json()).nullish(),
	subscriptions: z.array(z.record(z.string(), z.json())).nullish(),
	payments: z.array(z.record(z.string(), z.json())).nullish(),
	refunds: z.array(z.record(z.string(), z.json())).nullish(),
	creditMemos: z.array(z.record(z.string(), z.json())).nullish(),
	debitMemos: z.array(z.record(z.string(), z.json())).nullish(),
	invoices: z.array(z.record(z.string(), z.json())).nullish(),
	usages: z.array(z.record(z.string(), z.json())).nullish(),
	paymentMethods: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseCreditMemoItemsItem1716 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	appliedToItemId: z.string().nullish(),
	appliedToOthersAmount: z.number().nullish(),
	beAppliedByOthersAmount: z.number().nullish(),
	chargeDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	fulfillmentId: z.string().nullish(),
	invoiceScheduleId: z.string().nullish(),
	invoiceScheduleItemId: z.string().nullish(),
	itemShipToContactId: z.string().nullish(),
	itemSoldToContactId: z.string().nullish(),
	itemSoldToContactSnapshotId: z.string().nullable().nullish(),
	itemType: z.string().nullish(),
	orderLineItemId: z.string().nullish(),
	processingType: z.literal(['0', '1']).nullish(),
	quantity: z.number().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	creditFromItemSource: z.literal(['InvoiceItem', 'CreditMemoItem']).nullish(),
	creditFromItemId: z.string().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	sourceItemType: responseSourceItemType1148.nullish(),
	subscriptionId: z.string().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	chargeName: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	commitmentChargeSegmentNumber: z.string().nullish(),
	commitmentChargeNumber: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxCodeName: z.string().nullish(),
	taxExemptAmount: z.number().nullish(),
	unappliedAmount: z.number().nullish(),
	unitOfMeasure: z.string().nullish(),
	unitPrice: z.number().nullish(),
	subscriptionNumber: z.string().nullish(),
	invoiceItemId: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	revenueImpacting: z.literal(['Yes', 'No']).nullish(),
	creditMemoId: z.string().nullish(),
	numberOfDeliveries: z.number().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	onAccountAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	shipToContactSnapshotId: z.string().nullable().nullish(),
	soldToContactSnapshotId: z.string().nullable().nullish(),
	billToContactSnapshotId: z.string().nullable().nullish(),
	subscription: z.record(z.string(), z.json()).nullish(),
	ratePlanCharge: z.record(z.string(), z.json()).nullish(),
});
export const responseCreditMemoApplicationsItem1717 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	amount: z.number().nullish(),
	effectiveDate: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	accountId: z.string().nullish(),
	applicationGroupId: z.string().nullish(),
	debitMemoId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	creditMemo: z.record(z.string(), z.json()).nullish(),
});
export const responseBillToContactSnapshot1718 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	contactId: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	nickName: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	postalCode: z.string().nullish(),
	county: z.string().nullish(),
	country: z.string().nullish(),
	taxRegion: z.string().nullish(),
	homePhone: z.string().nullish(),
	otherPhone: z.string().nullish(),
	otherPhoneType: z.string().nullish(),
	fax: z.string().nullish(),
	deleted: z.boolean().nullish(),
});
export const responseDataItem1719 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	appliedAmount: z.number().nullish(),
	balance: z.number().nullish(),
	billToContactId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comment: z.string().nullable().nullish(),
	currency: z.string().nullable().nullish(),
	discountAmount: z.number().nullish(),
	einvoiceErrorCode: z.string().nullish(),
	einvoiceErrorMessage: z.string().nullish(),
	einvoiceFileId: z.string().nullish(),
	einvoiceStatus: responseEinvoiceStatus1057.nullish(),
	excludeFromAutoApplyRules: z.boolean().nullish(),
	exchangeRateDate: z.string().nullish(),
	autoApplyUponPosting: z.boolean().nullish(),
	memoDate: z.string().nullish(),
	memoNumber: z.string().nullish(),
	postedById: z.string().nullish(),
	postedOn: z.string().nullish(),
	reasonCode: z.string().nullish(),
	refundAmount: z.number().nullish(),
	reversed: z.boolean().nullish(),
	revenueImpacting: z.literal(['Yes', 'No']).nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	source: responseSource1700.nullish(),
	sourceId: z.string().nullish(),
	sourceType: responseSourceType1113.nullish(),
	status: inputStatus1111.nullish(),
	targetDate: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1058.nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	taxAutoCalculation: z.boolean().nullish(),
	totalAmount: z.number().nullish(),
	totalAmountWithoutTax: z.number().nullish(),
	totalTaxExemptAmount: z.number().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	invoiceId: z.string().nullish(),
	accountId: z.string().nullish(),
	account: responseAccount1715.nullish(),
	billToContact: responseBillTo1693.nullish(),
	creditMemoItems: z.array(responseCreditMemoItemsItem1716).nullish(),
	creditMemoApplications: z
		.array(responseCreditMemoApplicationsItem1717)
		.nullish(),
	billToContactSnapshot: responseBillToContactSnapshot1718.nullish(),
	soldToContactSnapshot: responseBillToContactSnapshot1718.nullish(),
	shipToContactSnapshot: responseBillToContactSnapshot1718.nullish(),
});
export const responseQueryCreditMemosResult1720 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1719).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args547 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1714).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args548 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1714).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1721 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	amount: z.number().nullish(),
	effectiveDate: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	accountId: z.string().nullish(),
	applicationGroupId: z.string().nullish(),
	debitMemoId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	creditMemo: responseCreditMemosItem1701.nullish(),
});
export const responseQueryCreditMemoApplicationsResult1722 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1721).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args549 = z.strictObject({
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
	'expand[]': z.array(z.literal(['creditmemo'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args550 = z.strictObject({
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
	'expand[]': z.array(z.literal(['creditmemo'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1723 = z.literal([
	'subscription',
	'rateplancharge',
	'subscriptionowner',
	'credittaxationitems',
]);
export const responseDiscountApplyDetailsItem1724 = z.object({
	appliedProductRatePlanChargeId: z.string().nullish(),
	appliedProductRatePlanId: z.string().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	id: z.string().min(1),
	ratePlanChargeId: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
});
export const responseEndDateCondition1725 = z.literal([
	'SubscriptionEnd',
	'FixedPeriod',
	'SpecificEndDate',
	'OneTime',
]);
export const responseRatingGroup1726 = z.literal([
	'ByBillingPeriod',
	'ByUsageStartDate',
	'ByUsageRecord',
	'ByUsageUpload',
	'ByGroupId',
]);
export const responseRatePlanCharge1727 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	ratePlanId: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	accountingCode: z.string().nullish(),
	applyDiscountTo: z.string().nullish(),
	billCycleDay: z.int().nullish(),
	billCycleType: z.string().nullish(),
	billingPeriod: z.string().nullish(),
	billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
	billingTiming: z.literal(['In Advance', 'In Arrears']).nullish(),
	chargedThroughDate: z.string().nullish(),
	chargeModel: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	chargeType: z.string().nullish(),
	discountLevel: z.literal(['rateplan', 'subscription', 'account']).nullish(),
	discountApplyDetails: z
		.array(responseDiscountApplyDetailsItem1724)
		.nullable()
		.nullish(),
	dMRC: z.number().nullish(),
	drawdownRate: z.number().nullish(),
	dTCV: z.number().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	endDateCondition: responseEndDateCondition1725.nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	invoiceScheduleId: z.string().nullish(),
	isLastSegment: z.boolean().nullish(),
	isPrepaid: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	rolloverPeriods: z.int().nullish(),
	rolloverPeriodLength: z.int().nullable().nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	isProcessed: z.boolean().nullish(),
	listPriceBase: inputListPriceBase64.nullish(),
	specificListPriceBase: z.int().nullable().nullish(),
	priceUpsellQuantityStacked: z.boolean().nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	isCommitted: z.boolean().nullish(),
	mRR: z.number().nullish(),
	name: z.string().nullish(),
	numberOfPeriods: z.int().nullish(),
	originalId: z.string().nullish(),
	overageCalculationOption: z.string().nullish(),
	overageUnusedUnitsCreditOption: z.string().nullish(),
	prepaidOperationType: z
		.literal(['topup', 'drawdown', null])
		.nullable()
		.nullish(),
	prepaidQuantity: z.number().nullable().nullish(),
	prepaidTotalQuantity: z.number().nullable().nullish(),
	priceChangeOption: z.string().nullish(),
	priceIncreasePercentage: z.number().nullish(),
	processedThroughDate: z.string().nullish(),
	prorationOption: z.string().nullish(),
	quantity: z.number().nullish(),
	numberOfDeliveries: z.number().nullish(),
	ratingGroup: responseRatingGroup1726.nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.nullish(),
	revRecCode: z.string().nullish(),
	revRecTriggerCondition: z.string().nullish(),
	segment: z.int().nullish(),
	specificBillingPeriod: z.int().nullish(),
	specificEndDate: z.string().nullish(),
	tCV: z.number().nullish(),
	triggerDate: z.string().nullish(),
	triggerEvent: z.string().nullish(),
	uOM: z.string().nullish(),
	upToPeriods: z.int().nullish(),
	upToPeriodsType: z
		.literal(['Billing Periods', 'Days', 'Weeks', 'Months', 'Years'])
		.nullish(),
	version: z.int().nullish(),
	weeklyBillCycleDay: inputWeeklyBillCycleDay70.nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionOwnerId: z.string().nullish(),
	invoiceOwnerId: z.string().nullish(),
	originalOrderDate: z.string().nullish(),
	amendedByOrderOn: z.string().nullish(),
	validityPeriodType: responseValidityPeriodType24.nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	productChargeDefinitionId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	prepaidUOM: z.string().nullish(),
	drawdownUom: z.string().nullish(),
	ratePlan: z.record(z.string(), z.json()).nullish(),
	productRatePlanCharge: z.record(z.string(), z.json()).nullish(),
	salesPrice: z.number().nullish(),
	taxable: z.boolean().nullish(),
	reverted: z.boolean().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
});
export const responseCreditTaxationItems1728 = z.object({
	appliedAmount: z.number().nullish(),
	axemptAmount: z.number().nullish(),
	jurisdiction: z.string().nullish(),
	locationCode: z.string().nullish(),
	name: z.string().nullish(),
	refundAmount: z.number().nullish(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxCodeDescription: z.string().nullish(),
	taxDate: z.string().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	taxRate: z.string().nullish(),
	taxRateDescription: z.string().nullish(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).nullish(),
	unappliedAmount: z.number().nullish(),
	creditMemoItemId: z.string().nullish(),
	taxableItemSnapshotId: z.string().nullish(),
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
});
export const responseDataItem1729 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	appliedToItemId: z.string().nullish(),
	appliedToOthersAmount: z.number().nullish(),
	beAppliedByOthersAmount: z.number().nullish(),
	chargeDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	fulfillmentId: z.string().nullish(),
	invoiceScheduleId: z.string().nullish(),
	invoiceScheduleItemId: z.string().nullish(),
	itemShipToContactId: z.string().nullish(),
	itemSoldToContactId: z.string().nullish(),
	itemSoldToContactSnapshotId: z.string().nullish(),
	itemType: z.string().nullish(),
	orderLineItemId: z.string().nullish(),
	processingType: z.literal(['0', '1']).nullish(),
	revenueImpacting: z.literal(['Yes', 'No']).nullish(),
	quantity: z.number().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	creditFromItemSource: z.literal(['InvoiceItem', 'CreditMemoItem']).nullish(),
	creditFromItemId: z.string().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	sourceItemType: responseSourceItemType1148.nullish(),
	subscriptionId: z.string().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	chargeName: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	commitmentChargeSegmentNumber: z.string().nullish(),
	commitmentChargeNumber: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxCodeName: z.string().nullish(),
	taxExemptAmount: z.number().nullish(),
	unappliedAmount: z.number().nullish(),
	unitOfMeasure: z.string().nullish(),
	unitPrice: z.number().nullish(),
	subscriptionNumber: z.string().nullish(),
	invoiceItemId: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	numberOfDeliveries: z.number().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	onAccountAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullish(),
	subscription: responseSubscriptionsItem1696.nullish(),
	ratePlanCharge: responseRatePlanCharge1727.nullish(),
	subscriptionOwner: responseAccount1715.nullish(),
	creditTaxationItems: responseCreditTaxationItems1728.nullish(),
});
export const responseQueryCreditMemoItemsResult1730 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1729).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args551 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1723).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args552 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1723).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1731 = z.object({
	id: z.string().min(1),
	originChargeId: z.string().nullish(),
	chargeSegmentNumber: z.int().nullish(),
	fundId: z.string().nullish(),
	dailyConsumptionAmount: z.number().nullish(),
	dailyTotalQuantity: z.number().nullish(),
	transactionDate: z.string().nullish(),
	ratingResultId: z.string().nullish(),
	dailyGroupSummaryId: z.string().nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	drawdownOriginChargeId: z.string().nullish(),
	drawdownChargeSegmentNumber: z.int().nullish(),
	drawdownRecognizedRevenueGlAccountNumber: z.string().nullish(),
	drawdownAdjustmentRevenueGlAccountNumber: z.string().nullish(),
	usageChargeName: z.string().nullish(),
	usageChargeNumber: z.string().nullish(),
});
export const responseQueryDailyConsumptionSummariesResult1732 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1731).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputExpandItem1733 = z.literal([
	'account',
	'billtocontact',
	'billtocontactsnapshot',
	'soldtocontactsnapshot',
	'shiptocontactsnapshot',
	'debitmemoitems',
	'debitmemoitems.subscription',
	'debitmemoitems.subscription.account',
]);
export const responseDebitMemoItemsItem1734 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	appliedToItemId: z.string().nullish(),
	appliedToOthersAmount: z.number().nullish(),
	beAppliedByOthersAmount: z.number().nullish(),
	chargeDate: z.string().nullish(),
	creditMemoItemId: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	itemShipToContactId: z.json().nullish(),
	itemSoldToContactId: z.string().nullish(),
	itemSoldToContactSnapshotId: z.string().nullish(),
	processingType: z.literal(['0', '1']).nullish(),
	quantity: z.number().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	sourceItemType: responseSourceItemType1206.nullish(),
	chargeName: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxCodeName: z.string().nullish(),
	taxExemptAmount: z.number().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	unitOfMeasure: z.string().nullish(),
	unitPrice: z.number().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	invoiceItemId: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	debitMemoId: z.string().nullish(),
	balance: z.number().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullish(),
	subscription: z.record(z.string(), z.json()).nullish(),
	ratePlanCharge: z.record(z.string(), z.json()).nullish(),
});
export const responseDataItem1735 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	autoPay: z.boolean().nullish(),
	creditMemoId: z.string().nullable().nullish(),
	balance: z.number().nullish(),
	billToContactId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullish(),
	cancelledById: z.string().nullable().nullish(),
	cancelledOn: z.string().nullable().nullish(),
	comments: z.string().nullish(),
	currency: z.string().nullable().nullish(),
	discountAmount: z.number().nullish(),
	dueDate: z.string().nullish(),
	einvoiceErrorCode: z.string().nullish(),
	einvoiceErrorMessage: z.string().nullish(),
	einvoiceFileId: z.string().nullish(),
	einvoiceStatus: responseEinvoiceStatus1057.nullish(),
	exchangeRateDate: z.string().nullish(),
	memoDate: z.string().nullish(),
	memoNumber: z.string().nullish(),
	postedById: z.string().nullish(),
	postedOn: z.string().nullish(),
	reasonCode: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	source: responseSource1700.nullish(),
	sourceId: z.string().nullish(),
	sourceType: responseSourceType1171.nullish(),
	status: inputStatus1111.nullish(),
	targetDate: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1058.nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	taxAutoCalculation: z.boolean().nullish(),
	totalAmount: z.number().nullish(),
	totalAmountWithoutTax: z.number().nullish(),
	totalTaxExemptAmount: z.number().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	invoiceId: z.string().nullish(),
	accountId: z.string().nullish(),
	paymentTerm: z.string().nullish(),
	account: responseAccount1715.nullish(),
	billToContact: responseBillTo1693.nullish(),
	debitMemoItems: z.array(responseDebitMemoItemsItem1734).nullish(),
	billToContactSnapshot: responseBillToContactSnapshot1718.nullish(),
	soldToContactSnapshot: responseBillToContactSnapshot1718.nullish(),
	shipToContactSnapshot: responseBillToContactSnapshot1718.nullish(),
});
export const responseQueryDebitMemosResult1736 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1735).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args555 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1733).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args556 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1733).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1737 = z.literal([
	'subscription',
	'rateplancharge',
	'subscriptionowner',
	'debittaxationitems',
]);
export const responseDebitTaxationItems1738 = z.object({
	balance: z.number().nullish(),
	creditAmount: z.number().nullish(),
	exemptAmount: z.number().nullish(),
	jurisdiction: z.string().nullish(),
	locationCode: z.string().nullish(),
	name: z.string().nullish(),
	paymentAmount: z.number().nullish(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxCodeDescription: z.string().nullish(),
	taxDate: z.string().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	taxRate: z.string().nullish(),
	taxRateDescription: z.string().nullish(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).nullish(),
	debitMemoItemId: z.string().nullish(),
	taxableItemSnapshotId: z.string().nullish(),
	taxationItemId: z.string().nullish(),
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
});
export const responseDataItem1739 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	appliedToItemId: z.string().nullish(),
	appliedToOthersAmount: z.number().nullish(),
	beAppliedByOthersAmount: z.number().nullish(),
	chargeDate: z.string().nullish(),
	creditMemoItemId: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	itemShipToContactId: z.string().nullish(),
	itemSoldToContactId: z.string().nullish(),
	itemSoldToContactSnapshotId: z.string().nullish(),
	processingType: z.literal(['0', '1']).nullish(),
	quantity: z.number().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sku: z.string().nullish(),
	sourceItemType: responseSourceItemType1206.nullish(),
	chargeName: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxCodeName: z.string().nullish(),
	taxExemptAmount: z.number().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	unitOfMeasure: z.string().nullish(),
	unitPrice: z.number().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	invoiceItemId: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	debitMemoId: z.string().nullish(),
	balance: z.number().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullish(),
	subscription: responseSubscriptionsItem1696.nullish(),
	ratePlanCharge: responseRatePlanCharge1727.nullish(),
	subscriptionOwner: responseAccount1715.nullish(),
	debitTaxationItems: responseDebitTaxationItems1738.nullish(),
});
export const responseQueryDebitMemoItemsResult1740 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1739).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args557 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1737).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args558 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1737).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1741 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	adjustmentNumber: z.string().nullish(),
	creditMemoNumber: z.string().nullish(),
	debitMemoNumber: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	segmentId: z.string().nullish(),
	chargeId: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	originalSubId: z.string().nullish(),
	status: z.literal(['Billed', 'Cancelled']).nullish(),
	numberOfDeliveries: z.number().nullish(),
	amountPerUnit: z.number().nullish(),
	amount: z.number().nullish(),
	date: z.string().nullish(),
	deliveryDay: z.string().nullish(),
	reason: z.string().nullish(),
	type: z.literal(['DeliveryCredit']).nullish(),
	accountId: z.string().nullish(),
	invoiceOwnerAccountId: z.string().nullish(),
	accountingCode: z.string().nullish(),
	deferredAccountingCode: z.string().nullish(),
	recognizedRevenueAccountingCode: z.string().nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	billingDate: z.string().nullish(),
});
export const responseQueryDeliveryAdjustmentsResult1742 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1741).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args559 = z.strictObject({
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
	pageSize: z.int().min(1).max(99).optional(),
	cursor: z.string().optional(),
	'sort[]': z.array(z.string()).optional(),
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args560 = z.strictObject({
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
	pageSize: z.int().min(1).max(99).optional(),
	cursor: z.string().optional(),
	'sort[]': z.array(z.string()).optional(),
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1743 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	orderLineItemId: z.string().nullish(),
	fulfillmentNumber: z.string().nullish(),
	fulfillmentType: z.literal(['Delivery', 'Return']).nullish(),
	fulfillmentDate: z.string().nullish(),
	quantity: z.number().nullish(),
	state: responseState803.nullish(),
	trackingNumber: z.string().nullish(),
	billTargetDate: z.string().nullish(),
	carrier: z.string().nullish(),
	fulfillmentLocation: z.string().nullish(),
	fulfillmentSystem: z.string().nullish(),
	externalId: z.string().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
});
export const responseQueryFulfillmentsResult1744 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1743).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputExpandItem1745 = z.literal([
	'account',
	'account.billto',
	'account.soldto',
	'account.shipto',
	'billtocontact',
	'billtocontactsnapshot',
	'creditmemoapplications',
	'creditmemoapplications.creditmemo',
	'creditmemoparts',
	'creditmemoparts.creditmemo',
	'soldtocontactsnapshot',
	'shiptocontactsnapshot',
	'invoiceitems',
	'invoiceitems.subscription',
	'invoiceitems.subscription.account',
	'paymentapplications',
	'paymentapplications.payment',
	'paymentparts',
	'paymentparts.payment',
]);
export const responseInvoiceItemsItem1746 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	invoiceId: z.string().nullish(),
	invoiceScheduleId: z.string().nullish(),
	invoiceScheduleItemId: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	accountingCode: z.string().nullish(),
	appliedToInvoiceItemId: z.string().nullish(),
	chargeAmount: z.number().nullish(),
	chargeDate: z.string().nullish(),
	chargeName: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	commitmentChargeNumber: z.string().nullish(),
	commitmentChargeSegmentNumber: z.string().nullish(),
	discountAmount: z.number().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	fulfillmentId: z.string().nullish(),
	itemShipToContactId: z.string().nullish(),
	itemSoldToContactId: z.string().nullish(),
	itemSoldToContactSnapshotId: z.string().nullish(),
	processingType: z.literal(['0', '1', '2', '3']).nullish(),
	quantity: z.number().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	revRecStartDate: z.string().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sKU: z.string().nullish(),
	sourceItemType: responseSourceItemType1084.nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxExemptAmount: z.number().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	unitPrice: z.number().nullish(),
	uOM: z.string().nullish(),
	balance: z.number().nullish(),
	numberOfDeliveries: z.number().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	contractAssetAccountingCodeId: z.string().nullish(),
	contractLiabilityAccountingCodeId: z.string().nullish(),
	contractRecognizedRevenueAccountingCodeId: z.string().nullish(),
	unbilledReceivablesAccountingCodeId: z.string().nullish(),
	adjustmentRevenueAccountingCodeId: z.string().nullish(),
	adjustmentLiabilityAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	accountId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	parentAccountId: z.string().nullish(),
	billToContactId: z.string().nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	defaultPaymentMethodId: z.string().nullish(),
	ratePlanId: z.string().nullish(),
	amendmentId: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	productId: z.string().nullish(),
	bookingReference: z.string().nullish(),
	itemType: z.string().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	revRecCode: z.string().nullish(),
	revRecTriggerCondition: inputRevRecTriggerCondition1052.nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	subscriptionOwnerId: z.string().nullish(),
	orderLineItemId: z.string().nullish(),
	invoice: z.record(z.string(), z.json()).nullish(),
	subscription: z.record(z.string(), z.json()).nullish(),
	ratePlanCharge: z.record(z.string(), z.json()).nullish(),
	orderLineItem: z.record(z.string(), z.json()).nullish(),
});
export const responseDataItem1747 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	adjustmentAmount: z.number().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	autoPay: z.boolean().nullish(),
	balance: z.number().nullish(),
	billToContactId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullish(),
	comments: z.string().nullish(),
	creditBalanceAdjustmentAmount: z.number().nullish(),
	creditMemoAmount: z.number().nullish(),
	currency: z.string().nullable().nullish(),
	dueDate: z.string().nullish(),
	includesOneTime: z.boolean().nullish(),
	includesRecurring: z.boolean().nullish(),
	includesUsage: z.boolean().nullish(),
	invoiceDate: z.string().nullish(),
	invoiceNumber: z.string().nullish(),
	isSplit: z.boolean().nullish(),
	lastEmailSentDate: z.string().nullish(),
	organizationId: z.string().nullish(),
	paymentAmount: z.number().nullish(),
	postedBy: z.string().nullish(),
	postedDate: z.string().nullish(),
	refundAmount: z.number().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	shipToContactId: z.string().nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	source: z.literal(['BillRun', 'API', 'ApiSubscribe', 'ApiAmend']).nullish(),
	sourceId: z.string().nullish(),
	reversed: z.boolean().nullish(),
	sourceType: z
		.literal(['Subscription', 'Standalone', 'Order', 'Consolidation'])
		.nullish(),
	status: z.literal(['Draft', 'Posted', 'Split']).nullish(),
	targetDate: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxExemptAmount: z.number().nullish(),
	taxMessage: z.string().nullable().nullish(),
	taxStatus: responseTaxStatus1058.nullish(),
	templateId: z.string().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Error', 'Ignore', 'Yes', 'No'])
		.nullish(),
	eInvoiceStatus: responseEinvoiceStatus1057.nullish(),
	eInvoiceFileId: z.string().nullish(),
	eInvoiceErrorCode: z.string().nullish(),
	eInvoiceErrorMessage: z.string().nullish(),
	paymentLink: z.string().nullish(),
	paymentTerm: z.string().nullish(),
	account: responseAccount1715.nullish(),
	billToContact: responseBillTo1693.nullish(),
	invoiceItems: z.array(responseInvoiceItemsItem1746).nullish(),
	billToContactSnapshot: responseBillToContactSnapshot1718.nullish(),
	soldToContactSnapshot: responseBillToContactSnapshot1718.nullish(),
	shipToContactSnapshot: responseBillToContactSnapshot1718.nullish(),
});
export const responseQueryInvoicesResult1748 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1747).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args563 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1745).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args564 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1745).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1749 = z.literal([
	'invoice',
	'subscription',
	'subscriptionowner',
	'taxationitems',
	'rateplancharge',
	'orderlineitem',
]);
export const responseTaxationItemsItem1750 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	creditAmount: z.number().nullish(),
	accountingCode: z.string().nullish(),
	exemptAmount: z.number().nullish(),
	invoiceItemId: z.string().nullish(),
	jurisdiction: z.string().nullish(),
	locationCode: z.string().nullish(),
	name: z.string().nullish(),
	paymentAmount: z.number().nullish(),
	taxAmount: z.number().nullish(),
	taxAmountUnrounded: z.number().nullish(),
	countryCode: z.string().nullish(),
	taxCodeDescription: z.string().nullish(),
	customerCode: z.string().nullish(),
	exemptCertificate: z.string().nullish(),
	sellerRegistration: z.string().nullish(),
	taxDescription: z.string().nullish(),
	taxRuleId: z.string().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	taxDate: z.string().nullish(),
	taxRate: z.number().nullish(),
	taxRateDescription: z.string().nullish(),
	taxRateType: z.literal(['Percentage', 'FlatFee']).nullish(),
	balance: z.number().nullish(),
	journalEntryId: z.string().nullish(),
	salesTaxPayableAccountingCodeId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	taxableItemSnapshotId: z.string().nullish(),
	periodEndDate: z.string().nullish(),
	periodStartDate: z.string().nullish(),
	taxableAmount: z.number().nullish(),
});
export const responseOrderLineItem1751 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountingCode: z.string().nullable().nullish(),
	billTargetDate: z.string().nullish(),
	amountPerUnit: z.number().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	itemName: z.string().nullish(),
	itemNumber: z.string().nullish(),
	itemState: responseState803.nullish(),
	itemType: z.literal(['Product', 'Fee', 'Services']).nullish(),
	listPricePerUnit: z.number().nullish(),
	listPrice: z.number().nullish(),
	orderId: z.string().nullish(),
	productCode: z.string().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	quantity: z.number().nullish(),
	revenueRecognitionRule: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	billToId: z.string().nullish(),
	billToSnapshotId: z.string().nullish(),
	shipTo: z.string().nullish(),
	shipToSnapshotId: z.string().nullish(),
	soldTo: z.string().nullish(),
	soldToSnapshotId: z.string().nullish(),
	soldToOrderContactId: z.string().nullish(),
	ownerAccountId: z.string().nullish(),
	invoiceOwnerAccountId: z.string().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
	transactionDate: z.string().nullish(),
	uOM: z.string().nullish(),
	relatedSubscriptionNumber: z.string().nullish(),
	transactionEndDate: z.string().nullish(),
	transactionStartDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	originalOrderDate: z.string().nullish(),
	amendedByOrderOn: z.string().nullish(),
	itemCategory: z.literal(['Sales', 'Return']).nullish(),
	originalOrderId: z.string().nullish(),
	originalOrderLineItemId: z.string().nullish(),
	originalOrderLineItemNumber: z.string().nullish(),
	originalOrderNumber: z.string().nullish(),
	quantityAvailableForReturn: z.number().nullish(),
	quantityFulfilled: z.number().nullish(),
	quantityPendingFulfillment: z.number().nullish(),
	requiresFulfillment: z.boolean().nullish(),
	billingRule: inputBillingRule386.nullish(),
	inlineDiscountPerUnit: z.number().nullish(),
	inlineDiscountType: z
		.literal(['Percentage', 'FixedAmount', 'None'])
		.nullish(),
	discount: z.number().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCodeId: z.string().nullish(),
	unbilledReceivablesAccountingCodeId: z.string().nullish(),
	adjustmentRevenueAccountingCodeId: z.string().nullish(),
	adjustmentLiabilityAccountingCodeId: z.string().nullish(),
	invoiceItems: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseDataItem1752 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	invoiceId: z.string().nullish(),
	invoiceScheduleId: z.string().nullish(),
	invoiceScheduleItemId: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	accountingCode: z.string().nullish(),
	appliedToInvoiceItemId: z.string().nullish(),
	chargeAmount: z.number().nullish(),
	chargeDate: z.string().nullish(),
	chargeName: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	commitmentChargeNumber: z.string().nullish(),
	commitmentChargeSegmentNumber: z.string().nullish(),
	discountAmount: z.number().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	fulfillmentId: z.string().nullish(),
	itemShipToContactId: z.string().nullish(),
	itemSoldToContactId: z.string().nullish(),
	itemSoldToContactSnapshotId: z.string().nullish(),
	processingType: z.literal(['0', '1', '2', '3']).nullish(),
	quantity: z.number().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	revRecStartDate: z.string().nullish(),
	serviceEndDate: z.string().nullish(),
	serviceStartDate: z.string().nullish(),
	sKU: z.string().nullish(),
	sourceItemType: responseSourceItemType1084.nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	taxAmount: z.number().nullish(),
	taxCode: z.string().nullish(),
	taxExemptAmount: z.number().nullish(),
	taxMode: z.literal(['TaxExclusive', 'TaxInclusive']).nullish(),
	unitPrice: z.number().nullish(),
	uOM: z.string().nullish(),
	balance: z.number().nullish(),
	numberOfDeliveries: z.number().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	contractAssetAccountingCodeId: z.string().nullish(),
	contractLiabilityAccountingCodeId: z.string().nullish(),
	contractRecognizedRevenueAccountingCodeId: z.string().nullish(),
	unbilledReceivablesAccountingCodeId: z.string().nullish(),
	adjustmentRevenueAccountingCodeId: z.string().nullish(),
	adjustmentLiabilityAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	accountId: z.string().nullish(),
	billToContactSnapshotId: z.string().nullish(),
	shipToContactSnapshotId: z.string().nullish(),
	soldToContactSnapshotId: z.string().nullish(),
	parentAccountId: z.string().nullish(),
	billToContactId: z.string().nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	defaultPaymentMethodId: z.string().nullish(),
	ratePlanId: z.string().nullish(),
	amendmentId: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	productId: z.string().nullish(),
	bookingReference: z.string().nullish(),
	itemType: z.string().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	revRecCode: z.string().nullish(),
	revRecTriggerCondition: inputRevRecTriggerCondition1052.nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	orderLineItemId: z.string().nullish(),
	subscriptionOwnerId: z.string().nullish(),
	invoice: responseInvoicesItem1703.nullish(),
	subscription: responseSubscriptionsItem1696.nullish(),
	taxationItems: z.array(responseTaxationItemsItem1750).nullish(),
	ratePlanCharge: responseRatePlanCharge1727.nullish(),
	orderLineItem: responseOrderLineItem1751.nullish(),
	subscriptionOwner: responseAccount1715.nullish(),
});
export const responseQueryInvoiceItemsResult1753 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1752).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args565 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1749).optional(),
	'filter[]': z.array(z.string()),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args566 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1749).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1754 = z.literal([
	'invoicescheduleitems',
	'invoicescheduleitems.invoice',
	'invoicescheduleitems.creditmemo',
	'invoiceschedulebookings',
	'invoiceschedulebookings.order',
	'invoiceschedulebookings.subscription',
	'rateplancharges',
]);
export const responseInvoiceScheduleItemsItem1755 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	amount: z.string().nullish(),
	percentage: z.number().nullish(),
	actualAmount: z.string().nullish(),
	runDate: z.string().nullish(),
	invoiceScheduleId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	creditMemoId: z.string().nullish(),
	status: z.literal(['Pending', 'Executing', 'Processed']).nullish(),
	name: z.string().nullish(),
	sequenceNumber: z.string().nullish(),
	targetDateForAdditionalSubscriptions: z.string().nullish(),
});
export const responseInvoiceScheduleBookingsItem1756 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	invoiceScheduleId: z.string().nullish(),
	orderId: z.string().nullish(),
	orderNumber: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	chargeNumbers: z.string().nullish(),
});
export const responseDataItem1757 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	totalAmount: z.number().nullish(),
	actualAmount: z.number().nullish(),
	billedAmount: z.number().nullish(),
	unbilledAmount: z.number().nullish(),
	nextRunDate: z.string().nullish(),
	number: z.string().nullish(),
	notes: z.string().nullish(),
	accountId: z.string().nullish(),
	status: responseStatus1299.nullish(),
	additionalSubscriptionsToBill: z.string().nullish(),
	currency: z.string().nullish(),
	invoiceScheduleItems: z.array(responseInvoiceScheduleItemsItem1755).nullish(),
	invoiceScheduleBookings: z
		.array(responseInvoiceScheduleBookingsItem1756)
		.nullish(),
	ratePlanCharges: z.array(responseRatePlanCharge1727).nullish(),
});
export const responseQueryInvoiceSchedulesResult1758 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1757).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args567 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1754).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args568 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1754).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseType1759 = z.literal([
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
]);
export const responseStatus1760 = z.literal([
	'Draft',
	'Pending',
	'Completed',
	'Cancelled',
	'Scheduled',
	'Executing',
	'Failed',
]);
export const responseOrderActionsItem1761 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	contractEffectiveDate: z.string().nullish(),
	customerAcceptanceDate: z.string().nullish(),
	type: responseType1759.nullish(),
	sequence: z.int().nullish(),
	subscriptionVersionAmendmentId: z.string().nullish(),
	orderId: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	serviceActivationDate: z.string().nullish(),
	autoRenew: z.boolean().nullish(),
	renewSetting: z
		.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
		.nullish(),
	renewalTerm: z.int().nullish(),
	renewalTermPeriodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	termStartDate: z.string().nullish(),
	termType: z.literal(['TERMED', 'EVERGREEN']).nullish(),
	currentTerm: z.int().nullish(),
	currentTermPeriodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	suspendDate: z.string().nullish(),
	resumeDate: z.string().nullish(),
	cancellationEffectiveDate: z.string().nullish(),
	cancellationPolicy: inputCancellationPolicy422.nullish(),
	paymentTerm: z.string().nullish(),
	billToContactId: z.string().nullish(),
	invoiceTemplateId: z.string().nullish(),
	sequenceSetId: z.string().nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	clearingExistingPaymentTerm: z.boolean().nullish(),
	clearingExistingBillToContact: z.boolean().nullish(),
	clearingExistingInvoiceTemplate: z.boolean().nullish(),
	clearingExistingSequenceSet: z.boolean().nullish(),
	clearingExistingShipToContact: z.boolean().nullish(),
	clearingExistingSoldToContact: z.boolean().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	clearingExistingCommunicationProfile: z.boolean().nullish(),
	subType: z
		.literal(['Upgrade', 'Downgrade', 'Crossgrade', 'PlanChanged'])
		.nullish(),
	effectivePolicy: inputEffectivePolicy424.nullish(),
	subscription: z.record(z.string(), z.json()).nullish(),
});
export const responseOrder1762 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	orderDate: z.string().nullish(),
	orderNumber: z.string().nullish(),
	accountId: z.string().nullish(),
	status: responseStatus1760.nullish(),
	state: z.string().nullish(),
	createdByMigration: z.boolean().nullish(),
	category: z.string().nullish(),
	invoiceScheduleId: z.string().nullish(),
	scheduledDate: z.string().nullish(),
	scheduledDatePolicy: z.literal(['SpecificDate']).nullish(),
	errorCode: z.string().nullish(),
	response: z.string().nullish(),
	account: responseAccount1715.nullish(),
	orderLineItems: z.array(responseOrderLineItem1751).nullish(),
	orderActions: z.array(responseOrderActionsItem1761).nullish(),
});
export const responseDataItem1763 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	contractEffectiveDate: z.string().nullish(),
	customerAcceptanceDate: z.string().nullish(),
	type: responseType1759.nullish(),
	sequence: z.int().nullish(),
	subscriptionVersionAmendmentId: z.string().nullish(),
	orderId: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionNumber: z.string().nullish(),
	serviceActivationDate: z.string().nullish(),
	autoRenew: z.boolean().nullish(),
	renewSetting: z
		.literal(['RENEW_WITH_SPECIFIC_TERM', 'RENEW_TO_EVERGREEN'])
		.nullish(),
	renewalTerm: z.int().nullish(),
	renewalTermPeriodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	termStartDate: z.string().nullish(),
	termType: z.literal(['TERMED', 'EVERGREEN']).nullish(),
	currentTerm: z.int().nullish(),
	currentTermPeriodType: z.literal(['Month', 'Year', 'Day', 'Week']).nullish(),
	suspendDate: z.string().nullish(),
	resumeDate: z.string().nullish(),
	cancellationEffectiveDate: z.string().nullish(),
	cancellationPolicy: inputCancellationPolicy422.nullish(),
	paymentTerm: z.string().nullish(),
	billToContactId: z.string().nullish(),
	invoiceTemplateId: z.string().nullish(),
	sequenceSetId: z.string().nullable().nullish(),
	shipToContactId: z.string().nullish(),
	soldToContactId: z.string().nullish(),
	clearingExistingPaymentTerm: z.boolean().nullish(),
	clearingExistingBillToContact: z.boolean().nullish(),
	clearingExistingInvoiceTemplate: z.boolean().nullish(),
	clearingExistingSequenceSet: z.boolean().nullish(),
	clearingExistingShipToContact: z.boolean().nullish(),
	clearingExistingSoldToContact: z.boolean().nullish(),
	communicationProfileId: z.string().nullable().nullish(),
	clearingExistingCommunicationProfile: z.boolean().nullish(),
	subType: z
		.literal(['Upgrade', 'Downgrade', 'Crossgrade', 'PlanChanged'])
		.nullish(),
	effectivePolicy: inputEffectivePolicy424.nullish(),
	subscription: responseSubscriptionsItem1696.nullish(),
	order: responseOrder1762.nullish(),
});
export const responseQueryOrderActionsResult1764 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1763).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args569 = z.strictObject({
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
	'expand[]': z.array(z.literal(['subscription', 'order'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args570 = z.strictObject({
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
	'expand[]': z.array(z.literal(['subscription', 'order'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1765 = z.literal([
	'billto',
	'invoiceitems',
	'invoiceowneraccount',
	'owneraccount',
	'soldtoinfo',
]);
export const responseDataItem1766 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountingCode: z.string().nullable().nullish(),
	billTargetDate: z.string().nullish(),
	amountPerUnit: z.number().nullish(),
	amount: z.number().nullish(),
	amountWithoutTax: z.number().nullish(),
	itemName: z.string().nullish(),
	itemNumber: z.string().nullish(),
	itemState: responseState803.nullish(),
	itemType: z.literal(['Product', 'Fee', 'Services']).nullish(),
	listPricePerUnit: z.number().nullish(),
	listPrice: z.number().nullish(),
	orderId: z.string().nullish(),
	orderNumber: z.string().nullish(),
	productCode: z.string().nullish(),
	purchaseOrderNumber: z.string().nullish(),
	quantity: z.number().nullish(),
	revenueRecognitionRule: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	billToId: z.string().nullish(),
	billToSnapshotId: z.string().nullish(),
	shipTo: z.string().nullish(),
	shipToSnapshotId: z.string().nullish(),
	soldTo: z.string().nullish(),
	soldToSnapshotId: z.string().nullish(),
	soldToOrderContactId: z.string().nullish(),
	ownerAccountId: z.string().nullish(),
	invoiceOwnerAccountId: z.string().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z.literal(['TaxInclusive', 'TaxExclusive']).nullish(),
	transactionDate: z.string().nullish(),
	uOM: z.string().nullish(),
	relatedSubscriptionNumber: z.string().nullish(),
	transactionEndDate: z.string().nullish(),
	transactionStartDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	originalOrderDate: z.string().nullish(),
	amendedByOrderOn: z.string().nullish(),
	itemCategory: z.literal(['Sales', 'Return']).nullish(),
	originalOrderId: z.string().nullish(),
	originalOrderLineItemId: z.string().nullish(),
	originalOrderLineItemNumber: z.string().nullish(),
	originalOrderNumber: z.string().nullish(),
	quantityAvailableForReturn: z.number().nullish(),
	quantityFulfilled: z.number().nullish(),
	quantityPendingFulfillment: z.number().nullish(),
	requiresFulfillment: z.boolean().nullish(),
	billingRule: inputBillingRule386.nullish(),
	inlineDiscountPerUnit: z.number().nullish(),
	inlineDiscountType: z
		.literal(['Percentage', 'FixedAmount', 'None'])
		.nullish(),
	discount: z.number().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	contractAssetAccountingCode: z.string().nullish(),
	contractLiabilityAccountingCode: z.string().nullish(),
	contractRecognizedRevenueAccountingCodeId: z.string().nullish(),
	unbilledReceivablesAccountingCodeId: z.string().nullish(),
	adjustmentRevenueAccountingCodeId: z.string().nullish(),
	adjustmentLiabilityAccountingCodeId: z.string().nullish(),
	billTo: responseBillTo1693.nullish(),
	invoiceItems: z.array(responseInvoiceItemsItem1746).nullish(),
	invoiceOwnerAccount: responseAccount1715.nullish(),
	ownerAccount: responseAccount1715.nullish(),
	soldToInfo: responseBillTo1693.nullish(),
});
export const responseQueryOrderLineItemsResult1767 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1766).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args571 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1765).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args572 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1765).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1768 = z.literal([
	'account',
	'orderlineitems',
	'orderlineitems.invoiceitems',
	'orderactions',
	'orderactions.subscription',
	'orderactions.subscription.rateplans',
	'orderactions.subscription.rateplans.rateplancharges',
]);
export const responseQueryOrdersResult1769 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseOrder1762).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args573 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1768).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args574 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1768).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1770 = z.literal([
	'account',
	'account.billto',
	'account.soldto',
	'paymentmethod',
	'paymentapplications',
	'paymentscheduleitempayments',
	'paymentscheduleitempayments.paymentscheduleitem',
]);
export const responsePaymentApplicationsItem1771 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	applyAmount: z.number().nullish(),
	effectiveDate: z.string().nullish(),
	paymentApplicationStatus: z
		.literal(['Processing', 'Processed', 'Cancelled'])
		.nullish(),
	accountId: z.string().nullish(),
	paymentId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	applicationGroupId: z.string().nullish(),
	debitMemoId: z.string().nullish(),
	billingDocumentOwnerId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	unappliedPaymentAccountingCodeId: z.string().nullish(),
	cashAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	payment: responsePaymentsItem1697.nullish(),
});
export const responseDataItem1772 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	accountingCode: z.string().nullish(),
	amount: z.number().nullish(),
	appliedAmount: z.number().nullish(),
	authTransactionId: z.string().nullish(),
	appliedCreditBalanceAmount: z.number().nullish(),
	bankIdentificationNumber: z.string().nullish(),
	cancelledOn: z.string().nullish(),
	comment: z.string().nullable().nullish(),
	currency: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	gatewayOrderId: z.string().nullish(),
	gatewayReconciliationReason: z.string().nullish(),
	gatewayReconciliationStatus: z.string().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	gatewayTransactionState: z.string().nullish(),
	isStandalone: z.boolean().nullish(),
	markedForSubmissionOn: z.string().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentMethodSnapshotId: z.string().nullish(),
	paymentOptionId: z.string().nullish(),
	paymentNumber: z.string().nullish(),
	payoutId: z.string().nullish(),
	prepayment: z.boolean().nullish(),
	referencedPaymentID: z.string().nullish(),
	referenceId: z.string().nullish(),
	refundAmount: z.number().nullish(),
	secondPaymentReferenceId: z.string().nullish(),
	settledOn: z.string().nullish(),
	softDescriptor: z.string().nullish(),
	softDescriptorPhone: z.string().nullish(),
	source: z
		.literal(['PaymentRun', 'Import', 'Manually', 'API', 'Checkout'])
		.nullish(),
	sourceName: z.string().nullish(),
	status: inputStatus1413.nullish(),
	submittedOn: z.string().nullish(),
	type: z.literal(['External', 'Electronic']).nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	transactionSource: inputMitTransactionSource1394.nullish(),
	unappliedAmount: z.number().nullish(),
	lastEmailDateTime: z.string().nullish(),
	gateway: z.string().nullish(),
	account: responseAccount1715.nullish(),
	paymentMethod: responseDefaultPaymentMethod1694.nullish(),
	paymentApplications: z.array(responsePaymentApplicationsItem1771).nullish(),
});
export const responseQueryPaymentsResult1773 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1772).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args575 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1770).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args576 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1770).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseQueryPaymentApplicationsResult1774 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responsePaymentApplicationsItem1771).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args577 = z.strictObject({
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
	'expand[]': z.array(z.literal(['payment'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args578 = z.strictObject({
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
	'expand[]': z.array(z.literal(['payment'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1775 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	achAbaCode: z.string().nullish(),
	achAccountName: z.string().nullish(),
	achAccountNumberMask: z.string().nullish(),
	achAccountType: z
		.literal(['BusinessChecking', 'Checking', 'Saving'])
		.nullish(),
	achAddress1: z.string().nullish(),
	achAddress2: z.string().nullish(),
	achBankName: z.string().nullish(),
	achCity: z.string().nullish(),
	achCountry: z.string().nullish(),
	achPostalCode: z.string().nullish(),
	achState: z.string().nullish(),
	active: z.boolean().nullish(),
	isSystem: z.boolean().nullish(),
	accountVerificationService: z.string().nullish(),
	accountVerificationStatus: z
		.literal(['Active', 'Expired', 'Expiring', 'Inactive'])
		.nullish(),
	bankBranchCode: z.string().nullish(),
	bankCheckDigit: z.string().nullish(),
	bankCity: z.string().nullish(),
	bankCode: z.string().nullish(),
	bankIdentificationNumber: z.string().nullish(),
	bankName: z.string().nullish(),
	bankPostalCode: z.string().nullish(),
	bankStreetName: z.string().nullish(),
	bankStreetNumber: z.string().nullish(),
	bankTransferAccountName: z.string().nullish(),
	bankTransferAccountNumberMask: z.string().nullish(),
	bankTransferAccountType: z.string().nullish(),
	bankTransferType: responseBankTransferType1382.nullish(),
	businessIdentificationCode: z.string().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	creditCardAddress1: z.string().nullish(),
	creditCardAddress2: z.string().nullish(),
	creditCardCity: z.string().nullish(),
	creditCardCountry: z.string().nullish(),
	creditCardExpirationMonth: z.int().nullish(),
	creditCardExpirationYear: z.int().nullish(),
	creditCardHolderName: z.string().nullish(),
	creditCardPostalCode: z.string().nullish(),
	creditCardState: z.string().nullish(),
	creditCardType: z.string().nullish(),
	deviceSessionId: z.string().nullish(),
	existingMandate: z.literal(['Yes', 'No']).nullish(),
	firstName: z.string().nullish(),
	iBAN: z.string().nullish(),
	iPAddress: z.string().nullish(),
	identityNumber: z.string().nullish(),
	companyName: z.string().nullish(),
	isCompany: z.boolean().nullish(),
	lastFailedSaleTransactionDate: z.string().nullish(),
	lastName: z.string().nullish(),
	lastTransactionDateTime: z.string().nullish(),
	lastTransactionStatus: z.string().nullish(),
	mandateCreationDate: z.string().nullish(),
	mandateId: z.string().nullish(),
	mandateReason: z.string().nullish(),
	mandateReceived: z.literal(['Yes', 'No']).nullish(),
	mandateStatus: z.string().nullish(),
	mandateUpdateDate: z.string().nullish(),
	maxConsecutivePaymentFailures: z.int().nullish(),
	name: z.string().nullish(),
	numConsecutiveFailures: z.int().nullish(),
	paymentMethodStatus: z.literal(['Active', 'Closed', 'Scrubbed']).nullish(),
	paymentRetryWindow: z.int().nullish(),
	paypalBaid: z.string().nullish(),
	paypalEmail: z.string().nullish(),
	paypalPreapprovalKey: z.string().nullish(),
	paypalType: z.string().nullish(),
	phone: z.string().nullish(),
	postalCode: z.string().nullish(),
	secondTokenId: z.string().nullish(),
	state: z.string().nullish(),
	streetName: z.string().nullish(),
	streetNumber: z.string().nullish(),
	totalNumberOfErrorPayments: z.int().nullish(),
	totalNumberOfProcessedPayments: z.int().nullish(),
	type: z.string().nullish(),
	useDefaultRetryRule: z.boolean().nullish(),
	methodReferenceId: z.string().nullish(),
	userReferenceId: z.string().nullish(),
	subType: z.string().nullish(),
	methodSpecificData: z.string().nullish(),
	cardBrand: z.string().nullish(),
	cardClass: responseCardClass1369.nullish(),
	cardIssuingBank: z.string().nullish(),
	cardIssuingCountry: z.string().nullish(),
	cardProductType: z
		.literal(['Commercial_or_Corporate_Card', 'Consumer_Card'])
		.nullish(),
	account: responseAccount1715.nullish(),
});
export const responseQueryPaymentMethodsResult1776 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1775).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args579 = z.strictObject({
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
	'expand[]': z.array(z.literal(['account'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args580 = z.strictObject({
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
	'expand[]': z.array(z.literal(['account'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1777 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	achAbaCode: z.string().nullish(),
	achAccountName: z.string().nullish(),
	achAccountNumberMask: z.string().nullish(),
	achAccountType: z
		.literal(['BusinessChecking', 'Checking', 'Saving'])
		.nullish(),
	achAddress1: z.string().nullish(),
	achAddress2: z.string().nullish(),
	achBankName: z.string().nullish(),
	achCity: z.string().nullish(),
	achCountry: z.string().nullish(),
	achPostalCode: z.string().nullish(),
	achState: z.string().nullish(),
	active: z.boolean().nullish(),
	isSystem: z.boolean().nullish(),
	bankBranchCode: z.string().nullish(),
	bankCheckDigit: z.string().nullish(),
	bankCity: z.string().nullish(),
	bankCode: z.string().nullish(),
	bankIdentificationNumber: z.string().nullish(),
	bankName: z.string().nullish(),
	bankPostalCode: z.string().nullish(),
	bankStreetName: z.string().nullish(),
	bankStreetNumber: z.string().nullish(),
	bankTransferAccountName: z.string().nullish(),
	bankTransferAccountNumberMask: z.string().nullish(),
	bankTransferAccountType: z.string().nullish(),
	bankTransferType: responseBankTransferType1382.nullish(),
	businessIdentificationCode: z.string().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	creditCardAddress1: z.string().nullish(),
	creditCardAddress2: z.string().nullish(),
	creditCardCity: z.string().nullish(),
	creditCardCountry: z.string().nullish(),
	creditCardExpirationMonth: z.int().nullish(),
	creditCardExpirationYear: z.int().nullish(),
	creditCardHolderName: z.string().nullish(),
	creditCardPostalCode: z.string().nullish(),
	creditCardState: z.string().nullish(),
	creditCardType: z.string().nullish(),
	deviceSessionId: z.string().nullish(),
	existingMandate: z.literal(['Yes', 'No']).nullish(),
	firstName: z.string().nullish(),
	iBAN: z.string().nullish(),
	iPAddress: z.string().nullish(),
	identityNumber: z.string().nullish(),
	companyName: z.string().nullish(),
	isCompany: z.boolean().nullish(),
	lastFailedSaleTransactionDate: z.string().nullish(),
	lastName: z.string().nullish(),
	lastTransactionDateTime: z.string().nullish(),
	lastTransactionStatus: z.string().nullish(),
	mandateCreationDate: z.string().nullish(),
	mandateId: z.string().nullish(),
	mandateReason: z.string().nullish(),
	mandateReceived: z.literal(['Yes', 'No']).nullish(),
	mandateStatus: z.string().nullish(),
	mandateUpdateDate: z.string().nullish(),
	maxConsecutivePaymentFailures: z.int().nullish(),
	paymentMethodId: z.string().nullish(),
	name: z.string().nullish(),
	numConsecutiveFailures: z.int().nullish(),
	paymentMethodStatus: z.literal(['Active', 'Closed', 'Scrubbed']).nullish(),
	paymentRetryWindow: z.int().nullish(),
	paypalBaid: z.string().nullish(),
	paypalEmail: z.string().nullish(),
	paypalPreapprovalKey: z.string().nullish(),
	paypalType: z.string().nullish(),
	phone: z.string().nullish(),
	postalCode: z.string().nullish(),
	secondTokenId: z.string().nullish(),
	state: z.string().nullish(),
	streetName: z.string().nullish(),
	streetNumber: z.string().nullish(),
	totalNumberOfErrorPayments: z.int().nullish(),
	totalNumberOfProcessedPayments: z.int().nullish(),
	type: z.string().nullish(),
	useDefaultRetryRule: z.boolean().nullish(),
	methodReferenceId: z.string().nullish(),
	userReferenceId: z.string().nullish(),
	subType: z.string().nullish(),
	methodSpecificData: z.string().nullish(),
});
export const responseQueryPaymentMethodSnapshotsResult1778 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1777).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args581 = z.strictObject({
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
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(z.string()),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1779 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	endDate: z.string().nullish(),
	executedDate: z.string().nullish(),
	numberOfCreditBalanceAdjustments: z.int().nullish(),
	numberOfErrors: z.int().nullish(),
	numberOfInvoices: z.int().nullish(),
	numberOfPayments: z.int().nullish(),
	numberOfUnprocessed: z.int().nullish(),
	paymentRunNumber: z.string().nullish(),
	status: inputStatus1450.nullish(),
	targetDate: z.string().nullish(),
	applyCreditBalance: z.boolean().nullish(),
	consolidatedPayment: z.boolean().nullish(),
	processPaymentWithClosedPM: z.boolean().nullish(),
	collectPayment: z.boolean().nullish(),
	autoApplyCreditMemo: z.boolean().nullish(),
	autoApplyUnappliedPayment: z.boolean().nullish(),
	numberOfCreditMemos: z.int().nullish(),
	numberOfDebitMemos: z.int().nullish(),
	numberOfDebitMemosUnprocessed: z.int().nullish(),
	numberofUnappliedPayments: z.int().nullish(),
	totalExecutionTime: z.int().nullish(),
	runDate: z.string().nullish(),
	nextRunOn: z.string().nullish(),
	repeatType: z.literal(['None', 'Daily', 'Weekly', 'Monthly']).nullish(),
	repeatFrom: z.string().nullish(),
	repeatTo: z.string().nullish(),
	runTime: z.int().nullish(),
	timeZone: z.string().nullish(),
	monthlyOnDay: z.string().nullish(),
	weeklyOnDay: z
		.literal(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])
		.nullish(),
	accountId: z.string().nullish(),
	batch: z.string().nullish(),
	billingCycleDay: z.string().nullish(),
	currency: z.string().nullish(),
	paymentGatewayId: z.string().nullable().nullish(),
	billingRunId: z.string().nullish(),
});
export const responseQueryPaymentRunsResult1780 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1779).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const responseDataItem1781 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	number: z.string().nullish(),
	accountId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	debitmemoId: z.string().nullish(),
	paymentOptionId: z.string().nullish(),
	startDate: z.string().nullish(),
	runHour: z.int().nullish(),
	period: z
		.literal(['Monthly', 'Weekly', 'BiWeekly', null])
		.nullable()
		.nullish(),
	prepayment: z.boolean().nullish(),
	occurrences: z.int().nullish(),
	status: z.literal(['Active', 'Canceled', 'Completed']).nullish(),
	nextPaymentDate: z.string().nullish(),
	recentPaymentDate: z.string().nullish(),
	totalPaymentsProcessed: z.int().nullish(),
	totalPaymentsErrored: z.int().nullish(),
	totalAmount: z.number().nullish(),
});
export const responseQueryPaymentSchedulesResult1782 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1781).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputExpandItem1783 = z.literal([
	'paymentscheduleitempayments',
	'paymentscheduleitempayments.payment',
]);
export const responseDataItem1784 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	number: z.string().nullish(),
	accountId: z.string().nullish(),
	invoiceId: z.string().nullish(),
	debitmemoId: z.string().nullish(),
	paymentOptionId: z.string().nullish(),
	prepayment: z.boolean().nullish(),
	scheduledDate: z.string().nullish(),
	runHour: z.int().nullish(),
	paymentMethodId: z.string().nullish(),
	paymentGatewayId: z.string().nullable().nullish(),
	amount: z.number().nullish(),
	balance: z.number().nullish(),
	currency: z.string().nullish(),
	status: z.literal(['Pending', 'Processed', 'Error', 'Canceled']).nullish(),
	paymentId: z.string().nullish(),
	cancellationReason: z.string().nullish(),
	paymentScheduleId: z.string().nullish(),
});
export const responseQueryPaymentScheduleItemsResult1785 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1784).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args587 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1783).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args588 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1783).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1786 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	name: z.string().nullish(),
	totalFund: z.number().nullish(),
	balance: z.number().nullish(),
	endDate: z.string().nullish(),
	startDate: z.string().nullish(),
	accountId: z.string().nullish(),
	origSubscriptionId: z.string().nullish(),
	uOM: z.string().nullish(),
	prepaidBalanceState: z.literal(['ACTIVE', 'EXPIRED']).nullish(),
	prepaidType: z.int().nullable().nullish(),
	account: responseAccount1715.nullish(),
	origSubscription: responseSubscriptionsItem1696.nullish(),
});
export const responseQueryPrepaidBalancesResult1787 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1786).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args589 = z.strictObject({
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
	'expand[]': z.array(z.literal(['account', 'origsubscription'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args590 = z.strictObject({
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
	'expand[]': z.array(z.literal(['account', 'origsubscription'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpand1788 = z.array(
	z.literal(['account', 'prepaidbalance', 'source', 'vpsummary']),
);
export const responseFundSourceType1789 = z.literal([
	'CHARGE',
	'ORDER_LINE_ITEM',
	'CREDIT_MEMO_ITEM',
	'DEBIT_MEMO_ITEM',
]);
export const responsePrepaidBalance1790 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	name: z.string().nullish(),
	totalFund: z.number().nullish(),
	balance: z.number().nullish(),
	endDate: z.string().nullish(),
	startDate: z.string().nullish(),
	accountId: z.string().nullish(),
	origSubscriptionId: z.string().nullish(),
	uOM: z.string().nullish(),
	prepaidBalanceState: z.literal(['ACTIVE', 'EXPIRED']).nullish(),
	prepaidType: z.int().nullable().nullish(),
	account: z.record(z.string(), z.json()).nullish(),
	origSubscription: z.record(z.string(), z.json()).nullish(),
});
export const responseVpSummary1791 = z.object({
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
	overageRatedQuantity: z.number().nullish(),
	overageRatedAmount: z.number().nullish(),
	account: z.record(z.string(), z.json()).nullish(),
	prepaidBalance: z.record(z.string(), z.json()).nullish(),
	billingTiming: z.literal(['In Advance', 'In Arrears']).nullish(),
});
export const responseDataItem1792 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	balance: z.number().nullish(),
	chargeSegmentNumber: z.int().nullish(),
	endDate: z.string().nullish(),
	fundedBalance: z.number().nullish(),
	fundSourceType: responseFundSourceType1789.nullish(),
	fundingPrice: z.number().nullish(),
	totalBilled: z.number().nullish(),
	totalBalance: z.number().nullish(),
	originalTotalBalance: z.number().nullish(),
	originalFundingPrice: z.number().nullish(),
	originalFundEndDate: z.string().nullish(),
	rolloverValidityPeriodStartDate: z.string().nullish(),
	rolloverValidityPeriodEndDate: z.string().nullish(),
	prepaidBalanceId: z.string().nullish(),
	priority: z.literal([10, 50, 100]).nullish(),
	sourceId: z.string().nullish(),
	startDate: z.string().nullish(),
	vpSummaryId: z.string().nullish(),
	rolloverCount: z.int().nullish(),
	originFundId: z.string().nullish(),
	rolloverApplyOption: z.string().nullish(),
	done: z.int().nullish(),
	account: responseAccount1715.nullish(),
	prepaidBalance: responsePrepaidBalance1790.nullish(),
	source: responseRatePlanCharge1727.nullish(),
	vpSummary: responseVpSummary1791.nullish(),
});
export const responseQueryPrepaidBalanceFundsResult1793 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1792).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args591 = z.strictObject({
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
	'expand[]': inputExpand1788.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args592 = z.strictObject({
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
	'expand[]': inputExpand1788.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responsePrepaidBalanceTransactionType1794 = z.literal([
	'PREPAYMENT',
	'DRAWDOWN',
	'PREPAYMENT_ADJUSTMENT',
	'DRAWDOWN_ADJUSTMENT',
	'DRAWDOWN_REVERSAL',
	'PREPAYMENT_CREDIT_BACK',
	'PREPAYMENT_CREDIT_BACK_REVERSAL',
]);
export const responseFund1795 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	balance: z.number().nullish(),
	chargeSegmentNumber: z.int().nullish(),
	endDate: z.string().nullish(),
	fundedBalance: z.number().nullish(),
	fundSourceType: responseFundSourceType1789.nullish(),
	fundingPrice: z.number().nullish(),
	totalBilled: z.number().nullish(),
	totalBalance: z.number().nullish(),
	originalTotalBalance: z.number().nullish(),
	originalFundingPrice: z.number().nullish(),
	originalFundEndDate: z.string().nullish(),
	rolloverValidityPeriodStartDate: z.string().nullish(),
	rolloverValidityPeriodEndDate: z.string().nullish(),
	prepaidBalanceId: z.string().nullish(),
	priority: z.literal([10, 50, 100]).nullish(),
	sourceId: z.string().nullish(),
	startDate: z.string().nullish(),
	vpSummaryId: z.string().nullish(),
	rolloverCount: z.int().nullish(),
	originFundId: z.string().nullish(),
	rolloverApplyOption: z.string().nullish(),
	done: z.int().nullish(),
	account: z.record(z.string(), z.json()).nullish(),
	prepaidBalance: z.record(z.string(), z.json()).nullish(),
	source: z.record(z.string(), z.json()).nullish(),
	vpSummary: z.record(z.string(), z.json()).nullish(),
});
export const responseDataItem1796 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	prepaidBalanceId: z.string().nullish(),
	fundId: z.string().nullish(),
	amount: z.number().nullish(),
	balance: z.number().nullish(),
	sourceId: z.string().nullish(),
	transactionDate: z.string().nullish(),
	transactionSourceType: z
		.literal(['CHARGE', 'ORDER_LINE_ITEM', 'USAGE'])
		.nullish(),
	prepaidBalanceTransactionType:
		responsePrepaidBalanceTransactionType1794.nullish(),
	usageUom: z.string().nullish(),
	drawdownRate: z.number().nullable().nullish(),
	account: responseAccount1715.nullish(),
	prepaidBalance: responsePrepaidBalance1790.nullish(),
	fund: responseFund1795.nullish(),
});
export const responseQueryPrepaidBalanceTransactionsResult1797 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1796).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args593 = z.strictObject({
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
	'expand[]': z
		.array(z.literal(['account', 'prepaidbalance', 'fund']))
		.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args594 = z.strictObject({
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
	'expand[]': z
		.array(z.literal(['account', 'prepaidbalance', 'fund']))
		.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1798 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	usageId: z.string().nullish(),
	amount: z.number().nullish(),
	billingPeriodEndDate: z.string().nullish(),
	billingPeriodStartDate: z.string().nullish(),
	invoiceItemId: z.string().nullish(),
	creditMemoItemId: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	usage: responseUsagesItem1704.nullish(),
	invoiceItem: responseInvoiceItemsItem1746.nullish(),
	creditMemoItem: responseCreditMemoItemsItem1716.nullish(),
});
export const responseQueryProcessedUsagesResult1799 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1798).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args595 = z.strictObject({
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
	'expand[]': z
		.array(z.literal(['usage', 'invoiceitem', 'creditmemoitem']))
		.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args596 = z.strictObject({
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
	'expand[]': z
		.array(z.literal(['usage', 'invoiceitem', 'creditmemoitem']))
		.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1800 = z.literal([
	'productrateplans',
	'productrateplans.productrateplancharges',
	'productrateplans.productrateplancharges.productrateplanchargetiers',
]);
export const responseCategory1801 = z.literal([
	'Base Products',
	'Add On Services',
	'Miscellaneous Products',
]);
export const responseProductRatePlansItem1802 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	productId: z.string().nullish(),
	name: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	effectiveEndDate: z.string().nullish(),
	grade: z.int().nullish(),
	productRatePlanNumber: z.string().nullish(),
	product: z.record(z.string(), z.json()).nullish(),
	productRatePlanCharges: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseDataItem1803 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	allowFeatureChanges: z.boolean().nullish(),
	name: z.string().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	sKU: z.string().nullish(),
	productNumber: z.string().nullish(),
	category: responseCategory1801.nullish(),
	productRatePlans: z.array(responseProductRatePlansItem1802).nullish(),
});
export const responseQueryProductsResult1804 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1803).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args597 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1800).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args598 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1800).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1805 = z.literal([
	'product',
	'productrateplancharges',
	'productrateplancharges.productrateplanchargetiers',
	'externalproductrateplans',
]);
export const responseProduct1806 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	allowFeatureChanges: z.boolean().nullish(),
	name: z.string().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	sKU: z.string().nullish(),
	productNumber: z.string().nullish(),
	category: responseCategory1801.nullish(),
	productRatePlans: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseEndDateCondition1807 = z.literal([
	'SubscriptionEnd',
	'OneTime',
	'FixedPeriod',
	'SpecificEndDate',
]);
export const responsePriceChangeOption1808 = z
	.literal([
		'NoChange',
		'SpecificPercentageValue',
		'UseLatestProductCatalogPricing',
	])
	.nullable();
export const responseValidityPeriodType1809 = z.literal([
	'SubscriptionTerm',
	'Annual',
	'SemiAnnual',
	'Quarter',
	'Month',
]);
export const responseProductRatePlanChargesItem1810 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountingCode: z.string().nullish(),
	applyDiscountTo: responseApplyDiscountTo40.nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	billCycleDay: z.int().nullish(),
	billCycleType: inputBillCycleType59.nullish(),
	billingPeriod: inputBillingPeriod60.nullish(),
	billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
	billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).nullish(),
	chargeModel: inputChargeModel74.nullish(),
	chargeType: z.literal(['OneTime', 'Recurring', 'Usage']).nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	defaultQuantity: z.number().nullable().nullish(),
	deferredRevenueAccount: z.string().nullish(),
	discountClassId: z.string().nullable().nullish(),
	discountLevel: z
		.literal(['rateplan', 'subscription', 'account', null])
		.nullable()
		.nullish(),
	drawdownRate: z.number().nullable().nullish(),
	endDateCondition: responseEndDateCondition1807.nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	includedUnits: z.number().nullish(),
	isPrepaid: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	isStackedDiscount: z.boolean().nullish(),
	legacyRevenueReporting: z.boolean().nullish(),
	listPriceBase: inputListPriceBase64.nullish(),
	specificListPriceBase: z.int().nullable().nullish(),
	maxQuantity: z.number().nullish(),
	minQuantity: z.number().nullish(),
	name: z.string().nullish(),
	numberOfPeriod: z.int().nullable().nullish(),
	overageCalculationOption: responseOverageCalculationOption49.nullish(),
	overageUnusedUnitsCreditOption: z
		.literal(['NoCredit', 'CreditBySpecificRate'])
		.nullable()
		.nullish(),
	prepaidOperationType: z
		.literal(['topup', 'drawdown', null])
		.nullable()
		.nullish(),
	prepaidQuantity: z.number().nullable().nullish(),
	prepaidTotalQuantity: z.number().nullable().nullish(),
	priceChangeOption: responsePriceChangeOption1808.nullish(),
	priceIncreasePercentage: z.number().nullable().nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	prorationOption: z.string().nullish(),
	ratingGroup: z.string().nullable().nullish(),
	revRecTriggerCondition: responseRevRecTriggerCondition22.nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.int().nullish(),
	recognizedRevenueAccount: z.string().nullish(),
	smoothingModel: z.string().nullable().nullish(),
	specificBillingPeriod: z.int().nullable().nullish(),
	taxable: z.boolean().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.nullish(),
	triggerEvent: inputTriggerEvent417.nullish(),
	upToPeriods: z.int().nullable().nullish(),
	upToPeriodsType: inputUpToPeriodsType68.nullish(),
	usageRecordRatingOption: z.string().nullable().nullish(),
	useDiscountSpecificAccountingCode: z.boolean().nullable().nullish(),
	useTenantDefaultForPriceChange: z.boolean().nullish(),
	validityPeriodType: responseValidityPeriodType1809.nullish(),
	weeklyBillCycleDay: inputWeeklyBillCycleDay70.nullish(),
	priceUpsellQuantityStacked: z.boolean().nullish(),
	deliveryScheduleId: z.string().nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	isCommitted: z.boolean().nullish(),
	productRatePlanId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullable().nullish(),
	adjustmentLiabilityAccountingCodeId: z.string().nullish(),
	adjustmentRevenueAccountingCodeId: z.string().nullish(),
	contractAssetAccountingCodeId: z.string().nullish(),
	contractLiabilityAccountingCodeId: z.string().nullish(),
	contractRecognizedRevenueAccountingCodeId: z.string().nullish(),
	unbilledReceivablesAccountingCodeId: z.string().nullable().nullish(),
	revRecCode: z.string().nullable().nullish(),
	uOM: z.string().nullable().nullish(),
	drawdownUom: z.string().nullish(),
	prepaidUom: z.string().nullable().nullish(),
	productRatePlan: z.record(z.string(), z.json()).nullish(),
	productRatePlanChargeTiers: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseDataItem1811 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	productId: z.string().nullish(),
	name: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	effectiveEndDate: z.string().nullish(),
	grade: z.int().nullish(),
	productRatePlanNumber: z.string().nullish(),
	product: responseProduct1806.nullish(),
	productRatePlanCharges: z
		.array(responseProductRatePlanChargesItem1810)
		.nullish(),
});
export const responseQueryProductRatePlansResult1812 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1811).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args599 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1805).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args600 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1805).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpand1813 = z.array(
	z.literal(['productrateplan', 'productrateplanchargetiers']),
);
export const responseProductRatePlanChargeTiersItem1814 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	active: z.boolean().nullish(),
	currency: z.string().nullish(),
	discountAmount: z.number().nullish(),
	discountPercentage: z.number().nullish(),
	endingUnit: z.number().nullish(),
	includedUnits: z.number().nullish(),
	overagePrice: z.number().nullish(),
	price: z.number().nullish(),
	priceFormat: z.literal(['Flat Fee', 'Per Unit']).nullish(),
	startingUnit: z.number().nullish(),
	tier: z.int().nullish(),
	isDefault: z.boolean().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	productChargeDefinitionId: z.string().nullish(),
	productRatePlanCharge: z.record(z.string(), z.json()).nullish(),
});
export const responseDataItem1815 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountingCode: z.string().nullish(),
	applyDiscountTo: responseApplyDiscountTo40.nullish(),
	chargeFunction: responseChargeFunction15.nullish(),
	isAllocationEligible: z.boolean().nullish(),
	isUnbilled: z.boolean().nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	billCycleDay: z.int().nullish(),
	billCycleType: inputBillCycleType59.nullish(),
	billingPeriod: inputBillingPeriod60.nullish(),
	billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
	billingTiming: z.literal(['IN_ADVANCE', 'IN_ARREARS']).nullish(),
	chargeModel: inputChargeModel74.nullish(),
	chargeType: z.literal(['OneTime', 'Recurring', 'Usage']).nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	defaultQuantity: z.number().nullable().nullish(),
	deferredRevenueAccount: z.string().nullish(),
	discountClassId: z.string().nullable().nullish(),
	discountLevel: z
		.literal(['rateplan', 'subscription', 'account', null])
		.nullable()
		.nullish(),
	drawdownRate: z.number().nullable().nullish(),
	endDateCondition: responseEndDateCondition1807.nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	includedUnits: z.number().nullish(),
	isPrepaid: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	isStackedDiscount: z.boolean().nullish(),
	legacyRevenueReporting: z.boolean().nullish(),
	listPriceBase: inputListPriceBase64.nullish(),
	specificListPriceBase: z.int().nullable().nullish(),
	maxQuantity: z.number().nullish(),
	minQuantity: z.number().nullish(),
	name: z.string().nullish(),
	numberOfPeriod: z.int().nullable().nullish(),
	overageCalculationOption: responseOverageCalculationOption49.nullish(),
	overageUnusedUnitsCreditOption: z
		.literal(['NoCredit', 'CreditBySpecificRate'])
		.nullable()
		.nullish(),
	prepaidOperationType: z
		.literal(['topup', 'drawdown', null])
		.nullable()
		.nullish(),
	prepaidQuantity: z.number().nullable().nullish(),
	prepaidTotalQuantity: z.number().nullable().nullish(),
	priceChangeOption: responsePriceChangeOption1808.nullish(),
	priceIncreasePercentage: z.number().nullable().nullish(),
	productRatePlanChargeNumber: z.string().nullish(),
	prorationOption: z.string().nullish(),
	ratingGroup: z.string().nullable().nullish(),
	revRecTriggerCondition: responseRevRecTriggerCondition22.nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	rolloverPeriodLength: z.int().nullish(),
	rolloverPeriods: z.int().nullish(),
	recognizedRevenueAccount: z.string().nullish(),
	smoothingModel: z.string().nullable().nullish(),
	specificBillingPeriod: z.int().nullable().nullish(),
	taxable: z.boolean().nullish(),
	taxCode: z.string().nullish(),
	taxMode: z
		.literal(['TaxExclusive', 'TaxInclusive', null])
		.nullable()
		.nullish(),
	triggerEvent: inputTriggerEvent417.nullish(),
	upToPeriods: z.int().nullable().nullish(),
	upToPeriodsType: inputUpToPeriodsType68.nullish(),
	usageRecordRatingOption: z.string().nullable().nullish(),
	useDiscountSpecificAccountingCode: z.boolean().nullable().nullish(),
	useTenantDefaultForPriceChange: z.boolean().nullish(),
	validityPeriodType: responseValidityPeriodType1809.nullish(),
	weeklyBillCycleDay: inputWeeklyBillCycleDay70.nullish(),
	priceUpsellQuantityStacked: z.boolean().nullish(),
	deliveryScheduleId: z.string().nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	isCommitted: z.boolean().nullish(),
	productRatePlanId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullable().nullish(),
	adjustmentLiabilityAccountingCodeId: z.string().nullish(),
	adjustmentRevenueAccountingCodeId: z.string().nullish(),
	contractAssetAccountingCodeId: z.string().nullish(),
	contractLiabilityAccountingCodeId: z.string().nullish(),
	contractRecognizedRevenueAccountingCodeId: z.string().nullish(),
	unbilledReceivablesAccountingCodeId: z.string().nullable().nullish(),
	revRecCode: z.string().nullable().nullish(),
	uOM: z.string().nullable().nullish(),
	drawdownUom: z.string().nullish(),
	prepaidUom: z.string().nullable().nullish(),
	productRatePlan: responseProductRatePlansItem1802.nullish(),
	productRatePlanChargeTiers: z
		.array(responseProductRatePlanChargeTiersItem1814)
		.nullish(),
});
export const responseQueryProductRatePlanChargesResult1816 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1815).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args601 = z.strictObject({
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
	'expand[]': inputExpand1813.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args602 = z.strictObject({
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
	'expand[]': inputExpand1813.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1817 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	active: z.boolean().nullish(),
	currency: z.string().nullish(),
	discountAmount: z.number().nullish(),
	discountPercentage: z.number().nullish(),
	endingUnit: z.number().nullish(),
	includedUnits: z.number().nullish(),
	overagePrice: z.number().nullish(),
	price: z.number().nullish(),
	priceFormat: z.literal(['Flat Fee', 'Per Unit']).nullish(),
	startingUnit: z.number().nullish(),
	tier: z.int().nullish(),
	isDefault: z.boolean().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	productChargeDefinitionId: z.string().nullish(),
	productRatePlanCharge: responseProductRatePlanChargesItem1810.nullish(),
});
export const responseQueryProductRatePlanChargeTiersResult1818 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1817).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args603 = z.strictObject({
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
	'expand[]': z.array(z.literal(['productrateplancharge'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args604 = z.strictObject({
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
	'expand[]': z.array(z.literal(['productrateplancharge'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1819 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	name: z.string().nullish(),
	number: z.string().nullish(),
	subscriptionNumbers: z.string().nullish(),
	chargeNumbers: z.string().nullish(),
	orderId: z.string().nullish(),
	grossTcb: z.number().nullish(),
	grossTcv: z.number().nullish(),
	netTcb: z.number().nullish(),
	netTcv: z.number().nullish(),
	discountTcb: z.number().nullish(),
	discountTcv: z.number().nullish(),
	metricsProcessingStatus: z.literal(['Completed', 'NotStarted']).nullish(),
});
export const responseQueryRampsResult1820 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1819).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const inputExpandItem1821 = z.literal([
	'subscription',
	'productrateplan',
	'rateplancharges',
	'rateplancharges.rateplanchargetiers',
]);
export const responseDataItem1822 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	productId: z.string().nullish(),
	amendmentId: z.string().nullish(),
	amendmentType: z.string().nullish(),
	name: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionOwnerId: z.string().nullish(),
	invoiceOwnerId: z.string().nullish(),
	reverted: z.boolean().nullish(),
	externallyManagedPlanId: z.string().nullish(),
	originalRatePlanId: z.string().nullish(),
	subscriptionOfferId: z.string().nullish(),
	subscriptionRatePlanNumber: z.string().nullish(),
	subscription: responseSubscriptionsItem1696.nullish(),
	productRatePlan: responseProductRatePlansItem1802.nullish(),
	ratePlanCharges: z.array(responseRatePlanCharge1727).nullish(),
});
export const responseQueryRatePlansResult1823 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1822).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args607 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1821).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args608 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1821).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1824 = z.literal([
	'rateplan',
	'productrateplancharge',
	'rateplanchargetiers',
	'discountapplydetails',
]);
export const responseRatePlan1825 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	productId: z.string().nullish(),
	amendmentId: z.string().nullish(),
	amendmentType: z.string().nullish(),
	name: z.string().nullish(),
	productRatePlanId: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionOwnerId: z.string().nullish(),
	invoiceOwnerId: z.string().nullish(),
	externallyManagedPlanId: z.string().nullish(),
	originalRatePlanId: z.string().nullish(),
	subscriptionOfferId: z.string().nullish(),
	subscriptionRatePlanNumber: z.string().nullish(),
	subscription: z.record(z.string(), z.json()).nullish(),
	productRatePlan: z.record(z.string(), z.json()).nullish(),
	reverted: z.boolean().nullish(),
	ratePlanCharges: z.array(responseRatePlanCharge1727).nullish(),
});
export const responseDataItem1826 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	ratePlanId: z.string().nullish(),
	productRatePlanChargeId: z.string().nullish(),
	accountingCode: z.string().nullish(),
	applyDiscountTo: z.string().nullish(),
	billCycleDay: z.int().nullish(),
	billCycleType: z.string().nullish(),
	billingPeriod: z.string().nullish(),
	billingPeriodAlignment: responseBillingPeriodAlignment41.nullish(),
	billingTiming: z.literal(['In Advance', 'In Arrears']).nullish(),
	chargedThroughDate: z.string().nullish(),
	chargeModel: z.string().nullish(),
	chargeNumber: z.string().nullish(),
	chargeType: z.string().nullish(),
	discountLevel: z.literal(['rateplan', 'subscription', 'account']).nullish(),
	discountApplyDetails: z
		.array(responseDiscountApplyDetailsItem1724)
		.nullable()
		.nullish(),
	dMRC: z.number().nullish(),
	drawdownRate: z.number().nullish(),
	dTCV: z.number().nullish(),
	effectiveEndDate: z.string().nullish(),
	effectiveStartDate: z.string().nullish(),
	endDateCondition: responseEndDateCondition1725.nullish(),
	estimatedStartDate: z.string().nullish(),
	estimatedEndDate: z.string().nullish(),
	excludeItemBillingFromRevenueAccounting: z.boolean().nullish(),
	excludeItemBookingFromRevenueAccounting: z.boolean().nullish(),
	invoiceScheduleId: z.string().nullish(),
	isLastSegment: z.boolean().nullish(),
	isPrepaid: z.boolean().nullish(),
	isRollover: z.boolean().nullish(),
	rolloverPeriods: z.int().nullish(),
	rolloverPeriodLength: z.int().nullable().nullish(),
	rolloverApply: z.literal(['ApplyFirst', 'ApplyLast']).nullish(),
	isProcessed: z.boolean().nullish(),
	listPriceBase: inputListPriceBase64.nullish(),
	specificListPriceBase: z.int().nullable().nullish(),
	priceUpsellQuantityStacked: z.boolean().nullish(),
	commitmentType: z.literal(['UNIT', 'CURRENCY']).nullish(),
	isCommitted: z.boolean().nullish(),
	mRR: z.number().nullish(),
	name: z.string().nullish(),
	numberOfPeriods: z.int().nullish(),
	originalId: z.string().nullish(),
	overageCalculationOption: z.string().nullish(),
	overageUnusedUnitsCreditOption: z.string().nullish(),
	prepaidOperationType: z
		.literal(['topup', 'drawdown', null])
		.nullable()
		.nullish(),
	prepaidQuantity: z.number().nullable().nullish(),
	prepaidTotalQuantity: z.number().nullable().nullish(),
	priceChangeOption: z.string().nullish(),
	priceIncreasePercentage: z.number().nullish(),
	processedThroughDate: z.string().nullish(),
	prorationOption: z.string().nullish(),
	quantity: z.number().nullish(),
	numberOfDeliveries: z.number().nullish(),
	ratingGroup: responseRatingGroup1726.nullish(),
	revenueRecognitionRuleName: z.string().nullish(),
	revenueRecognitionTiming: responseRevenueRecognitionTiming45.nullish(),
	revenueAmortizationMethod: z
		.literal(['Immediate', 'Ratable Using Start And End Dates'])
		.nullish(),
	revRecCode: z.string().nullish(),
	revRecTriggerCondition: z.string().nullish(),
	segment: z.int().nullish(),
	specificBillingPeriod: z.int().nullish(),
	specificEndDate: z.string().nullish(),
	tCV: z.number().nullish(),
	triggerDate: z.string().nullish(),
	triggerEvent: z.string().nullish(),
	uOM: z.string().nullish(),
	upToPeriods: z.int().nullish(),
	upToPeriodsType: z
		.literal(['Billing Periods', 'Days', 'Weeks', 'Months', 'Years'])
		.nullish(),
	version: z.int().nullish(),
	weeklyBillCycleDay: inputWeeklyBillCycleDay70.nullish(),
	subscriptionId: z.string().nullish(),
	subscriptionOwnerId: z.string().nullish(),
	invoiceOwnerId: z.string().nullish(),
	originalOrderDate: z.string().nullish(),
	amendedByOrderOn: z.string().nullish(),
	validityPeriodType: responseValidityPeriodType24.nullish(),
	creditOption: z
		.literal(['TimeBased', 'ConsumptionBased', 'FullCreditBack'])
		.nullish(),
	applyToBillingPeriodPartially: z.boolean().nullish(),
	productChargeDefinitionId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	deferredRevenueAccountingCodeId: z.string().nullish(),
	recognizedRevenueAccountingCodeId: z.string().nullish(),
	prepaidUOM: z.string().nullish(),
	drawdownUom: z.string().nullish(),
	salesPrice: z.number().nullish(),
	taxable: z.boolean().nullish(),
	reverted: z.boolean().nullish(),
	reflectDiscountInNetAmount: z.boolean().nullish(),
	ratePlan: responseRatePlan1825.nullish(),
	productRatePlanCharge: responseProductRatePlanChargesItem1810.nullish(),
});
export const responseQueryRatePlanChargesResult1827 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1826).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args609 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1824).optional(),
	'filter[]': z.array(z.string()),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args610 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1824).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1828 = z.object({
	currency: z.string().nullish(),
	discountAmount: z.number().nullish(),
	discountPercentage: z.number().nullish(),
	endingUnit: z.number().nullish(),
	includedUnits: z.number().nullish(),
	overagePrice: z.number().nullish(),
	price: z.number().nullish(),
	priceFormat: z.literal(['Per Unit', 'Flat Fee']).nullish(),
	startingUnit: z.number().nullish(),
	tier: z.int().nullish(),
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	ratePlanCharge: responseRatePlanCharge1727.nullish(),
});
export const responseQueryRatePlanChargeTiersResult1829 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1828).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args611 = z.strictObject({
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
	'expand[]': z.array(z.literal(['rateplancharge'])).optional(),
	'filter[]': z.array(z.string()),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args612 = z.strictObject({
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
	'expand[]': z.array(z.literal(['rateplancharge'])).optional(),
	'filter[]': z.array(z.string()),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1830 = z.literal([
	'account',
	'rateplancharge',
	'subscription',
	'invoiceitem',
]);
export const responseDataItem1831 = z.object({
	id: z.string().min(1),
	createdByID: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedByID: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	subscriptionId: z.string().nullish(),
	ratePlanChargeId: z.string().nullish(),
	quantity: z.number().nullish(),
	amount: z.number().nullish(),
	serviceStartDate: z.string().nullish(),
	serviceEndDate: z.string().nullish(),
	status: z.string().nullish(),
	isPartial: z.boolean().nullish(),
	chargeSegmentNumber: z.int().nullish(),
	invoiceItemId: z.string().nullish(),
	actualPeriodStartDate: z.string().nullish(),
	actualPeriodEndDate: z.string().nullish(),
	billingCycleDay: z.int().nullish(),
	account: responseAccount1715.nullish(),
	ratePlanCharge: responseRatePlanCharge1727.nullish(),
	subscription: responseSubscriptionsItem1696.nullish(),
	invoiceItem: responseInvoiceItemsItem1746.nullish(),
});
export const responseQueryRatingResultsResult1832 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1831).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args613 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1830).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args614 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1830).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1833 = z.literal([
	'account',
	'account.billto',
	'account.soldto',
	'paymentmethod',
	'refundapplications',
	'refundapplications.payment',
	'refundapplications.refundapplicationitems',
]);
export const responseRefundApplicationsItem1834 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	applicationGroupId: z.string().nullish(),
	applyAmount: z.number().nullish(),
	creditMemoId: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	invoiceId: z.string().nullish(),
	paymentId: z.string().nullish(),
	refundId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	onAccountAccountingCodeId: z.string().nullish(),
	unappliedPaymentAccountingCodeId: z.string().nullish(),
	cashAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	refund: z.record(z.string(), z.json()).nullish(),
	payment: z.record(z.string(), z.json()).nullish(),
	refundApplicationItems: z.array(z.record(z.string(), z.json())).nullish(),
});
export const responseDataItem1835 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	amount: z.number().nullish(),
	cancelledOn: z.string().nullish(),
	comment: z.string().nullable().nullish(),
	paymentMethodSnapshotId: z.string().nullish(),
	accountingCode: z.string().nullish(),
	currency: z.string().nullish(),
	gatewayReconciliationReason: z.string().nullish(),
	gatewayReconciliationStatus: z.string().nullish(),
	gatewayResponse: z.string().nullish(),
	gatewayResponseCode: z.string().nullish(),
	gatewayState: responseGatewayState1162.nullish(),
	markedForSubmissionOn: z.string().nullish(),
	methodType: inputMethodType1159.nullish(),
	paymentMethodId: z.string().nullish(),
	payoutId: z.string().nullish(),
	reasonCode: z.string().nullish(),
	refundNumber: z.string().nullish(),
	referenceID: z.string().nullish(),
	refundDate: z.string().nullish(),
	refundTransactionTime: z.string().nullish(),
	sourceType: z.literal(['Payment', 'CreditBalance', 'CreditMemo']).nullish(),
	secondRefundReferenceId: z.string().nullish(),
	settledOn: z.string().nullish(),
	softDescriptor: z.string().nullish(),
	softDescriptorPhone: z.string().nullish(),
	status: z.literal(['Processed', 'Canceled', 'Error', 'Processing']).nullish(),
	submittedOn: z.string().nullish(),
	transferredToAccounting: z
		.literal(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
		.nullish(),
	type: z.literal(['External', 'Electronic']).nullish(),
	associatedTransactionNumber: z.string().nullish(),
	gateway: z.string().nullish(),
	account: responseAccount1715.nullish(),
	paymentMethod: responseDefaultPaymentMethod1694.nullish(),
	refundApplications: z.array(responseRefundApplicationsItem1834).nullish(),
});
export const responseQueryRefundsResult1836 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1835).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args615 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1833).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args616 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1833).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpand1837 = z.array(
	z.literal(['refund', 'payment', 'refundapplicationitems']),
);
export const responseRefundApplicationItemsItem1838 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	amount: z.number().nullish(),
	effectiveDate: z.string().nullish(),
	applicationGroupId: z.string().nullish(),
	refundApplicationId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	onAccountAccountingCodeId: z.string().nullish(),
	unappliedPaymentAccountingCodeId: z.string().nullish(),
	cashAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	creditTaxationItemId: z.string().nullish(),
	creditMemoItemId: z.string().nullish(),
	refundApplication: z.record(z.string(), z.json()).nullish(),
});
export const responseDataItem1839 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	accountId: z.string().nullish(),
	applicationGroupId: z.string().nullish(),
	applyAmount: z.number().nullish(),
	creditMemoId: z.string().nullish(),
	effectiveDate: z.string().nullish(),
	invoiceId: z.string().nullish(),
	paymentId: z.string().nullish(),
	refundId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	onAccountAccountingCodeId: z.string().nullish(),
	unappliedPaymentAccountingCodeId: z.string().nullish(),
	cashAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	refund: responseRefundsItem1698.nullish(),
	payment: responsePaymentsItem1697.nullish(),
	refundApplicationItems: z
		.array(responseRefundApplicationItemsItem1838)
		.nullish(),
});
export const responseQueryRefundApplicationsResult1840 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1839).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args617 = z.strictObject({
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
	'expand[]': inputExpand1837.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args618 = z.strictObject({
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
	'expand[]': inputExpand1837.optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const responseDataItem1841 = z.object({
	id: z.string().min(1),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	amount: z.number().nullish(),
	effectiveDate: z.string().nullish(),
	applicationGroupId: z.string().nullish(),
	refundApplicationId: z.string().nullish(),
	accountReceivableAccountingCodeId: z.string().nullish(),
	onAccountAccountingCodeId: z.string().nullish(),
	unappliedPaymentAccountingCodeId: z.string().nullish(),
	cashAccountingCodeId: z.string().nullish(),
	journalEntryId: z.string().nullish(),
	creditTaxationItemId: z.string().nullish(),
	creditMemoItemId: z.string().nullish(),
	refundApplication: responseRefundApplicationsItem1834.nullish(),
});
export const responseQueryRefundApplicationItemsResult1842 = z
	.object({
		nextPage: z.string().nullable().nullish(),
		data: z.array(responseDataItem1841).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
export const args619 = z.strictObject({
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
	'expand[]': z.array(z.literal(['refundapplication'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args620 = z.strictObject({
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
	'expand[]': z.array(z.literal(['refundapplication'])).optional(),
	'filter[]': z.array(z.string()).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputFilterItem1843 = z.literal([
	'accountId',
	'id',
	'startDate',
	'statementRunNumber',
	'status',
]);
export const responseDateRangeType1844 = z.literal([
	'Custom',
	'PreviousOneCalendarMonth',
	'PreviousThreeCalendarMonth',
]);
export const responseStatus1845 = z.literal([
	'Pending',
	'Processing',
	'GenerationCompleted',
	'Completed',
	'Error',
	'Terminated',
]);
export const responseGetSummaryStatementRunsResult1846 = z.object({
	accountId: z.string().nullish(),
	autoEmailEnabled: z.string().nullish(),
	batchName: z.string().nullish(),
	billCycleDay: z.string().nullable().nullish(),
	createdDate: z.string().nullish(),
	updatedDate: z.string().nullish(),
	createdById: z.string().nullish(),
	updatedById: z.string().nullish(),
	dateRangeType: responseDateRangeType1844.nullish(),
	deleted: z.string().nullish(),
	endDate: z.string().nullish(),
	id: z.string().min(1),
	numberOfAccounts: z.string().nullish(),
	runType: z.literal(['AdHoc', 'Scheduled']).nullish(),
	startDate: z.string().nullish(),
	statementRunNumber: z.string().nullish(),
	status: responseStatus1845.nullish(),
	targetAccountCategory: inputTargetAccountCategory1515.nullish(),
	errorCategory: z.string().nullish(),
	success: z.boolean(),
	statementDate: z.string().nullish(),
	statementNumber: z.string().nullish(),
	statementRunId: z.string().nullish(),
	emailStatus: z.string().nullish(),
});
export const args621 = z.strictObject({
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
	'sort[]': z
		.array(z.literal(['endDate', 'startDate', 'statementRunNumber']))
		.optional(),
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(inputFilterItem1843).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const args622 = z.strictObject({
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
	'sort[]': z
		.array(z.literal(['endDate', 'startDate', 'statementRunNumber']))
		.optional(),
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(inputFilterItem1843).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputSort1847 = z.array(
	z.literal(['endDate', 'statementDate', 'statementNumber']),
);
export const inputFilterItem1848 = z.literal([
	'accountId',
	'id',
	'startDate',
	'statementDate',
	'statementNumber',
	'statementRunId',
	'status',
	'emailStatus',
]);
export const responseGetSummaryStatementsResult1849 = z.object({
	accountId: z.string().nullish(),
	autoEmailEnabled: z.boolean().nullish(),
	batchName: z.string().nullable().nullish(),
	billCycleDay: z.string().nullable().nullish(),
	dateRangeType: inputDateRangeType1516.nullish(),
	runType: z.literal(['AdHoc']).nullish(),
	createdById: z.string().nullish(),
	createdDate: z.string().nullish(),
	deleted: z.string().nullish(),
	endDate: z.string().nullish(),
	fileId: z.string().nullish(),
	id: z.string().min(1),
	startDate: z.string().nullish(),
	emailStatus: z.string().nullish(),
	statementDate: z.string().nullish(),
	statementNumber: z.string().nullish(),
	statementRunNumber: z.string().nullish(),
	statementRunId: z.string().nullish(),
	status: responseStatus1519.nullish(),
	targetAccountCategory: inputTargetAccountCategory1515.nullish(),
	updatedById: z.string().nullish(),
	updatedDate: z.string().nullish(),
	errorCategory: z.string().nullish(),
	success: z.boolean(),
});
export const args623 = z.strictObject({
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
	'sort[]': inputSort1847.optional(),
	'expand[]': z.array(z.string()).optional(),
	'filter[]': z.array(inputFilterItem1848).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
export const inputExpandItem1850 = z.literal([
	'createdById',
	'createdDate',
	'deleted',
	'endDate',
	'fileId',
	'updatedById',
	'updatedDate',
	'errorCategory',
	'errorMessage',
]);
export const args624 = z.strictObject({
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
	'expand[]': z.array(inputExpandItem1850).optional(),
	'filter[]': z.array(inputFilterItem1848).optional(),
	'fields[]': z.array(z.string()).optional(),
	includeNullFields: z.boolean().optional(),
});
