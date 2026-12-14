import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { MaildroppaContext } from '../index';

// Each route uses a different body or query shape. The input schema narrows
// the shared transport fields and preserves each caller's exact argument type.
function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
) {
	const endpoint: CorsairEndpoint<
		MaildroppaContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			throw new Error('Invalid Maildroppa ' + id + ' input');
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Maildroppa ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputFieldReferenceType = z.enum(['BUILT_IN', 'CUSTOM']);
const outputBuiltInField = z.enum(['EMAIL', 'FIRST_NAME']);
const outputUUID = z.string();
const outputFieldType = z.enum([
	'TEXT',
	'LONG_TEXT',
	'EMAIL',
	'NUMBER',
	'DATE',
	'BOOLEAN',
	'SINGLE_CHOICE',
	'MULTI_CHOICE',
]);
const outputFieldOption = z.object({
	id: outputUUID,
	label: z.string().nullish(),
	position: z.int().nullish(),
	active: z.boolean().nullish(),
});
const outputField = z.object({
	type: outputFieldReferenceType.nullish(),
	builtInField: outputBuiltInField.nullish(),
	fieldId: outputUUID.nullish(),
	personalizationTagName: z.string().nullish(),
	label: z.string().nullish(),
	fieldType: outputFieldType.nullish(),
	required: z.boolean().nullish(),
	internal: z.boolean().nullish(),
	active: z.boolean().nullish(),
	position: z.int().nullish(),
	options: z.array(outputFieldOption).nullish(),
});
const outputFieldCatalog = z.object({ fields: z.array(outputField) });
const inputFieldType = z.enum([
	'TEXT',
	'LONG_TEXT',
	'EMAIL',
	'NUMBER',
	'DATE',
	'BOOLEAN',
	'SINGLE_CHOICE',
	'MULTI_CHOICE',
]);
const inputAddField = z.strictObject({
	personalizationTagName: z.string(),
	label: z.string().min(1),
	fieldType: inputFieldType,
	required: z.boolean().optional(),
	internal: z.boolean().optional(),
	options: z.array(z.string()).optional(),
});
const inputUUID = z.uuid();
const inputFieldOption = z.strictObject({
	id: inputUUID.optional(),
	label: z.string().min(1).optional(),
	position: z.int().optional(),
	active: z.boolean().optional(),
});
const inputUpdateField = z
	.strictObject({
		label: z.string().min(1).optional(),
		required: z.boolean().optional(),
		internal: z.boolean().optional(),
		position: z.int().optional(),
		options: z.array(inputFieldOption).optional(),
		removedOptionIds: z.array(z.uuid()).optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputFieldUsageCategory = z.enum([
	'FORM',
	'AUTOMATION',
	'SEGMENT',
	'PURCHASE_CONNECTION',
	'IMPORT',
	'SEND_FILTER',
	'CONTENT_MERGE_TAG',
	'SEND_IN_PROGRESS',
	'EXTERNAL_HINT',
]);
const outputFieldUsage = z.object({
	category: outputFieldUsageCategory.nullish(),
	area: z.string().nullish(),
	artifactId: outputUUID.nullish(),
	artifactName: z.string().nullish(),
	status: z.string(),
	reason: z.string().nullish(),
	link: z.string().nullish(),
	permanentDeleteBlocking: z.boolean().nullish(),
});
const outputFieldUsageReport = z
	.object({
		fieldId: outputUUID.nullish(),
		fieldLabel: z.string().nullish(),
		personalizationTagName: z.string().nullish(),
		fieldType: outputFieldType.nullish(),
		subscriberValueCount: z.int().nullish(),
		archiveBlocked: z.boolean().nullish(),
		permanentDeleteBlocked: z.boolean().nullish(),
		blockingUsages: z.array(outputFieldUsage).nullish(),
		warningUsages: z.array(outputFieldUsage).nullish(),
		contentMergeTagUsages: z.array(outputFieldUsage).nullish(),
		permanentDeleteBlockingUsages: z.array(outputFieldUsage).nullish(),
		externalHints: z.array(outputFieldUsage).nullish(),
	})
	.refine((v) => Object.keys(v).length > 0, 'Missing response fields');
const outputFormType = z.enum(['DEFAULT', 'SLIDER', 'INLINE', 'POPUP', 'PAGE']);
const outputFormStatus = z.enum(['ACTIVE', 'INACTIVE']);
const outputLandingPageStatus = z.enum(['DRAFT', 'PUBLISHED', 'UNPUBLISHED']);
const outputLocalDateTime = z.string();
const outputFormOverviewDto = z.object({
	id: outputUUID,
	name: z.string().nullish(),
	type: outputFormType.nullish(),
	status: outputFormStatus.nullish(),
	publishedStatus: outputLandingPageStatus.nullish(),
	publicUrl: z.string().nullish(),
	lastPublishedAt: outputLocalDateTime.nullish(),
	routePath: z.string().nullish(),
	domain: z.string().nullish(),
});
const outputBuiltInFieldRef = z.object({
	builtInField: outputBuiltInField.nullish(),
});
const outputCustomFieldRef = z.object({ fieldId: outputUUID.nullish() });
const outputFieldRef = z.union([outputBuiltInFieldRef, outputCustomFieldRef]);
const outputFormInputControl = z.enum([
	'TEXT_INPUT',
	'TEXTAREA',
	'EMAIL_INPUT',
	'NUMBER_INPUT',
	'DATE_INPUT',
	'CHECKBOX',
	'SELECT',
	'RADIO_GROUP',
	'CHECKBOX_GROUP',
	'SELECT_MULTIPLE',
]);
const outputFormField = z.object({
	fieldRef: outputFieldRef.nullish(),
	personalizationTagName: z.string().nullish(),
	label: z.string().nullish(),
	placeholder: z.string().nullish(),
	isRequired: z.boolean().nullish(),
	position: z.int().nullish(),
	fieldType: outputFieldType.nullish(),
	inputControl: outputFormInputControl.nullish(),
	optionValues: z.array(z.string()),
});
const outputFormEmbedding = z.object({
	id: outputUUID,
	type: outputFormType.nullish(),
	inputFields: z.array(outputFormField).nullish(),
});
const outputReportInterval = z.enum([
	'DAY',
	'WEEK',
	'MONTH',
	'QUARTER',
	'YEAR',
]);
const outputReportPeriodDto = z.object({
	fromDate: z.string().nullish(),
	toDate: z.string().nullish(),
	interval: outputReportInterval.nullish(),
});
const outputSubscriberStatusChangeSnapshotDto = z.object({
	pending: z.int().nullish(),
	confirmed: z.int().nullish(),
	unsubscribed: z.int().nullish(),
	bounced: z.int().nullish(),
	blocked: z.int().nullish(),
	deleted: z.int().nullish(),
	logDateTime: z.string().nullish(),
});
const outputSubscriberStatusChangeReportDto = z
	.object({
		reportPeriod: outputReportPeriodDto.nullish(),
		entries: z.array(outputSubscriberStatusChangeSnapshotDto).nullish(),
	})
	.refine((v) => Object.keys(v).length > 0, 'Missing response fields');
const outputSegmentSubjectType = z.enum([
	'FIELD',
	'TAGS',
	'TOPICS',
	'SEGMENT',
	'PURCHASES',
]);
const outputSubscriberFilterFieldRef = z.record(z.string(), z.json());
const outputSegmentOperator = z.enum([
	'RESPONDED_WITHIN_DAYS',
	'NO_RESPONSE_FOR_DAYS',
	'DELIVERED_WITHOUT_RESPONSE_AT_LEAST',
	'TEXT_EQUALS',
	'TEXT_NOT_EQUALS',
	'TEXT_EQUALS_IGNORE_CASE',
	'TEXT_STARTS_WITH',
	'TEXT_ENDS_WITH',
	'TEXT_CONTAINS',
	'NUMBER_EQUALS',
	'NUMBER_NOT_EQUALS',
	'NUMBER_GREATER_THAN',
	'NUMBER_LESS_THAN',
	'NUMBER_GREATER_OR_EQUAL',
	'NUMBER_LESS_OR_EQUAL',
	'DATE_EQUALS',
	'DATE_NOT_EQUALS',
	'DATE_BEFORE',
	'DATE_AFTER',
	'DATE_BEFORE_OR_EQUAL',
	'DATE_EQUAL_OR_AFTER',
	'BOOLEAN_IS_TRUE',
	'BOOLEAN_IS_FALSE',
	'OPTION_IS_ANY_OF',
	'OPTION_IS_NONE_OF',
	'OPTION_CONTAINS_ANY',
	'OPTION_CONTAINS_NONE',
	'TOPIC_OPTED_OUT',
	'CONTAINED_IN',
	'NOT_CONTAINED_IN',
	'IS_EMPTY',
	'IS_NOT_EMPTY',
	'PURCHASED',
	'NOT_PURCHASED',
	'PURCHASE_COUNT_AT_LEAST',
	'PURCHASE_COUNT_AT_MOST',
	'PURCHASE_COUNT_EQUALS',
	'FIRST_PURCHASE_IN_PERIOD',
	'LAST_PURCHASE_IN_PERIOD',
	'LAST_PURCHASE_BEFORE_PERIOD',
	'ORDER_VALUE_AT_LEAST',
	'ORDER_VALUE_AT_MOST',
	'COUPON_USED',
]);
const outputSegmentOperandType = z.enum([
	'NONE',
	'TEXT',
	'NUMBER',
	'DATE',
	'OPTIONS',
	'SEGMENT',
	'PURCHASE',
]);
const outputLocalDate = z.string();
const outputPurchaseScopeKind = z.enum([
	'ALL_PRODUCTS',
	'PRODUCTS',
	'VARIANTS',
	'GROUP',
]);
const outputPurchaseSegmentProduct = z.object({
	productId: z.string().nullish(),
	variantId: z.string().nullish(),
});
const outputPurchasePeriodKind = z.enum(['LAST_DAYS', 'DATE_RANGE']);
const outputPurchaseSegmentPeriod = z.object({
	kind: outputPurchasePeriodKind.nullish(),
	days: z.int().nullish(),
	from: outputLocalDate.nullish(),
	to: outputLocalDate.nullish(),
});
const outputPurchaseSegmentCondition = z.object({
	sourceId: outputUUID.nullish(),
	scopeKind: outputPurchaseScopeKind.nullish(),
	products: z.array(outputPurchaseSegmentProduct).nullish(),
	groupId: z.string().nullish(),
	period: outputPurchaseSegmentPeriod.nullish(),
	count: z.int(),
	currency: z.string().nullish(),
	amount: z.number().nullish(),
	couponCode: z.string().nullish(),
	timeZoneId: z.string().nullish(),
});
const outputSegmentOperand = z.object({
	kind: outputSegmentOperandType.nullish(),
	text: z.string().nullable().optional(),
	number: z.number().nullable().optional(),
	date: outputLocalDate.nullable().optional(),
	optionIds: z.array(z.string()).nullish(),
	segmentId: outputUUID.nullable().optional(),
	purchase: outputPurchaseSegmentCondition.nullable().optional(),
});
const outputSegmentCondition = z.object({
	subjectType: outputSegmentSubjectType.nullish(),
	fieldRef: outputSubscriberFilterFieldRef.nullish(),
	operator: outputSegmentOperator.nullish(),
	operand: outputSegmentOperand.nullish(),
});
const outputSegmentConditionGroup = z.object({
	conditions: z.array(outputSegmentCondition).nullish(),
});
const outputSegment = z.object({
	id: outputUUID,
	name: z.string().nullish(),
	expression: z
		.object({ conditionGroups: z.array(outputSegmentConditionGroup).nullish() })
		.nullish(),
});
const inputSegmentSubjectType = z.enum([
	'FIELD',
	'TAGS',
	'TOPICS',
	'SEGMENT',
	'PURCHASES',
]);
const inputSubscriberFilterFieldRef = z.record(z.string(), z.json());
const inputSegmentOperator = z.enum([
	'RESPONDED_WITHIN_DAYS',
	'NO_RESPONSE_FOR_DAYS',
	'DELIVERED_WITHOUT_RESPONSE_AT_LEAST',
	'TEXT_EQUALS',
	'TEXT_NOT_EQUALS',
	'TEXT_EQUALS_IGNORE_CASE',
	'TEXT_STARTS_WITH',
	'TEXT_ENDS_WITH',
	'TEXT_CONTAINS',
	'NUMBER_EQUALS',
	'NUMBER_NOT_EQUALS',
	'NUMBER_GREATER_THAN',
	'NUMBER_LESS_THAN',
	'NUMBER_GREATER_OR_EQUAL',
	'NUMBER_LESS_OR_EQUAL',
	'DATE_EQUALS',
	'DATE_NOT_EQUALS',
	'DATE_BEFORE',
	'DATE_AFTER',
	'DATE_BEFORE_OR_EQUAL',
	'DATE_EQUAL_OR_AFTER',
	'BOOLEAN_IS_TRUE',
	'BOOLEAN_IS_FALSE',
	'OPTION_IS_ANY_OF',
	'OPTION_IS_NONE_OF',
	'OPTION_CONTAINS_ANY',
	'OPTION_CONTAINS_NONE',
	'TOPIC_OPTED_OUT',
	'CONTAINED_IN',
	'NOT_CONTAINED_IN',
	'IS_EMPTY',
	'IS_NOT_EMPTY',
	'PURCHASED',
	'NOT_PURCHASED',
	'PURCHASE_COUNT_AT_LEAST',
	'PURCHASE_COUNT_AT_MOST',
	'PURCHASE_COUNT_EQUALS',
	'FIRST_PURCHASE_IN_PERIOD',
	'LAST_PURCHASE_IN_PERIOD',
	'LAST_PURCHASE_BEFORE_PERIOD',
	'ORDER_VALUE_AT_LEAST',
	'ORDER_VALUE_AT_MOST',
	'COUPON_USED',
]);
const inputSegmentOperandType = z.enum([
	'NONE',
	'TEXT',
	'NUMBER',
	'DATE',
	'OPTIONS',
	'SEGMENT',
	'PURCHASE',
]);
const inputLocalDate = z.iso.date();
const inputPurchaseScopeKind = z.enum([
	'ALL_PRODUCTS',
	'PRODUCTS',
	'VARIANTS',
	'GROUP',
]);
const inputPurchaseSegmentProduct = z.strictObject({
	productId: z.string().optional(),
	variantId: z.string().optional(),
});
const inputPurchasePeriodKind = z.enum(['LAST_DAYS', 'DATE_RANGE']);
const inputPurchaseSegmentPeriod = z.strictObject({
	kind: inputPurchasePeriodKind.optional(),
	days: z.int().optional(),
	from: inputLocalDate.optional(),
	to: inputLocalDate.optional(),
});
const inputPurchaseSegmentCondition = z.strictObject({
	sourceId: inputUUID.optional(),
	scopeKind: inputPurchaseScopeKind.optional(),
	products: z.array(inputPurchaseSegmentProduct).optional(),
	groupId: z.string().optional(),
	period: inputPurchaseSegmentPeriod.optional(),
	count: z.int().optional(),
	currency: z.string().optional(),
	amount: z.number().optional(),
	couponCode: z.string().optional(),
	timeZoneId: z.string().optional(),
});
const inputSegmentOperand = z.strictObject({
	kind: inputSegmentOperandType.optional(),
	text: z.string().min(1).nullable().optional(),
	number: z.number().nullable().optional(),
	date: inputLocalDate.nullable().optional(),
	optionIds: z.array(z.uuid()).optional(),
	segmentId: inputUUID.nullable().optional(),
	purchase: inputPurchaseSegmentCondition.nullable().optional(),
});
const inputSegmentCondition = z.strictObject({
	subjectType: inputSegmentSubjectType,
	fieldRef: inputSubscriberFilterFieldRef.optional(),
	operator: inputSegmentOperator,
	operand: inputSegmentOperand.optional(),
});
const inputSegmentConditionGroup = z.strictObject({
	conditions: z.array(inputSegmentCondition),
});
const inputSegmentRequest = z.strictObject({
	name: z.string().min(1),
	expression: z.strictObject({
		conditionGroups: z.array(inputSegmentConditionGroup),
	}),
});
const outputSegmentPreviewContactDto = z.object({
	id: outputUUID,
	email: z.string().nullish(),
	firstName: z.string().nullish(),
	subscriberStatus: z.string().nullish(),
});
const outputInstant = z.string();
const outputPurchaseCaptureScopeDto = z.object({
	sourceId: outputUUID.nullish(),
	sourceName: z.string().nullish(),
	timeZone: z.string().nullish(),
	capturedOrdersFromUtc: outputInstant.nullish(),
	capturedOrdersToUtc: outputInstant.nullish(),
	baselineOpen: z.boolean().nullish(),
	attributionStartedAtUtc: outputInstant.nullish(),
});
const outputSegmentPreview = z
	.object({
		matchingCount: z.int().nullish(),
		unknownCount: z.int().nullish(),
		reachableCount: z.int().nullish(),
		contacts: z.array(outputSegmentPreviewContactDto).nullish(),
		captureScopes: z.array(outputPurchaseCaptureScopeDto).nullish(),
	})
	.refine((v) => Object.keys(v).length > 0, 'Missing response fields');
const inputSegmentExpression = z.strictObject({
	conditionGroups: z.array(inputSegmentConditionGroup),
});
const outputSegmentCount = z.object({ subscriberCount: z.int() });
const outputSubscriberStatus = z.enum([
	'PENDING',
	'CONFIRMED',
	'UNSUBSCRIBED',
	'COLD',
	'BOUNCED',
	'SOFT_BOUNCED',
	'BLOCKED',
	'DELETED',
]);
const outputSubscriberFieldValue = z.object({
	id: outputUUID,
	personalizationTagName: z.string().nullish(),
	value: z.string().nullish(),
});
const outputSubscriberOverview = z.object({
	id: outputUUID,
	email: z.string().nullish(),
	firstName: z.string().nullish(),
	subscriberStatus: outputSubscriberStatus.nullish(),
	registeredAt: z.string().nullish(),
	lastImportedAtUtc: outputInstant.nullish(),
	tags: z.array(z.string()).nullish(),
	visibleFieldValues: z.array(outputSubscriberFieldValue).nullish(),
});
const outputSubscriberStatusCountsDto = z.object({
	all: z.int().nullish(),
	confirmed: z.int().nullish(),
	pending: z.int().nullish(),
	unsubscribed: z.int().nullish(),
});
const outputPaginatedSubscribersDto = z.object({
	items: z.array(outputSubscriberOverview),
	pageNumber: z.int(),
	pageSize: z.int(),
	totalItems: z.int(),
	totalPages: z.int(),
	statusCounts: outputSubscriberStatusCountsDto.nullish(),
});
const outputSubscriber = z.object({
	id: outputUUID,
	values: z.array(outputSubscriberFieldValue).nullish(),
	tags: z.array(z.string()).nullish(),
	subscriberStatus: outputSubscriberStatus.nullish(),
	registeredAt: z.string().nullish(),
	lastImportedAtUtc: outputInstant.nullish(),
	gdprAgreement: z.string().nullish(),
});
const inputFieldValueKind = z.enum([
	'TEXT',
	'EMAIL',
	'NUMBER',
	'DATE',
	'BOOLEAN',
	'SINGLE_OPTION',
	'MULTI_OPTION',
]);
const inputTextFieldValueRequest = z.strictObject({
	kind: inputFieldValueKind,
	text: z.string().min(1),
});
const inputEmailFieldValueRequest = z.strictObject({
	kind: inputFieldValueKind,
	text: z.string().min(1),
});
const inputNumberFieldValueRequest = z.strictObject({
	kind: inputFieldValueKind,
	number: z.number(),
});
const inputDateFieldValueRequest = z.strictObject({
	kind: inputFieldValueKind,
	date: inputLocalDate,
});
const inputBooleanFieldValueRequest = z.strictObject({
	kind: inputFieldValueKind,
	booleanValue: z.boolean(),
});
const inputSingleOptionFieldValueRequest = z.strictObject({
	kind: inputFieldValueKind,
	optionId: inputUUID,
});
const inputMultiOptionFieldValueRequest = z.strictObject({
	kind: inputFieldValueKind,
	optionIds: z.array(z.uuid()),
});
const inputFieldValueRequest = z.union([
	inputTextFieldValueRequest,
	inputEmailFieldValueRequest,
	inputNumberFieldValueRequest,
	inputDateFieldValueRequest,
	inputBooleanFieldValueRequest,
	inputSingleOptionFieldValueRequest,
	inputMultiOptionFieldValueRequest,
]);
const inputFieldValueInput = z.strictObject({
	fieldId: inputUUID,
	value: inputFieldValueRequest,
});
const inputSubscriberStatus = z.enum([
	'PENDING',
	'CONFIRMED',
	'UNSUBSCRIBED',
	'COLD',
	'BOUNCED',
	'SOFT_BOUNCED',
	'BLOCKED',
	'DELETED',
]);
const inputAddSubscriber = z.strictObject({
	email: z.email(),
	firstName: z.string().optional(),
	fields: z.array(inputFieldValueInput).optional(),
	tags: z.array(z.uuid()).optional(),
	subscriberStatus: inputSubscriberStatus.optional(),
	topicIds: z.array(z.uuid()).optional(),
});
const outputFieldValueKind = z.enum([
	'TEXT',
	'EMAIL',
	'NUMBER',
	'DATE',
	'BOOLEAN',
	'SINGLE_OPTION',
	'MULTI_OPTION',
]);
const outputTextFieldValueResponse = z.object({
	kind: outputFieldValueKind,
	text: z.string(),
});
const outputEmailFieldValueResponse = z.object({
	kind: outputFieldValueKind,
	text: z.string(),
});
const outputNumberFieldValueResponse = z.object({
	kind: outputFieldValueKind,
	number: z.number(),
});
const outputDateFieldValueResponse = z.object({
	kind: outputFieldValueKind,
	date: outputLocalDate,
});
const outputBooleanFieldValueResponse = z.object({
	kind: outputFieldValueKind,
	booleanValue: z.boolean(),
});
const outputSingleOptionFieldValueResponse = z.object({
	kind: outputFieldValueKind,
	optionId: outputUUID,
	labels: z.array(z.string()),
});
const outputMultiOptionFieldValueResponse = z.object({
	kind: outputFieldValueKind,
	optionIds: z.array(z.string()),
	labels: z.array(z.string()),
});
const outputFieldValueResponse = z.union([
	outputTextFieldValueResponse,
	outputEmailFieldValueResponse,
	outputNumberFieldValueResponse,
	outputDateFieldValueResponse,
	outputBooleanFieldValueResponse,
	outputSingleOptionFieldValueResponse,
	outputMultiOptionFieldValueResponse,
]);
const outputSubscriberFieldView = z.object({
	fieldId: outputUUID.nullish(),
	personalizationTagName: z.string().nullish(),
	value: outputFieldValueResponse.nullish(),
});
const outputSubscriberFieldValues = z.object({
	subscriberId: outputUUID.nullish(),
	email: z.string().nullish(),
	subscriberStatus: outputSubscriberStatus.nullish(),
	fields: z.array(outputSubscriberFieldView),
});
const inputUpdateFieldValue = z.strictObject({ value: inputFieldValueRequest });
const outputNumber = z
	.object({ value: z.int().nullish(), formattedValue: z.string().nullish() })
	.refine((v) => Object.keys(v).length > 0, 'Missing response fields');
const outputSignupDoubleOptInMailDecision = z.enum([
	'QUEUED',
	'CONFIRMATION_MAIL_ALREADY_SENT',
	'SUPPRESSED_ALREADY_SUBSCRIBED',
	'SUPPRESSED_COOLDOWN',
	'SUPPRESSED_SUBSCRIBER_LIMIT',
	'SUPPRESSED_CUSTOMER_LIMIT',
	'SUPPRESSED_SUBSCRIBER_POLICY',
]);
const outputSubscriberOptInResponse = z
	.object({
		signupAttemptId: outputUUID.nullish(),
		subscriberId: outputUUID.nullish(),
		doubleOptInMailDecision: outputSignupDoubleOptInMailDecision.nullish(),
		confirmationExpiresAtUtc: outputInstant.nullish(),
	})
	.refine((v) => Object.keys(v).length > 0, 'Missing response fields');
const inputSubscriberOptInRequest = z.strictObject({
	email: z.email(),
	firstName: z.string().optional(),
	fields: z.array(inputFieldValueInput).optional(),
	tags: z.array(z.uuid()).optional(),
	gdprAgreement: z.string().optional(),
	consentSource: z.string().optional(),
	topicIds: z.array(z.uuid()).optional(),
});
const inputReplaceSubscriberData = z.strictObject({
	email: z.email(),
	firstName: z.string().nullable(),
	subscriberStatus: inputSubscriberStatus,
	fields: z.array(inputFieldValueInput),
	tags: z.array(z.uuid()),
});
const outputTextFieldValueRequest = z.object({
	kind: outputFieldValueKind,
	text: z.string(),
});
const outputEmailFieldValueRequest = z.object({
	kind: outputFieldValueKind,
	text: z.string(),
});
const outputNumberFieldValueRequest = z.object({
	kind: outputFieldValueKind,
	number: z.number(),
});
const outputDateFieldValueRequest = z.object({
	kind: outputFieldValueKind,
	date: outputLocalDate,
});
const outputBooleanFieldValueRequest = z.object({
	kind: outputFieldValueKind,
	booleanValue: z.boolean(),
});
const outputSingleOptionFieldValueRequest = z.object({
	kind: outputFieldValueKind,
	optionId: outputUUID,
});
const outputMultiOptionFieldValueRequest = z.object({
	kind: outputFieldValueKind,
	optionIds: z.array(z.string()),
});
const outputFieldValueRequest = z.union([
	outputTextFieldValueRequest,
	outputEmailFieldValueRequest,
	outputNumberFieldValueRequest,
	outputDateFieldValueRequest,
	outputBooleanFieldValueRequest,
	outputSingleOptionFieldValueRequest,
	outputMultiOptionFieldValueRequest,
]);
const outputFieldValueInput = z.object({
	fieldId: outputUUID.nullish(),
	value: outputFieldValueRequest.nullish(),
});
const outputSubscriberData = z.object({
	subscriberId: outputUUID.nullish(),
	email: z.string().nullish(),
	firstName: z.string().nullable().optional(),
	subscriberStatus: outputSubscriberStatus.nullish(),
	fields: z.array(outputFieldValueInput).nullish(),
	tags: z.array(z.string()),
});
const inputReplaceSubscriberEmail = z.strictObject({ email: z.email() });
const inputReplaceSubscriberFirstName = z.strictObject({
	firstName: z.string().nullable(),
});
const inputReplaceSubscriberStatus = z.strictObject({
	subscriberStatus: inputSubscriberStatus,
});
const inputReplaceSubscriberTopics = z.strictObject({
	topicIds: z.array(z.uuid()),
	overrideOptOuts: z.boolean().optional(),
});
const outputTopicStatus = z.enum(['ACTIVE', 'ARCHIVED']);
const outputTopicSubscriptionStatus = z.enum(['SUBSCRIBED', 'UNSUBSCRIBED']);
const outputTopicSubscriptionSource = z.enum([
	'SIGNUP',
	'PREFERENCE_CENTER',
	'EMAIL_TOPIC_UNSUBSCRIBE',
	'CUSTOMER',
	'API',
	'IMPORT',
	'ENROLLMENT',
	'DEFAULT',
	'MIGRATION',
	'GLOBAL_UNSUBSCRIBE',
]);
const outputSubscriberTopic = z.object({
	topicId: outputUUID.nullish(),
	label: z.string().nullish(),
	description: z.string().nullish(),
	topicStatus: outputTopicStatus.nullish(),
	subscriptionStatus: outputTopicSubscriptionStatus.nullish(),
	source: outputTopicSubscriptionSource.nullish(),
	changedAtUtc: outputInstant.nullish(),
	optedOutBySubscriber: z.boolean().nullish(),
});
const outputTagOrigin = z.enum(['CUSTOMER', 'SYSTEM']);
const outputTag = z.object({
	id: outputUUID,
	name: z.string().nullish(),
	origin: outputTagOrigin.nullish(),
	active: z.boolean().nullish(),
	archivedAt: outputInstant.nullish(),
});
const inputAddTag = z.strictObject({ name: z.string().min(1) });
const inputTagName = z.strictObject({ name: z.string().min(1) });
const inputTagPermanentDelete = z.strictObject({
	confirmationName: z.string(),
});
const outputTagUsageCategory = z.enum([
	'FORM_TAG_ASSIGN',
	'LINK_TAG_ASSIGN',
	'LINK_TAG_REMOVE',
	'AUTOMATION_TAG_ASSIGN',
	'AUTOMATION_TAG_REMOVE',
	'AUTOMATION_TAG_ADDED_TRIGGER',
	'AUTOMATION_TAG_REMOVED_TRIGGER',
	'AUTOMATION_TAG_CONDITION',
	'IMPORT_TAG_ASSIGN',
	'PURCHASE_TAG_ASSIGN',
	'SEGMENT_TAG_CONDITION',
	'SYSTEM_SEGMENT_TAG_CONDITION',
	'RUNNING_SEND_SEGMENT_TAG',
	'SUBSCRIBER_ASSIGNMENT',
	'EXTERNAL_HINT',
]);
const outputTagUsage = z.object({
	category: outputTagUsageCategory.nullish(),
	area: z.string().nullish(),
	artifactId: outputUUID.nullish(),
	artifactName: z.string().nullish(),
	status: z.string(),
	reason: z.string().nullish(),
	link: z.string().nullish(),
	permanentDeleteBlocking: z.boolean().nullish(),
});
const outputTagUsageReport = z
	.object({
		tagId: outputUUID.nullish(),
		tagName: z.string().nullish(),
		tagOrigin: outputTagOrigin.nullish(),
		active: z.boolean().nullish(),
		subscriberAssignmentCount: z.int().nullish(),
		archiveBlocked: z.boolean().nullish(),
		permanentDeleteBlocked: z.boolean().nullish(),
		archiveBlockingUsages: z.array(outputTagUsage).nullish(),
		archiveWarningUsages: z.array(outputTagUsage).nullish(),
		permanentDeleteBlockingUsages: z.array(outputTagUsage).nullish(),
		externalHints: z.array(outputTagUsage).nullish(),
	})
	.refine((v) => Object.keys(v).length > 0, 'Missing response fields');
const outputTopicEnrollmentStatus = z.enum(['RUNNING', 'COMPLETED', 'FAILED']);
const outputTopicEnrollmentDto = z.object({
	status: outputTopicEnrollmentStatus,
	startedAtUtc: outputInstant.nullish(),
	addedSubscriberCount: z.int().nullish(),
});
const outputTopic = z.object({
	id: outputUUID,
	label: z.string().nullish(),
	description: z.string().nullish(),
	position: z.int().nullish(),
	status: outputTopicStatus.nullish(),
	archivedAtUtc: outputInstant.nullish(),
	defaultTopic: z.boolean().nullish(),
	subscribedCount: z.int().nullish(),
	optedOutCount: z.int().nullish(),
	enrollmentRunning: z.boolean().nullish(),
	enrollment: outputTopicEnrollmentDto.nullish(),
});
const outputTopicCatalog = z.object({
	defaultTopicId: outputUUID.nullish(),
	subscriberFacing: z.boolean().nullish(),
	topics: z.array(outputTopic),
});
const inputAddTopic = z.strictObject({
	label: z.string().min(1),
	description: z.string().optional(),
	enrollExistingSubscribers: z.boolean().optional(),
});
const inputTopicOrder = z.strictObject({ topicIds: z.array(z.uuid()) });
const inputTopicUpdate = z.strictObject({
	label: z.string().min(1),
	description: z.string().optional(),
});
const outputTopicRestore = z
	.object({
		topic: outputTopic.nullish(),
		reactivatedSubscriptionCount: z.int().nullish(),
	})
	.refine((v) => Object.keys(v).length > 0, 'Missing response fields');
const operations = {
	'fields.list': operation(
		'fields.list',
		'GET',
		'/fields',
		z.strictObject({}),
		outputFieldCatalog,
		'Retrieve subscriber field schema.',
		'read',
	),
	'fields.create': operation(
		'fields.create',
		'POST',
		'/fields',
		z.strictObject({ body: inputAddField }),
		outputField,
		'Create a customer-created subscriber field.',
		'write',
	),
	'fields.archived': operation(
		'fields.archived',
		'GET',
		'/fields/archive',
		z.strictObject({}),
		outputFieldCatalog,
		'Retrieve active and archived subscriber field schema.',
		'read',
	),
	'fields.update': operation(
		'fields.update',
		'PUT',
		'/fields/{fieldId}',
		z.strictObject({
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputUpdateField,
		}),
		outputField,
		'Update a customer-created subscriber field.',
		'write',
	),
	'fields.archive': operation(
		'fields.archive',
		'DELETE',
		'/fields/{fieldId}',
		z.strictObject({
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Archive a customer-created subscriber field.',
		'destructive',
	),
	'fields.deleteOption': operation(
		'fields.deleteOption',
		'DELETE',
		'/fields/{fieldId}/options/{optionId}',
		z.strictObject({
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			optionId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Delete an unused field option.',
		'destructive',
	),
	'fields.checkDeletion': operation(
		'fields.checkDeletion',
		'GET',
		'/fields/{fieldId}/permanent-delete-check',
		z.strictObject({
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputFieldUsageReport,
		'Check whether a subscriber field can be permanently deleted.',
		'read',
	),
	'fields.restore': operation(
		'fields.restore',
		'POST',
		'/fields/{fieldId}/restore',
		z.strictObject({
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputField,
		'Restore an archived customer-created subscriber field.',
		'write',
	),
	'fields.usage': operation(
		'fields.usage',
		'GET',
		'/fields/{fieldId}/usage',
		z.strictObject({
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputFieldUsageReport,
		'Retrieve subscriber field usage report.',
		'read',
	),
	'forms.list': operation(
		'forms.list',
		'GET',
		'/form-builder',
		z.strictObject({}),
		z.array(outputFormOverviewDto),
		'Retrieve form overviews.',
		'read',
	),
	'forms.embedding': operation(
		'forms.embedding',
		'GET',
		'/form-builder/{formId}/embedding',
		z.strictObject({
			formId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputFormEmbedding,
		'Retrieve an active form for embedding.',
		'read',
	),
	'reports.growth': operation(
		'reports.growth',
		'GET',
		'/report/subscriber-status-change',
		z.strictObject({
			fromDate: z.string(),
			interval: z.string().optional(),
			toDate: z.string(),
		}),
		outputSubscriberStatusChangeReportDto,
		'Get subscriber growth.',
		'read',
	),
	'reports.totals': operation(
		'reports.totals',
		'GET',
		'/report/subscriber-status-total',
		z.strictObject({
			fromDate: z.string(),
			interval: z.string().optional(),
			toDate: z.string(),
		}),
		outputSubscriberStatusChangeReportDto,
		'Get subscriber totals.',
		'read',
	),
	'segments.list': operation(
		'segments.list',
		'GET',
		'/segments',
		z.strictObject({}),
		z.array(outputSegment),
		'Retrieve all segments.',
		'read',
	),
	'segments.create': operation(
		'segments.create',
		'POST',
		'/segments',
		z.strictObject({ body: inputSegmentRequest }),
		outputSegment,
		'Create a segment.',
		'write',
	),
	'segments.preview': operation(
		'segments.preview',
		'POST',
		'/segments/preview',
		z.strictObject({
			topicId: inputUUID.optional(),
			body: inputSegmentExpression,
		}),
		outputSegmentPreview,
		'Preview a segment expression.',
		'read',
	),
	'segments.update': operation(
		'segments.update',
		'PUT',
		'/segments/{segmentId}',
		z.strictObject({
			segmentId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputSegmentRequest,
		}),
		outputSegment,
		'Update a segment.',
		'write',
	),
	'segments.get': operation(
		'segments.get',
		'GET',
		'/segments/{segmentId}',
		z.strictObject({
			segmentId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputSegment,
		'Retrieve a segment.',
		'read',
	),
	'segments.delete': operation(
		'segments.delete',
		'DELETE',
		'/segments/{segmentId}',
		z.strictObject({
			segmentId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a segment.',
		'destructive',
	),
	'segments.count': operation(
		'segments.count',
		'GET',
		'/segments/{segmentId}/count',
		z.strictObject({
			segmentId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputSegmentCount,
		'Count segment subscribers.',
		'read',
	),
	'subscribers.list': operation(
		'subscribers.list',
		'GET',
		'/subscribers',
		z.strictObject({
			pageNumber: z.int().min(1).optional(),
			pageSize: z.int().min(1).optional(),
			query: z.string().optional(),
			status: z.string().optional(),
		}),
		outputPaginatedSubscribersDto,
		'Retrieve paginated subscribers.',
		'read',
	),
	'subscribers.deleteMany': operation(
		'subscribers.deleteMany',
		'DELETE',
		'/subscribers',
		z.strictObject({ body: z.array(inputUUID).min(1) }),
		z.object({ status: z.literal(204) }),
		'Delete subscribers in bulk.',
		'destructive',
	),
	'subscribers.add': operation(
		'subscribers.add',
		'POST',
		'/subscribers',
		z.strictObject({ body: inputAddSubscriber }),
		outputSubscriber,
		'Add a new subscriber (direct add).',
		'destructive',
	),
	'subscribers.fieldsByEmail': operation(
		'subscribers.fieldsByEmail',
		'GET',
		'/subscribers/by-email/{email}/field-values',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputSubscriberFieldValues,
		'Retrieve subscriber field values by email.',
		'read',
	),
	'subscribers.setFieldByEmail': operation(
		'subscribers.setFieldByEmail',
		'PUT',
		'/subscribers/by-email/{email}/field-values/{fieldId}',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputUpdateFieldValue,
		}),
		z.object({ status: z.literal(204) }),
		'Replace a subscriber field value by email.',
		'destructive',
	),
	'subscribers.clearFieldByEmail': operation(
		'subscribers.clearFieldByEmail',
		'DELETE',
		'/subscribers/by-email/{email}/field-values/{fieldId}',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Clear a subscriber field value by email.',
		'destructive',
	),
	'subscribers.count': operation(
		'subscribers.count',
		'GET',
		'/subscribers/count',
		z.strictObject({ status: z.string().optional() }),
		outputNumber,
		'Count subscribers.',
		'read',
	),
	'subscribers.filter': operation(
		'subscribers.filter',
		'POST',
		'/subscribers/filtered',
		z.strictObject({
			pageNumber: z.int().min(1).optional(),
			pageSize: z.int().min(1).optional(),
			status: z.string().optional(),
			body: z
				.strictObject({
					conditionGroups: z.array(inputSegmentConditionGroup).optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		outputPaginatedSubscribersDto,
		'Retrieve subscribers matching a segment expression.',
		'read',
	),
	'subscribers.filteredCount': operation(
		'subscribers.filteredCount',
		'POST',
		'/subscribers/filtered-count',
		z.strictObject({
			status: z.string().optional(),
			body: z
				.strictObject({
					conditionGroups: z.array(inputSegmentConditionGroup).optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		outputNumber,
		'Count subscribers matching a segment expression.',
		'read',
	),
	'subscribers.optIn': operation(
		'subscribers.optIn',
		'POST',
		'/subscribers/opt-in',
		z.strictObject({ body: inputSubscriberOptInRequest }),
		outputSubscriberOptInResponse,
		'Start double opt-in for a new subscriber.',
		'destructive',
	),
	'subscribers.get': operation(
		'subscribers.get',
		'GET',
		'/subscribers/{subscriberId}',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputSubscriber,
		'Retrieve a subscriber by ID.',
		'read',
	),
	'subscribers.delete': operation(
		'subscribers.delete',
		'DELETE',
		'/subscribers/{subscriberId}',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Remove a single subscriber by ID.',
		'destructive',
	),
	'subscribers.replaceData': operation(
		'subscribers.replaceData',
		'PUT',
		'/subscribers/{subscriberId}/data',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			'If-Match': z
				.string()
				.trim()
				.min(1)
				.regex(/^[ -~]+$/),
			body: inputReplaceSubscriberData,
		}),
		z.object({ status: z.literal(204) }),
		'Replace subscriber data.',
		'destructive',
	),
	'subscribers.getData': operation(
		'subscribers.getData',
		'GET',
		'/subscribers/{subscriberId}/data',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ data: outputSubscriberData, etag: z.string().min(1) }),
		'Retrieve canonical subscriber data.',
		'read',
	),
	'subscribers.updateEmail': operation(
		'subscribers.updateEmail',
		'PUT',
		'/subscribers/{subscriberId}/email',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputReplaceSubscriberEmail,
		}),
		z.object({ status: z.literal(204) }),
		'Update subscriber email.',
		'destructive',
	),
	'subscribers.fields': operation(
		'subscribers.fields',
		'GET',
		'/subscribers/{subscriberId}/field-values',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputSubscriberFieldValues,
		'Retrieve subscriber field values.',
		'read',
	),
	'subscribers.setField': operation(
		'subscribers.setField',
		'PUT',
		'/subscribers/{subscriberId}/field-values/{fieldId}',
		z.strictObject({
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputUpdateFieldValue,
		}),
		z.object({ status: z.literal(204) }),
		'Replace a subscriber field value.',
		'destructive',
	),
	'subscribers.clearField': operation(
		'subscribers.clearField',
		'DELETE',
		'/subscribers/{subscriberId}/field-values/{fieldId}',
		z.strictObject({
			fieldId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Clear a subscriber field value.',
		'destructive',
	),
	'subscribers.updateFirstName': operation(
		'subscribers.updateFirstName',
		'PUT',
		'/subscribers/{subscriberId}/first-name',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputReplaceSubscriberFirstName,
		}),
		z.object({ status: z.literal(204) }),
		'Update subscriber first name.',
		'destructive',
	),
	'subscribers.updateStatus': operation(
		'subscribers.updateStatus',
		'PUT',
		'/subscribers/{subscriberId}/status',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputReplaceSubscriberStatus,
		}),
		z.object({ status: z.literal(204) }),
		'Update subscriber status.',
		'destructive',
	),
	'subscribers.removeTag': operation(
		'subscribers.removeTag',
		'DELETE',
		'/subscribers/{subscriberId}/tags/{tagId}',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			tagId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Remove a customer tag from a subscriber.',
		'destructive',
	),
	'subscribers.addTag': operation(
		'subscribers.addTag',
		'PUT',
		'/subscribers/{subscriberId}/tags/{tagId}',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			tagId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Assign a customer tag to a subscriber.',
		'destructive',
	),
	'subscribers.replaceTopics': operation(
		'subscribers.replaceTopics',
		'PUT',
		'/subscribers/{subscriberId}/topics',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputReplaceSubscriberTopics,
		}),
		z.object({ status: z.literal(204) }),
		"Replace the subscriber's active topics.",
		'destructive',
	),
	'subscribers.topics': operation(
		'subscribers.topics',
		'GET',
		'/subscribers/{subscriberId}/topics',
		z.strictObject({
			subscriberId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.array(outputSubscriberTopic),
		"Retrieve the subscriber's topics.",
		'read',
	),
	'tags.list': operation(
		'tags.list',
		'GET',
		'/tags',
		z.strictObject({ includeArchived: z.boolean().optional() }),
		z.array(outputTag),
		'Retrieve tags.',
		'read',
	),
	'tags.create': operation(
		'tags.create',
		'POST',
		'/tags',
		z.strictObject({ body: inputAddTag }),
		outputTag,
		'Create a customer tag.',
		'write',
	),
	'tags.rename': operation(
		'tags.rename',
		'PUT',
		'/tags/{tagId}',
		z.strictObject({
			tagId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputTagName,
		}),
		outputTag,
		'Rename a customer tag.',
		'write',
	),
	'tags.archive': operation(
		'tags.archive',
		'POST',
		'/tags/{tagId}/archive',
		z.strictObject({
			tagId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Archive a customer tag.',
		'destructive',
	),
	'tags.delete': operation(
		'tags.delete',
		'POST',
		'/tags/{tagId}/permanent-delete',
		z.strictObject({
			tagId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputTagPermanentDelete,
		}),
		z.object({ status: z.literal(204) }),
		'Permanently delete an archived customer tag.',
		'destructive',
	),
	'tags.restore': operation(
		'tags.restore',
		'POST',
		'/tags/{tagId}/restore',
		z.strictObject({
			tagId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputTag,
		'Restore an archived customer tag.',
		'write',
	),
	'tags.usage': operation(
		'tags.usage',
		'GET',
		'/tags/{tagId}/usage',
		z.strictObject({
			tagId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputTagUsageReport,
		'Get tag usage.',
		'read',
	),
	'topics.list': operation(
		'topics.list',
		'GET',
		'/topics',
		z.strictObject({ includeArchived: z.boolean().optional() }),
		outputTopicCatalog,
		'Retrieve the topic catalog.',
		'read',
	),
	'topics.create': operation(
		'topics.create',
		'POST',
		'/topics',
		z.strictObject({ body: inputAddTopic }),
		outputTopic,
		'Create a topic.',
		'destructive',
	),
	'topics.reorder': operation(
		'topics.reorder',
		'PUT',
		'/topics/order',
		z.strictObject({ body: inputTopicOrder }),
		z.object({ status: z.literal(204) }),
		'Change the active topic catalog order.',
		'write',
	),
	'topics.update': operation(
		'topics.update',
		'PUT',
		'/topics/{topicId}',
		z.strictObject({
			topicId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
			body: inputTopicUpdate,
		}),
		outputTopic,
		'Update label and description of a topic.',
		'write',
	),
	'topics.archive': operation(
		'topics.archive',
		'POST',
		'/topics/{topicId}/archive',
		z.strictObject({
			topicId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(204) }),
		'Archive a topic.',
		'destructive',
	),
	'topics.makeDefault': operation(
		'topics.makeDefault',
		'POST',
		'/topics/{topicId}/default',
		z.strictObject({
			topicId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputTopic,
		'Make a topic the tenant default.',
		'destructive',
	),
	'topics.restore': operation(
		'topics.restore',
		'POST',
		'/topics/{topicId}/restore',
		z.strictObject({
			topicId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		outputTopicRestore,
		'Restore an archived topic.',
		'write',
	),
	'topics.enrollExisting': operation(
		'topics.enrollExisting',
		'POST',
		'/topics/{topicId}/subscribe-existing-subscribers',
		z.strictObject({
			topicId: inputUUID.refine(
				(value) => value !== '' && value !== '.' && value !== '..',
				'Invalid path parameter',
			),
		}),
		z.object({ status: z.literal(202) }),
		'Enroll existing subscribers into a topic.',
		'destructive',
	),
};
export const maildroppaEndpoints = {
	fields: {
		list: operations['fields.list'].endpoint,
		create: operations['fields.create'].endpoint,
		archived: operations['fields.archived'].endpoint,
		update: operations['fields.update'].endpoint,
		archive: operations['fields.archive'].endpoint,
		deleteOption: operations['fields.deleteOption'].endpoint,
		checkDeletion: operations['fields.checkDeletion'].endpoint,
		restore: operations['fields.restore'].endpoint,
		usage: operations['fields.usage'].endpoint,
	},
	forms: {
		list: operations['forms.list'].endpoint,
		embedding: operations['forms.embedding'].endpoint,
	},
	reports: {
		growth: operations['reports.growth'].endpoint,
		totals: operations['reports.totals'].endpoint,
	},
	segments: {
		list: operations['segments.list'].endpoint,
		create: operations['segments.create'].endpoint,
		preview: operations['segments.preview'].endpoint,
		update: operations['segments.update'].endpoint,
		get: operations['segments.get'].endpoint,
		delete: operations['segments.delete'].endpoint,
		count: operations['segments.count'].endpoint,
	},
	subscribers: {
		list: operations['subscribers.list'].endpoint,
		deleteMany: operations['subscribers.deleteMany'].endpoint,
		add: operations['subscribers.add'].endpoint,
		fieldsByEmail: operations['subscribers.fieldsByEmail'].endpoint,
		setFieldByEmail: operations['subscribers.setFieldByEmail'].endpoint,
		clearFieldByEmail: operations['subscribers.clearFieldByEmail'].endpoint,
		count: operations['subscribers.count'].endpoint,
		filter: operations['subscribers.filter'].endpoint,
		filteredCount: operations['subscribers.filteredCount'].endpoint,
		optIn: operations['subscribers.optIn'].endpoint,
		get: operations['subscribers.get'].endpoint,
		delete: operations['subscribers.delete'].endpoint,
		replaceData: operations['subscribers.replaceData'].endpoint,
		getData: operations['subscribers.getData'].endpoint,
		updateEmail: operations['subscribers.updateEmail'].endpoint,
		fields: operations['subscribers.fields'].endpoint,
		setField: operations['subscribers.setField'].endpoint,
		clearField: operations['subscribers.clearField'].endpoint,
		updateFirstName: operations['subscribers.updateFirstName'].endpoint,
		updateStatus: operations['subscribers.updateStatus'].endpoint,
		removeTag: operations['subscribers.removeTag'].endpoint,
		addTag: operations['subscribers.addTag'].endpoint,
		replaceTopics: operations['subscribers.replaceTopics'].endpoint,
		topics: operations['subscribers.topics'].endpoint,
	},
	tags: {
		list: operations['tags.list'].endpoint,
		create: operations['tags.create'].endpoint,
		rename: operations['tags.rename'].endpoint,
		archive: operations['tags.archive'].endpoint,
		delete: operations['tags.delete'].endpoint,
		restore: operations['tags.restore'].endpoint,
		usage: operations['tags.usage'].endpoint,
	},
	topics: {
		list: operations['topics.list'].endpoint,
		create: operations['topics.create'].endpoint,
		reorder: operations['topics.reorder'].endpoint,
		update: operations['topics.update'].endpoint,
		archive: operations['topics.archive'].endpoint,
		makeDefault: operations['topics.makeDefault'].endpoint,
		restore: operations['topics.restore'].endpoint,
		enrollExisting: operations['topics.enrollExisting'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const maildroppaEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const maildroppaEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const maildroppaEndpointInputSchemas = project('input');
export const maildroppaEndpointOutputSchemas = project('output');
