import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { SequenzyContext } from '../index';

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
		SequenzyContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			throw new Error('Invalid Sequenzy ' + id + ' input');
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Sequenzy ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputEmailBlock = z.object({
	id: z.string().nullish(),
	type: z.enum([
		'text',
		'html',
		'heading',
		'list',
		'button',
		'spacer',
		'divider',
		'image',
		'columns',
		'group',
		'conditional-group',
		'repeat',
		'card',
		'cta',
		'social',
		'logo',
		'header',
		'footer',
		'video',
		'product',
		'discount-code',
		'code',
		'countdown',
		'hero',
		'testimonial',
		'gallery',
		'badge',
		'table',
		'features',
		'image-card',
		'pricing',
		'author',
		'article',
		'rating',
		'stats',
		'steps',
		'product-grid',
		'poll',
	]),
	content: z.string().nullish(),
	label: z.string().nullish(),
	layout: z.enum(['stack', 'row', 'grid', 'overlay']).nullish(),
	columns: z.int().min(1).max(4).nullish(),
	gap: z.int().min(0).max(64).nullish(),
	stackOnMobile: z.boolean().nullish(),
	padding: z.int().min(0).max(64).nullish(),
	overlayColor: z.string().nullish(),
	overlayShade: z.int().min(0).max(100).nullish(),
	overlayPosition: z.enum(['top', 'center', 'bottom']).nullish(),
	children: z.array(z.record(z.string(), z.json())).min(1).max(100).nullish(),
	styles: z
		.object({
			paddingTop: z.number().nullish(),
			paddingBottom: z.number().nullish(),
			paddingLeft: z.number().nullish(),
			paddingRight: z.number().nullish(),
			backgroundColor: z.string().nullish(),
			backgroundOpacity: z.number().min(0).max(100).nullish(),
			textColor: z.string().nullish(),
			textAlign: z.enum(['left', 'center', 'right']).nullish(),
			keepAlign: z.boolean().nullish(),
			borderRadius: z.number().nullish(),
			borderColor: z.string().nullish(),
			borderWidth: z.number().nullish(),
			bleed: z.boolean().nullish(),
		})
		.nullish(),
	conditions: z
		.array(
			z.object({
				id: z.string(),
				field: z.enum([
					'variable',
					'attribute',
					'email',
					'firstName',
					'lastName',
				]),
				operator: z.enum([
					'is',
					'is_not',
					'contains',
					'not_contains',
					'gt',
					'gte',
					'lt',
					'lte',
					'is_empty',
					'is_not_empty',
				]),
				value: z.string(),
			}),
		)
		.nullish(),
	variant: z.string().nullish(),
});
const outputEmail = z.object({
	id: z.string(),
	companyId: z.string().nullish(),
	name: z.string().nullish(),
	subject: z.string().nullish(),
	previewText: z.string().nullable().optional(),
	blocks: z.array(outputEmailBlock).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outputBlockFieldWarnings = z.array(z.string());
const inputEmailBlock = z.strictObject({
	id: z.string().min(1).optional(),
	type: z.enum([
		'text',
		'html',
		'heading',
		'list',
		'button',
		'spacer',
		'divider',
		'image',
		'columns',
		'group',
		'conditional-group',
		'repeat',
		'card',
		'cta',
		'social',
		'logo',
		'header',
		'footer',
		'video',
		'product',
		'discount-code',
		'code',
		'countdown',
		'hero',
		'testimonial',
		'gallery',
		'badge',
		'table',
		'features',
		'image-card',
		'pricing',
		'author',
		'article',
		'rating',
		'stats',
		'steps',
		'product-grid',
		'poll',
	]),
	content: z.string().optional(),
	label: z.string().min(1).max(120).optional(),
	layout: z.enum(['stack', 'row', 'grid', 'overlay']).optional(),
	columns: z.int().min(1).max(4).optional(),
	gap: z.int().min(0).max(64).optional(),
	stackOnMobile: z.boolean().optional(),
	padding: z.int().min(0).max(64).optional(),
	overlayColor: z.string().optional(),
	overlayShade: z.int().min(0).max(100).optional(),
	overlayPosition: z.enum(['top', 'center', 'bottom']).optional(),
	children: z.array(z.record(z.string(), z.json())).min(1).max(100).optional(),
	styles: z
		.strictObject({
			paddingTop: z.number().optional(),
			paddingBottom: z.number().optional(),
			paddingLeft: z.number().optional(),
			paddingRight: z.number().optional(),
			backgroundColor: z.string().optional(),
			backgroundOpacity: z.number().min(0).max(100).optional(),
			textColor: z.string().optional(),
			textAlign: z.enum(['left', 'center', 'right']).optional(),
			keepAlign: z.boolean().optional(),
			borderRadius: z.number().optional(),
			borderColor: z.string().optional(),
			borderWidth: z.number().optional(),
			bleed: z.boolean().optional(),
		})
		.optional(),
	conditions: z
		.array(
			z.strictObject({
				id: z.string().min(1),
				field: z.enum([
					'variable',
					'attribute',
					'email',
					'firstName',
					'lastName',
				]),
				operator: z.enum([
					'is',
					'is_not',
					'contains',
					'not_contains',
					'gt',
					'gte',
					'lt',
					'lte',
					'is_empty',
					'is_not_empty',
				]),
				value: z.string().min(1),
			}),
		)
		.optional(),
	variant: z.string().optional(),
});
const outputPagination = z.object({
	page: z.int().nullish(),
	limit: z.int().nullish(),
	total: z.int().nullish(),
	totalPages: z.int().nullish(),
});
const outputEmailSend = z.object({
	id: z.string(),
	companyId: z.string().nullish(),
	type: z.enum(['campaign', 'transactional', 'sequence']).nullable().optional(),
	emailType: z.enum(['marketing', 'transactional']).nullable().optional(),
	isTransactional: z.boolean().nullable().optional(),
	isTestEmail: z.boolean().nullish(),
	captured: z.boolean().nullish(),
	campaignId: z.string().nullable().optional(),
	transactionalEmailId: z.string().nullable().optional(),
	automationNodeId: z.string().nullable().optional(),
	automationTokenId: z.string().nullable().optional(),
	abTestVariantId: z.string().nullable().optional(),
	subscriberId: z.string().nullable().optional(),
	subscriberExternalId: z.string().nullable().optional(),
	recipientEmail: z.string().nullable().optional(),
	additionalRecipients: z
		.object({
			to: z.array(z.string()).nullish(),
			cc: z.array(z.string()).nullish(),
			bcc: z.array(z.string()).nullish(),
		})
		.nullable()
		.optional(),
	subject: z.string().nullable().optional(),
	senderEmail: z.string().nullable().optional(),
	senderName: z.string().nullable().optional(),
	authenticatedDomainId: z.string().nullable().optional(),
	originalReplyTo: z.string().nullable().optional(),
	sendingIpAddress: z.string().nullable().optional(),
	observedSendingIpAddress: z.string().nullable().optional(),
	sesMessageId: z.string().nullable().optional(),
	status: z
		.enum([
			'pending',
			'sent',
			'delivered',
			'opened',
			'clicked',
			'bounced',
			'complained',
			'failed',
			'suppressed',
		])
		.nullish(),
	outcome: z
		.enum(['bounced', 'blocked', 'delayed', 'failed'])
		.nullable()
		.optional(),
	reason: z.string().nullable().optional(),
	bounceType: z.string().nullable().optional(),
	bounceSubType: z.string().nullable().optional(),
	complaintType: z.string().nullable().optional(),
	suppressionReason: z
		.enum(['bounced', 'complaint', 'unsubscribed'])
		.nullable()
		.optional(),
	errorMessage: z.string().nullable().optional(),
	internalFailureCode: z
		.enum(['transport_exhausted', 'admin_bounce', 'crash_orphaned_claim'])
		.nullable()
		.optional(),
	emailBody: z.string().nullable().optional(),
	emailText: z.string().nullable().optional(),
	isCopiedRecipient: z.boolean().nullish(),
	primaryEmailSendId: z.string().nullable().optional(),
	sentAt: z.string().nullable().optional(),
	deliveredAt: z.string().nullable().optional(),
	bouncedAt: z.string().nullable().optional(),
	complainedAt: z.string().nullable().optional(),
	openedAt: z.string().nullable().optional(),
	clickedAt: z.string().nullable().optional(),
	unsubscribedAt: z.string().nullable().optional(),
	suppressedAt: z.string().nullable().optional(),
	createdAt: z.string().nullish(),
	subscriber: z
		.union([
			z.object({
				id: z.string(),
				email: z.string().nullish(),
				firstName: z.string().nullable().optional(),
				lastName: z.string().nullable().optional(),
			}),
			z.null(),
		])
		.nullish(),
	campaign: z
		.union([z.object({ id: z.string(), name: z.string().nullish() }), z.null()])
		.nullish(),
	automation: z
		.union([z.object({ id: z.string(), name: z.string().nullish() }), z.null()])
		.nullish(),
});
const outputEmailSendEvent = z.object({
	id: z.string(),
	emailSendId: z.string().nullish(),
	companyId: z.string().nullish(),
	campaignId: z.string().nullable().optional(),
	transactionalEmailId: z.string().nullable().optional(),
	subscriberId: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	emailName: z.string().nullable().optional(),
	emailType: z
		.enum(['campaign', 'transactional', 'sequence'])
		.nullable()
		.optional(),
	deliveryPolicy: z.enum(['marketing', 'transactional']).nullable().optional(),
	abTestId: z.string().nullable().optional(),
	abTestVariantId: z.string().nullable().optional(),
	eventType: z.string().nullish(),
	bounceType: z.string().nullable().optional(),
	bounceSubType: z.string().nullable().optional(),
	complaintType: z.string().nullable().optional(),
	clickedUrl: z.string().nullable().optional(),
	ipAddress: z.string().nullable().optional(),
	userAgent: z.string().nullable().optional(),
	countryCode: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.json()).nullish(),
	eventTime: z.string().nullish(),
});
const outputSubscriber = z.object({
	id: z.string(),
	email: z.string().nullable().optional(),
	externalId: z.string().nullable().optional(),
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	phone: z.string().nullable().optional(),
	smsStatus: z
		.enum(['not_subscribed', 'pending', 'subscribed', 'unsubscribed'])
		.nullish(),
	status: z
		.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced'])
		.nullish(),
	unsubscribedAt: z.string().nullable().optional(),
	emailProvider: z.string().nullable().optional(),
	tags: z.array(z.string()).nullish(),
	customAttributes: z.record(z.string(), z.json()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	phoneCountry: z.string().nullable().optional(),
});
const outputSubscriberListPagination = z.object({
	page: z.int().nullish(),
	limit: z.int().nullish(),
	total: z.int().nullable().optional(),
	totalPages: z.int().nullable().optional(),
	nextCursor: z.string().nullable().optional(),
	hasMore: z.boolean().nullish(),
	orderBy: z.string().nullish(),
});
const outputSequenceTriggersRan = z.boolean();
const outputSequenceTriggersSkippedReason = z.enum([
	'missing_scope',
	'not_requested',
	'historical',
]);
const outputSequenceTriggerWarnings = z.array(z.string());
const outputSubscriberListMembership = z.object({
	id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullable().optional(),
	isPrivate: z.boolean().nullable().optional(),
	subscribedAt: z.string().nullish(),
	unsubscribedAt: z.string().nullable().optional(),
});
const outputSubscriberSequenceEnrollment = z.object({
	tokenId: z.string().nullish(),
	sequenceId: z.string().nullish(),
	sequenceName: z.string().nullish(),
	sequenceStatus: z.string().nullish(),
	enrollmentStatus: z.string().nullish(),
	currentNodeId: z.string().nullish(),
	currentNodeType: z.string().nullable().optional(),
	currentNodeLabel: z.string().nullable().optional(),
	scheduledFor: z.string().nullable().optional(),
	enteredAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outputSubscriberNote = z.object({
	id: z.string(),
	companyId: z.string().nullish(),
	subscriberId: z.string().nullish(),
	authorId: z.string().nullish(),
	body: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	author: z
		.object({
			id: z.string(),
			name: z.string().nullable().optional(),
			email: z.string().nullable().optional(),
		})
		.nullable()
		.optional(),
});
const outputSubscriberEmailStats = z.object({
	sent: z.int().nullish(),
	delivered: z.int().nullish(),
	opened: z.int().nullish(),
	clicked: z.int().nullish(),
	bounced: z.int().nullish(),
	unsubscribed: z.int().nullish(),
	complained: z.int().nullish(),
});
const outputSubscriberActivityEvent = z.object({
	id: z.string(),
	eventType: z.string().nullish(),
	eventTime: z.string().nullish(),
	emailSendId: z.string().nullable().optional(),
	campaignId: z.string().nullable().optional(),
	clickedUrl: z.string().nullable().optional(),
	machine: z.boolean().nullish(),
	engagementQuality: z
		.enum(['human', 'machine', 'asset'])
		.nullable()
		.optional(),
	classificationReasons: z.array(z.string()).nullish(),
	bounceType: z.string().nullable().optional(),
	smsSendId: z.string().nullable().optional(),
	smsErrorCode: z.string().nullable().optional(),
	smsSegments: z.int().nullable().optional(),
	eventName: z.string().nullable().optional(),
	properties: z.record(z.string(), z.json()).nullable().optional(),
});
const outputDetailedSubscriber = z.object({
	id: z.string(),
	email: z.string().nullable().optional(),
	externalId: z.string().nullable().optional(),
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	phone: z.string().nullable().optional(),
	smsStatus: z
		.enum(['not_subscribed', 'pending', 'subscribed', 'unsubscribed'])
		.nullish(),
	status: z
		.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced'])
		.nullish(),
	unsubscribedAt: z.string().nullable().optional(),
	emailProvider: z.string().nullable().optional(),
	tags: z.array(z.string()).nullish(),
	customAttributes: z.record(z.string(), z.json()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	phoneCountry: z.string().nullable().optional(),
	lists: z.array(outputSubscriberListMembership).nullish(),
	sequenceEnrollments: z.array(outputSubscriberSequenceEnrollment).nullish(),
	notes: z.array(outputSubscriberNote).nullish(),
	emailStats: z.union([outputSubscriberEmailStats, z.null()]).nullish(),
	activity: z.array(outputSubscriberActivityEvent).nullish(),
});
const outputBulkSubscriberUpdateResult = z.object({
	index: z.int(),
	email: z.string().nullish(),
	externalId: z.string().nullish(),
	subscriberId: z.string().nullish(),
	success: z.boolean(),
	outcome: z.enum(['updated', 'unchanged', 'skipped', 'not_found', 'failed']),
	previousStatus: z
		.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced'])
		.nullish(),
	status: z
		.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced'])
		.nullish(),
	reason: z.enum(['status_mismatch']).nullish(),
	error: z.string().nullish(),
});
const outputBulkSubscriberUpdateResponse = z.object({
	success: z.boolean(),
	total: z.int(),
	updated: z.int(),
	unchanged: z.int(),
	skipped: z.int(),
	notFound: z.int(),
	failed: z.int(),
	triggeredAutomations: z.boolean(),
	results: z.array(outputBulkSubscriberUpdateResult),
});
const inputBulkSubscriberUpdateItem = z.strictObject({
	email: z.email().optional(),
	externalId: z.string().optional(),
	subscriberId: z.string().optional(),
	firstName: z.string().optional(),
	lastName: z.string().optional(),
	timezone: z.string().max(64).nullable().optional(),
	phone: z.string().nullable().optional(),
	phoneCountry: z.string().nullable().optional(),
	smsConsent: z.boolean().optional(),
	status: z
		.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced', 'complained'])
		.optional(),
	tags: z.array(z.string()).optional(),
	customAttributes: z.record(z.string(), z.json()).optional(),
	customAttributesStrategy: z.enum(['merge', 'replace']).optional(),
	onlyIfStatus: z
		.array(z.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced']))
		.min(1)
		.optional(),
});
const inputBulkSubscriberUpdateRequest = z.strictObject({
	subscribers: z.array(inputBulkSubscriberUpdateItem).min(1).max(500),
	customAttributesStrategy: z.enum(['merge', 'replace']).optional(),
	onlyIfStatus: z
		.array(z.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced']))
		.min(1)
		.optional(),
	triggerAutomations: z.boolean().optional(),
});
const outputBulkSubscriberTagResponse = z.object({
	success: z.boolean(),
	tags: z.array(z.string()).nullish(),
	requested: z.int().nullish(),
	matched: z.int().nullish(),
	updated: z.int().nullish(),
	unchanged: z.int().nullish(),
	failed: z.int().nullish(),
	notFound: z
		.object({
			emails: z.array(z.string()).nullish(),
			externalIds: z.array(z.string()).nullish(),
			subscriberIds: z.array(z.string()).nullish(),
		})
		.nullish(),
	failures: z
		.array(
			z.object({
				subscriberId: z.string().nullish(),
				email: z.string().nullable().optional(),
				error: z.string().nullish(),
			}),
		)
		.nullish(),
	triggeredAutomations: z.boolean().nullish(),
	message: z.string().nullish(),
});
const inputBulkSubscriberTagRequest = z
	.strictObject({
		tags: z.array(z.string().min(1)).min(1).max(25),
		emails: z.array(z.email()).optional(),
		externalIds: z.array(z.string().trim().min(1)).optional(),
		subscriberIds: z.array(z.string().trim().min(1)).optional(),
		triggerAutomations: z.boolean().optional(),
	})
	.refine(({ emails, externalIds, subscriberIds }) => {
		const total =
			(emails?.length ?? 0) +
			(externalIds?.length ?? 0) +
			(subscriberIds?.length ?? 0);
		return total >= 1 && total <= 500;
	}, 'Provide 1 to 500 subscriber identifiers');
const outputFilterLeaf = z.object({
	kind: z.enum(['filter']).nullish(),
	id: z.string(),
	field: z.enum([
		'status',
		'phone',
		'phoneCountry',
		'smsStatus',
		'tag',
		'email',
		'emailProvider',
		'added',
		'firstName',
		'lastName',
		'list',
		'attribute',
		'event',
		'segment',
		'stripeProduct',
		'stripeCurrentProduct',
		'stripeTrialProduct',
		'commerceProduct',
		'commerceCollection',
		'emailSent',
		'emailDelivered',
		'emailOpened',
		'emailClicked',
		'emailBounced',
		'emailComplained',
		'pushDevice',
		'pushSent',
		'pushDelivered',
		'pushClicked',
	]),
	operator: z.enum([
		'is',
		'is_not',
		'is_empty',
		'is_not_empty',
		'contains',
		'not_contains',
		'starts_with',
		'not_starts_with',
		'less_than',
		'more_than',
		'is_temporary_bounce',
		'is_permanent_bounce',
		'at_least',
		'less_than_count',
		'gte',
		'lte',
		'gt',
		'lt',
	]),
	value: z.string(),
	propertyFilters: z
		.array(
			z.object({
				path: z.string(),
				operator: z.enum([
					'exists',
					'not_exists',
					'equals',
					'not_equals',
					'one_of',
					'contains',
					'greater_than',
					'less_than',
				]),
				value: z
					.union([
						z.string(),
						z.number(),
						z.boolean(),
						z.array(z.union([z.string(), z.number()])).max(50),
					])
					.nullish(),
			}),
		)
		.max(10)
		.nullish(),
});
const outputFilterGroup = z.object({
	kind: z.enum(['group']),
	id: z.string(),
	joinOperator: z.enum(['and', 'or']),
	children: z.array(
		z.union([outputFilterLeaf, z.record(z.string(), z.json())]),
	),
});
const outputSegment = z.object({
	id: z.string(),
	name: z.string().nullish(),
	filters: z.array(outputFilterLeaf).nullish(),
	filterJoinOperator: z.enum(['and', 'or']).nullish(),
	format: z.enum(['v1', 'v2']).nullish(),
	root: z.union([outputFilterGroup, z.null()]).nullish(),
	subscriberCount: z.int().nullable().optional(),
	activeSubscriberCount: z.int().nullable().optional(),
	approximate: z.boolean().nullish(),
	countedAt: z.string().nullish(),
	countUnavailable: z.boolean().nullish(),
});
const inputFilterLeaf = z.strictObject({
	kind: z.enum(['filter']).optional(),
	id: z.string().min(1),
	field: z.enum([
		'status',
		'phone',
		'phoneCountry',
		'smsStatus',
		'tag',
		'email',
		'emailProvider',
		'added',
		'firstName',
		'lastName',
		'list',
		'attribute',
		'event',
		'segment',
		'stripeProduct',
		'stripeCurrentProduct',
		'stripeTrialProduct',
		'commerceProduct',
		'commerceCollection',
		'emailSent',
		'emailDelivered',
		'emailOpened',
		'emailClicked',
		'emailBounced',
		'emailComplained',
		'pushDevice',
		'pushSent',
		'pushDelivered',
		'pushClicked',
	]),
	operator: z.enum([
		'is',
		'is_not',
		'is_empty',
		'is_not_empty',
		'contains',
		'not_contains',
		'starts_with',
		'not_starts_with',
		'less_than',
		'more_than',
		'is_temporary_bounce',
		'is_permanent_bounce',
		'at_least',
		'less_than_count',
		'gte',
		'lte',
		'gt',
		'lt',
	]),
	value: z.string().min(1),
	propertyFilters: z
		.array(
			z.strictObject({
				path: z.string(),
				operator: z.enum([
					'exists',
					'not_exists',
					'equals',
					'not_equals',
					'one_of',
					'contains',
					'greater_than',
					'less_than',
				]),
				value: z
					.union([
						z.string().min(1),
						z.number(),
						z.boolean(),
						z.array(z.union([z.string().min(1), z.number()])).max(50),
					])
					.optional(),
			}),
		)
		.max(10)
		.optional(),
});
const inputFilterGroup = z.strictObject({
	kind: z.enum(['group']),
	id: z.string().min(1),
	joinOperator: z.enum(['and', 'or']),
	children: z.array(z.union([inputFilterLeaf, z.record(z.string(), z.json())])),
});
const outputEmailPreset = z.enum(['branded', 'minimal']).nullable();
const outputTransactionalEmailListItem = z.object({
	labels: z.array(z.string()).nullish(),
	id: z.string(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	emailId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	managedBy: z.enum(['dashboard', 'code']).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	subject: z.string().nullable().optional(),
	emailPreset: outputEmailPreset.nullish(),
	stats: z
		.object({
			sends: z.int().nullish(),
			deliveries: z.int().nullish(),
			opens: z.int().nullish(),
			clicks: z.int().nullish(),
			bounces: z.int().nullish(),
			openRate: z.number().nullish(),
			clickRate: z.number().nullish(),
		})
		.nullish(),
});
const outputTransactionalEmailDetails = z.object({
	labels: z.array(z.string()).nullish(),
	id: z.string(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	emailId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	managedBy: z.enum(['dashboard', 'code']).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	variables: z.array(z.string()).nullish(),
	subject: z.string().nullable().optional(),
	previewText: z.string().nullable().optional(),
	emailPreset: outputEmailPreset.nullish(),
	blocks: z.array(outputEmailBlock).nullish(),
	email: z.union([outputEmail, z.null()]).nullish(),
});
const outputTransactionalSendDiagnostics = z.object({
	status: z.enum(['warning']),
	message: z.string(),
	missingRequiredVariables: z.array(
		z.object({
			name: z.string(),
			lookupName: z.string().nullish(),
			message: z.string().nullish(),
			usedIn: z
				.array(
					z.object({
						surface: z
							.enum(['subject', 'previewText', 'body', 'block'])
							.nullish(),
						field: z.string().nullish(),
						blockId: z.string().nullish(),
						blockType: z.string().nullish(),
					}),
				)
				.nullish(),
			suggestions: z.array(z.string()).nullish(),
		}),
	),
	unusedVariables: z.array(
		z.object({
			name: z.string(),
			message: z.string().nullish(),
			suggestions: z.array(z.string()).nullish(),
		}),
	),
});
const outputTransactionalSendIgnoredHeaders = z.array(
	z.object({
		name: z.string(),
		reason: z.enum([
			'invalid_headers',
			'invalid_name',
			'invalid_value',
			'duplicate',
			'reserved',
			'managed_in_marketing_mode',
			'requires_list_unsubscribe',
			'too_many_headers',
		]),
	}),
);
const inputAttachment = z.strictObject({
	filename: z.string(),
	content: z.string().optional(),
	path: z.url({ protocol: /^https?$/ }).optional(),
	contentType: z.string().optional(),
	contentId: z.string().optional(),
});
const outputEventSchema = z.object({
	eventName: z.string().nullish(),
	requestedEventName: z.string().nullish(),
	documented: z.boolean().nullish(),
	label: z.string().nullable().optional(),
	category: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	documentedProviders: z
		.array(z.enum(['shopify', 'woocommerce', 'manual', 'api', 'stripe']))
		.nullish(),
	providers: z
		.array(
			z.object({
				provider: z
					.enum(['shopify', 'woocommerce', 'manual', 'api', 'stripe'])
					.nullish(),
				examplePayload: z.record(z.string(), z.json()).nullish(),
				properties: z
					.array(
						z.object({
							path: z.string().nullish(),
							type: z.string().nullish(),
							description: z.string().nullish(),
							mergeTag: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	mergeTagPrefix: z.string().nullish(),
	notes: z.array(z.string()).nullish(),
});
const outputSenderProfileSummary = z.object({
	id: z.string(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	domainId: z.string().nullish(),
	domain: z.string().nullable().optional(),
	domainStatus: z.string().nullable().optional(),
	canSend: z.boolean().nullish(),
	isDefault: z.boolean().nullish(),
	createdAt: z.string().nullish(),
});
const outputReplyProfileSummary = z.object({
	id: z.string(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	isDefault: z.boolean().nullish(),
	createdAt: z.string().nullish(),
});
const outputTagDefinition = z.object({
	id: z.string(),
	name: z.string().nullish(),
	color: z.string().nullable().optional(),
	isSystem: z.boolean().nullish(),
});
const outputSubscriberList = z.object({
	id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullable().optional(),
	isPrivate: z.boolean().nullish(),
	allowMemberUnsubscribe: z.boolean().nullish(),
	unsubscribeListOnly: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	subscriberCount: z.int().nullish(),
	activeSubscriberCount: z.int().nullish(),
});
const outputCampaignChannel = z.enum(['email', 'sms', 'push', 'in_app']);
const outputCampaignStatus = z.enum([
	'draft',
	'scheduled',
	'waiting_approval',
	'rejected',
	'sending',
	'paused',
	'sent',
	'cancelled',
]);
const outputCampaignRejectionCategory = z
	.enum(['content_not_allowed', 'audience_consent', 'fixable_content', 'other'])
	.nullable();
const outputCampaignSummary = z.object({
	id: z.string(),
	name: z.string().nullish(),
	type: outputCampaignChannel.nullish(),
	subject: z.string().nullish(),
	emailId: z.string().nullable().optional(),
	emailPreset: outputEmailPreset.nullish(),
	hasAudience: z.boolean().nullish(),
	status: outputCampaignStatus.nullish(),
	rejectionComment: z.string().nullable().optional(),
	rejectionCategory: outputCampaignRejectionCategory.nullish(),
	rejectedAt: z.string().nullable().optional(),
	trackingCode: z.string().nullable().optional(),
	labels: z.array(z.string()).nullish(),
	scheduledAt: z.string().nullable().optional(),
	sentAt: z.string().nullable().optional(),
	createdAt: z.string().nullish(),
	spreadOverHours: z.int().nullable().optional(),
	sendTimeOptimization: z.boolean().nullish(),
	sendTimeWindowHours: z.int().min(1).max(24).nullable().optional(),
	sendInRecipientTimezone: z.boolean().nullish(),
	scheduledTimezone: z.string().nullable().optional(),
	maxRecipients: z.int().min(1).max(10000000).nullable().optional(),
	publicArchive: z.boolean().nullish(),
	archiveUrl: z.string().nullable().optional(),
	archiveLive: z.boolean().nullish(),
});
const outputStoredCampaignAttachment = z.object({
	filename: z.string(),
	path: z.string(),
});
const outputIgnoredFields = z.array(
	z.object({
		path: z.string(),
		reason: z.enum(['unknown_field', 'not_an_object']),
	}),
);
const inputCampaignAttachmentInput = z.strictObject({
	filename: z.string(),
	content: z.string().optional(),
	path: z.url({ protocol: /^https?$/ }).optional(),
	contentType: z.string().optional(),
});
const outputCampaignDetail = z.object({
	id: z.string(),
	name: z.string().nullish(),
	type: outputCampaignChannel.nullish(),
	subject: z.string().nullish(),
	emailId: z.string().nullable().optional(),
	emailPreset: outputEmailPreset.nullish(),
	hasAudience: z.boolean().nullish(),
	status: outputCampaignStatus.nullish(),
	rejectionComment: z.string().nullable().optional(),
	rejectionCategory: outputCampaignRejectionCategory.nullish(),
	rejectedAt: z.string().nullable().optional(),
	trackingCode: z.string().nullable().optional(),
	labels: z.array(z.string()).nullish(),
	scheduledAt: z.string().nullable().optional(),
	sentAt: z.string().nullable().optional(),
	createdAt: z.string().nullish(),
	spreadOverHours: z.int().nullable().optional(),
	sendTimeOptimization: z.boolean().nullish(),
	sendTimeWindowHours: z.int().min(1).max(24).nullable().optional(),
	sendInRecipientTimezone: z.boolean().nullish(),
	scheduledTimezone: z.string().nullable().optional(),
	maxRecipients: z.int().min(1).max(10000000).nullable().optional(),
	publicArchive: z.boolean().nullish(),
	archiveUrl: z.string().nullable().optional(),
	archiveLive: z.boolean().nullish(),
	preheader: z.string().nullish(),
	preheaderText: z.string().nullish(),
	blocks: z.array(outputEmailBlock).nullish(),
	emailTheme: z.record(z.string(), z.json()).nullable().optional(),
	fontFamily: z.string().nullable().optional(),
	campaignData: z.record(z.string(), z.json()).nullable().optional(),
	computedLists: z.array(z.record(z.string(), z.json())).nullish(),
	targetLists: z.record(z.string(), z.json()).nullable().optional(),
	senderProfileId: z.string().nullish(),
	fromName: z.string().nullable().optional(),
	fromEmail: z.string().nullable().optional(),
	replyProfileId: z.string().nullable().optional(),
	replyToName: z.string().nullable().optional(),
	replyToEmail: z.string().nullable().optional(),
	ccEmails: z.array(z.string()).nullable().optional(),
	bccEmails: z.array(z.string()).nullable().optional(),
	attachments: z.array(outputStoredCampaignAttachment).nullable().optional(),
	shareUrl: z.string().nullable().optional(),
});
const outputResolvedAudienceEntity = z.object({
	id: z.string(),
	name: z.string().nullable().optional(),
	missing: z.boolean().nullish(),
});
const outputResolvedAudienceRule = z.object({
	type: z.enum(['all', 'lists', 'segments', 'filtered']).nullish(),
	lists: z.array(outputResolvedAudienceEntity).nullish(),
	segments: z.array(outputResolvedAudienceEntity).nullish(),
	filters: z.array(z.record(z.string(), z.json())).nullish(),
});
const outputResolvedCampaignAudience = z.object({
	type: z
		.enum(['unset', 'all', 'lists', 'segment', 'filtered', 'rules'])
		.nullish(),
	summary: z.string().nullish(),
	isUnset: z.boolean().nullish(),
	lists: z.array(outputResolvedAudienceEntity).nullish(),
	segments: z.array(outputResolvedAudienceEntity).nullish(),
	filters: z.array(z.record(z.string(), z.json())).nullish(),
	filterJoinOperator: z.enum(['and', 'or']).nullable().optional(),
	includeJoinOperator: z.enum(['and', 'or']).nullable().optional(),
	include: z.array(outputResolvedAudienceRule).nullish(),
	exclude: z.array(outputResolvedAudienceRule).nullish(),
	excludedSubscriberIds: z.array(z.string()).nullish(),
	includedSubscriberIds: z.array(z.string()).nullish(),
	excludedCampaignOpenerIds: z.array(z.string()).nullish(),
});
const outputEmailCheckCategoryScore = z.object({
	score: z.int().min(0).max(100).nullish(),
	maxScore: z.int().nullish(),
});
const outputEmailCheckIssue = z.object({
	category: z.enum(['subject', 'preview', 'content']),
	severity: z.enum(['error', 'warning', 'info']),
	message: z.string(),
	rule: z.string().nullish(),
	blockId: z.string().nullish(),
	url: z.string().nullish(),
});
const outputEmailCheckLink = z.object({
	url: z.string().nullish(),
	kind: z.enum(['link', 'image']).nullish(),
	label: z.string().nullish(),
	blockId: z.string().nullable().optional(),
	blockType: z.string().nullable().optional(),
	status: z.enum([
		'ok',
		'broken',
		'invalid',
		'server_error',
		'unreachable',
		'restricted',
		'personalized',
		'not_checked',
	]),
	httpStatus: z.int().nullable().optional(),
	finalUrl: z.string().nullable().optional(),
	message: z.string().nullish(),
	findings: z
		.array(
			z.object({
				rule: z.string().nullish(),
				severity: z.enum(['error', 'warning', 'info']).nullish(),
				message: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputCheckEmailResponse = z.object({
	success: z.boolean(),
	score: z.int().min(0).max(100).nullish(),
	grade: z.enum(['A', 'B', 'C', 'D', 'F']).nullish(),
	placement: z.enum(['Primary', 'Promotions', 'Spam']).nullish(),
	categories: z
		.object({
			subject: outputEmailCheckCategoryScore.nullish(),
			preview: outputEmailCheckCategoryScore.nullish(),
			content: outputEmailCheckCategoryScore.nullish(),
		})
		.nullish(),
	issues: z.array(outputEmailCheckIssue).nullish(),
	links: z.array(outputEmailCheckLink).nullish(),
	linkSummary: z
		.object({
			total: z.int().nullish(),
			checked: z.int().nullish(),
			ok: z.int().nullish(),
			broken: z.int().nullish(),
			warnings: z.int().nullish(),
			restricted: z.int().nullish(),
			notChecked: z.int().nullish(),
		})
		.nullish(),
	linksChecked: z.boolean().nullish(),
	subject: z.string().nullish(),
	previewText: z.string().nullable().optional(),
	locale: z.string().nullish(),
	unresolvedMergeTags: z
		.array(
			z.object({
				tag: z.string().nullish(),
				reason: z.enum(['unknown', 'no_value']).nullish(),
			}),
		)
		.nullish(),
	unevaluatedConditions: z.array(z.record(z.string(), z.json())).nullish(),
	entity: z
		.object({
			type: z.enum(['campaign', 'sequence_step', 'template']).nullish(),
			id: z.string(),
			variantId: z.string().nullable().optional(),
		})
		.nullish(),
});
const inputCheckEmailRequest = z
	.strictObject({
		subscriberId: z.string().optional(),
		subscriber: z
			.strictObject({
				email: z.email(),
				firstName: z.string().nullable().optional(),
				lastName: z.string().nullable().optional(),
				customAttributes: z.record(z.string(), z.json()).optional(),
				tags: z.array(z.string()).optional(),
			})
			.optional(),
		variables: z.record(z.string(), z.json()).optional(),
		locale: z.string().optional(),
		variantId: z.string().optional(),
		variationId: z.string().optional(),
		links: z.boolean().optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputRenderEmailResponse = z.object({
	success: z.boolean(),
	html: z.string(),
	subject: z.string(),
	previewText: z.string().nullable(),
	locale: z.string(),
	personalized: z.boolean(),
	trackingApplied: z.boolean(),
	unresolvedMergeTags: z.array(
		z.object({ tag: z.string(), reason: z.enum(['unknown', 'no_value']) }),
	),
	unevaluatedConditions: z.array(
		z.object({
			field: z.string(),
			operator: z.string(),
			value: z.string(),
			description: z.string(),
			reason: z.enum([
				'requires_stored_subscriber',
				'invalid_filter',
				'evaluation_failed',
			]),
			hint: z.string(),
		}),
	),
	warnings: z.array(z.string()).nullish(),
	entity: z.object({
		type: z.enum(['campaign', 'sequence_step', 'template', 'inline']),
		id: z.string().nullable(),
		variantId: z.string().nullable(),
	}),
});
const inputRenderEmailRequest = z
	.strictObject({
		subscriberId: z.string().optional(),
		subscriber: z
			.strictObject({
				email: z.email(),
				firstName: z.string().nullable().optional(),
				lastName: z.string().nullable().optional(),
				customAttributes: z.record(z.string(), z.json()).optional(),
				tags: z.array(z.string()).optional(),
			})
			.optional(),
		variables: z.record(z.string(), z.json()).optional(),
		locale: z.string().optional(),
		variantId: z.string().optional(),
		variationId: z.string().optional(),
		tracking: z.boolean().optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputSequenceStatus = z.enum(['draft', 'active', 'paused', 'archived']);
const outputSequenceEffectiveStatus = z.enum([
	'draft',
	'live',
	'enrollment_paused',
	'paused',
	'archived',
]);
const outputSequenceSendingWindow = z.object({
	enabled: z.boolean().nullish(),
	timezone: z.string().nullish(),
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
	days: z
		.array(
			z.enum([
				'sunday',
				'monday',
				'tuesday',
				'wednesday',
				'thursday',
				'friday',
				'saturday',
			]),
		)
		.nullish(),
});
const outputSequenceKeyDate = z.object({
	key: z.string().nullish(),
	label: z.string(),
	at: z.string(),
});
const outputSequenceKeyDates = z.object({
	timezone: z.string().nullish(),
	dates: z.array(outputSequenceKeyDate).max(20),
	sendWindow: z
		.object({ spreadOverHours: z.number().min(0).max(24).nullish() })
		.nullable()
		.optional(),
});
const outputSequenceAudience = z.object({
	type: z.enum(['all', 'lists', 'segment', 'filtered', 'rules']),
	listIds: z.array(z.string()).nullish(),
	segmentId: z.string().nullish(),
	filters: z.array(z.record(z.string(), z.json())).nullish(),
	filterJoinOperator: z.enum(['and', 'or']).nullish(),
	include: z.array(z.record(z.string(), z.json())).nullish(),
	exclude: z.array(z.record(z.string(), z.json())).nullish(),
	excludedSubscriberIds: z.array(z.string()).nullish(),
	includedSubscriberIds: z.array(z.string()).nullish(),
});
const outputSequenceAudienceAutoEnroll = z.object({
	enabled: z.boolean().nullish(),
	audience: outputSequenceAudience,
	startsAt: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	enabledAt: z.string().nullish(),
	endedAt: z.string().nullable().optional(),
	endedReason: z.enum(['countdown_ended', 'disabled']).nullable().optional(),
});
const outputSequenceRecurringSchedule = z.object({
	frequency: z.enum(['daily', 'weekly', 'monthly']),
	weekdays: z.array(z.int().min(0).max(6)).nullish(),
	monthDays: z
		.array(z.union([z.int().min(1).max(31), z.enum(['last'])]))
		.nullish(),
	time: z.string(),
	timezone: z.string(),
});
const outputSequenceRecurringEnrollment = z.object({
	enabled: z.boolean().nullish(),
	audience: outputSequenceAudience.nullish(),
	schedule: outputSequenceRecurringSchedule.nullish(),
	enabledAt: z.string().nullish(),
	nextRunAt: z.string().nullable().optional(),
	lastRunAt: z.string().nullable().optional(),
	lastRunId: z.string().nullable().optional(),
	lastSkippedAt: z.string().nullable().optional(),
	lastSkipReason: z.enum(['not_accepting', 'missed']).nullable().optional(),
	endsAt: z.string().nullable().optional(),
});
const outputSequenceListItem = z.object({
	id: z.string(),
	key: z.string().nullable().optional(),
	managedBy: z.enum(['dashboard', 'code']).nullish(),
	name: z.string().nullish(),
	publicName: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	userCancellable: z.boolean().nullish(),
	activeSubscribersOnly: z.boolean().nullish(),
	sendToNotSubscribed: z.boolean().nullish(),
	labels: z.array(z.string()).nullish(),
	labelIds: z.array(z.string()).nullish(),
	status: outputSequenceStatus.nullish(),
	enrollmentPaused: z.boolean().nullish(),
	effectiveStatus: outputSequenceEffectiveStatus.nullish(),
	acceptsNewEnrollments: z.boolean().nullish(),
	processesExistingEnrollments: z.boolean().nullish(),
	effectiveStatusSummary: z.string().nullish(),
	pauseReason: z.string().nullable().optional(),
	pauseSource: z.string().nullable().optional(),
	pausedByUserId: z.string().nullable().optional(),
	pausedByUser: z
		.object({
			id: z.string(),
			name: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullable()
		.optional(),
	pausedAt: z.string().nullable().optional(),
	trigger: z.string().nullable().optional(),
	triggerConfig: z.record(z.string(), z.json()).nullable().optional(),
	sendingWindow: z.union([outputSequenceSendingWindow, z.null()]).nullish(),
	frequencyCapEnabled: z.boolean().nullish(),
	keyDates: z.union([outputSequenceKeyDates, z.null()]).nullish(),
	audienceAutoEnroll: z
		.union([outputSequenceAudienceAutoEnroll, z.null()])
		.nullish(),
	recurringEnrollment: z
		.union([outputSequenceRecurringEnrollment, z.null()])
		.nullish(),
	bccEmails: z.array(z.string()).nullable().optional(),
	senderProfileId: z.string().nullable().optional(),
	fromName: z.string().nullable().optional(),
	fromEmail: z.string().nullable().optional(),
	replyProfileId: z.string().nullable().optional(),
	replyToName: z.string().nullable().optional(),
	replyToEmail: z.string().nullable().optional(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	emailCount: z.int().nullish(),
});
const inputSequenceStatus = z.enum(['draft', 'active', 'paused', 'archived']);
const outputSequenceStopCondition = z.object({
	type: z
		.enum([
			'none',
			'has_tag',
			'does_not_have_tag',
			'added_to_list',
			'removed_from_list',
			'entered_segment',
			'goal_met',
			'field_changed',
			'event_received',
		])
		.nullish(),
	value: z.string().nullable().optional(),
	matchConfig: z
		.union([
			z.union([
				z.object({
					mode: z.enum(['event_property_filter']),
					propertyFilters: z.array(
						z.object({
							path: z.string(),
							operator: z.enum([
								'exists',
								'not_exists',
								'equals',
								'not_equals',
								'one_of',
								'contains',
								'greater_than',
								'less_than',
							]),
							value: z.json().nullish(),
						}),
					),
				}),
				z.object({
					mode: z.enum(['event_property']),
					rules: z.array(
						z.object({
							entryFieldPath: z.string(),
							eventFieldPath: z.string(),
						}),
					),
				}),
				z.object({
					mode: z.enum(['field_value']),
					operator: z.enum([
						'equals',
						'not_equals',
						'greater_than',
						'less_than',
						'contains',
						'not_contains',
					]),
					value: z.string(),
				}),
				z.object({
					mode: z.enum(['entry_audience']),
					audience: z.enum(['tag', 'list']),
				}),
			]),
			z.null(),
		])
		.nullish(),
});
const outputSequenceTriggerPropertyFilter = z.object({
	path: z.string(),
	operator: z.enum([
		'exists',
		'not_exists',
		'equals',
		'not_equals',
		'one_of',
		'contains',
		'greater_than',
		'less_than',
	]),
	value: z
		.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.union([z.string(), z.number()])).max(50),
		])
		.nullish(),
});
const outputSequenceCreateResponse = z.object({
	success: z.boolean(),
	message: z.string().nullish(),
	sequence: z
		.object({
			id: z.string(),
			name: z.string().nullish(),
			publicName: z.string().nullable().optional(),
			status: outputSequenceStatus.nullish(),
			enrollmentPaused: z.boolean().nullish(),
			effectiveStatus: outputSequenceEffectiveStatus.nullish(),
			acceptsNewEnrollments: z.boolean().nullish(),
			processesExistingEnrollments: z.boolean().nullish(),
			effectiveStatusSummary: z.string().nullish(),
			trigger: z.string().nullish(),
			emailCount: z.number().nullish(),
			discountCount: z.number().nullish(),
			subscriberUpdateCount: z.number().nullish(),
			nodeCount: z.number().nullish(),
			enrichmentStatus: z.string().nullish(),
			stopCondition: outputSequenceStopCondition.nullish(),
			sendingWindow: z.union([outputSequenceSendingWindow, z.null()]).nullish(),
			frequencyCapEnabled: z.boolean().nullish(),
			activeSubscribersOnly: z.boolean().nullish(),
			sendToNotSubscribed: z.boolean().nullish(),
			keyDates: z.union([outputSequenceKeyDates, z.null()]).nullish(),
		})
		.nullish(),
	warnings: outputBlockFieldWarnings.nullish(),
	eventTrackingCode: z.string().nullish(),
	eventTracking: z
		.object({
			endpoint: z.string().nullish(),
			method: z.string().nullish(),
			docsUrl: z.string().nullish(),
			integrationGuide: z
				.object({
					tool: z.string().nullish(),
					arguments: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			payloadContract: z
				.object({
					required: z.array(z.string()).nullish(),
					identity: z.string().nullish(),
					event: z.string().nullish(),
					properties: z.string().nullish(),
					requiredPropertyPaths: z.array(z.string()).nullish(),
					propertyFilters: z
						.array(outputSequenceTriggerPropertyFilter)
						.nullish(),
				})
				.nullish(),
			examplePayload: z.record(z.string(), z.json()).nullish(),
			examplePayloadMatchesFilters: z.boolean().nullish(),
			examplePayloadNote: z.string().nullish(),
		})
		.nullish(),
	requiredEvents: z.array(z.string()).nullish(),
});
const inputSequenceTriggerType = z.enum([
	'contact_added',
	'tag_added',
	'segment_entered',
	'segment_exited',
	'field_changed',
	'event_received',
	'inbound_webhook',
	'inactivity',
	'frequency',
	'manual',
]);
const inputSequenceTriggerPropertyFilter = z.strictObject({
	path: z.string(),
	operator: z.enum([
		'exists',
		'not_exists',
		'equals',
		'not_equals',
		'one_of',
		'contains',
		'greater_than',
		'less_than',
	]),
	value: z
		.union([
			z.string().min(1),
			z.number(),
			z.boolean(),
			z.array(z.union([z.string().min(1), z.number()])).max(50),
		])
		.optional(),
});
const inputSequenceAdditionalTriggers = z
	.array(
		z.union([
			z.strictObject({
				triggerType: z.enum(['event_received']),
				eventName: z.string().min(1),
				propertyFilters: z
					.array(inputSequenceTriggerPropertyFilter)
					.max(10)
					.optional(),
			}),
			z.strictObject({
				triggerType: z.enum(['tag_added']),
				tagName: z.string().min(1).optional(),
				tagNames: z.array(z.string().min(1)).min(1).max(25).optional(),
			}),
			z.strictObject({
				triggerType: z.enum(['contact_added']),
				listId: z.string().min(1).optional(),
				listIds: z.array(z.string().min(1)).min(1).max(25).optional(),
				listName: z.string().optional(),
				listScope: z.enum(['any_contact', 'any_list']).optional(),
			}),
			z.strictObject({
				triggerType: z.enum(['field_changed']),
				fieldName: z.string().min(1),
				fieldOperator: z
					.enum([
						'any_change',
						'equals',
						'not_equals',
						'one_of',
						'contains',
						'not_contains',
						'greater_than',
						'less_than',
						'is_set',
						'is_empty',
					])
					.optional(),
				fieldValue: z.string().optional(),
				fieldValues: z.array(z.string().min(1)).min(1).max(20).optional(),
				fieldFromValue: z.string().optional(),
			}),
			z.strictObject({
				triggerType: z.enum(['segment_entered']),
				segmentId: z.string().min(1),
				segmentName: z.string().optional(),
				stopOnSegmentExit: z.boolean().optional(),
			}),
			z.strictObject({
				triggerType: z.enum(['segment_exited']),
				segmentId: z.string().min(1),
				segmentName: z.string().optional(),
			}),
			z.strictObject({
				triggerType: z.enum(['inactivity']),
				eventName: z.string().min(1),
				inactiveDays: z.int().min(1),
				inactivityBaseline: z
					.enum(['sequence_created_at', 'subscriber_created_at'])
					.optional(),
			}),
			z.strictObject({
				triggerType: z.enum(['frequency']),
				eventName: z.string().min(1),
				minCount: z.int().min(1),
				timeWindowDays: z.int().min(1),
			}),
		]),
	)
	.max(9);
const inputSequenceEnrollmentMode = z.enum([
	'unlimited',
	'one_time',
	'matching_field',
]);
const inputSequenceSendingWindow = z.strictObject({
	enabled: z.boolean().optional(),
	timezone: z.string().optional(),
	startTime: z.string().optional(),
	endTime: z.string().optional(),
	days: z
		.array(
			z.enum([
				'sunday',
				'monday',
				'tuesday',
				'wednesday',
				'thursday',
				'friday',
				'saturday',
			]),
		)
		.optional(),
});
const inputSequenceKeyDate = z.strictObject({
	key: z.string().min(1).optional(),
	label: z.string().min(1),
	at: z.iso.datetime({ offset: true }),
});
const inputSequenceKeyDates = z.strictObject({
	timezone: z.string().optional(),
	dates: z.array(inputSequenceKeyDate).max(20),
	sendWindow: z
		.strictObject({ spreadOverHours: z.number().min(0).max(24).optional() })
		.nullable()
		.optional(),
});
const inputSequenceStopCondition = z.strictObject({
	type: z
		.enum([
			'none',
			'has_tag',
			'does_not_have_tag',
			'added_to_list',
			'removed_from_list',
			'entered_segment',
			'goal_met',
			'field_changed',
			'event_received',
		])
		.optional(),
	value: z.string().min(1).nullable().optional(),
	matchConfig: z
		.union([
			z.union([
				z.strictObject({
					mode: z.enum(['event_property_filter']),
					propertyFilters: z.array(
						z.strictObject({
							path: z.string(),
							operator: z.enum([
								'exists',
								'not_exists',
								'equals',
								'not_equals',
								'one_of',
								'contains',
								'greater_than',
								'less_than',
							]),
							value: z.json().optional(),
						}),
					),
				}),
				z.strictObject({
					mode: z.enum(['event_property']),
					rules: z.array(
						z.strictObject({
							entryFieldPath: z.string(),
							eventFieldPath: z.string(),
						}),
					),
				}),
				z.strictObject({
					mode: z.enum(['field_value']),
					operator: z.enum([
						'equals',
						'not_equals',
						'greater_than',
						'less_than',
						'contains',
						'not_contains',
					]),
					value: z.string().min(1),
				}),
				z.strictObject({
					mode: z.enum(['entry_audience']),
					audience: z.enum(['tag', 'list']),
				}),
			]),
			z.null(),
		])
		.optional(),
});
const inputSubscriberUpdateConfig = z.strictObject({
	label: z.string().min(1).optional(),
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	status: z.enum(['active', 'unsubscribed', 'bounced']).optional(),
	customAttributeUpdates: z
		.array(
			z.strictObject({
				name: z.string().min(1),
				value: z.union([
					z.union([z.string().min(1), z.number(), z.boolean()]),
					z.null(),
				]),
				valueType: z.enum(['text', 'number', 'boolean']).optional(),
			}),
		)
		.optional(),
});
const inputPushLocalization = z.strictObject({
	locale: z.string().max(32),
	title: z.string().max(120),
	body: z.string().min(1).max(500),
	url: z
		.url({ protocol: /^https?$/ })
		.max(2048)
		.nullable()
		.optional(),
	imageUrl: z.string().max(2048).nullable().optional(),
	sourceHash: z.string().max(64).nullable().optional(),
	origin: z.enum(['ai', 'manual']).optional(),
});
const inputUrlAttachment = z.strictObject({
	filename: z.string(),
	path: z.string(),
});
const inputSequenceDelayInput = z.strictObject({
	mode: z
		.enum(['duration', 'until_date', 'until_weekday', 'until_key_date'])
		.optional(),
	untilKeyDate: z.string().optional(),
	keyDate: z.string().optional(),
	untilPastAction: z.enum(['continue', 'skip', 'exit']).optional(),
	pastAction: z.enum(['continue', 'skip', 'exit']).optional(),
	days: z.number().min(0).optional(),
	hours: z.number().min(0).optional(),
	minutes: z.number().min(0).optional(),
	untilDateField: z.string().optional(),
	field: z.string().optional(),
	untilDateSource: z.enum(['event', 'attribute']).optional(),
	source: z.enum(['event', 'attribute']).optional(),
	untilOffsetDirection: z.enum(['before', 'after']).optional(),
	direction: z.enum(['before', 'after']).optional(),
	untilMissingAction: z.enum(['continue', 'exit']).optional(),
	missingAction: z.enum(['continue', 'exit']).optional(),
	untilDays: z.array(z.string()).optional(),
	untilStartTime: z.string().optional(),
	untilEndTime: z.string().optional(),
	untilTimezone: z.string().optional(),
	untilTimezoneSource: z.enum(['fixed', 'subscriber']).optional(),
});
const inputSequenceDelayOffsetInput = z.strictObject({
	days: z.number().min(0).optional(),
	hours: z.number().min(0).optional(),
	minutes: z.number().min(0).optional(),
});
const inputSequenceWaitUntilInput = z.strictObject({
	field: z.string().optional(),
	untilDateField: z.string().optional(),
	source: z.enum(['event', 'attribute']).optional(),
	untilDateSource: z.enum(['event', 'attribute']).optional(),
	offset: inputSequenceDelayOffsetInput.optional(),
	days: z.number().min(0).optional(),
	hours: z.number().min(0).optional(),
	minutes: z.number().min(0).optional(),
	direction: z.enum(['before', 'after']).optional(),
	untilOffsetDirection: z.enum(['before', 'after']).optional(),
	missingAction: z.enum(['continue', 'exit']).optional(),
	untilMissingAction: z.enum(['continue', 'exit']).optional(),
	pastAction: z.enum(['continue', 'skip', 'exit']).optional(),
	untilPastAction: z.enum(['continue', 'skip', 'exit']).optional(),
});
const inputSequenceWaitUntilWeekdayInput = z.strictObject({
	day: z.string().optional(),
	days: z.array(z.string()).optional(),
	startTime: z.string().optional(),
	untilStartTime: z.string().optional(),
	endTime: z.string().optional(),
	untilEndTime: z.string().optional(),
	timezone: z.string().optional(),
	untilTimezone: z.string().optional(),
	timezoneSource: z.enum(['fixed', 'subscriber']).optional(),
	untilTimezoneSource: z.enum(['fixed', 'subscriber']).optional(),
	minimumWait: z
		.strictObject({
			days: z.number().min(0).optional(),
			hours: z.number().min(0).optional(),
			minutes: z.number().min(0).optional(),
		})
		.optional(),
});
const inputSequenceWaitUntilKeyDateInput = z.strictObject({
	key: z.string().min(1).optional(),
	untilKeyDate: z.string().optional(),
	offset: inputSequenceDelayOffsetInput.optional(),
	days: z.number().min(0).optional(),
	hours: z.number().min(0).optional(),
	minutes: z.number().min(0).optional(),
	direction: z.enum(['before', 'after']).optional(),
	untilOffsetDirection: z.enum(['before', 'after']).optional(),
	pastAction: z.enum(['continue', 'skip', 'exit']).optional(),
	untilPastAction: z.enum(['continue', 'skip', 'exit']).optional(),
	missingAction: z.enum(['continue', 'exit']).optional(),
	untilMissingAction: z.enum(['continue', 'exit']).optional(),
});
const inputSequenceDiscountInput = z.strictObject({
	label: z.string().min(1).optional(),
	provider: z.enum(['stripe', 'shopify']).optional(),
	discountType: z.enum(['percent', 'amount']).optional(),
	percentOff: z.number().min(1).max(100).optional(),
	amountOff: z.number().min(1).optional(),
	currency: z.string().optional(),
	duration: z.enum(['once', 'forever', 'repeating']).optional(),
	durationInMonths: z.number().min(1).optional(),
	appliesToAllPlans: z.boolean().optional(),
	planIds: z.array(z.string()).optional(),
	codePrefix: z.string().optional(),
	maxRedemptions: z.number().min(1).optional(),
	lockToSubscriber: z.boolean().optional(),
	expiresAt: z.string().optional(),
	expiresInHours: z.number().min(1).optional(),
	name: z.string().min(1).optional(),
});
const inputSequenceStepInput = z.strictObject({
	type: z
		.enum([
			'email',
			'sms',
			'push',
			'create_discount',
			'discount',
			'update_subscriber',
		])
		.optional(),
	nodeType: z
		.enum([
			'action_email',
			'action_sms',
			'action_push',
			'action_create_discount',
			'action_update_attributes',
		])
		.optional(),
	config: inputSubscriberUpdateConfig.optional(),
	subject: z.string().optional(),
	previewText: z.string().optional(),
	text: z.string().min(1).optional(),
	imageUrls: z.array(z.string()).optional(),
	title: z.string().max(120).optional(),
	body: z.string().min(1).max(500).optional(),
	url: z
		.url({ protocol: /^https?$/ })
		.max(2048)
		.nullable()
		.optional(),
	imageUrl: z.string().max(2048).nullable().optional(),
	iconUrl: z.string().max(2048).nullable().optional(),
	platforms: z.array(z.enum(['web', 'ios', 'android'])).optional(),
	localizations: z.array(inputPushLocalization).max(60).optional(),
	ineligibleAction: z.enum(['skip', 'exit']).optional(),
	blocks: z.array(inputEmailBlock).optional(),
	html: z.string().optional(),
	isTransactional: z.boolean().optional(),
	senderProfileId: z.string().optional(),
	fromEmail: z.email().optional(),
	fromName: z.string().optional(),
	replyProfileId: z.string().optional(),
	replyTo: z.email().optional(),
	replyToName: z.string().optional(),
	ccEmails: z.array(z.email()).optional(),
	bccEmails: z.array(z.email()).optional(),
	attachments: z.array(inputUrlAttachment).optional(),
	delay: inputSequenceDelayInput.optional(),
	waitUntil: inputSequenceWaitUntilInput.optional(),
	waitUntilWeekday: inputSequenceWaitUntilWeekdayInput.optional(),
	waitUntilKeyDate: inputSequenceWaitUntilKeyDateInput.optional(),
	delayMs: z.number().optional(),
	name: z.string().min(1).optional(),
	discount: inputSequenceDiscountInput.optional(),
	label: z.string().min(1).optional(),
	provider: z.enum(['stripe', 'shopify']).optional(),
	discountType: z.enum(['percent', 'amount']).optional(),
	percentOff: z.number().min(1).max(100).optional(),
	amountOff: z.number().min(1).optional(),
	currency: z.string().optional(),
	duration: z.enum(['once', 'forever', 'repeating']).optional(),
	durationInMonths: z.number().min(1).optional(),
	appliesToAllPlans: z.boolean().optional(),
	planIds: z.array(z.string()).optional(),
	codePrefix: z.string().optional(),
	maxRedemptions: z.number().min(1).optional(),
	lockToSubscriber: z.boolean().optional(),
	expiresAt: z.string().optional(),
	expiresInHours: z.number().min(1).optional(),
});
const inputSequenceCreateRequest = z.strictObject({
	description: z.string().optional(),
	userCancellable: z.boolean().optional(),
	publicName: z.string().max(255).nullable().optional(),
	activeSubscribersOnly: z.boolean().optional(),
	sendToNotSubscribed: z.boolean().nullable().optional(),
	labels: z.array(z.string()).optional(),
	bccEmails: z.array(z.email()).max(10).nullable().optional(),
	fromEmail: z.email().optional(),
	fromName: z.string().optional(),
	senderProfileId: z.string().optional(),
	replyTo: z.email().optional(),
	replyToName: z.string().optional(),
	replyProfileId: z.string().optional(),
	name: z.string().min(1),
	trigger: inputSequenceTriggerType.optional(),
	listId: z.string().optional(),
	listIds: z.array(z.string()).min(1).max(25).optional(),
	listScope: z.enum(['any_contact', 'any_list']).optional(),
	tagName: z.string().optional(),
	additionalTriggers: inputSequenceAdditionalTriggers.optional(),
	tagNames: z.array(z.string()).min(1).max(25).optional(),
	segmentId: z.string().optional(),
	stopOnSegmentExit: z.boolean().optional(),
	fieldName: z.string().optional(),
	fieldOperator: z
		.enum([
			'any_change',
			'equals',
			'not_equals',
			'one_of',
			'contains',
			'not_contains',
			'greater_than',
			'less_than',
		])
		.optional(),
	fieldValue: z.string().optional(),
	fieldValues: z.array(z.string()).min(1).max(50).optional(),
	fieldFromValue: z.string().optional(),
	eventName: z.string().optional(),
	integrationSlug: z.string().optional(),
	integrationEventKey: z.string().optional(),
	customIntegration: z.record(z.string(), z.json()).optional(),
	propertyFilters: z
		.array(inputSequenceTriggerPropertyFilter)
		.max(10)
		.optional(),
	inactiveDays: z.number().min(1).optional(),
	inactivityBaseline: z
		.enum(['sequence_created_at', 'subscriber_created_at'])
		.optional(),
	minCount: z.number().min(1).optional(),
	timeWindowDays: z.number().min(1).optional(),
	enrollmentMode: inputSequenceEnrollmentMode.optional(),
	enrollmentFieldPath: z.string().optional(),
	sendingWindow: z.union([inputSequenceSendingWindow, z.null()]).optional(),
	frequencyCapEnabled: z.boolean().optional(),
	keyDates: z.union([inputSequenceKeyDates, z.null()]).optional(),
	emailCount: z.number().min(1).max(10).optional(),
	durationDays: z.number().min(1).optional(),
	emailStyle: z.enum(['visual', 'plain']).optional(),
	goal: z.string().optional(),
	stopCondition: inputSequenceStopCondition.optional(),
	steps: z.array(inputSequenceStepInput).optional(),
});
const outputSequencePosition = z.object({
	x: z.number().nullish(),
	y: z.number().nullish(),
});
const outputSequenceNode = z.object({
	id: z.string(),
	automationId: z.string().nullish(),
	nodeType: z.string().nullish(),
	config: z.record(z.string(), z.json()).nullish(),
	structuralStepNumber: z.number().nullish(),
	updatedAt: z.string().nullish(),
	updateHints: z
		.object({
			tool: z.string().nullish(),
			editableFields: z.array(z.string()).nullish(),
			managedFields: z.array(z.string()).nullish(),
			notes: z.array(z.string()).nullish(),
			expectedUpdatedAt: z.string().nullish(),
		})
		.nullish(),
	position: outputSequencePosition.nullish(),
});
const outputSequenceGraphEdgeInput = z.object({
	sourceNodeId: z.string(),
	targetNodeId: z.string(),
	condition: z.record(z.string(), z.json()).nullable().optional(),
});
const outputSequenceAbTestStepVariant = z.object({
	variantId: z.string().nullish(),
	variantLabel: z.string().nullish(),
	emailId: z.string().nullish(),
	subject: z.string().nullable().optional(),
	previewText: z.string().nullable().optional(),
	isWinner: z.boolean().nullish(),
	blockCount: z.number().nullish(),
	blocks: z.array(outputEmailBlock).nullish(),
});
const outputAbTestContentEditing = z.object({
	readTool: z.string(),
	writeTool: z.string(),
	requiredScopes: z.array(z.string()),
	note: z.string(),
});
const outputSequenceAbTestStepSummary = z.object({
	id: z.string().nullable(),
	name: z.string().nullable().optional(),
	status: z.string().nullable().optional(),
	testType: z.enum(['subject', 'content']).nullable().optional(),
	winnerCriteria: z.string().nullable().optional(),
	winnerThreshold: z.number().nullable().optional(),
	winningVariantId: z.string().nullable().optional(),
	variantCount: z.number().nullish(),
	variants: z.array(outputSequenceAbTestStepVariant).nullish(),
	contentEditing: outputAbTestContentEditing.nullish(),
});
const outputUrlAttachment = z.object({
	filename: z.string(),
	path: z.string(),
});
const outputSequenceDelayOffsetInput = z.object({
	days: z.number().min(0).nullish(),
	hours: z.number().min(0).nullish(),
	minutes: z.number().min(0).nullish(),
});
const outputSequenceWaitUntilInput = z.object({
	field: z.string().nullish(),
	untilDateField: z.string().nullish(),
	source: z.enum(['event', 'attribute']).nullish(),
	untilDateSource: z.enum(['event', 'attribute']).nullish(),
	offset: outputSequenceDelayOffsetInput.nullish(),
	days: z.number().min(0).nullish(),
	hours: z.number().min(0).nullish(),
	minutes: z.number().min(0).nullish(),
	direction: z.enum(['before', 'after']).nullish(),
	untilOffsetDirection: z.enum(['before', 'after']).nullish(),
	missingAction: z.enum(['continue', 'exit']).nullish(),
	untilMissingAction: z.enum(['continue', 'exit']).nullish(),
	pastAction: z.enum(['continue', 'skip', 'exit']).nullish(),
	untilPastAction: z.enum(['continue', 'skip', 'exit']).nullish(),
});
const outputSequenceWaitUntilWeekdayInput = z.object({
	day: z.string().nullish(),
	days: z.array(z.string()).nullish(),
	startTime: z.string().nullish(),
	untilStartTime: z.string().nullish(),
	endTime: z.string().nullish(),
	untilEndTime: z.string().nullish(),
	timezone: z.string().nullish(),
	untilTimezone: z.string().nullish(),
	timezoneSource: z.enum(['fixed', 'subscriber']).nullish(),
	untilTimezoneSource: z.enum(['fixed', 'subscriber']).nullish(),
	minimumWait: z
		.object({
			days: z.number().min(0).nullish(),
			hours: z.number().min(0).nullish(),
			minutes: z.number().min(0).nullish(),
		})
		.nullish(),
});
const outputSequenceWaitUntilKeyDateInput = z.object({
	key: z.string().nullish(),
	untilKeyDate: z.string().nullish(),
	offset: outputSequenceDelayOffsetInput.nullish(),
	days: z.number().min(0).nullish(),
	hours: z.number().min(0).nullish(),
	minutes: z.number().min(0).nullish(),
	direction: z.enum(['before', 'after']).nullish(),
	untilOffsetDirection: z.enum(['before', 'after']).nullish(),
	pastAction: z.enum(['continue', 'skip', 'exit']).nullish(),
	untilPastAction: z.enum(['continue', 'skip', 'exit']).nullish(),
	missingAction: z.enum(['continue', 'exit']).nullish(),
	untilMissingAction: z.enum(['continue', 'exit']).nullish(),
});
const outputSequenceEmail = z.object({
	nodeId: z.string().nullish(),
	nodeType: z.enum(['action_email', 'action_ab_test']).nullish(),
	abTest: z.union([outputSequenceAbTestStepSummary, z.null()]).nullish(),
	emailId: z.string().nullable().optional(),
	stepNumber: z.number().nullable().optional(),
	structuralStepNumber: z.number().nullable().optional(),
	name: z.string().nullable(),
	subject: z.string().nullable().optional(),
	previewText: z.string().nullable().optional(),
	isTransactional: z.boolean().nullish(),
	senderProfileId: z.string().nullable().optional(),
	replyProfileId: z.string().nullable().optional(),
	fromName: z.string().nullable().optional(),
	replyTo: z.string().nullable().optional(),
	ccEmails: z.array(z.string()).nullable().optional(),
	bccEmails: z.array(z.string()).nullable().optional(),
	attachments: z.array(outputUrlAttachment).nullish(),
	emailPreset: z.enum(['branded', 'minimal']).nullable().optional(),
	emailTheme: z.record(z.string(), z.json()).nullable().optional(),
	delayNodeId: z.string().nullable().optional(),
	delayMs: z.number().nullable().optional(),
	delayMode: z
		.enum(['duration', 'until_date', 'until_weekday', 'until_key_date'])
		.nullable()
		.optional(),
	waitUntil: z.union([outputSequenceWaitUntilInput, z.null()]).nullish(),
	waitUntilWeekday: z
		.union([outputSequenceWaitUntilWeekdayInput, z.null()])
		.nullish(),
	waitUntilKeyDate: z
		.union([outputSequenceWaitUntilKeyDateInput, z.null()])
		.nullish(),
	delayDisplay: z.string().nullable().optional(),
	delayDescription: z.string().nullable().optional(),
	blocks: z.array(outputEmailBlock).nullish(),
});
const outputSequenceDetails = z.object({
	id: z.string(),
	key: z.string().nullable().optional(),
	managedBy: z.enum(['dashboard', 'code']).nullish(),
	name: z.string().nullish(),
	publicName: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	userCancellable: z.boolean().nullish(),
	activeSubscribersOnly: z.boolean().nullish(),
	sendToNotSubscribed: z.boolean().nullish(),
	labels: z.array(z.string()).nullish(),
	labelIds: z.array(z.string()).nullish(),
	status: outputSequenceStatus.nullish(),
	enrollmentPaused: z.boolean().nullish(),
	effectiveStatus: outputSequenceEffectiveStatus.nullish(),
	acceptsNewEnrollments: z.boolean().nullish(),
	processesExistingEnrollments: z.boolean().nullish(),
	effectiveStatusSummary: z.string().nullish(),
	pauseReason: z.string().nullable().optional(),
	pauseSource: z.string().nullable().optional(),
	pausedByUserId: z.string().nullable().optional(),
	pausedByUser: z
		.object({
			id: z.string(),
			name: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullable()
		.optional(),
	pausedAt: z.string().nullable().optional(),
	trigger: z.string().nullable().optional(),
	triggerConfig: z.record(z.string(), z.json()).nullable().optional(),
	sendingWindow: z.union([outputSequenceSendingWindow, z.null()]).nullish(),
	frequencyCapEnabled: z.boolean().nullish(),
	keyDates: z.union([outputSequenceKeyDates, z.null()]).nullish(),
	audienceAutoEnroll: z
		.union([outputSequenceAudienceAutoEnroll, z.null()])
		.nullish(),
	recurringEnrollment: z
		.union([outputSequenceRecurringEnrollment, z.null()])
		.nullish(),
	bccEmails: z.array(z.string()).nullable().optional(),
	senderProfileId: z.string().nullable().optional(),
	fromName: z.string().nullable().optional(),
	fromEmail: z.string().nullable().optional(),
	replyProfileId: z.string().nullable().optional(),
	replyToName: z.string().nullable().optional(),
	replyToEmail: z.string().nullable().optional(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	nodes: z.array(outputSequenceNode).nullish(),
	edges: z.array(outputSequenceGraphEdgeInput).nullish(),
	graphRevision: z.string().nullish(),
	emails: z.array(outputSequenceEmail).nullish(),
	stopCondition: outputSequenceStopCondition.nullish(),
	enrichmentStatus: z.enum(['pending', 'in_progress', 'complete']).nullish(),
	emailCount: z.number().nullish(),
	abTestCount: z.number().nullish(),
	discountCount: z.number().nullish(),
	subscriberUpdateCount: z.number().nullish(),
	enrichedCount: z.number().nullish(),
});
const inputSequenceAudience = z.strictObject({
	type: z.enum(['all', 'lists', 'segment', 'filtered', 'rules']),
	listIds: z.array(z.string()).optional(),
	segmentId: z.string().optional(),
	filters: z.array(z.record(z.string(), z.json())).optional(),
	filterJoinOperator: z.enum(['and', 'or']).optional(),
	include: z.array(z.record(z.string(), z.json())).optional(),
	exclude: z.array(z.record(z.string(), z.json())).optional(),
	excludedSubscriberIds: z.array(z.string()).optional(),
	includedSubscriberIds: z.array(z.string()).optional(),
});
const inputSequenceAudienceAutoEnroll = z.strictObject({
	enabled: z.boolean().optional(),
	audience: inputSequenceAudience,
	startsAt: z.iso.datetime({ offset: true }).nullable().optional(),
});
const inputSequencePathStepConfig = z.strictObject({
	label: z.string().min(1).optional(),
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	status: z.enum(['active', 'unsubscribed', 'bounced']).optional(),
	customAttributeUpdates: z
		.array(
			z.strictObject({
				name: z.string().min(1),
				value: z.union([
					z.union([z.string().min(1), z.number(), z.boolean()]),
					z.null(),
				]),
				valueType: z.enum(['text', 'number', 'boolean']).optional(),
			}),
		)
		.optional(),
	tagId: z.string().optional(),
	tagName: z.string().optional(),
	listId: z.string().optional(),
	listName: z.string().optional(),
	eventName: z.string().optional(),
	timeoutDays: z.number().optional(),
	timeoutAction: z.enum(['continue', 'exit']).optional(),
	conditions: z
		.array(
			z.strictObject({
				conditionType: z.string(),
				tagName: z.string().optional(),
				tagId: z.string().optional(),
			}),
		)
		.max(20)
		.optional(),
	conditionLogic: z.enum(['all', 'any']).optional(),
	timeout: z
		.strictObject({
			value: z.int().min(1),
			unit: z.enum(['minutes', 'hours', 'days', 'weeks']),
		})
		.nullable()
		.optional(),
	conditionType: z
		.enum([
			'has_tag',
			'does_not_have_tag',
			'in_list',
			'in_segment',
			'in_sequence',
			'not_in_sequence',
			'completed_sequence',
			'not_completed_sequence',
			'event_received',
			'link_clicked',
			'field_equals',
			'field_not_equals',
			'field_contains',
			'field_greater_than',
			'field_less_than',
			'field_exists',
			'field_not_exists',
			'field_one_of',
			'has_phone',
			'sms_subscribed',
			'has_push_device',
		])
		.optional(),
	segmentId: z.string().optional(),
	segmentName: z.string().optional(),
	automationId: z.string().optional(),
	automationName: z.string().optional(),
	linkUrl: z.string().optional(),
	activityScope: z.enum(['ever', 'this_sequence', 'previous_email']).optional(),
	fieldName: z.string().optional(),
	fieldValue: z.string().optional(),
	url: z.url({ protocol: /^https?$/ }).optional(),
	method: z.enum(['POST', 'GET', 'PUT', 'PATCH', 'DELETE']).optional(),
	headers: z.record(z.string(), z.string()).optional(),
	body: z.string().min(1).optional(),
	resultKey: z.string().optional(),
	onError: z.enum(['continue', 'exit', 'fail']).optional(),
	prompt: z.string().optional(),
	outputFields: z
		.array(
			z.strictObject({
				key: z.string().min(1),
				description: z.string().optional(),
				maxLength: z.int().min(1).max(4000).optional(),
				fallback: z.string().optional(),
			}),
		)
		.optional(),
	includeTags: z.boolean().optional(),
	includeEventProperties: z.boolean().optional(),
	includeRecentEvents: z.boolean().optional(),
	recentEventLimit: z.int().min(1).max(50).optional(),
	includeAttributes: z.array(z.string()).optional(),
	delayDays: z.number().optional(),
	delayHours: z.number().optional(),
	delayMinutes: z.number().optional(),
});
const inputSequenceBranchPathStepInput = z.strictObject({
	type: z
		.enum([
			'email',
			'sms',
			'push',
			'delay',
			'create_discount',
			'discount',
			'update_subscriber',
			'condition',
			'wait_until',
			'webhook',
			'ai',
		])
		.optional(),
	nodeType: z
		.enum([
			'logic_delay',
			'action_email',
			'action_sms',
			'action_push',
			'action_create_discount',
			'action_add_tag',
			'action_remove_tag',
			'action_add_to_list',
			'action_remove_from_list',
			'action_update_attributes',
			'logic_wait_for_event',
			'logic_wait_until',
			'logic_condition',
			'action_webhook',
			'action_ai',
		])
		.optional(),
	config: inputSequencePathStepConfig.optional(),
	subject: z.string().optional(),
	previewText: z.string().nullable().optional(),
	text: z.string().min(1).optional(),
	imageUrls: z.array(z.string()).optional(),
	title: z.string().max(120).optional(),
	body: z.string().min(1).max(500).optional(),
	url: z
		.url({ protocol: /^https?$/ })
		.max(2048)
		.nullable()
		.optional(),
	imageUrl: z.string().max(2048).nullable().optional(),
	iconUrl: z.string().max(2048).nullable().optional(),
	platforms: z.array(z.enum(['web', 'ios', 'android'])).optional(),
	localizations: z.array(inputPushLocalization).max(60).optional(),
	ineligibleAction: z.enum(['skip', 'exit']).optional(),
	label: z.string().min(1).optional(),
	blocks: z.array(inputEmailBlock).optional(),
	html: z.string().optional(),
	delay: inputSequenceDelayInput.optional(),
	waitUntil: inputSequenceWaitUntilInput.optional(),
	waitUntilWeekday: inputSequenceWaitUntilWeekdayInput.optional(),
	waitUntilKeyDate: inputSequenceWaitUntilKeyDateInput.optional(),
	delayMs: z.number().optional(),
	name: z.string().min(1).optional(),
	senderProfileId: z.string().optional(),
	fromEmail: z.email().optional(),
	fromName: z.string().optional(),
	replyProfileId: z.string().optional(),
	replyTo: z.email().optional(),
	replyToName: z.string().optional(),
	discount: z.record(z.string(), z.json()).optional(),
});
const inputSequenceBranchConditionInput = z.strictObject({
	id: z.string().min(1).optional(),
	label: z.string().min(1).optional(),
	conditionType: z
		.enum([
			'has_tag',
			'does_not_have_tag',
			'in_list',
			'in_segment',
			'in_sequence',
			'not_in_sequence',
			'completed_sequence',
			'not_completed_sequence',
			'event_received',
			'link_clicked',
			'field_equals',
			'field_not_equals',
			'field_contains',
			'field_greater_than',
			'field_less_than',
			'field_exists',
			'field_not_exists',
			'field_one_of',
			'has_phone',
			'sms_subscribed',
			'has_push_device',
		])
		.optional(),
	tagId: z.string().optional(),
	tagName: z.string().optional(),
	listId: z.string().optional(),
	segmentId: z.string().optional(),
	segmentName: z.string().optional(),
	automationId: z.string().optional(),
	automationName: z.string().optional(),
	eventName: z.string().optional(),
	linkUrl: z.string().optional(),
	activityScope: z.enum(['ever', 'this_sequence', 'previous_email']).optional(),
	fieldName: z.string().optional(),
	fieldValue: z.string().optional(),
	targetNodeId: z.string().optional(),
	steps: z.array(inputSequenceBranchPathStepInput).optional(),
});
const inputSequenceBranchInput = z.strictObject({
	afterNodeId: z.string(),
	label: z.string().min(1).optional(),
	splitMode: z.enum(['condition', 'random']).optional(),
	randomPercentages: z.array(z.number()).optional(),
	branches: z.array(inputSequenceBranchConditionInput),
	elseSteps: z.array(inputSequenceBranchPathStepInput).optional(),
	elseTargetNodeId: z.string().optional(),
	allowEmptyPaths: z.boolean().optional(),
});
const inputSequenceLinearStepInsertionInput = z.strictObject({
	afterNodeId: z.string().optional(),
	steps: z.array(inputSequenceBranchPathStepInput),
});
const inputSequenceGraphEdgeInput = z.strictObject({
	sourceNodeId: z.string(),
	targetNodeId: z.string(),
	condition: z.record(z.string(), z.json()).nullable().optional(),
});
const inputSequenceGraphEditInput = z.strictObject({
	action: z.enum([
		'move_node',
		'delete_node',
		'duplicate_node',
		'replace_edges',
	]),
	expectedRevision: z.string(),
	nodeId: z.string().optional(),
	afterNodeId: z.string().optional(),
	beforeNodeId: z.string().optional(),
	edges: z.array(inputSequenceGraphEdgeInput).optional(),
});
const inputEmailThemePatch = z
	.strictObject({
		presetId: z.enum(['default', 'soft', 'editorial', 'bold']).optional(),
		buttonStyle: z.enum(['solid', 'outline']).optional(),
		colors: z
			.strictObject({
				primary: z.string().optional(),
				background: z.string().optional(),
				content: z.string().optional(),
				surface: z.string().optional(),
				text: z.string().min(1).optional(),
				mutedText: z.string().optional(),
				heading: z.string().optional(),
				border: z.string().optional(),
				link: z.string().optional(),
				buttonText: z.string().optional(),
			})
			.optional(),
		typography: z
			.strictObject({
				baseFontSize: z.number().optional(),
				leadFontSize: z.number().optional(),
				baseLineHeight: z.number().optional(),
				heading1Size: z.number().optional(),
				heading2Size: z.number().optional(),
				heading3Size: z.number().optional(),
				buttonFontSize: z.number().optional(),
				buttonFontWeight: z.number().optional(),
				headingFontWeight: z.number().optional(),
				headingFontFamily: z.string().optional(),
				headingLetterSpacing: z.number().optional(),
				footerFontFamily: z.string().nullable().optional(),
				footerFontSize: z.number().nullable().optional(),
				footerLineHeight: z.number().nullable().optional(),
			})
			.optional(),
		layout: z
			.strictObject({
				contentWidth: z.number().optional(),
				contentAlign: z.enum(['center', 'left']).optional(),
				contentWidthMode: z.enum(['fixed', 'fluid']).optional(),
				containerPaddingX: z.number().optional(),
				containerPaddingY: z.number().optional(),
				blockSpacing: z.number().optional(),
				blockSpacingMode: z.enum(['auto', 'manual']).optional(),
				baseRadius: z.number().optional(),
				buttonRadius: z.number().optional(),
				sectionPadding: z.number().optional(),
				buttonPaddingX: z.number().optional(),
				buttonPaddingY: z.number().optional(),
				borderedBlockPadding: z.number().optional(),
			})
			.optional(),
		chromePack: z
			.enum(['product', 'editorial', 'poster', 'storefront'])
			.nullable()
			.optional(),
		radiiFromBrand: z
			.strictObject({ base: z.boolean(), button: z.boolean() })
			.nullable()
			.optional(),
		headingFontFromBrand: z.boolean().nullable().optional(),
		signature: z.record(z.string(), z.json()).nullable().optional(),
	})
	.nullable();
const inputSequenceNodeUpdateInput = z.strictObject({
	nodeId: z.string(),
	changes: z.strictObject({
		emailPreset: z.enum(['branded', 'minimal']).optional(),
		emailTheme: inputEmailThemePatch.optional(),
	}),
	expectedUpdatedAt: z.iso.datetime({ offset: true }).optional(),
});
const inputSequenceEmailUpdateInput = z.strictObject({
	emailId: z.string().optional(),
	nodeId: z.string().optional(),
	name: z.string().min(1).optional(),
	subject: z.string().optional(),
	previewText: z.string().nullable().optional(),
	isTransactional: z.boolean().optional(),
	ccEmails: z.array(z.email()).optional(),
	bccEmails: z.array(z.email()).optional(),
	attachments: z.array(inputUrlAttachment).optional(),
	emailPreset: z.enum(['branded', 'minimal']).optional(),
	emailTheme: inputEmailThemePatch.optional(),
	blocks: z.array(inputEmailBlock).optional(),
	html: z.string().optional(),
	htmlContent: z.string().optional(),
	senderProfileId: z.string().optional(),
	fromEmail: z.email().optional(),
	fromName: z.string().optional(),
	replyProfileId: z.string().optional(),
	replyTo: z.email().optional(),
	replyToName: z.string().optional(),
});
const inputSequenceSmsStepUpdateInput = z.strictObject({
	nodeId: z.string(),
	text: z.string().min(1).optional(),
	blocks: z.array(z.record(z.string(), z.json())).optional(),
	imageUrls: z.array(z.string()).optional(),
	label: z.string().min(1).optional(),
	ineligibleAction: z.enum(['skip', 'exit']).optional(),
});
const inputSequenceSubscriberUpdateStepUpdateInput = z.strictObject({
	nodeId: z.string(),
	config: inputSubscriberUpdateConfig,
});
const inputSequenceUpdateRequest = z
	.strictObject({
		description: z.string().optional(),
		userCancellable: z.boolean().optional(),
		publicName: z.string().max(255).nullable().optional(),
		activeSubscribersOnly: z.boolean().optional(),
		sendToNotSubscribed: z.boolean().nullable().optional(),
		labels: z.array(z.string()).optional(),
		fromEmail: z.email().optional(),
		fromName: z.string().optional(),
		senderProfileId: z.string().optional(),
		replyTo: z.email().optional(),
		replyToName: z.string().optional(),
		replyProfileId: z.string().optional(),
		name: z.string().min(1).optional(),
		trigger: inputSequenceTriggerType.optional(),
		listId: z.string().optional(),
		listIds: z.array(z.string()).min(1).max(25).optional(),
		listScope: z.enum(['any_contact', 'any_list']).optional(),
		tagName: z.string().optional(),
		additionalTriggers: inputSequenceAdditionalTriggers.optional(),
		tagNames: z.array(z.string()).min(1).max(25).optional(),
		segmentId: z.string().optional(),
		stopOnSegmentExit: z.boolean().optional(),
		fieldName: z.string().optional(),
		fieldOperator: z
			.enum([
				'any_change',
				'equals',
				'not_equals',
				'one_of',
				'contains',
				'not_contains',
				'greater_than',
				'less_than',
			])
			.optional(),
		fieldValue: z.string().optional(),
		fieldValues: z.array(z.string()).min(1).max(50).optional(),
		fieldFromValue: z.string().optional(),
		eventName: z.string().optional(),
		propertyFilters: z
			.array(inputSequenceTriggerPropertyFilter)
			.max(10)
			.optional(),
		integrationSlug: z.string().optional(),
		integrationEventKey: z.string().optional(),
		customIntegration: z.record(z.string(), z.json()).optional(),
		inactiveDays: z.number().min(1).optional(),
		inactivityBaseline: z
			.enum(['sequence_created_at', 'subscriber_created_at'])
			.optional(),
		minCount: z.number().min(1).optional(),
		timeWindowDays: z.number().min(1).optional(),
		enrollmentPaused: z.boolean().optional(),
		confirmStructuralChange: z.boolean().optional(),
		confirmLiveChange: z.boolean().optional(),
		enrollmentMode: inputSequenceEnrollmentMode.optional(),
		enrollmentFieldPath: z.string().nullable().optional(),
		sendingWindow: z.union([inputSequenceSendingWindow, z.null()]).optional(),
		frequencyCapEnabled: z.boolean().optional(),
		keyDates: z.union([inputSequenceKeyDates, z.null()]).optional(),
		audienceAutoEnroll: z
			.union([inputSequenceAudienceAutoEnroll, z.null()])
			.optional(),
		bccEmails: z.array(z.string()).nullable().optional(),
		stopCondition: inputSequenceStopCondition.optional(),
		branch: inputSequenceBranchInput.optional(),
		insertSteps: inputSequenceLinearStepInsertionInput.optional(),
		graphEdit: inputSequenceGraphEditInput.optional(),
		nodeUpdates: z.array(inputSequenceNodeUpdateInput).min(1).optional(),
		emails: z.array(inputSequenceEmailUpdateInput).optional(),
		steps: z.array(inputSequenceEmailUpdateInput).optional(),
		smsSteps: z.array(inputSequenceSmsStepUpdateInput).optional(),
		subscriberUpdateSteps: z
			.array(inputSequenceSubscriberUpdateStepUpdateInput)
			.optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputSequenceActionResponse = z.object({
	success: z.boolean(),
	message: z.string().nullish(),
	sequenceId: z.string().nullish(),
	status: outputSequenceStatus.nullish(),
	enrollmentPaused: z.boolean().nullish(),
	effectiveStatus: outputSequenceEffectiveStatus.nullish(),
	acceptsNewEnrollments: z.boolean().nullish(),
	processesExistingEnrollments: z.boolean().nullish(),
	effectiveStatusSummary: z.string().nullish(),
	warnings: z.array(z.string()).nullish(),
});
const outputSequenceSummary = z.object({
	id: z.string(),
	key: z.string().nullable().optional(),
	managedBy: z.enum(['dashboard', 'code']).nullish(),
	name: z.string().nullish(),
	publicName: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	userCancellable: z.boolean().nullish(),
	activeSubscribersOnly: z.boolean().nullish(),
	sendToNotSubscribed: z.boolean().nullish(),
	labels: z.array(z.string()).nullish(),
	labelIds: z.array(z.string()).nullish(),
	status: outputSequenceStatus.nullish(),
	enrollmentPaused: z.boolean().nullish(),
	effectiveStatus: outputSequenceEffectiveStatus.nullish(),
	acceptsNewEnrollments: z.boolean().nullish(),
	processesExistingEnrollments: z.boolean().nullish(),
	effectiveStatusSummary: z.string().nullish(),
	pauseReason: z.string().nullable().optional(),
	pauseSource: z.string().nullable().optional(),
	pausedByUserId: z.string().nullable().optional(),
	pausedByUser: z
		.object({
			id: z.string(),
			name: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullable()
		.optional(),
	pausedAt: z.string().nullable().optional(),
	trigger: z.string().nullable().optional(),
	triggerConfig: z.record(z.string(), z.json()).nullable().optional(),
	sendingWindow: z.union([outputSequenceSendingWindow, z.null()]).nullish(),
	frequencyCapEnabled: z.boolean().nullish(),
	keyDates: z.union([outputSequenceKeyDates, z.null()]).nullish(),
	audienceAutoEnroll: z
		.union([outputSequenceAudienceAutoEnroll, z.null()])
		.nullish(),
	recurringEnrollment: z
		.union([outputSequenceRecurringEnrollment, z.null()])
		.nullish(),
	bccEmails: z.array(z.string()).nullable().optional(),
	senderProfileId: z.string().nullable().optional(),
	fromName: z.string().nullable().optional(),
	fromEmail: z.string().nullable().optional(),
	replyProfileId: z.string().nullable().optional(),
	replyToName: z.string().nullable().optional(),
	replyToEmail: z.string().nullable().optional(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outputSequenceEnrollmentEntryContext = z.object({
	triggerType: z.string().nullable().optional(),
	eventId: z.string().nullable().optional(),
	eventName: z.string().nullable().optional(),
	hasEventProperties: z.boolean().nullish(),
	eventPropertyKeys: z.array(z.string()).nullish(),
	hasFieldSnapshots: z.boolean().nullish(),
	fieldSnapshotKeys: z.array(z.string()).nullish(),
});
const outputSequenceEnrollmentBranchDecision = z.object({
	nodeId: z.string().nullish(),
	decidedAt: z.string().nullish(),
	splitMode: z.enum(['condition', 'random']).nullish(),
	selectedPath: z.enum(['matched', 'else']).nullish(),
	matchedBranchId: z.string().nullable().optional(),
	matchedBranchIndex: z.int().nullish(),
	routedEdgeBranchId: z.string().nullable().optional(),
	evaluations: z
		.array(
			z.object({
				branchId: z.string().nullable().optional(),
				branchIndex: z.int().nullish(),
				conditionType: z.string().nullable().optional(),
				fieldName: z.string().nullable().optional(),
				outcome: z.enum(['pass', 'fail', 'skip']).nullish(),
				compared: z
					.object({
						present: z.boolean().nullish(),
						summary: z
							.enum(['missing', 'empty', 'nonempty', 'equals_expected'])
							.nullish(),
						kind: z
							.enum(['string', 'number', 'boolean', 'object', 'array', 'null'])
							.nullable()
							.optional(),
					})
					.nullable()
					.optional(),
				reason: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSequenceEnrollmentListResponse = z.object({
	success: z.boolean(),
	sequenceId: z.string().nullish(),
	sequenceName: z.string().nullish(),
	statuses: z.array(z.string()).nullish(),
	stopCondition: outputSequenceStopCondition.nullish(),
	stopConditionMatchEvaluatedCount: z.int().nullish(),
	enrollments: z
		.array(
			z.object({
				enrollmentId: z.string().nullish(),
				sequenceId: z.string().nullish(),
				subscriberId: z.string().nullish(),
				email: z.string().nullable().optional(),
				firstName: z.string().nullable().optional(),
				lastName: z.string().nullable().optional(),
				subscriberStatus: z.string().nullable().optional(),
				status: z.enum([
					'active',
					'waiting',
					'paused',
					'completed',
					'failed',
					'cancelled',
				]),
				currentNodeId: z.string().nullish(),
				currentNodeType: z.string().nullish(),
				currentNodeLabel: z.string().nullish(),
				currentNodeMissing: z.boolean().nullish(),
				enrollmentKey: z.string().nullish(),
				enrollmentStartedAt: z.string().nullish(),
				waitUntil: z.string().nullable().optional(),
				lastUpdatedAt: z.string().nullish(),
				failedReason: z.string().nullable().optional(),
				movedFromNodeId: z.string().nullable().optional(),
				movedAt: z.string().nullable().optional(),
				moveReason: z.string().nullable().optional(),
				pausedAt: z.string().nullable().optional(),
				pauseReason: z.string().nullable().optional(),
				stopConditionMatches: z.boolean().nullable().optional(),
				stopConditionMatchReason: z.string().nullable().optional(),
				enteredVia: z
					.object({
						kind: z
							.enum([
								'list',
								'tag',
								'segment',
								'field',
								'event',
								'inactivity',
								'frequency',
								'manual',
								'test_run',
								'unknown',
							])
							.nullish(),
						value: z.string().nullable().optional(),
						name: z.string().nullable(),
						description: z.string().nullish(),
					})
					.nullish(),
				entryContext: outputSequenceEnrollmentEntryContext.nullish(),
				branchDecisions: z
					.array(outputSequenceEnrollmentBranchDecision)
					.nullish(),
				branchDecisionCount: z.int().min(0).nullish(),
				branchDecisionsTruncated: z.boolean().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.object({
			limit: z.number().nullish(),
			offset: z.number().nullish(),
			count: z.number(),
			total: z.number().nullish(),
			hasMore: z.boolean().nullish(),
		})
		.nullish(),
});
const outputitems = z.object({
	enrollmentId: z.string().nullish(),
	sequenceId: z.string().nullish(),
	subscriberId: z.string().nullish(),
	email: z.string().nullable().optional(),
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	subscriberStatus: z.string().nullable().optional(),
	status: z.enum([
		'active',
		'waiting',
		'paused',
		'completed',
		'failed',
		'cancelled',
	]),
	currentNodeId: z.string().nullish(),
	currentNodeType: z.string().nullish(),
	currentNodeLabel: z.string().nullish(),
	currentNodeMissing: z.boolean().nullish(),
	enrollmentKey: z.string().nullish(),
	enrollmentStartedAt: z.string().nullish(),
	waitUntil: z.string().nullable().optional(),
	lastUpdatedAt: z.string().nullish(),
	failedReason: z.string().nullable().optional(),
	movedFromNodeId: z.string().nullable().optional(),
	movedAt: z.string().nullable().optional(),
	moveReason: z.string().nullable().optional(),
	pausedAt: z.string().nullable().optional(),
	pauseReason: z.string().nullable().optional(),
	stopConditionMatches: z.boolean().nullable().optional(),
	stopConditionMatchReason: z.string().nullable().optional(),
	enteredVia: z
		.object({
			kind: z
				.enum([
					'list',
					'tag',
					'segment',
					'field',
					'event',
					'inactivity',
					'frequency',
					'manual',
					'test_run',
					'unknown',
				])
				.nullish(),
			value: z.string().nullable().optional(),
			name: z.string().nullable(),
			description: z.string().nullish(),
		})
		.nullish(),
	entryContext: outputSequenceEnrollmentEntryContext.nullish(),
	branchDecisions: z.array(outputSequenceEnrollmentBranchDecision).nullish(),
	branchDecisionCount: z.int().min(0).nullish(),
	branchDecisionsTruncated: z.boolean().nullish(),
});
const outputSequenceEnrollmentGetResponse = z.object({
	success: z.boolean(),
	sequenceId: z.string().nullish(),
	sequenceName: z.string().nullish(),
	stopCondition: outputSequenceStopCondition.nullish(),
	enrollment: outputitems.nullish(),
	nodeHistory: z
		.array(
			z.object({
				nodeId: z.string().nullish(),
				nodeType: z.string().nullish(),
				nodeLabel: z.string().nullish(),
				eventType: z.string().nullish(),
				eventTime: z.string().nullish(),
				branchDecision: z
					.union([outputSequenceEnrollmentBranchDecision, z.null()])
					.nullish(),
			}),
		)
		.nullish(),
	nodeHistoryTruncated: z.boolean().nullish(),
	nodeHistoryLimit: z.int().min(1).nullish(),
	historySource: z
		.enum(['node_events', 'token_context', 'both', 'none'])
		.nullish(),
});
const outputSequenceEnrollmentCancelResponse = z.object({
	success: z.boolean(),
	sequenceId: z.string().nullish(),
	dryRun: z.boolean().nullish(),
	target: z.record(z.string(), z.json()).nullish(),
	matchedCount: z.number().nullish(),
	cancelledCount: z.number().nullish(),
	remainingCount: z.number().nullish(),
	enrollments: z
		.array(
			z.object({
				tokenId: z.string().nullish(),
				subscriberId: z.string().nullish(),
				subscriberEmail: z.string().nullable().optional(),
				status: z.string(),
				enrollmentKey: z.string().nullish(),
			}),
		)
		.nullish(),
	hasMore: z.boolean().nullish(),
	message: z.string().nullish(),
});
const inputSequenceEnrollmentCancelRequest = z
	.strictObject({
		cancelAll: z.boolean().optional(),
		subscriberId: z.string().optional(),
		subscriberIds: z.array(z.string()).optional(),
		fieldPath: z.string().optional(),
		fieldValues: z.array(z.string()).optional(),
		dryRun: z.boolean().optional(),
		reason: z.string().optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputSequenceEnrollmentMoveResponse = z.object({
	success: z.boolean(),
	sequenceId: z.string().nullish(),
	dryRun: z.boolean().nullish(),
	fromNodeId: z.string().nullish(),
	targetNodeId: z.string().nullish(),
	sort: z.string().nullish(),
	requestedLimit: z.number().nullish(),
	effectiveLimit: z.number().nullish(),
	matchedCount: z.number().nullish(),
	movedCount: z.number().nullish(),
	remainingCount: z.number().nullish(),
	skippedCount: z.number().nullish(),
	dailyLimit: z.number().nullable().optional(),
	movedInWindow: z.number().nullish(),
	dailyRemaining: z.number().nullable().optional(),
	enqueuedCount: z.number().nullish(),
	enqueueErrors: z
		.array(
			z.object({ tokenId: z.string().nullish(), error: z.string().nullish() }),
		)
		.nullish(),
	tagResult: z.record(z.string(), z.json()).nullable().optional(),
	enrollments: z
		.array(
			z.object({
				tokenId: z.string().nullish(),
				subscriberId: z.string().nullish(),
				subscriberEmail: z.string().nullable().optional(),
				status: z.string(),
				enrollmentKey: z.string().nullish(),
			}),
		)
		.nullish(),
	hasMore: z.boolean().nullish(),
	message: z.string().nullish(),
});
const inputSequenceEnrollmentMoveRequest = z.strictObject({
	fromNodeId: z.string(),
	targetNodeId: z.string().optional(),
	limit: z.number().min(1).optional(),
	sort: z
		.enum([
			'wait_until_asc',
			'wait_until_desc',
			'enrolled_at_asc',
			'enrolled_at_desc',
		])
		.optional(),
	subscriberIds: z.array(z.string()).optional(),
	dailyLimit: z.number().optional(),
	tags: z.array(z.string()).optional(),
	reason: z.string().optional(),
	dryRun: z.boolean().optional(),
});
const outputSequenceEnrollmentPauseItem = z.object({
	enrollmentId: z.string(),
	subscriberId: z.string(),
	subscriberEmail: z.string().nullable(),
	currentNodeId: z.string(),
	status: z.enum(['active', 'waiting', 'paused']),
	waitUntil: z.string().nullable(),
	pausedAt: z.string().nullable(),
	outcome: z.enum([
		'paused',
		'already_paused',
		'in_progress',
		'resumed',
		'not_paused',
	]),
});
const outputSequenceEnrollmentPauseResponse = z.object({
	success: z.boolean(),
	sequenceId: z.string(),
	enrollments: z.array(outputSequenceEnrollmentPauseItem),
	notEnrolled: z.array(
		z.object({
			subscriberId: z.string().nullish(),
			email: z.string().nullable().optional(),
		}),
	),
	notFound: z.object({
		subscriberIds: z.array(z.string()).nullish(),
		emails: z.array(z.string()).nullish(),
	}),
	message: z.string(),
	pausedCount: z.int(),
	alreadyPausedCount: z.int(),
	inProgressCount: z.int(),
});
const inputSequenceEnrollmentPauseRequest = z
	.strictObject({
		subscriberIds: z.array(z.string()).optional(),
		emails: z.array(z.string()).optional(),
		reason: z.string().optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputSequenceEnrollmentResumeResponse = z.object({
	success: z.boolean(),
	sequenceId: z.string(),
	enrollments: z.array(outputSequenceEnrollmentPauseItem),
	notEnrolled: z.array(
		z.object({
			subscriberId: z.string().nullish(),
			email: z.string().nullable().optional(),
		}),
	),
	notFound: z.object({
		subscriberIds: z.array(z.string()).nullish(),
		emails: z.array(z.string()).nullish(),
	}),
	message: z.string(),
	resumedCount: z.int(),
	notPausedCount: z.int(),
	sequenceRunning: z.boolean(),
	enqueuedCount: z.int(),
	enqueueErrors: z.array(
		z.object({
			enrollmentId: z.string().nullish(),
			error: z.string().nullish(),
		}),
	),
});
const inputSequenceEnrollmentResumeRequest = z
	.strictObject({
		subscriberIds: z.array(z.string()).optional(),
		emails: z.array(z.string()).optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputSequenceAudienceEnrollment = z.object({
	id: z.string(),
	sequenceId: z.string().nullish(),
	status: z
		.enum(['queued', 'running', 'completed', 'cancelled', 'failed'])
		.nullish(),
	audience: outputSequenceAudience.nullish(),
	includedSubscriberCount: z.int().nullish(),
	data: z.record(z.string(), z.json()).nullable().optional(),
	targetNodeId: z.string().nullable().optional(),
	estimatedCount: z.int().nullish(),
	processedCount: z.int().nullish(),
	enrolledCount: z.int().nullish(),
	skippedCount: z.int().nullish(),
	source: z.string().nullish(),
	error: z.string().nullable().optional(),
	createdAt: z.string().nullish(),
	scheduledFor: z.string().nullable().optional(),
	spreadOverHours: z.int().min(1).max(168).nullable().optional(),
	nextBatchAt: z.string().nullable().optional(),
	startedAt: z.string().nullable().optional(),
	completedAt: z.string().nullable().optional(),
	cancelRequestedAt: z.string().nullable().optional(),
});
const outputEngagementStats = z.object({
	sent: z.int().nullish(),
	delivered: z.int().nullish(),
	bounced: z.int().nullish(),
	opened: z.int().nullish(),
	clicked: z.int().nullish(),
	replies: z.int().nullish(),
	unsubscribed: z.int().nullish(),
	deliveryRate: z.number().nullish(),
	bounceRate: z.number().nullish(),
	rateDenominator: z.int().nullish(),
	rateDenominatorBasis: z.enum(['delivered', 'sent', 'none']).nullish(),
	openRate: z.number().nullish(),
	clickRate: z.number().nullish(),
	replyRate: z.number().nullish(),
	unsubscribeRate: z.number().nullish(),
	conversions: z.int().nullish(),
	revenueCents: z.int().nullish(),
});
const outputSequenceEnrollmentCounts = z.object({
	active: z.int(),
	waiting: z.int(),
	total: z.int(),
	byCurrentNode: z.array(
		z.object({
			currentNodeId: z.string(),
			currentNodeType: z.string().nullish(),
			currentNodeLabel: z.string().nullish(),
			currentNodeMissing: z.boolean(),
			active: z.int(),
			waiting: z.int(),
			total: z.int(),
		}),
	),
});
const outputSequencePausedEnrollmentCounts = z.object({
	total: z.int(),
	byCurrentNode: z.array(
		z.object({
			currentNodeId: z.string(),
			currentNodeMissing: z.boolean(),
			count: z.int(),
		}),
	),
});
const outputPollResultsSummary = z.object({
	blockId: z.string().nullish(),
	variant: z.enum(['options', 'nps']).nullish(),
	allowMultiple: z.boolean().nullish(),
	question: z.string().nullish(),
	attributeKey: z.string().nullish(),
	totalResponses: z.int().nullish(),
	answers: z
		.array(
			z.object({
				answer: z.string().nullish(),
				value: z.string().nullish(),
				responses: z.int().nullish(),
				percentage: z.number().nullish(),
			}),
		)
		.nullish(),
	nps: z
		.object({
			score: z.int().nullish(),
			average: z.number().nullish(),
			promoters: z.int().nullish(),
			passives: z.int().nullish(),
			detractors: z.int().nullish(),
		})
		.nullish(),
});
const outputRecommendationMetrics = z.object({
	impressions: z.int().nullish(),
	recipients: z.int().nullish(),
	clicks: z.int().nullish(),
	clickers: z.int().nullish(),
	orders: z.int().nullish(),
	revenueCents: z.int().nullish(),
	revenueByCurrency: z
		.array(
			z.object({
				currency: z.string().nullish(),
				revenueCents: z.int().nullish(),
			}),
		)
		.nullish(),
	topProducts: z
		.array(
			z.object({
				provider: z.string().nullish(),
				providerProductId: z.string().nullish(),
				impressions: z.int().nullish(),
				clicks: z.int().nullish(),
			}),
		)
		.nullish(),
});
const outputTemplateSummary = z.object({
	id: z.string(),
	name: z.string().nullish(),
	subject: z.string().nullish(),
	previewText: z.string().nullable().optional(),
	emailPreset: outputEmailPreset.nullish(),
	labels: z.array(z.string()).nullish(),
	isTemplate: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	localizations: z.array(z.record(z.string(), z.json())).nullish(),
});
const outputTemplateAbTestVariantReference = z.object({
	variantId: z.string(),
	variantLabel: z.string(),
});
const outputTemplateAbTestReference = z.object({
	abTestId: z.string(),
	variants: z.array(outputTemplateAbTestVariantReference),
	contentEditing: outputAbTestContentEditing,
});
const outputTemplateDetail = z.object({
	id: z.string(),
	name: z.string().nullish(),
	subject: z.string().nullish(),
	previewText: z.string().nullable().optional(),
	emailPreset: outputEmailPreset.nullish(),
	labels: z.array(z.string()).nullish(),
	isTemplate: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	localizations: z.array(z.record(z.string(), z.json())).nullish(),
	companyId: z.string().nullish(),
	blocks: z.array(outputEmailBlock).nullish(),
	fontFamily: z.string().nullable().optional(),
	emailTheme: z.record(z.string(), z.json()).nullable().optional(),
	shareUrl: z.string().nullable().optional(),
	emailLocalizationConfig: z.record(z.string(), z.json()).nullish(),
	abTests: z.array(outputTemplateAbTestReference).nullish(),
});
const outputSequenceTemplateSummary = z.object({
	id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	category: z.string().nullable().optional(),
	targetAudience: z.enum(['Leads', 'Users', 'Customers', 'Churned']).nullish(),
	websiteTypes: z
		.array(
			z.enum([
				'saas',
				'content',
				'ecommerce',
				'offline',
				'mobile_app',
				'other',
			]),
		)
		.nullable()
		.optional(),
	trigger: z
		.object({
			type: z
				.enum([
					'contact_added',
					'tag_added',
					'event_received',
					'inactivity',
					'manual',
				])
				.nullish(),
			eventName: z.string().nullish(),
			tagName: z.string().nullish(),
			inactiveDays: z.int().nullish(),
			description: z.string().nullish(),
		})
		.nullish(),
	continueCondition: z.record(z.string(), z.json()).nullable().optional(),
	channels: z.array(z.enum(['push', 'in_app', 'email'])).nullish(),
	channelStrategy: z.enum(['push_first_email_fallback']).nullable().optional(),
	quietHours: z
		.object({ startTime: z.string().nullish(), endTime: z.string().nullish() })
		.nullable()
		.optional(),
	frequencyCapEnabled: z.boolean().nullish(),
	goal: z
		.object({
			name: z.string(),
			eventName: z.string().nullish(),
			valuePropertyName: z.string().nullish(),
			valuePropertyLabel: z.string().nullish(),
			attributionWindowHours: z.int().nullish(),
		})
		.nullable()
		.optional(),
	requiresIntegration: z
		.object({
			type: z.enum(['stripe', 'app_subscriptions', 'mobile_sdk']).nullish(),
			description: z.string().nullish(),
		})
		.nullable()
		.optional(),
	steps: z
		.array(
			z.object({
				step: z.int().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				channel: z.enum(['push', 'in_app', 'email']).nullish(),
				absoluteDay: z.int().nullish(),
			}),
		)
		.nullish(),
});
const outputOutboundWebhookEventType = z.enum([
	'email.sent',
	'email.delivered',
	'email.delivery_delayed',
	'email.bounced',
	'email.failed',
	'email.complained',
	'email.opened',
	'email.clicked',
	'email.replied',
	'email.received',
	'email.unsubscribed',
	'campaign.sent',
	'sms.sent',
	'sms.delivered',
	'sms.failed',
	'sms.opted_out',
	'subscriber.invalid',
	'subscriber.created',
	'subscriber.updated',
	'subscriber.unsubscribed',
	'subscriber.list_subscribed',
	'subscriber.list_unsubscribed',
	'subscriber_import.completed',
	'sequence.finished',
	'sequence.failed',
	'poll.answered',
	'poll.commented',
]);
const outputOutboundWebhookEndpoint = z.object({
	id: z.string(),
	name: z.string().nullish(),
	url: z.string().nullish(),
	status: z.enum(['enabled', 'disabled']).nullish(),
	events: z.array(outputOutboundWebhookEventType).nullish(),
	consecutiveFailures: z.int().nullish(),
	circuitOpenedAt: z.string().nullable().optional(),
	circuitOpenUntil: z.string().nullable().optional(),
	lastSuccessAt: z.string().nullable().optional(),
	lastFailureAt: z.string().nullable().optional(),
	failingSince: z.string().nullable().optional(),
	autoDisabledAt: z.string().nullable().optional(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const inputOutboundWebhookEventType = z.enum([
	'email.sent',
	'email.delivered',
	'email.delivery_delayed',
	'email.bounced',
	'email.failed',
	'email.complained',
	'email.opened',
	'email.clicked',
	'email.replied',
	'email.received',
	'email.unsubscribed',
	'campaign.sent',
	'sms.sent',
	'sms.delivered',
	'sms.failed',
	'sms.opted_out',
	'subscriber.invalid',
	'subscriber.created',
	'subscriber.updated',
	'subscriber.unsubscribed',
	'subscriber.list_subscribed',
	'subscriber.list_unsubscribed',
	'subscriber_import.completed',
	'sequence.finished',
	'sequence.failed',
	'poll.answered',
	'poll.commented',
]);
const outputOutboundWebhookDelivery = z.object({
	id: z.string(),
	eventId: z.string().nullish(),
	eventType: outputOutboundWebhookEventType.nullish(),
	status: z
		.enum(['pending', 'delivering', 'succeeded', 'failed', 'skipped'])
		.nullish(),
	attempts: z.int().nullish(),
	queuedAt: z.string().nullable().optional(),
	lastStatusCode: z.int().nullable().optional(),
	lastError: z.string().nullable().optional(),
	lastResponseBody: z.string().nullable().optional(),
	nextAttemptAt: z.string().nullable().optional(),
	lastAttemptAt: z.string().nullable().optional(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outputOutboundWebhookDeliveryAttempt = z.object({
	id: z.string(),
	attemptNumber: z.int().nullish(),
	status: z.enum(['succeeded', 'failed']).nullish(),
	statusCode: z.int().nullable().optional(),
	error: z.string().nullable().optional(),
	responseBody: z.string().nullable().optional(),
	durationMs: z.int().nullable().optional(),
	createdAt: z.string().nullish(),
});
function hasSubscriber({
	email,
	externalId,
}: {
	email?: string | null;
	externalId?: string | null;
}) {
	return Boolean(email || externalId?.trim());
}
// Templates and transactional emails validate their own block schemas. This
// shared check only needs to know whether a block array was supplied.
function hasSingleContentSource<Block>({
	subject,
	html,
	prompt,
	blocks,
}: {
	subject?: string;
	html?: string;
	prompt?: string;
	blocks?: Block[];
}) {
	const sources = [html, prompt, blocks].filter((v) => v !== undefined);
	return (
		sources.length === 1 && (prompt !== undefined || Boolean(subject?.trim()))
	);
}
const operations = {
	'emails.create': operation(
		'emails.create',
		'POST',
		'/emails',
		z.strictObject({
			body: z.strictObject({
				html: z.string().optional(),
				blocks: z.array(inputEmailBlock).optional(),
				name: z.string().min(1),
				subject: z.string(),
				previewText: z.string().nullable().optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			email: outputEmail.nullish(),
			warnings: outputBlockFieldWarnings.nullish(),
		}),
		'Create email.',
		'write',
	),
	'emails.update': operation(
		'emails.update',
		'PATCH',
		'/emails/{emailId}',
		z.strictObject({
			emailId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					html: z.string().optional(),
					blocks: z.array(inputEmailBlock).optional(),
					name: z.string().min(1).optional(),
					subject: z.string().optional(),
					previewText: z.string().nullable().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			email: outputEmail.nullish(),
			warnings: outputBlockFieldWarnings.nullish(),
		}),
		'Update email.',
		'write',
	),
	'emails.updateEmailBlocks': operation(
		'emails.updateEmailBlocks',
		'PATCH',
		'/emails/{emailId}/blocks',
		z.strictObject({
			emailId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					html: z.string().optional(),
					blocks: z.array(inputEmailBlock).optional(),
					blockId: z.string().optional(),
					type: z.enum(['text', 'html']).optional(),
					content: z.string().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			email: outputEmail.nullish(),
			warnings: outputBlockFieldWarnings.nullish(),
		}),
		'Update email blocks.',
		'destructive',
	),
	'emailSends.list': operation(
		'emailSends.list',
		'GET',
		'/email-sends',
		z.strictObject({
			search: z.string().optional(),
			q: z.string().optional(),
			subject: z.string().optional(),
			title: z.string().optional(),
			recipient: z.string().optional(),
			status: z
				.enum([
					'pending',
					'sent',
					'delivered',
					'opened',
					'clicked',
					'bounced',
					'complained',
					'failed',
					'suppressed',
				])
				.optional(),
			emailType: z.enum(['campaign', 'transactional', 'sequence']).optional(),
			bounceType: z
				.enum(['Permanent', 'Transient', 'Soft', 'Blocked'])
				.optional(),
			campaignId: z.string().optional(),
			transactionalEmailId: z.string().optional(),
			automationId: z.string().optional(),
			automationNodeId: z.string().optional(),
			mailboxProvider: z.string().optional(),
			listId: z.string().optional(),
			captured: z.boolean().optional(),
			days: z.int().min(1).max(14).optional(),
			page: z.int().min(1).optional(),
			limit: z.int().min(1).max(100).optional(),
			sortField: z
				.enum([
					'recipientEmail',
					'subject',
					'status',
					'eventAt',
					'sentAt',
					'createdAt',
				])
				.optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
		}),
		z.object({
			success: z.boolean(),
			retentionDays: z.int().nullish(),
			emailSends: z
				.array(
					z.object({
						id: z.string(),
						companyId: z.string().nullish(),
						type: z
							.enum(['campaign', 'transactional', 'sequence'])
							.nullable()
							.optional(),
						emailType: z
							.enum(['marketing', 'transactional'])
							.nullable()
							.optional(),
						isTransactional: z.boolean().nullable().optional(),
						isTestEmail: z.boolean().nullish(),
						captured: z.boolean().nullish(),
						campaignId: z.string().nullable().optional(),
						transactionalEmailId: z.string().nullable().optional(),
						automationNodeId: z.string().nullable().optional(),
						automationTokenId: z.string().nullable().optional(),
						abTestVariantId: z.string().nullable().optional(),
						subscriberId: z.string().nullable().optional(),
						subscriberExternalId: z.string().nullable().optional(),
						recipientEmail: z.string().nullable().optional(),
						additionalRecipients: z
							.object({
								to: z.array(z.string()).nullish(),
								cc: z.array(z.string()).nullish(),
								bcc: z.array(z.string()).nullish(),
							})
							.nullable()
							.optional(),
						subject: z.string().nullable().optional(),
						senderEmail: z.string().nullable().optional(),
						senderName: z.string().nullable().optional(),
						authenticatedDomainId: z.string().nullable().optional(),
						originalReplyTo: z.string().nullable().optional(),
						sendingIpAddress: z.string().nullable().optional(),
						observedSendingIpAddress: z.string().nullable().optional(),
						sesMessageId: z.string().nullable().optional(),
						status: z
							.enum([
								'pending',
								'sent',
								'delivered',
								'opened',
								'clicked',
								'bounced',
								'complained',
								'failed',
								'suppressed',
							])
							.nullish(),
						outcome: z
							.enum(['bounced', 'blocked', 'delayed', 'failed'])
							.nullable()
							.optional(),
						reason: z.string().nullable().optional(),
						bounceType: z.string().nullable().optional(),
						bounceSubType: z.string().nullable().optional(),
						complaintType: z.string().nullable().optional(),
						suppressionReason: z
							.enum(['bounced', 'complaint', 'unsubscribed'])
							.nullable()
							.optional(),
						errorMessage: z.string().nullable().optional(),
						internalFailureCode: z
							.enum([
								'transport_exhausted',
								'admin_bounce',
								'crash_orphaned_claim',
							])
							.nullable()
							.optional(),
						emailBody: z.string().nullable().optional(),
						emailText: z.string().nullable().optional(),
						isCopiedRecipient: z.boolean().nullish(),
						primaryEmailSendId: z.string().nullable().optional(),
						sentAt: z.string().nullable().optional(),
						deliveredAt: z.string().nullable().optional(),
						bouncedAt: z.string().nullable().optional(),
						complainedAt: z.string().nullable().optional(),
						openedAt: z.string().nullable().optional(),
						clickedAt: z.string().nullable().optional(),
						unsubscribedAt: z.string().nullable().optional(),
						suppressedAt: z.string().nullable().optional(),
						createdAt: z.string().nullish(),
						subscriber: z
							.union([
								z.object({
									id: z.string(),
									email: z.string().nullish(),
									firstName: z.string().nullable().optional(),
									lastName: z.string().nullable().optional(),
								}),
								z.null(),
							])
							.nullish(),
						campaign: z
							.union([
								z.object({ id: z.string(), name: z.string().nullish() }),
								z.null(),
							])
							.nullish(),
						automation: z
							.union([
								z.object({ id: z.string(), name: z.string().nullish() }),
								z.null(),
							])
							.nullish(),
						eventAt: z.string().nullish(),
						opened: z.boolean().nullish(),
						clicked: z.boolean().nullish(),
					}),
				)
				.nullish(),
			pagination: outputPagination.nullish(),
		}),
		'List sent emails.',
		'read',
	),
	'emailSends.get': operation(
		'emailSends.get',
		'GET',
		'/email-sends/{emailSendId}',
		z.strictObject({
			emailSendId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			source: z.enum(['database', 'clickhouse_events']).nullish(),
			message: z.string().nullable().optional(),
			emailSend: outputEmailSend.nullish(),
			events: z.array(outputEmailSendEvent).nullish(),
		}),
		'Get email send.',
		'read',
	),
	'suppressions.listRecipientSuppressions': operation(
		'suppressions.listRecipientSuppressions',
		'GET',
		'/suppressions',
		z.strictObject({
			search: z.string().max(255).optional(),
			page: z.int().min(1).optional(),
			limit: z.int().min(1).max(100).optional(),
			sort: z.enum(['suppressedAt', 'email', 'status']).optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		z.object({
			success: z.boolean(),
			suppressions: z
				.array(
					z.object({
						email: z.string().nullish(),
						suppressionType: z
							.enum([
								'invalid_recipient',
								'unknown_hard_bounce',
								'soft_bounce_escalation',
								'complaint',
							])
							.nullish(),
						reason: z.enum(['bounced', 'complaint']).nullish(),
						scope: z.enum(['global', 'company']).nullish(),
						source: z.enum(['bounced_email', 'email_send_complaint']).nullish(),
						bounceType: z.string().nullable().optional(),
						bounceSubType: z.string().nullable().optional(),
						bounceCount: z.int().nullable().optional(),
						suppressedAt: z.string().nullish(),
						delistable: z.boolean().nullish(),
					}),
				)
				.nullish(),
			total: z.int().nullish(),
			page: z.int().nullish(),
			limit: z.int().nullish(),
			hasMore: z.boolean().nullish(),
			sortBy: z.enum(['suppressedAt', 'email', 'status']).nullish(),
			sortOrder: z.enum(['asc', 'desc']).nullish(),
		}),
		'List suppressed recipients.',
		'read',
	),
	'suppressions.getRecipientSuppression': operation(
		'suppressions.getRecipientSuppression',
		'GET',
		'/suppressions/{email}',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			region: z.string().optional(),
		}),
		z.object({
			success: z.boolean(),
			suppression: z
				.object({
					email: z.string().nullish(),
					knownRecipient: z.boolean().nullish(),
					suppressed: z.boolean().nullish(),
					local: z
						.object({
							suppressed: z.boolean().nullish(),
							suppressionType: z
								.enum([
									'invalid_recipient',
									'unknown_hard_bounce',
									'soft_bounce_escalation',
									'complaint',
								])
								.nullable()
								.optional(),
							reason: z.string().nullable().optional(),
							source: z.string().nullable().optional(),
							suppressionId: z.string().nullable().optional(),
							scope: z.enum(['global', 'company']).nullable().optional(),
							delistable: z.boolean().nullish(),
						})
						.nullish(),
					ses: z
						.object({
							regionsChecked: z.array(z.string()).nullish(),
							entries: z
								.array(
									z.object({
										email: z.string().nullish(),
										region: z.string().nullish(),
										reason: z.enum(['BOUNCE', 'COMPLAINT']).nullish(),
										lastUpdateTime: z.string().nullable().optional(),
										messageId: z.string().nullable().optional(),
										feedbackId: z.string().nullable().optional(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
		'Get recipient suppression.',
		'read',
	),
	'suppressions.removeRecipientSuppression': operation(
		'suppressions.removeRecipientSuppression',
		'DELETE',
		'/suppressions/{email}',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			region: z.string().optional(),
		}),
		z.object({
			success: z.boolean(),
			email: z.string().nullish(),
			removed: z.boolean().nullish(),
			removedLocalBounce: z.boolean().nullish(),
			removedSesRegions: z.array(z.string()).nullish(),
			reactivatedSubscriberIds: z.array(z.string()).nullish(),
			remainingSuppression: z.record(z.string(), z.json()).nullish(),
		}),
		'Remove a workspace soft-bounce escalation.',
		'destructive',
	),
	'subscribers.list': operation(
		'subscribers.list',
		'GET',
		'/subscribers',
		z.strictObject({
			page: z.int().min(1).optional(),
			limit: z.int().min(1).max(1000).optional(),
			cursor: z.string().optional(),
			includeTotal: z.enum(['false']).optional(),
			status: z
				.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced', 'all'])
				.optional(),
			query: z.string().optional(),
			email: z.email().optional(),
			tags: z.string().optional(),
			attribute: z.string().optional(),
			attributeOperator: z
				.enum(['is', 'contains', 'gt', 'gte', 'lt', 'lte', 'is_not_empty'])
				.optional(),
			list: z.string().optional(),
			listId: z.string().optional(),
			listName: z.string().optional(),
			segmentId: z.string().optional(),
			unsubscribedAfter: z.string().optional(),
			unsubscribedBefore: z.string().optional(),
		}),
		z.object({
			success: z.boolean(),
			subscribers: z.array(outputSubscriber).nullish(),
			pagination: outputSubscriberListPagination.nullish(),
		}),
		'List subscribers.',
		'read',
	),
	'subscribers.create': operation(
		'subscribers.create',
		'POST',
		'/subscribers',
		z.strictObject({
			body: z
				.strictObject({
					email: z.email().optional(),
					externalId: z.string().optional(),
					firstName: z.string().optional(),
					lastName: z.string().optional(),
					timezone: z.string().max(64).nullable().optional(),
					phone: z.string().nullable().optional(),
					phoneCountry: z.string().nullable().optional(),
					smsConsent: z.boolean().optional(),
					status: z
						.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced'])
						.optional(),
					optInMode: z
						.enum(['default', 'confirmed', 'double_opt_in'])
						.optional(),
					tags: z.array(z.string()).optional(),
					lists: z.array(z.string()).optional(),
					customAttributes: z.record(z.string(), z.json()).optional(),
					enrollInSequences: z.boolean().optional(),
					enrollSequenceIds: z.array(z.string()).max(100).optional(),
					createdAt: z.iso.datetime({ offset: true }).optional(),
					duplicateStrategy: z.enum(['skip', 'merge', 'overwrite']).optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				)
				.refine(
					(v) => Boolean(v.email || v.phone || v.externalId),
					'Supply an email, phone number or external ID',
				),
		}),
		z.object({
			success: z.boolean(),
			sequencesStarted: z
				.array(z.object({ id: z.string(), name: z.string().nullish() }))
				.nullish(),
			sequenceTriggersRan: outputSequenceTriggersRan.nullish(),
			sequenceTriggersSkippedReason:
				outputSequenceTriggersSkippedReason.nullish(),
			warnings: outputSequenceTriggerWarnings.nullish(),
			subscriber: z
				.object({
					id: z.string(),
					email: z.string().nullable().optional(),
					externalId: z.string().nullable().optional(),
					firstName: z.string().nullable().optional(),
					lastName: z.string().nullable().optional(),
					timezone: z.string().nullable().optional(),
					phone: z.string().nullable().optional(),
					smsStatus: z
						.enum(['not_subscribed', 'pending', 'subscribed', 'unsubscribed'])
						.nullish(),
					status: z
						.enum(['active', 'not_subscribed', 'unsubscribed', 'bounced'])
						.nullish(),
					unsubscribedAt: z.string().nullable().optional(),
					emailProvider: z.string().nullable().optional(),
					tags: z.array(z.string()).nullish(),
					customAttributes: z.record(z.string(), z.json()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					phoneCountry: z.string().nullable().optional(),
					created: z.boolean().nullish(),
					updated: z.boolean().nullish(),
					skipped: z.boolean().nullish(),
				})
				.nullish(),
			optIn: z
				.object({
					required: z.boolean().nullish(),
					emailQueued: z.boolean().nullish(),
				})
				.nullish(),
		}),
		'Create or update subscriber.',
		'destructive',
	),
	'subscribers.previewSubscriberSequences': operation(
		'subscribers.previewSubscriberSequences',
		'POST',
		'/subscribers/sequences-preview',
		z.strictObject({
			body: z
				.strictObject({
					listIds: z.array(z.string().min(1)).max(500).optional(),
					lists: z.array(z.string().min(1)).max(500).optional(),
					tags: z.array(z.string().min(1)).max(100).optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				)
				.optional(),
		}),
		z.object({
			success: z.boolean(),
			sequences: z
				.array(
					z.object({
						id: z.string(),
						name: z.string().nullish(),
						trigger: z
							.object({
								type: z
									.enum(['contact_added', 'tag_added', 'contact_subscribed'])
									.nullish(),
								listId: z.string().nullable().optional(),
								listName: z.string().nullable().optional(),
								tagName: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		'Preview sequences for adding a subscriber.',
		'read',
	),
	'subscribers.getSubscriberByExternalId': operation(
		'subscribers.getSubscriberByExternalId',
		'GET',
		'/subscribers/external',
		z.strictObject({
			externalId: z.string(),
			includeMachineEngagement: z.boolean().optional(),
		}),
		z.object({
			success: z.boolean(),
			subscriber: outputDetailedSubscriber.nullish(),
		}),
		'Get subscriber by external ID.',
		'read',
	),
	'subscribers.updateSubscriberByExternalId': operation(
		'subscribers.updateSubscriberByExternalId',
		'PATCH',
		'/subscribers/external',
		z.strictObject({
			externalId: z.string(),
			body: z
				.strictObject({
					email: z.email().optional(),
					externalId: z.string().optional(),
					firstName: z.string().optional(),
					lastName: z.string().optional(),
					timezone: z.string().max(64).nullable().optional(),
					phone: z.string().nullable().optional(),
					phoneCountry: z.string().nullable().optional(),
					smsConsent: z.boolean().optional(),
					status: z
						.enum([
							'active',
							'not_subscribed',
							'unsubscribed',
							'bounced',
							'complained',
						])
						.optional(),
					tags: z.array(z.string()).optional(),
					customAttributes: z.record(z.string(), z.json()).optional(),
					customAttributesStrategy: z.enum(['replace', 'merge']).optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			sequenceTriggersRan: outputSequenceTriggersRan.nullish(),
			sequenceTriggersSkippedReason:
				outputSequenceTriggersSkippedReason.nullish(),
			warnings: outputSequenceTriggerWarnings.nullish(),
			subscriber: outputSubscriber.nullish(),
		}),
		'Update subscriber by external ID.',
		'destructive',
	),
	'subscribers.deleteSubscriberByExternalId': operation(
		'subscribers.deleteSubscriberByExternalId',
		'DELETE',
		'/subscribers/external',
		z.strictObject({ externalId: z.string() }),
		z.object({ success: z.boolean(), deleted: z.boolean().nullish() }),
		'Delete subscriber by external ID.',
		'destructive',
	),
	'subscribers.getSubscriberByExternalIdPath': operation(
		'subscribers.getSubscriberByExternalIdPath',
		'GET',
		'/subscribers/external/{externalId}',
		z.strictObject({
			externalId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			includeMachineEngagement: z.boolean().optional(),
		}),
		z.object({
			success: z.boolean(),
			subscriber: outputDetailedSubscriber.nullish(),
		}),
		'Get subscriber by external ID path.',
		'read',
	),
	'subscribers.updateSubscriberByExternalIdPath': operation(
		'subscribers.updateSubscriberByExternalIdPath',
		'PATCH',
		'/subscribers/external/{externalId}',
		z.strictObject({
			externalId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					email: z.email().optional(),
					externalId: z.string().optional(),
					firstName: z.string().optional(),
					lastName: z.string().optional(),
					timezone: z.string().max(64).nullable().optional(),
					phone: z.string().nullable().optional(),
					phoneCountry: z.string().nullable().optional(),
					smsConsent: z.boolean().optional(),
					status: z
						.enum([
							'active',
							'not_subscribed',
							'unsubscribed',
							'bounced',
							'complained',
						])
						.optional(),
					tags: z.array(z.string()).optional(),
					customAttributes: z.record(z.string(), z.json()).optional(),
					customAttributesStrategy: z.enum(['replace', 'merge']).optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({ success: z.boolean(), subscriber: outputSubscriber.nullish() }),
		'Update subscriber by external ID path.',
		'destructive',
	),
	'subscribers.deleteSubscriberByExternalIdPath': operation(
		'subscribers.deleteSubscriberByExternalIdPath',
		'DELETE',
		'/subscribers/external/{externalId}',
		z.strictObject({
			externalId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ success: z.boolean(), deleted: z.boolean().nullish() }),
		'Delete subscriber by external ID path.',
		'destructive',
	),
	'subscribers.listSubscriberNotesByExternalId': operation(
		'subscribers.listSubscriberNotesByExternalId',
		'GET',
		'/subscribers/external/notes',
		z.strictObject({ externalId: z.string() }),
		z.object({
			success: z.boolean(),
			notes: z.array(outputSubscriberNote).nullish(),
		}),
		'List subscriber notes by external ID.',
		'read',
	),
	'subscribers.createSubscriberNoteByExternalId': operation(
		'subscribers.createSubscriberNoteByExternalId',
		'POST',
		'/subscribers/external/notes',
		z.strictObject({
			externalId: z.string(),
			body: z.strictObject({ body: z.string().min(1).max(5000) }),
		}),
		z.object({ success: z.boolean(), note: outputSubscriberNote.nullish() }),
		'Create subscriber note by external ID.',
		'destructive',
	),
	'subscribers.deleteSubscriberNote': operation(
		'subscribers.deleteSubscriberNote',
		'DELETE',
		'/subscribers/notes/{noteId}',
		z.strictObject({
			noteId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean().nullish(),
			deleted: z.boolean().nullish(),
			id: z.string(),
			subscriberId: z.string().nullish(),
		}),
		'Delete subscriber note.',
		'destructive',
	),
	'subscribers.listSubscriberNotes': operation(
		'subscribers.listSubscriberNotes',
		'GET',
		'/subscribers/{email}/notes',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			notes: z.array(outputSubscriberNote).nullish(),
		}),
		'List subscriber notes.',
		'read',
	),
	'subscribers.createSubscriberNote': operation(
		'subscribers.createSubscriberNote',
		'POST',
		'/subscribers/{email}/notes',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({ body: z.string().min(1).max(5000) }),
		}),
		z.object({ success: z.boolean(), note: outputSubscriberNote.nullish() }),
		'Create subscriber note.',
		'destructive',
	),
	'subscribers.get': operation(
		'subscribers.get',
		'GET',
		'/subscribers/{email}',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			includeMachineEngagement: z.boolean().optional(),
		}),
		z.object({
			success: z.boolean(),
			subscriber: outputDetailedSubscriber.nullish(),
		}),
		'Get subscriber by email.',
		'read',
	),
	'subscribers.update': operation(
		'subscribers.update',
		'PATCH',
		'/subscribers/{email}',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					email: z.email().optional(),
					externalId: z.string().optional(),
					firstName: z.string().optional(),
					lastName: z.string().optional(),
					timezone: z.string().max(64).nullable().optional(),
					phone: z.string().nullable().optional(),
					phoneCountry: z.string().nullable().optional(),
					smsConsent: z.boolean().optional(),
					status: z
						.enum([
							'active',
							'not_subscribed',
							'unsubscribed',
							'bounced',
							'complained',
						])
						.optional(),
					tags: z.array(z.string()).optional(),
					customAttributes: z.record(z.string(), z.json()).optional(),
					customAttributesStrategy: z.enum(['replace', 'merge']).optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			sequenceTriggersRan: outputSequenceTriggersRan.nullish(),
			sequenceTriggersSkippedReason:
				outputSequenceTriggersSkippedReason.nullish(),
			warnings: outputSequenceTriggerWarnings.nullish(),
			subscriber: outputSubscriber.nullish(),
		}),
		'Update subscriber.',
		'destructive',
	),
	'subscribers.delete': operation(
		'subscribers.delete',
		'DELETE',
		'/subscribers/{email}',
		z.strictObject({
			email: z
				.email()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ success: z.boolean(), deleted: z.boolean().nullish() }),
		'Delete subscriber.',
		'destructive',
	),
	'subscribers.addTag': operation(
		'subscribers.addTag',
		'POST',
		'/subscribers/tags',
		z.strictObject({
			body: z.strictObject({
				email: z.email().optional(),
				externalId: z.string().optional(),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				tag: z.string().min(1),
				customAttributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			sequenceTriggersRan: outputSequenceTriggersRan.nullish(),
			sequenceTriggersSkippedReason:
				outputSequenceTriggersSkippedReason.nullish(),
			warnings: outputSequenceTriggerWarnings.nullish(),
			subscriber: z
				.object({
					id: z.string(),
					email: z.string().nullable().optional(),
					tags: z.array(z.string()).nullish(),
					created: z.boolean().nullish(),
				})
				.nullish(),
			tag: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					created: z.boolean().nullish(),
				})
				.nullish(),
			optIn: z
				.object({
					required: z.boolean().nullish(),
					emailQueued: z.boolean().nullish(),
				})
				.nullish(),
		}),
		'Add tag to subscriber.',
		'destructive',
	),
	'subscribers.addTagsBulk': operation(
		'subscribers.addTagsBulk',
		'POST',
		'/subscribers/tags/bulk',
		z.strictObject({
			body: z.strictObject({
				email: z.email().optional(),
				externalId: z.string().optional(),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				tags: z.array(z.string().min(1)).min(1),
				customAttributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			sequenceTriggersRan: outputSequenceTriggersRan.nullish(),
			sequenceTriggersSkippedReason:
				outputSequenceTriggersSkippedReason.nullish(),
			warnings: outputSequenceTriggerWarnings.nullish(),
			subscriber: z
				.object({
					id: z.string(),
					email: z.string().nullable().optional(),
					tags: z.array(z.string()).nullish(),
					created: z.boolean().nullish(),
				})
				.nullish(),
			tags: z
				.object({
					added: z.array(z.string()).nullish(),
					created: z.array(z.string()).nullish(),
				})
				.nullish(),
			optIn: z
				.object({
					required: z.boolean().nullish(),
					emailQueued: z.boolean().nullish(),
				})
				.nullish(),
		}),
		'Add several tags to one subscriber.',
		'destructive',
	),
	'subscribers.removeTag': operation(
		'subscribers.removeTag',
		'POST',
		'/subscribers/tags/remove',
		z.strictObject({
			body: z.strictObject({
				email: z.email().optional(),
				externalId: z.string().optional(),
				tag: z.string().min(1),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			subscriber: z
				.object({
					id: z.string(),
					email: z.string().nullable().optional(),
					tags: z.array(z.string()).nullish(),
					created: z.boolean().nullish(),
				})
				.nullish(),
			tag: z
				.object({ name: z.string(), removed: z.boolean().nullish() })
				.nullish(),
			subscriberFound: z.boolean().nullish(),
		}),
		'Remove tag from one subscriber.',
		'destructive',
	),
	'subscribers.bulkUpdate': operation(
		'subscribers.bulkUpdate',
		'PATCH',
		'/subscribers/bulk',
		z.strictObject({ body: inputBulkSubscriberUpdateRequest }),
		outputBulkSubscriberUpdateResponse,
		'Bulk update existing subscribers.',
		'destructive',
	),
	'subscribers.bulkAddSubscriberTags': operation(
		'subscribers.bulkAddSubscriberTags',
		'POST',
		'/subscribers/bulk/tags/add',
		z.strictObject({ body: inputBulkSubscriberTagRequest }),
		outputBulkSubscriberTagResponse,
		'Add tags to many subscribers.',
		'destructive',
	),
	'subscribers.bulkRemoveSubscriberTags': operation(
		'subscribers.bulkRemoveSubscriberTags',
		'POST',
		'/subscribers/bulk/tags/remove',
		z.strictObject({ body: inputBulkSubscriberTagRequest }),
		outputBulkSubscriberTagResponse,
		'Remove tags from many subscribers.',
		'destructive',
	),
	'subscribers.triggerEvent': operation(
		'subscribers.triggerEvent',
		'POST',
		'/subscribers/events',
		z.strictObject({
			body: z.strictObject({
				email: z.email().optional(),
				externalId: z.string().optional(),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				event: z.string().min(1),
				properties: z.record(z.string(), z.json()).optional(),
				customAttributes: z.record(z.string(), z.json()).optional(),
				occurredAt: z.iso.datetime({ offset: true }).optional(),
				account: z
					.union([
						z.string(),
						z.strictObject({
							externalId: z.string(),
							name: z.string().min(1).nullable().optional(),
							domain: z.string().nullable().optional(),
							role: z.enum(['owner', 'admin', 'member']).optional(),
							attributes: z.record(z.string(), z.json()).optional(),
						}),
					])
					.optional(),
				eventId: z.string().optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			sequenceTriggersRan: outputSequenceTriggersRan.nullish(),
			sequenceTriggersSkippedReason:
				outputSequenceTriggersSkippedReason.nullish(),
			warnings: outputSequenceTriggerWarnings.nullish(),
			subscriber: z
				.object({
					id: z.string(),
					email: z.string().nullable().optional(),
					created: z.boolean().nullish(),
				})
				.nullish(),
			event: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					definitionCreated: z.boolean().nullish(),
				})
				.nullish(),
			account: z
				.object({
					externalId: z.string().nullish(),
					role: z.enum(['owner', 'admin', 'member']).nullish(),
					created: z.boolean().nullish(),
				})
				.nullish(),
			accountIgnored: z
				.object({
					reason: z.enum(['accounts_not_enabled']).nullish(),
					message: z.string().nullish(),
				})
				.nullish(),
			duplicate: z.boolean().nullish(),
			historical: z.boolean().nullish(),
			events: z
				.array(
					z.object({
						id: z.string(),
						name: z.string().nullish(),
						occurredAt: z.string().nullish(),
					}),
				)
				.nullish(),
			inserted: z.int().nullish(),
			duplicates: z.int().nullish(),
			sideEffectFailures: z.array(z.string()).nullish(),
			optIn: z
				.object({
					required: z.boolean().nullish(),
					emailQueued: z.boolean().nullish(),
				})
				.nullish(),
		}),
		'Trigger event for subscriber.',
		'destructive',
	),
	'subscribers.triggerEventsBulk': operation(
		'subscribers.triggerEventsBulk',
		'POST',
		'/subscribers/events/bulk',
		z.strictObject({
			body: z
				.strictObject({
					email: z.email().optional(),
					externalId: z.string().optional(),
					firstName: z.string().optional(),
					lastName: z.string().optional(),
					events: z
						.array(
							z.strictObject({
								name: z.string().min(1),
								properties: z.record(z.string(), z.json()).optional(),
								occurredAt: z.iso.datetime({ offset: true }).optional(),
								eventId: z.string().optional(),
							}),
						)
						.min(1)
						.max(500),
					customAttributes: z.record(z.string(), z.json()).optional(),
				})
				.refine(hasSubscriber, 'Provide an email or an existing externalId'),
		}),
		z.object({
			success: z.boolean(),
			sequenceTriggersRan: outputSequenceTriggersRan.nullish(),
			sequenceTriggersSkippedReason:
				outputSequenceTriggersSkippedReason.nullish(),
			warnings: outputSequenceTriggerWarnings.nullish(),
			subscriber: z
				.object({
					id: z.string(),
					email: z.string().nullable().optional(),
					created: z.boolean().nullish(),
				})
				.nullish(),
			events: z
				.array(
					z.object({
						id: z.string(),
						name: z.string().nullish(),
						definitionCreated: z.boolean().nullish(),
						duplicate: z.boolean().nullish(),
						sideEffectFailures: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			optIn: z
				.object({
					required: z.boolean().nullish(),
					emailQueued: z.boolean().nullish(),
				})
				.nullish(),
		}),
		'Trigger multiple events for subscriber.',
		'destructive',
	),
	'subscribers.importSubscriberEvents': operation(
		'subscribers.importSubscriberEvents',
		'POST',
		'/subscribers/events/imports',
		z.strictObject({
			body: z.strictObject({
				events: z
					.array(
						z
							.strictObject({
								email: z.email().nullable().optional(),
								externalId: z.string().nullable().optional(),
								name: z.string().min(1),
								properties: z.record(z.string(), z.json()).optional(),
								occurredAt: z.iso
									.datetime({ offset: true })
									.nullable()
									.optional(),
								eventId: z.string().min(1),
							})
							.refine(
								hasSubscriber,
								'Provide an email or an existing externalId for each event',
							),
					)
					.min(1)
					.max(25),
			}),
		}),
		z.object({
			success: z.boolean(),
			sequenceTriggersRan: outputSequenceTriggersRan.nullish(),
			sequenceTriggersSkippedReason:
				outputSequenceTriggersSkippedReason.nullish(),
			warnings: outputSequenceTriggerWarnings.nullish(),
			total: z.int().nullish(),
			recorded: z.int().nullish(),
			duplicates: z.int().nullish(),
			failed: z.int().nullish(),
			sideEffectFailed: z.int().nullish(),
			subscribers: z.int().nullish(),
			failures: z
				.array(
					z.object({ index: z.int().nullish(), error: z.string().nullish() }),
				)
				.nullish(),
			sideEffectFailures: z
				.array(
					z.object({
						index: z.int().nullish(),
						stages: z.array(z.string()).nullish(),
						error: z.string().nullish(),
					}),
				)
				.nullish(),
			error: z.string().nullish(),
		}),
		'Import events for many subscribers.',
		'destructive',
	),
	'segments.list': operation(
		'segments.list',
		'GET',
		'/segments',
		z.strictObject({ includeCounts: z.boolean().optional() }),
		z.object({
			success: z.boolean(),
			segments: z.array(outputSegment).nullish(),
		}),
		'List segments.',
		'read',
	),
	'segments.create': operation(
		'segments.create',
		'POST',
		'/segments',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1),
				filters: z.array(inputFilterLeaf).optional(),
				filterJoinOperator: z.enum(['and', 'or']).optional(),
				root: inputFilterGroup.optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			segment: outputSegment.nullish(),
			warnings: z.array(z.string()).nullish(),
		}),
		'Create segment.',
		'write',
	),
	'segments.update': operation(
		'segments.update',
		'PATCH',
		'/segments/{segmentId}',
		z.strictObject({
			segmentId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					name: z.string().min(1).optional(),
					filters: z.array(inputFilterLeaf).optional(),
					filterJoinOperator: z.enum(['and', 'or']).optional(),
					root: inputFilterGroup.optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			segment: outputSegment.nullish(),
			warnings: z.array(z.string()).nullish(),
		}),
		'Update segment.',
		'write',
	),
	'segments.delete': operation(
		'segments.delete',
		'DELETE',
		'/segments/{segmentId}',
		z.strictObject({
			segmentId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			affectedSequences: z
				.array(
					z.object({
						id: z.string(),
						name: z.string().nullish(),
						status: z.enum(['draft', 'active', 'paused']).nullish(),
						usages: z
							.array(
								z.enum([
									'trigger',
									'condition',
									'filter',
									'stop_condition',
									'audience',
								]),
							)
							.nullish(),
					}),
				)
				.nullish(),
			affectedCampaigns: z
				.array(
					z.object({
						id: z.string(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			affectedSegments: z
				.array(z.object({ id: z.string(), name: z.string().nullish() }))
				.nullish(),
			affectedAudienceSyncs: z
				.array(z.object({ id: z.string(), audienceName: z.string().nullish() }))
				.nullish(),
		}),
		'Delete segment.',
		'destructive',
	),
	'segments.getSegmentCount': operation(
		'segments.getSegmentCount',
		'GET',
		'/segments/{segmentId}/count',
		z.strictObject({
			segmentId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			segmentId: z.string().nullish(),
			count: z.int().nullish(),
		}),
		'Get segment count.',
		'read',
	),
	'transactional.listEmails': operation(
		'transactional.listEmails',
		'GET',
		'/transactional',
		z.strictObject({
			label: z.array(z.string().min(1)).optional(),
			search: z.string().optional(),
			status: z.enum(['all', 'active', 'disabled']).optional(),
			sort: z
				.enum(['date', 'sends', 'opens', 'open-rate', 'clicks', 'ctr'])
				.optional(),
			order: z.enum(['asc', 'desc']).optional(),
			includeMachineEngagement: z.boolean().optional(),
		}),
		z.object({
			success: z.boolean(),
			transactional: z.array(outputTransactionalEmailListItem).nullish(),
		}),
		'List transactional emails.',
		'read',
	),
	'transactional.createEmail': operation(
		'transactional.createEmail',
		'POST',
		'/transactional',
		z.strictObject({
			body: z
				.strictObject({
					html: z.string().min(1).optional(),
					blocks: z.array(inputEmailBlock).min(1).optional(),
					labels: z.array(z.string().min(1).max(255)).optional(),
					name: z.string().min(1),
					slug: z.string().optional(),
					subject: z.string().optional(),
					previewText: z.string().nullable().optional(),
					prompt: z.string().min(1).optional(),
					style: z.string().optional(),
					tone: z.string().optional(),
					enabled: z.boolean().optional(),
				})
				.refine(
					hasSingleContentSource,
					'Choose exactly one of prompt, html or blocks. Include subject with html or blocks.',
				),
		}),
		z.object({
			success: z.boolean(),
			transactional: outputTransactionalEmailDetails.nullish(),
			warnings: outputBlockFieldWarnings.nullish(),
		}),
		'Create transactional email.',
		'destructive',
	),
	'transactional.getEmail': operation(
		'transactional.getEmail',
		'GET',
		'/transactional/{idOrSlug}',
		z.strictObject({
			idOrSlug: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			transactional: outputTransactionalEmailDetails.nullish(),
		}),
		'Get transactional email.',
		'read',
	),
	'transactional.updateEmail': operation(
		'transactional.updateEmail',
		'PATCH',
		'/transactional/{idOrSlug}',
		z.strictObject({
			idOrSlug: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					html: z.string().optional(),
					blocks: z.array(inputEmailBlock).optional(),
					labels: z.array(z.string().min(1).max(255)).optional(),
					name: z.string().min(1).optional(),
					enabled: z.boolean().optional(),
					subject: z.string().optional(),
					previewText: z.string().nullable().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			transactional: outputTransactionalEmailDetails.nullish(),
			warnings: outputBlockFieldWarnings.nullish(),
		}),
		'Update transactional email.',
		'destructive',
	),
	'transactional.deleteEmail': operation(
		'transactional.deleteEmail',
		'DELETE',
		'/transactional/{idOrSlug}',
		z.strictObject({
			idOrSlug: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			message: z.string().nullish(),
			deleted: z
				.object({
					id: z.string(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
					emailId: z.string().nullish(),
					emailDeleted: z.boolean().nullish(),
				})
				.nullish(),
		}),
		'Delete transactional email.',
		'destructive',
	),
	'transactional.sendEmail': operation(
		'transactional.sendEmail',
		'POST',
		'/transactional/send',
		z.strictObject({
			'Idempotency-Key': z
				.string()
				.trim()
				.min(1)
				.regex(/^[ -~]+$/)
				.optional(),
			body: z.strictObject({
				to: z.union([z.email(), z.array(z.email()).min(1).max(50)]),
				cc: z.union([z.email(), z.array(z.email()).max(50)]).optional(),
				bcc: z.union([z.email(), z.array(z.email()).max(50)]).optional(),
				slug: z.string().optional(),
				templateId: z.string().optional(),
				subscriberExternalId: z.string().max(255).optional(),
				emailType: z.enum(['transactional', 'marketing']).optional(),
				subject: z.string().optional(),
				body: z.string().min(1).optional(),
				html: z.string().optional(),
				preview: z.string().optional(),
				trackAs: z.string().optional(),
				variables: z.record(z.string(), z.json()).optional(),
				from: z.string().optional(),
				replyTo: z.string().optional(),
				attachments: z.array(inputAttachment).max(10).optional(),
				trackingSettings: z
					.strictObject({
						clickTracking: z.boolean().optional(),
						openTracking: z.boolean().optional(),
						replyTracking: z.boolean().optional(),
					})
					.optional(),
				headers: z.record(z.string(), z.string()).optional(),
				senderProfileId: z.string().optional(),
				fromEmail: z.string().optional(),
				fromName: z.string().optional(),
				replyProfileId: z.string().optional(),
				replyToName: z.string().optional(),
				deliver: z.boolean().optional(),
			}),
		}),
		z.union([
			z.object({
				success: z.boolean(),
				emailSendId: z.string().nullish(),
				emailType: z.enum(['marketing', 'transactional']).nullish(),
				captured: z.boolean().nullish(),
				jobId: z.string().nullish(),
				idempotentReplay: z.boolean().nullish(),
				to: z.union([z.string(), z.array(z.string())]).nullish(),
				transactional: z
					.object({
						id: z.string(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				diagnostics: outputTransactionalSendDiagnostics.nullish(),
				ignoredHeaders: outputTransactionalSendIgnoredHeaders.nullish(),
				cc: z.array(z.string()).nullish(),
				bcc: z.array(z.string()).nullish(),
			}),
			z.object({
				success: z.boolean(),
				emailSendId: z.string().nullish(),
				emailType: z.enum(['marketing', 'transactional']).nullish(),
				captured: z.boolean().nullish(),
				jobId: z.string().nullish(),
				idempotentReplay: z.boolean().nullish(),
				to: z.union([z.string(), z.array(z.string())]).nullish(),
				transactional: z
					.object({
						id: z.string(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				diagnostics: outputTransactionalSendDiagnostics.nullish(),
				ignoredHeaders: outputTransactionalSendIgnoredHeaders.nullish(),
				cc: z.array(z.string()).nullish(),
				bcc: z.array(z.string()).nullish(),
			}),
		]),
		'Send transactional or marketing email.',
		'destructive',
	),
	'subscribers.listSubscriberAttributes': operation(
		'subscribers.listSubscriberAttributes',
		'GET',
		'/subscribers/attributes',
		z.strictObject({ includeNested: z.enum(['true', 'false']).optional() }),
		z.object({
			success: z.boolean(),
			attributes: z.array(
				z.object({
					key: z.string(),
					valueType: z.enum(['string', 'number', 'boolean']),
					isArray: z.boolean(),
					mixedTypes: z.boolean(),
					sampleValue: z.string().nullable(),
					sampledContacts: z.int(),
				}),
			),
			sampledContacts: z.int(),
		}),
		'List subscriber attributes.',
		'read',
	),
	'subscribers.getAccountInfo': operation(
		'subscribers.getAccountInfo',
		'GET',
		'/subscribers/me',
		z.strictObject({}),
		z.object({
			success: z.boolean(),
			account: z
				.object({
					companyId: z.string().nullish(),
					companyName: z.string().nullish(),
					apiKeyType: z.enum(['company', 'personal']).nullable().optional(),
				})
				.nullish(),
		}),
		'Get account info.',
		'read',
	),
	'events.getEventSample': operation(
		'events.getEventSample',
		'GET',
		'/events/sample',
		z.strictObject({ eventName: z.string().min(1) }),
		z.object({
			eventName: z.string(),
			sample: z
				.object({
					eventTime: z.string(),
					subscriberId: z.string(),
					properties: z.record(z.string(), z.json()),
				})
				.nullable(),
		}),
		'Get latest received event sample.',
		'read',
	),
	'events.getEventSchemas': operation(
		'events.getEventSchemas',
		'GET',
		'/events/schemas',
		z.strictObject({
			eventName: z.string().optional(),
			provider: z
				.enum(['shopify', 'woocommerce', 'manual', 'api', 'stripe'])
				.optional(),
		}),
		z.object({
			success: z.boolean(),
			eventName: z.string().nullable().optional(),
			events: z.array(outputEventSchema).nullish(),
			note: z.string().nullish(),
		}),
		'Get event schemas.',
		'read',
	),
	'senderProfiles.list': operation(
		'senderProfiles.list',
		'GET',
		'/sender-profiles',
		z.strictObject({}),
		z.object({
			success: z.boolean(),
			senderProfiles: z.array(outputSenderProfileSummary).nullish(),
			replyProfiles: z.array(outputReplyProfileSummary).nullish(),
			defaultSenderProfileId: z.string().nullable().optional(),
			defaultReplyProfileId: z.string().nullable().optional(),
		}),
		'List sender and reply-to profiles.',
		'read',
	),
	'senderProfiles.update': operation(
		'senderProfiles.update',
		'PATCH',
		'/sender-profiles/{id}',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({ name: z.string().min(1).max(255) }),
		}),
		z.object({
			success: z.boolean(),
			senderProfile: outputSenderProfileSummary.nullish(),
			renamed: z.boolean().nullish(),
		}),
		'Rename a sender profile.',
		'destructive',
	),
	'senderProfiles.delete': operation(
		'senderProfiles.delete',
		'DELETE',
		'/sender-profiles/{id}',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			deletedSenderProfileId: z.string(),
			fallbackSenderProfileId: z.string().nullable(),
			message: z.string(),
		}),
		'Delete a sender profile.',
		'destructive',
	),
	'tags.list': operation(
		'tags.list',
		'GET',
		'/tags',
		z.strictObject({}),
		z.object({
			success: z.boolean(),
			tags: z.array(outputTagDefinition).nullish(),
			changeInProgress: z
				.object({
					kind: z.enum(['rename', 'merge']).nullish(),
					fromName: z.string().nullish(),
					toName: z.string().nullish(),
					tagId: z.string().nullish(),
					sourceTagId: z.string().nullish(),
					stopped: z.boolean().nullish(),
				})
				.nullish(),
		}),
		'List tags.',
		'read',
	),
	'tags.create': operation(
		'tags.create',
		'POST',
		'/tags',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1),
				color: z.string().optional(),
			}),
		}),
		z.object({ success: z.boolean(), tag: outputTagDefinition.nullish() }),
		'Create tag.',
		'write',
	),
	'tags.update': operation(
		'tags.update',
		'PATCH',
		'/tags/{tagId}',
		z.strictObject({
			tagId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					name: z.string().min(1).optional(),
					color: z.string().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.union([
			z.object({
				success: z.boolean(),
				tag: outputTagDefinition.nullish(),
				status: z.enum(['completed']).nullish(),
				contactsUpdated: z.int().nullish(),
			}),
			z.object({
				success: z.boolean(),
				tag: outputTagDefinition.nullish(),
				status: z.enum(['processing']).nullish(),
			}),
		]),
		'Update tag.',
		'write',
	),
	'tags.delete': operation(
		'tags.delete',
		'DELETE',
		'/tags/{tagId}',
		z.strictObject({
			tagId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ success: z.boolean() }),
		'Delete tag.',
		'destructive',
	),
	'tags.merge': operation(
		'tags.merge',
		'POST',
		'/tags/{tagId}/merge',
		z.strictObject({
			tagId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({ targetTagId: z.string().min(1) }),
		}),
		z.union([
			z.object({
				success: z.boolean(),
				tag: outputTagDefinition.nullish(),
				status: z.enum(['completed']).nullish(),
				contactsUpdated: z.int().nullish(),
			}),
			z.object({
				success: z.boolean(),
				tag: outputTagDefinition.nullish(),
				status: z.enum(['processing']).nullish(),
			}),
		]),
		'Merge tags.',
		'destructive',
	),
	'lists.list': operation(
		'lists.list',
		'GET',
		'/lists',
		z.strictObject({}),
		z.object({
			success: z.boolean(),
			lists: z.array(outputSubscriberList).nullish(),
		}),
		'List subscriber lists.',
		'read',
	),
	'lists.create': operation(
		'lists.create',
		'POST',
		'/lists',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1),
				description: z.string().optional(),
				isPrivate: z.boolean().optional(),
				allowMemberUnsubscribe: z.boolean().optional(),
				unsubscribeListOnly: z.boolean().optional(),
			}),
		}),
		z.object({ success: z.boolean(), list: outputSubscriberList.nullish() }),
		'Create subscriber list.',
		'destructive',
	),
	'lists.addSubscribersToList': operation(
		'lists.addSubscribersToList',
		'POST',
		'/lists/{listId}/subscribers',
		z.strictObject({
			listId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({
				emails: z.array(z.email()).max(500),
				duplicateStrategy: z.enum(['skip', 'merge', 'overwrite']).optional(),
				enrollInSequences: z.boolean().optional(),
				optInMode: z.enum(['default', 'confirmed', 'double_opt_in']).optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			listId: z.string().nullish(),
			total: z.int().nullish(),
			processed: z.int().nullish(),
			created: z.int().nullish(),
			updated: z.int().nullish(),
			skipped: z.int().nullish(),
			addedToList: z.int().nullish(),
			failed: z.int().nullish(),
			duplicateInputCount: z.int().nullish(),
			ignoredBlankCount: z.int().nullish(),
			results: z
				.array(
					z.object({
						email: z.string().nullish(),
						success: z.boolean(),
						created: z.boolean().nullish(),
						updated: z.boolean().nullish(),
						skipped: z.boolean().nullish(),
						addedToList: z.boolean().nullish(),
						error: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		'Add subscribers to list.',
		'destructive',
	),
	'lists.update': operation(
		'lists.update',
		'PATCH',
		'/lists/{listId}',
		z.strictObject({
			listId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					name: z.string().min(1).optional(),
					description: z.string().nullable().optional(),
					isPrivate: z.boolean().optional(),
					allowMemberUnsubscribe: z.boolean().optional(),
					unsubscribeListOnly: z.boolean().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({ success: z.boolean(), list: outputSubscriberList.nullish() }),
		'Update subscriber list.',
		'destructive',
	),
	'lists.delete': operation(
		'lists.delete',
		'DELETE',
		'/lists/{listId}',
		z.strictObject({
			listId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ success: z.boolean(), removedMemberships: z.int().nullish() }),
		'Delete subscriber list.',
		'destructive',
	),
	'lists.removeSubscribersFromList': operation(
		'lists.removeSubscribersFromList',
		'POST',
		'/lists/{listId}/subscribers/remove',
		z.strictObject({
			listId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					emails: z.array(z.email()).optional(),
					subscriberIds: z.array(z.string()).optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			removed: z.int().nullish(),
			notFound: z.array(z.string()).nullish(),
		}),
		'Remove subscribers from list.',
		'destructive',
	),
	'campaigns.createCampaignForAudience': operation(
		'campaigns.createCampaignForAudience',
		'POST',
		'/campaigns/from-audience',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1).max(255).optional(),
				selection: z.strictObject({
					source: z.enum(['contacts', 'email_activity']),
					contacts: z
						.strictObject({
							subscriberIds: z
								.array(z.string().min(1).max(128))
								.min(1)
								.max(100000)
								.optional(),
							excludedSubscriberIds: z
								.array(z.string().min(1).max(128))
								.max(100000)
								.optional(),
							filters: z
								.array(
									z.strictObject({
										id: z.string().min(1),
										field: z.string(),
										operator: z.string(),
										value: z.string().min(1),
									}),
								)
								.max(100)
								.optional(),
							root: z
								.strictObject({
									kind: z.enum(['group']),
									id: z.string().min(1),
									joinOperator: z.enum(['and', 'or']),
									children: z.array(z.record(z.string(), z.json())),
								})
								.optional(),
							filterJoinOperator: z.enum(['and', 'or']).optional(),
							activeOnly: z.boolean().optional(),
							search: z.string().max(500).optional(),
							listId: z.string().min(1).max(128).optional(),
							segmentId: z.string().min(1).max(128).optional(),
						})
						.optional(),
					activity: z
						.strictObject({
							eventType: z.enum([
								'send',
								'delivery',
								'open',
								'click',
								'bounce',
								'unsubscribe',
							]),
							campaignId: z.string().min(1).max(128).optional(),
							automationId: z.string().min(1).max(128).optional(),
							automationNodeId: z.string().min(1).max(128).optional(),
							transactionalId: z.string().min(1).max(128).optional(),
							audience: z
								.strictObject({
									type: z.enum(['list', 'segment']),
									id: z.string().min(1).max(128),
								})
								.optional(),
							period: z
								.enum(['all', '1h', '24h', '7d', '30d', '90d'])
								.optional(),
							includeMachineEngagement: z.boolean().optional(),
							search: z.string().max(200).optional(),
							bounceType: z
								.enum(['Permanent', 'Transient', 'Soft', 'Blocked'])
								.optional(),
							bounceSubType: z.string().max(100).optional(),
							mailboxProvider: z.string().min(1).max(100).optional(),
						})
						.optional(),
				}),
			}),
		}),
		z.object({
			campaign: z.object({
				id: z.string(),
				companyId: z.string(),
				name: z.string(),
				status: z.enum(['draft']),
				emailId: z.string(),
				targetLists: z.object({
					type: z.enum(['rules']),
					include: z.array(z.json()),
					includedSubscriberIds: z.array(z.string()),
				}),
				email: z.record(z.string(), z.json()).nullish(),
			}),
			audience: z.object({
				source: z.enum(['contacts', 'email_activity']),
				selectedCount: z.int(),
				eligibleCount: z.int(),
				selectedAt: z.string(),
			}),
		}),
		'Create a campaign for a selected group.',
		'destructive',
	),
	'campaigns.list': operation(
		'campaigns.list',
		'GET',
		'/campaigns',
		z.strictObject({
			status: z
				.enum([
					'draft',
					'scheduled',
					'sent',
					'sending',
					'cancelled',
					'paused',
					'waiting_approval',
					'rejected',
				])
				.optional(),
			label: z.string().min(1).optional(),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
			page: z.int().min(1).optional(),
		}),
		z.object({
			success: z.boolean(),
			campaigns: z.array(outputCampaignSummary).nullish(),
			pagination: z
				.object({
					limit: z.int().nullish(),
					offset: z.int().nullish(),
					count: z.int(),
					total: z.int().nullish(),
					hasMore: z.boolean().nullish(),
					page: z.int().nullish(),
					totalPages: z.int().nullish(),
				})
				.nullish(),
		}),
		'List campaigns.',
		'read',
	),
	'campaigns.create': operation(
		'campaigns.create',
		'POST',
		'/campaigns',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1),
				subject: z.string().optional(),
				previewText: z.string().nullable().optional(),
				preheaderText: z.string().nullable().optional(),
				trackingCode: z.string().max(255).nullable().optional(),
				status: z.enum(['draft', 'sent']).optional(),
				sentAt: z.iso.datetime({ offset: true }).nullable().optional(),
				html: z.string().optional(),
				blocks: z.array(z.record(z.string(), z.json())).optional(),
				prompt: z.string().min(1).optional(),
				style: z.string().optional(),
				tone: z.string().optional(),
				emailPreset: z.enum(['branded', 'minimal']).optional(),
				campaignData: z.record(z.string(), z.json()).nullable().optional(),
				computedLists: z.array(z.record(z.string(), z.json())).optional(),
				labels: z.array(z.string()).optional(),
				label: z.array(z.string().min(1)).optional(),
				templateId: z.string().min(1).optional(),
				segmentId: z.string().optional(),
				listIds: z.array(z.string()).optional(),
				targetLists: z.record(z.string(), z.json()).optional(),
				fromEmail: z.email().optional(),
				fromName: z.string().optional(),
				senderProfileId: z.string().optional(),
				replyTo: z.email().optional(),
				replyToName: z.string().optional(),
				replyProfileId: z.string().optional(),
				attachments: z.array(inputCampaignAttachmentInput).max(10).optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			campaign: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					subject: z.string().nullish(),
					emailId: z.string().nullish(),
					emailPreset: outputEmailPreset.nullish(),
					status: z.string().nullish(),
					sentAt: z.string().nullable().optional(),
					trackingCode: z.string().nullable().optional(),
					labels: z.array(z.string()).nullish(),
					targetLists: z.record(z.string(), z.json()).nullable().optional(),
					senderProfileId: z.string().nullish(),
					fromName: z.string().nullish(),
					fromEmail: z.string().nullish(),
					replyProfileId: z.string().nullable().optional(),
					replyToName: z.string().nullable().optional(),
					replyToEmail: z.string().nullable().optional(),
					attachments: z
						.array(outputStoredCampaignAttachment)
						.nullable()
						.optional(),
					url: z.string().nullish(),
					previewUrl: z.string().nullish(),
				})
				.nullish(),
			warnings: outputBlockFieldWarnings.nullish(),
			ignoredFields: outputIgnoredFields.nullish(),
		}),
		'Create campaign.',
		'destructive',
	),
	'campaigns.get': operation(
		'campaigns.get',
		'GET',
		'/campaigns/{campaignId}',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			campaign: outputCampaignDetail.nullish(),
		}),
		'Get campaign.',
		'read',
	),
	'campaigns.update': operation(
		'campaigns.update',
		'PUT',
		'/campaigns/{campaignId}',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					name: z.string().min(1).optional(),
					subject: z.string().optional(),
					previewText: z.string().nullable().optional(),
					preheaderText: z.string().nullable().optional(),
					trackingCode: z.string().max(255).nullable().optional(),
					html: z.string().optional(),
					blocks: z.array(z.record(z.string(), z.json())).optional(),
					emailPreset: z.enum(['branded', 'minimal']).optional(),
					fromEmail: z.email().optional(),
					fromName: z.string().optional(),
					senderProfileId: z.string().optional(),
					replyTo: z.email().optional(),
					replyProfileId: z.string().optional(),
					replyToName: z.string().optional(),
					ccEmails: z.array(z.email()).max(10).nullable().optional(),
					bccEmails: z.array(z.email()).max(10).nullable().optional(),
					attachments: z
						.array(inputCampaignAttachmentInput)
						.max(10)
						.nullable()
						.optional(),
					labels: z.array(z.string()).optional(),
					label: z.array(z.string().min(1)).optional(),
					campaignData: z.record(z.string(), z.json()).nullable().optional(),
					computedLists: z
						.array(z.record(z.string(), z.json()))
						.max(20)
						.optional(),
					targetLists: z.record(z.string(), z.json()).nullable().optional(),
					segmentId: z.string().optional(),
					listIds: z.array(z.string()).optional(),
					sendTimeOptimization: z.boolean().optional(),
					sendTimeWindowHours: z.int().min(1).max(24).optional(),
					maxRecipients: z.int().min(1).max(10000000).nullable().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			campaign: z.object({
				id: z.string(),
				name: z.string().nullish(),
				subject: z.string().nullish(),
				emailId: z.string().nullish(),
				emailPreset: outputEmailPreset.nullish(),
				status: z.string().nullish(),
				maxRecipients: z.int().min(1).max(10000000).nullable().optional(),
				labels: z.array(z.string()).nullish(),
				targetLists: z.record(z.string(), z.json()).nullable().optional(),
				replyProfileId: z.string().nullable().optional(),
				replyToName: z.string().nullable().optional(),
				replyToEmail: z.string().nullable().optional(),
				ccEmails: z.array(z.string()).nullable().optional(),
				bccEmails: z.array(z.string()).nullable().optional(),
				attachments: z
					.array(outputStoredCampaignAttachment)
					.nullable()
					.optional(),
				url: z.string().nullish(),
				previewUrl: z.string().nullish(),
			}),
			warnings: outputBlockFieldWarnings.nullish(),
			ignoredFields: outputIgnoredFields.nullish(),
		}),
		"Update a draft campaign or a paused campaign's content.",
		'destructive',
	),
	'campaigns.delete': operation(
		'campaigns.delete',
		'DELETE',
		'/campaigns/{campaignId}',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ success: z.boolean() }),
		'Delete campaign.',
		'destructive',
	),
	'campaigns.getCampaignAudience': operation(
		'campaigns.getCampaignAudience',
		'GET',
		'/campaigns/{campaignId}/audience',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			campaignId: z.string().nullish(),
			campaignName: z.string().nullish(),
			status: z.string().nullish(),
			scheduledAt: z.string().nullable().optional(),
			audience: outputResolvedCampaignAudience.nullish(),
			recipientCount: z.int().nullish(),
			targetLists: z.record(z.string(), z.json()).nullable().optional(),
		}),
		'Get campaign audience.',
		'read',
	),
	'campaigns.schedule': operation(
		'campaigns.schedule',
		'POST',
		'/campaigns/{campaignId}/schedule',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({
				scheduledAt: z.iso.datetime({ offset: true }),
				targetLists: z.record(z.string(), z.json()).optional(),
				listIds: z.array(z.string()).optional(),
				sendTimeOptimization: z.boolean().optional(),
				sendTimeWindowHours: z.int().min(1).max(24).optional(),
				spreadOverHours: z.number().min(1).max(72).nullable().optional(),
				maxRecipients: z.int().min(1).max(10000000).nullable().optional(),
				sendInRecipientTimezone: z.boolean().optional(),
				scheduledTimezone: z.string().max(64).nullable().optional(),
				recurringInterval: z.enum(['weekly', 'monthly']).nullable().optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			message: z.string().nullish(),
			scheduledAt: z.string(),
			jobId: z.string().nullable().optional(),
			previewUrl: z.string(),
			campaign: z.object({
				id: z.string(),
				name: z.string().nullish(),
				subject: z.string().nullish(),
				status: z.enum(['scheduled', 'waiting_approval']).nullish(),
				maxRecipients: z.int().min(1).max(10000000).nullable().optional(),
				estimatedRecipientCount: z.int().min(0).nullable().optional(),
				labels: z.array(z.string()).nullish(),
				scheduledAt: z.string().nullish(),
				sendInRecipientTimezone: z.boolean().nullish(),
				scheduledTimezone: z.string().nullable().optional(),
				url: z.string().nullish(),
				previewUrl: z.string().nullish(),
			}),
		}),
		'Schedule campaign.',
		'destructive',
	),
	'campaigns.send': operation(
		'campaigns.send',
		'POST',
		'/campaigns/{campaignId}/send',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					targetLists: z.record(z.string(), z.json()).optional(),
					listIds: z.array(z.string()).optional(),
					sendTimeOptimization: z.boolean().optional(),
					sendTimeWindowHours: z.int().min(1).max(24).optional(),
					spreadOverHours: z.number().min(1).max(72).nullable().optional(),
					maxRecipients: z.int().min(1).max(10000000).nullable().optional(),
				})
				.optional(),
		}),
		z.object({
			success: z.boolean(),
			scheduledAt: z.string(),
			previewUrl: z.string(),
			campaign: z.record(z.string(), z.json()),
		}),
		'Send campaign immediately.',
		'destructive',
	),
	'campaigns.check': operation(
		'campaigns.check',
		'POST',
		'/campaigns/{campaignId}/check',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputCheckEmailRequest.optional(),
		}),
		outputCheckEmailResponse,
		'Check campaign before sending.',
		'destructive',
	),
	'campaigns.render': operation(
		'campaigns.render',
		'POST',
		'/campaigns/{campaignId}/render',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputRenderEmailRequest.optional(),
		}),
		outputRenderEmailResponse,
		'Render campaign HTML.',
		'read',
	),
	'templates.check': operation(
		'templates.check',
		'POST',
		'/templates/{templateId}/check',
		z.strictObject({
			templateId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputCheckEmailRequest.optional(),
		}),
		outputCheckEmailResponse,
		'Check template.',
		'read',
	),
	'templates.render': operation(
		'templates.render',
		'POST',
		'/templates/{templateId}/render',
		z.strictObject({
			templateId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputRenderEmailRequest.optional(),
		}),
		outputRenderEmailResponse,
		'Render template HTML.',
		'read',
	),
	'campaigns.sendCampaignTest': operation(
		'campaigns.sendCampaignTest',
		'POST',
		'/campaigns/{campaignId}/test',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({ to: z.email() }),
		}),
		z.object({
			success: z.boolean(),
			message: z.string().nullish(),
			campaignId: z.string().nullish(),
			recipientEmail: z.string().nullish(),
			emailSendId: z.string().nullish(),
			jobId: z.string().nullish(),
		}),
		'Send campaign test.',
		'destructive',
	),
	'campaigns.unschedule': operation(
		'campaigns.unschedule',
		'POST',
		'/campaigns/{campaignId}/unschedule',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			campaign: outputCampaignDetail.nullish(),
		}),
		'Unschedule campaign.',
		'destructive',
	),
	'campaigns.cancel': operation(
		'campaigns.cancel',
		'POST',
		'/campaigns/{campaignId}/cancel',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			campaign: outputCampaignDetail.nullish(),
		}),
		'Cancel campaign.',
		'destructive',
	),
	'campaigns.pause': operation(
		'campaigns.pause',
		'POST',
		'/campaigns/{campaignId}/pause',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			campaign: outputCampaignDetail.nullish(),
		}),
		'Pause campaign.',
		'destructive',
	),
	'campaigns.saveCampaignAudienceAsSegment': operation(
		'campaigns.saveCampaignAudienceAsSegment',
		'POST',
		'/campaigns/{campaignId}/save-segment',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					name: z.string().min(1).max(255).optional(),
					description: z.string().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				)
				.optional(),
		}),
		z.object({
			success: z.boolean(),
			campaignId: z.string().nullish(),
			segment: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					filters: z.array(z.record(z.string(), z.json())).nullish(),
					filterJoinOperator: z.enum(['and', 'or']).nullish(),
					format: z.enum(['v1', 'v2']).nullish(),
					root: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			omitsManualAdjustments: z.boolean().nullish(),
			includesOpenerExclusions: z.boolean().nullish(),
			warnings: z.array(z.string()).nullish(),
		}),
		'Save campaign audience as segment.',
		'destructive',
	),
	'campaigns.resume': operation(
		'campaigns.resume',
		'POST',
		'/campaigns/{campaignId}/resume',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					spreadOverHours: z.int().min(1).max(72).nullable().optional(),
				})
				.optional(),
		}),
		z.object({
			success: z.boolean(),
			campaign: outputCampaignDetail.nullish(),
		}),
		'Resume campaign.',
		'destructive',
	),
	'campaigns.duplicate': operation(
		'campaigns.duplicate',
		'POST',
		'/campaigns/{campaignId}/duplicate',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					mode: z.enum(['campaign', 'ab_test', 'variant']).optional(),
					variantId: z.string().optional(),
				})
				.optional(),
		}),
		z.object({
			success: z.boolean(),
			campaign: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					type: outputCampaignChannel.nullish(),
					subject: z.string().nullish(),
					emailId: z.string().nullish(),
					emailPreset: outputEmailPreset.nullish(),
					hasAudience: z.boolean().nullish(),
					status: outputCampaignStatus.nullish(),
					rejectionComment: z.string().nullable().optional(),
					rejectionCategory: outputCampaignRejectionCategory.nullish(),
					rejectedAt: z.string().nullable().optional(),
					trackingCode: z.string().nullable().optional(),
					labels: z.array(z.string()).nullish(),
					scheduledAt: z.string().nullable().optional(),
					sentAt: z.string().nullable().optional(),
					createdAt: z.string().nullish(),
					spreadOverHours: z.int().nullable().optional(),
					sendTimeOptimization: z.boolean().nullish(),
					sendTimeWindowHours: z.int().min(1).max(24).nullable().optional(),
					sendInRecipientTimezone: z.boolean().nullish(),
					scheduledTimezone: z.string().nullable().optional(),
					maxRecipients: z.int().min(1).max(10000000).nullable().optional(),
					publicArchive: z.boolean().nullish(),
					archiveUrl: z.string().nullable().optional(),
					archiveLive: z.boolean().nullish(),
					preheader: z.string().nullish(),
					preheaderText: z.string().nullish(),
					blocks: z.array(outputEmailBlock).nullish(),
					emailTheme: z.record(z.string(), z.json()).nullable().optional(),
					fontFamily: z.string().nullable().optional(),
					campaignData: z.record(z.string(), z.json()).nullable().optional(),
					computedLists: z.array(z.record(z.string(), z.json())).nullish(),
					targetLists: z.record(z.string(), z.json()).nullable().optional(),
					senderProfileId: z.string().nullish(),
					fromName: z.string().nullable().optional(),
					fromEmail: z.string().nullable().optional(),
					replyProfileId: z.string().nullable().optional(),
					replyToName: z.string().nullable().optional(),
					replyToEmail: z.string().nullable().optional(),
					ccEmails: z.array(z.string()).nullable().optional(),
					bccEmails: z.array(z.string()).nullable().optional(),
					attachments: z
						.array(outputStoredCampaignAttachment)
						.nullable()
						.optional(),
					shareUrl: z.string().nullable().optional(),
				})
				.nullish(),
		}),
		'Duplicate campaign.',
		'destructive',
	),
	'campaigns.resendCampaignToNonOpeners': operation(
		'campaigns.resendCampaignToNonOpeners',
		'POST',
		'/campaigns/{campaignId}/resend-to-non-openers',
		z.strictObject({
			campaignId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			campaign: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					type: outputCampaignChannel.nullish(),
					subject: z.string().nullish(),
					emailId: z.string().nullish(),
					emailPreset: outputEmailPreset.nullish(),
					hasAudience: z.boolean().nullish(),
					status: outputCampaignStatus.nullish(),
					rejectionComment: z.string().nullable().optional(),
					rejectionCategory: outputCampaignRejectionCategory.nullish(),
					rejectedAt: z.string().nullable().optional(),
					trackingCode: z.string().nullable().optional(),
					labels: z.array(z.string()).nullish(),
					scheduledAt: z.string().nullable().optional(),
					sentAt: z.string().nullable().optional(),
					createdAt: z.string().nullish(),
					spreadOverHours: z.int().nullable().optional(),
					sendTimeOptimization: z.boolean().nullish(),
					sendTimeWindowHours: z.int().min(1).max(24).nullable().optional(),
					sendInRecipientTimezone: z.boolean().nullish(),
					scheduledTimezone: z.string().nullable().optional(),
					maxRecipients: z.int().min(1).max(10000000).nullable().optional(),
					publicArchive: z.boolean().nullish(),
					archiveUrl: z.string().nullable().optional(),
					archiveLive: z.boolean().nullish(),
					preheader: z.string().nullish(),
					preheaderText: z.string().nullish(),
					blocks: z.array(outputEmailBlock).nullish(),
					emailTheme: z.record(z.string(), z.json()).nullable().optional(),
					fontFamily: z.string().nullable().optional(),
					campaignData: z.record(z.string(), z.json()).nullable().optional(),
					computedLists: z.array(z.record(z.string(), z.json())).nullish(),
					targetLists: z.record(z.string(), z.json()).nullable().optional(),
					senderProfileId: z.string().nullish(),
					fromName: z.string().nullable().optional(),
					fromEmail: z.string().nullable().optional(),
					replyProfileId: z.string().nullable().optional(),
					replyToName: z.string().nullable().optional(),
					replyToEmail: z.string().nullable().optional(),
					ccEmails: z.array(z.string()).nullable().optional(),
					bccEmails: z.array(z.string()).nullable().optional(),
					attachments: z
						.array(outputStoredCampaignAttachment)
						.nullable()
						.optional(),
					shareUrl: z.string().nullable().optional(),
				})
				.nullish(),
			estimatedNonOpenerCount: z.int().nullish(),
		}),
		'Resend campaign to non-openers.',
		'destructive',
	),
	'sequences.list': operation(
		'sequences.list',
		'GET',
		'/sequences',
		z.strictObject({
			status: inputSequenceStatus.optional(),
			search: z.string().optional(),
			labels: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
			page: z.int().min(1).optional(),
			label: z.string().min(1).optional(),
		}),
		z.object({
			success: z.boolean(),
			sequences: z.array(outputSequenceListItem).nullish(),
			pagination: z
				.object({
					limit: z.int().nullable().optional(),
					offset: z.int().nullish(),
					count: z.int(),
					total: z.int().nullish(),
					hasMore: z.boolean().nullish(),
					page: z.int().nullish(),
					totalPages: z.int().nullish(),
				})
				.nullish(),
		}),
		'List sequences.',
		'read',
	),
	'sequences.create': operation(
		'sequences.create',
		'POST',
		'/sequences',
		z.strictObject({ body: inputSequenceCreateRequest }),
		outputSequenceCreateResponse,
		'Create sequence.',
		'write',
	),
	'sequences.editSequenceEmails': operation(
		'sequences.editSequenceEmails',
		'POST',
		'/sequences/{sequenceId}/emails/edit',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({
				prompt: z.string().min(1).max(2000),
				emailIds: z.array(z.string()).min(1).max(12).optional(),
				sectionIds: z.array(z.string()).max(50).optional(),
				dryRun: z.boolean().optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			dryRun: z.boolean().nullish(),
			emails: z
				.array(
					z.object({
						emailId: z.string().nullish(),
						nodeId: z.string().nullish(),
						label: z.string().nullish(),
						status: z.enum(['changed', 'unchanged', 'failed']),
						saved: z.boolean().nullish(),
						summary: z.string().nullable().optional(),
						error: z.string().nullable().optional(),
						subject: z.string().nullable().optional(),
						previewText: z.string().nullable().optional(),
						blocks: z
							.array(z.record(z.string(), z.json()))
							.nullable()
							.optional(),
						emailTheme: z.record(z.string(), z.json()).nullable().optional(),
						fontFamily: z.string().nullable().optional(),
					}),
				)
				.nullish(),
			skipped: z
				.array(
					z.object({
						nodeId: z.string().nullish(),
						label: z.string().nullish(),
						emailId: z.string().nullable().optional(),
						reason: z.enum(['ab_test', 'no_email', 'shared_email']).nullish(),
					}),
				)
				.nullish(),
		}),
		'Edit sequence emails with AI.',
		'destructive',
	),
	'sequences.get': operation(
		'sequences.get',
		'GET',
		'/sequences/{sequenceId}',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			sequence: outputSequenceDetails.nullish(),
		}),
		'Get sequence.',
		'read',
	),
	'sequences.update': operation(
		'sequences.update',
		'PUT',
		'/sequences/{sequenceId}',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSequenceUpdateRequest,
		}),
		z.object({
			success: z.boolean(),
			warnings: outputBlockFieldWarnings.nullish(),
			sequence: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					publicName: z.string().nullable().optional(),
					status: outputSequenceStatus.nullish(),
					enrollmentPaused: z.boolean().nullish(),
					updatedEmailCount: z.number().nullish(),
					updatedSmsStepCount: z.number().nullish(),
					updatedSubscriberStepCount: z.number().nullish(),
					sendToNotSubscribed: z.boolean().nullish(),
					stopCondition: outputSequenceStopCondition.nullish(),
					sendingWindow: z
						.union([outputSequenceSendingWindow, z.null()])
						.nullish(),
					keyDates: z.union([outputSequenceKeyDates, z.null()]).nullish(),
					audienceAutoEnroll: z
						.union([outputSequenceAudienceAutoEnroll, z.null()])
						.nullish(),
					bccEmails: z.array(z.string()).nullable().optional(),
					addedBranchNodeId: z.string().nullish(),
					addedBranchPathNodeIds: z
						.record(z.string(), z.array(z.string()))
						.nullish(),
					insertedNodeIds: z.array(z.string()).nullish(),
					insertedEmailIds: z.array(z.string()).nullish(),
					insertedEmailCount: z.number().nullish(),
					graphEditAction: z
						.enum([
							'move_node',
							'delete_node',
							'duplicate_node',
							'replace_edges',
						])
						.nullish(),
					movedNodeId: z.string().nullish(),
					deletedNodeId: z.string().nullish(),
					duplicatedNodeId: z.string().nullish(),
					replacedEdgeCount: z.number().nullish(),
					graphRevision: z.string().nullish(),
					migratedRecipientCount: z.number().nullish(),
					completedRecipientCount: z.number().nullish(),
				})
				.nullish(),
		}),
		'Update sequence.',
		'write',
	),
	'sequences.delete': operation(
		'sequences.delete',
		'DELETE',
		'/sequences/{sequenceId}',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			message: z.string().nullish(),
			sequenceId: z.string().nullish(),
			status: outputSequenceStatus.nullish(),
			enrollmentPaused: z.boolean().nullish(),
			effectiveStatus: outputSequenceEffectiveStatus.nullish(),
			acceptsNewEnrollments: z.boolean().nullish(),
			processesExistingEnrollments: z.boolean().nullish(),
			effectiveStatusSummary: z.string().nullish(),
			warnings: z.array(z.string()).nullish(),
			contactsInSequence: z.int().min(0).nullish(),
		}),
		'Delete sequence.',
		'destructive',
	),
	'sequences.simulate': operation(
		'sequences.simulate',
		'GET',
		'/sequences/{sequenceId}/simulate',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			subscriberId: z.string().optional(),
			email: z.email().optional(),
			limit: z.int().min(1).max(25).optional(),
		}),
		z.object({
			success: z.boolean(),
			sequenceId: z.string(),
			sequenceName: z.string().nullish(),
			status: z.string().nullish(),
			sendsMail: z.boolean(),
			enrollment: z.record(z.string(), z.json()),
			readiness: z.object({
				ready: z.boolean().nullish(),
				errors: z.array(z.string()).nullish(),
				warnings: z.array(z.string()).nullish(),
			}),
			path: z.record(z.string(), z.json()).nullable().optional(),
		}),
		'Simulate sequence.',
		'read',
	),
	'sequences.sendSequenceTestEmail': operation(
		'sequences.sendSequenceTestEmail',
		'POST',
		'/sequences/{sequenceId}/nodes/{nodeId}/test',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			nodeId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({
				recipients: z.array(z.email()).min(1).max(10),
				customAttributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			message: z.string().nullish(),
			sequenceId: z.string(),
			nodeId: z.string(),
			results: z.array(
				z.object({
					recipientEmail: z.string(),
					emailSendId: z.string(),
					jobId: z.string(),
				}),
			),
		}),
		'Send a sequence step test.',
		'destructive',
	),
	'sequences.enable': operation(
		'sequences.enable',
		'POST',
		'/sequences/{sequenceId}/enable',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputSequenceActionResponse,
		'Enable sequence.',
		'destructive',
	),
	'sequences.pauseSequenceEnrollments': operation(
		'sequences.pauseSequenceEnrollments',
		'POST',
		'/sequences/{sequenceId}/pause-enrollments',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputSequenceActionResponse,
		'Pause sequence enrollments.',
		'destructive',
	),
	'sequences.resumeSequenceEnrollments': operation(
		'sequences.resumeSequenceEnrollments',
		'POST',
		'/sequences/{sequenceId}/resume-enrollments',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputSequenceActionResponse,
		'Resume sequence enrollments.',
		'destructive',
	),
	'sequences.disable': operation(
		'sequences.disable',
		'POST',
		'/sequences/{sequenceId}/disable',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputSequenceActionResponse,
		'Disable sequence.',
		'destructive',
	),
	'sequences.duplicate': operation(
		'sequences.duplicate',
		'POST',
		'/sequences/{sequenceId}/duplicate',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					name: z.string().min(1).optional(),
					targetCompanyId: z.string().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				)
				.optional(),
		}),
		z.object({
			success: z.boolean(),
			sequence: outputSequenceSummary.nullish(),
			nodes: z.array(outputSequenceNode).nullish(),
			edges: z.array(outputSequenceGraphEdgeInput).nullish(),
		}),
		'Duplicate sequence.',
		'write',
	),
	'sequences.archive': operation(
		'sequences.archive',
		'POST',
		'/sequences/{sequenceId}/archive',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			sequence: outputSequenceSummary.nullish(),
		}),
		'Archive sequence.',
		'destructive',
	),
	'sequences.unarchive': operation(
		'sequences.unarchive',
		'POST',
		'/sequences/{sequenceId}/unarchive',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			sequence: outputSequenceSummary.nullish(),
		}),
		'Restore archived sequence.',
		'destructive',
	),
	'sequences.listSequenceEnrollments': operation(
		'sequences.listSequenceEnrollments',
		'GET',
		'/sequences/{sequenceId}/enrollments',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			status: z.string().optional(),
			currentNodeId: z.string().optional(),
			subscriberId: z.string().optional(),
			email: z.email().optional(),
			sort: z
				.enum([
					'enrolled_at_desc',
					'enrolled_at_asc',
					'wait_until_asc',
					'wait_until_desc',
				])
				.optional(),
			stopConditionMatch: z.boolean().optional(),
			limit: z.int().min(1).max(500).optional(),
			offset: z.int().min(0).optional(),
		}),
		outputSequenceEnrollmentListResponse,
		'List sequence enrollments.',
		'read',
	),
	'sequences.getSequenceEnrollment': operation(
		'sequences.getSequenceEnrollment',
		'GET',
		'/sequences/{sequenceId}/enrollments/{enrollmentId}',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			enrollmentId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputSequenceEnrollmentGetResponse,
		'Get sequence enrollment.',
		'read',
	),
	'sequences.cancelSequenceEnrollments': operation(
		'sequences.cancelSequenceEnrollments',
		'POST',
		'/sequences/{sequenceId}/enrollments/cancel',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSequenceEnrollmentCancelRequest,
		}),
		outputSequenceEnrollmentCancelResponse,
		'Cancel sequence enrollments.',
		'destructive',
	),
	'sequences.moveSequenceEnrollments': operation(
		'sequences.moveSequenceEnrollments',
		'POST',
		'/sequences/{sequenceId}/enrollments/move',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSequenceEnrollmentMoveRequest,
		}),
		outputSequenceEnrollmentMoveResponse,
		'Move sequence enrollments.',
		'destructive',
	),
	'sequences.pauseSequenceSubscribers': operation(
		'sequences.pauseSequenceSubscribers',
		'POST',
		'/sequences/{sequenceId}/enrollments/pause',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSequenceEnrollmentPauseRequest,
		}),
		outputSequenceEnrollmentPauseResponse,
		'Pause subscribers in a sequence.',
		'destructive',
	),
	'sequences.resumeSequenceSubscribers': operation(
		'sequences.resumeSequenceSubscribers',
		'POST',
		'/sequences/{sequenceId}/enrollments/resume',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSequenceEnrollmentResumeRequest,
		}),
		outputSequenceEnrollmentResumeResponse,
		'Resume paused subscribers in a sequence.',
		'destructive',
	),
	'sequences.enrollSubscribersInSequence': operation(
		'sequences.enrollSubscribersInSequence',
		'POST',
		'/sequences/{sequenceId}/enroll',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					emails: z.array(z.email()).optional(),
					subscriberIds: z.array(z.string()).optional(),
					targetNodeId: z.string().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			enrolled: z.int().nullish(),
			skipped: z.int().nullish(),
			notFound: z.array(z.string()).nullish(),
			targetNodeId: z.string().nullish(),
			scheduledFor: z.string().nullish(),
		}),
		'Enroll subscribers in sequence.',
		'destructive',
	),
	'sequences.estimateSequenceAudienceEnrollment': operation(
		'sequences.estimateSequenceAudienceEnrollment',
		'POST',
		'/sequences/{sequenceId}/enroll-audience/estimate',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({ audience: inputSequenceAudience }),
		}),
		z.object({
			success: z.boolean(),
			matchingCount: z.int().nullish(),
			alreadyEnrolledCount: z.int().nullish(),
			enrollableCount: z.int().nullish(),
		}),
		'Estimate a sequence audience enrollment.',
		'read',
	),
	'sequences.enrollSequenceAudience': operation(
		'sequences.enrollSequenceAudience',
		'POST',
		'/sequences/{sequenceId}/enroll-audience',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({
				audience: inputSequenceAudience,
				targetNodeId: z.string().nullable().optional(),
				scheduledFor: z.iso.datetime({ offset: true }).nullable().optional(),
				spreadOverHours: z.int().min(1).max(168).nullable().optional(),
				data: z.record(z.string(), z.json()).nullable().optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			audienceEnrollment: outputSequenceAudienceEnrollment.nullish(),
			message: z.string().nullish(),
		}),
		'Enroll an audience in a sequence.',
		'destructive',
	),
	'sequences.listSequenceAudienceEnrollments': operation(
		'sequences.listSequenceAudienceEnrollments',
		'GET',
		'/sequences/{sequenceId}/audience-enrollments',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			limit: z.int().min(1).max(100).optional(),
		}),
		z.object({
			success: z.boolean(),
			audienceEnrollments: z.array(outputSequenceAudienceEnrollment).nullish(),
		}),
		'List audience enrollment runs.',
		'read',
	),
	'sequences.getSequenceAudienceEnrollment': operation(
		'sequences.getSequenceAudienceEnrollment',
		'GET',
		'/sequences/{sequenceId}/audience-enrollments/{runId}',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			runId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			audienceEnrollment: outputSequenceAudienceEnrollment.nullish(),
		}),
		'Get an audience enrollment run.',
		'read',
	),
	'sequences.cancelSequenceAudienceEnrollment': operation(
		'sequences.cancelSequenceAudienceEnrollment',
		'POST',
		'/sequences/{sequenceId}/audience-enrollments/{runId}/cancel',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			runId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			audienceEnrollment: outputSequenceAudienceEnrollment.nullish(),
			message: z.string().nullish(),
		}),
		'Cancel an audience enrollment run.',
		'destructive',
	),
	'sequences.getSequenceStats': operation(
		'sequences.getSequenceStats',
		'GET',
		'/sequences/{sequenceId}/stats',
		z.strictObject({
			sequenceId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			period: z.enum(['1h', '24h', '7d', '30d', '90d']).optional(),
			start: z.iso.datetime({ offset: true }).optional(),
			end: z.iso.datetime({ offset: true }).optional(),
			includeMachineEngagement: z.boolean().optional(),
		}),
		z.object({
			success: z.boolean(),
			sequenceId: z.string().nullish(),
			period: z.string().nullish(),
			stats: outputEngagementStats.nullish(),
			enrollmentCounts: outputSequenceEnrollmentCounts.nullish(),
			pausedEnrollments: outputSequencePausedEnrollmentCounts.nullish(),
			enrollmentSkipped: z
				.object({
					count: z.int(),
					byReason: z.record(z.string(), z.int()).nullish(),
				})
				.nullish(),
			steps: z
				.array(
					z.object({
						step: z.int().nullish(),
						nodeId: z.string().nullish(),
						subject: z.string().nullable().optional(),
						stats: outputEngagementStats.nullish(),
						failedCount: z.int().nullish(),
						failedSubscribers: z
							.array(
								z.object({
									subscriberId: z.string().nullish(),
									email: z.string().nullable().optional(),
									failedAt: z.string().nullish(),
									failedReason: z.string().nullable().optional(),
								}),
							)
							.nullish(),
						polls: z.array(outputPollResultsSummary).nullish(),
					}),
				)
				.nullish(),
			recommendations: outputRecommendationMetrics.nullish(),
		}),
		'Get sequence stats.',
		'read',
	),
	'templates.list': operation(
		'templates.list',
		'GET',
		'/templates',
		z.strictObject({
			isTemplate: z.boolean().optional(),
			label: z.string().min(1).optional(),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
			page: z.int().min(1).optional(),
		}),
		z.object({
			success: z.boolean(),
			companyId: z.string().nullish(),
			emailLocalizationConfig: z.record(z.string(), z.json()).nullish(),
			templates: z.array(outputTemplateSummary).nullish(),
			pagination: z
				.object({
					limit: z.int().nullish(),
					offset: z.int().nullish(),
					count: z.int(),
					total: z.int().nullish(),
					hasMore: z.boolean().nullish(),
					page: z.int().nullish(),
					totalPages: z.int().nullish(),
				})
				.nullish(),
		}),
		'List templates.',
		'read',
	),
	'templates.create': operation(
		'templates.create',
		'POST',
		'/templates',
		z.strictObject({
			body: z
				.strictObject({
					name: z.string().min(1),
					subject: z.string().optional(),
					previewText: z.string().nullable().optional(),
					html: z.string().min(1).optional(),
					blocks: z.array(z.record(z.string(), z.json())).min(1).optional(),
					prompt: z.string().min(1).optional(),
					style: z.string().optional(),
					tone: z.string().optional(),
					labels: z.array(z.string()).optional(),
					label: z.array(z.string().min(1)).optional(),
					isTemplate: z.boolean().optional(),
				})
				.refine(
					hasSingleContentSource,
					'Choose exactly one of prompt, html or blocks. Include subject with html or blocks.',
				),
		}),
		z.object({
			success: z.boolean(),
			template: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					subject: z.string().nullish(),
					labels: z.array(z.string()).nullish(),
					isTemplate: z.boolean().nullish(),
				})
				.nullish(),
			warnings: outputBlockFieldWarnings.nullish(),
		}),
		'Create template.',
		'write',
	),
	'templates.get': operation(
		'templates.get',
		'GET',
		'/templates/{templateId}',
		z.strictObject({
			templateId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			template: outputTemplateDetail.nullish(),
			transactional: z.record(z.string(), z.json()).nullable().optional(),
		}),
		'Get template.',
		'read',
	),
	'templates.update': operation(
		'templates.update',
		'PUT',
		'/templates/{templateId}',
		z.strictObject({
			templateId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					name: z.string().min(1).optional(),
					subject: z.string().optional(),
					previewText: z.string().nullable().optional(),
					html: z.string().optional(),
					blocks: z.array(z.record(z.string(), z.json())).optional(),
					labels: z.array(z.string()).optional(),
					label: z.array(z.string().min(1)).optional(),
					isTemplate: z.boolean().optional(),
					updates: z.json().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			template: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					subject: z.string().nullish(),
					previewText: z.string().nullable().optional(),
					labels: z.array(z.string()).nullish(),
					isTemplate: z.boolean().nullish(),
				})
				.nullish(),
			transactional: z.record(z.string(), z.json()).nullable().optional(),
			warnings: outputBlockFieldWarnings.nullish(),
		}),
		'Update template.',
		'write',
	),
	'templates.delete': operation(
		'templates.delete',
		'DELETE',
		'/templates/{templateId}',
		z.strictObject({
			templateId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			message: z.string().nullish(),
			templateId: z.string().nullish(),
		}),
		'Delete template.',
		'destructive',
	),
	'sequences.listSequenceTemplates': operation(
		'sequences.listSequenceTemplates',
		'GET',
		'/sequences/templates',
		z.strictObject({
			websiteType: z
				.enum([
					'company',
					'all',
					'saas',
					'content',
					'ecommerce',
					'offline',
					'mobile_app',
					'other',
				])
				.optional(),
		}),
		z.object({
			success: z.boolean(),
			websiteType: z.string().nullable().optional(),
			templates: z.array(outputSequenceTemplateSummary).nullish(),
		}),
		'List sequence templates.',
		'read',
	),
	'sequences.createSequenceFromTemplate': operation(
		'sequences.createSequenceFromTemplate',
		'POST',
		'/sequences/from-template',
		z.strictObject({
			body: z.strictObject({
				templateId: z.string().min(1),
				name: z.string().min(1).max(255).optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			sequence: z
				.object({
					id: z.string(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					templateId: z.string().nullish(),
					trigger: z.record(z.string(), z.json()).nullish(),
					channels: z.array(z.enum(['push', 'in_app', 'email'])).nullish(),
					channelStrategy: z
						.enum(['push_first_email_fallback'])
						.nullable()
						.optional(),
					frequencyCapEnabled: z.boolean().nullish(),
					goalId: z.string().nullable().optional(),
					emailCount: z.int().nullish(),
					pushCount: z.int().nullish(),
					inAppCount: z.int().nullish(),
					enrichmentStatus: z.enum(['processing', 'not_needed']).nullish(),
				})
				.nullish(),
			message: z.string().nullish(),
		}),
		'Create sequence from template.',
		'write',
	),
	'sms.getSmsSettings': operation(
		'sms.getSmsSettings',
		'GET',
		'/sms/settings',
		z.strictObject({}),
		z.object({
			success: z.boolean(),
			sms: z
				.object({
					enabled: z.boolean().nullish(),
					planEligible: z.boolean().nullish(),
					creditsBalance: z.number().nullish(),
					brandPrefix: z.string().nullable().optional(),
					numbers: z
						.array(
							z.object({
								id: z.string(),
								e164: z.string().nullish(),
								label: z.string().nullable().optional(),
								brandPrefix: z.string().nullable().optional(),
								linkShorteningEnabled: z.boolean().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
					readyToSend: z.boolean().nullish(),
				})
				.nullish(),
			message: z.string().nullish(),
		}),
		'Get SMS settings.',
		'read',
	),
	'sms.updateSmsNumberLabel': operation(
		'sms.updateSmsNumberLabel',
		'PATCH',
		'/sms/numbers/{numberId}',
		z.strictObject({
			numberId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					label: z.string().min(1).max(100).nullable().optional(),
					brandPrefix: z.string().max(100).nullable().optional(),
					linkShorteningEnabled: z.boolean().optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			number: z
				.object({
					id: z.string(),
					label: z.string().nullable().optional(),
					brandPrefix: z.string().nullable().optional(),
					linkShorteningEnabled: z.boolean().nullish(),
				})
				.nullish(),
			message: z.string().nullish(),
		}),
		'Update an SMS number.',
		'write',
	),
	'sms.releaseSmsNumber': operation(
		'sms.releaseSmsNumber',
		'DELETE',
		'/sms/numbers/{numberId}',
		z.strictObject({
			numberId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			number: z.object({ id: z.string(), status: z.enum(['released']) }),
			message: z.string(),
		}),
		'Remove SMS number.',
		'destructive',
	),
	'sms.getSmsUsage': operation(
		'sms.getSmsUsage',
		'GET',
		'/sms/usage',
		z.strictObject({}),
		z.object({
			success: z.boolean(),
			usage: z.array(
				z.object({
					fromNumber: z.string(),
					totalSends: z.int(),
					delivered: z.int(),
					failed: z.int(),
					creditsCharged: z.number(),
					lastSentAt: z.string().nullable(),
					testSends: z.int(),
				}),
			),
		}),
		'Get SMS usage.',
		'read',
	),
	'sms.sendTest': operation(
		'sms.sendTest',
		'POST',
		'/sms/test',
		z.strictObject({
			body: z.strictObject({
				to: z.string(),
				text: z.string().min(1).optional(),
				imageUrls: z.array(z.string()).optional(),
				blocks: z.array(z.record(z.string(), z.json())).optional(),
				fromNumberId: z.string().max(128).optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			smsSendId: z.string().nullish(),
			toPhone: z.string().nullish(),
			message: z.string().nullish(),
		}),
		'Send a test SMS.',
		'destructive',
	),
	'webhooks.list': operation(
		'webhooks.list',
		'GET',
		'/webhooks',
		z.strictObject({}),
		z.object({
			success: z.boolean(),
			webhooks: z.array(outputOutboundWebhookEndpoint).nullish(),
		}),
		'List outbound webhooks.',
		'read',
	),
	'webhooks.create': operation(
		'webhooks.create',
		'POST',
		'/webhooks',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1),
				url: z.url({ protocol: /^https?$/ }),
				events: z.array(inputOutboundWebhookEventType).optional(),
			}),
		}),
		z.object({
			success: z.boolean(),
			webhook: outputOutboundWebhookEndpoint.nullish(),
		}),
		'Create outbound webhook.',
		'destructive',
	),
	'webhooks.update': operation(
		'webhooks.update',
		'PATCH',
		'/webhooks/{id}',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z
				.strictObject({
					name: z.string().min(1).optional(),
					url: z.url({ protocol: /^https?$/ }).optional(),
					status: z.enum(['enabled', 'disabled']).optional(),
					events: z.array(inputOutboundWebhookEventType).optional(),
				})
				.refine(
					(v) => Object.values(v).some((value) => value !== undefined),
					'Provide at least one field',
				),
		}),
		z.object({
			success: z.boolean(),
			webhook: outputOutboundWebhookEndpoint.nullish(),
		}),
		'Update outbound webhook.',
		'destructive',
	),
	'webhooks.delete': operation(
		'webhooks.delete',
		'DELETE',
		'/webhooks/{id}',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			webhook: outputOutboundWebhookEndpoint.nullish(),
		}),
		'Delete outbound webhook.',
		'destructive',
	),
	'webhooks.test': operation(
		'webhooks.test',
		'POST',
		'/webhooks/{id}/test',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			eventId: z.string().nullish(),
			queuedDeliveries: z.int().nullish(),
			delivery: outputOutboundWebhookDelivery.nullish(),
		}),
		'Send test outbound webhook.',
		'destructive',
	),
	'webhooks.listWebhookDeliveries': operation(
		'webhooks.listWebhookDeliveries',
		'GET',
		'/webhooks/{id}/deliveries',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			limit: z.int().min(1).max(100).optional(),
		}),
		z.object({
			success: z.boolean(),
			deliveries: z.array(outputOutboundWebhookDelivery).nullish(),
		}),
		'List outbound webhook deliveries.',
		'read',
	),
	'webhooks.listWebhookDeliveryAttempts': operation(
		'webhooks.listWebhookDeliveryAttempts',
		'GET',
		'/webhooks/{id}/deliveries/{deliveryId}/attempts',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			deliveryId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			attempts: z.array(outputOutboundWebhookDeliveryAttempt).nullish(),
		}),
		'List outbound webhook delivery attempts.',
		'read',
	),
	'webhooks.replayWebhookDelivery': operation(
		'webhooks.replayWebhookDelivery',
		'POST',
		'/webhooks/{id}/deliveries/{deliveryId}/replay',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			deliveryId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			success: z.boolean(),
			delivery: outputOutboundWebhookDelivery.nullish(),
		}),
		'Replay outbound webhook delivery.',
		'destructive',
	),
};
export const sequenzyEndpoints = {
	emails: {
		create: operations['emails.create'].endpoint,
		update: operations['emails.update'].endpoint,
		updateEmailBlocks: operations['emails.updateEmailBlocks'].endpoint,
	},
	emailSends: {
		list: operations['emailSends.list'].endpoint,
		get: operations['emailSends.get'].endpoint,
	},
	suppressions: {
		listRecipientSuppressions:
			operations['suppressions.listRecipientSuppressions'].endpoint,
		getRecipientSuppression:
			operations['suppressions.getRecipientSuppression'].endpoint,
		removeRecipientSuppression:
			operations['suppressions.removeRecipientSuppression'].endpoint,
	},
	subscribers: {
		list: operations['subscribers.list'].endpoint,
		create: operations['subscribers.create'].endpoint,
		previewSubscriberSequences:
			operations['subscribers.previewSubscriberSequences'].endpoint,
		getSubscriberByExternalId:
			operations['subscribers.getSubscriberByExternalId'].endpoint,
		updateSubscriberByExternalId:
			operations['subscribers.updateSubscriberByExternalId'].endpoint,
		deleteSubscriberByExternalId:
			operations['subscribers.deleteSubscriberByExternalId'].endpoint,
		getSubscriberByExternalIdPath:
			operations['subscribers.getSubscriberByExternalIdPath'].endpoint,
		updateSubscriberByExternalIdPath:
			operations['subscribers.updateSubscriberByExternalIdPath'].endpoint,
		deleteSubscriberByExternalIdPath:
			operations['subscribers.deleteSubscriberByExternalIdPath'].endpoint,
		listSubscriberNotesByExternalId:
			operations['subscribers.listSubscriberNotesByExternalId'].endpoint,
		createSubscriberNoteByExternalId:
			operations['subscribers.createSubscriberNoteByExternalId'].endpoint,
		deleteSubscriberNote:
			operations['subscribers.deleteSubscriberNote'].endpoint,
		listSubscriberNotes: operations['subscribers.listSubscriberNotes'].endpoint,
		createSubscriberNote:
			operations['subscribers.createSubscriberNote'].endpoint,
		get: operations['subscribers.get'].endpoint,
		update: operations['subscribers.update'].endpoint,
		delete: operations['subscribers.delete'].endpoint,
		addTag: operations['subscribers.addTag'].endpoint,
		addTagsBulk: operations['subscribers.addTagsBulk'].endpoint,
		removeTag: operations['subscribers.removeTag'].endpoint,
		bulkUpdate: operations['subscribers.bulkUpdate'].endpoint,
		bulkAddSubscriberTags:
			operations['subscribers.bulkAddSubscriberTags'].endpoint,
		bulkRemoveSubscriberTags:
			operations['subscribers.bulkRemoveSubscriberTags'].endpoint,
		triggerEvent: operations['subscribers.triggerEvent'].endpoint,
		triggerEventsBulk: operations['subscribers.triggerEventsBulk'].endpoint,
		importSubscriberEvents:
			operations['subscribers.importSubscriberEvents'].endpoint,
		listSubscriberAttributes:
			operations['subscribers.listSubscriberAttributes'].endpoint,
		getAccountInfo: operations['subscribers.getAccountInfo'].endpoint,
	},
	segments: {
		list: operations['segments.list'].endpoint,
		create: operations['segments.create'].endpoint,
		update: operations['segments.update'].endpoint,
		delete: operations['segments.delete'].endpoint,
		getSegmentCount: operations['segments.getSegmentCount'].endpoint,
	},
	transactional: {
		listEmails: operations['transactional.listEmails'].endpoint,
		createEmail: operations['transactional.createEmail'].endpoint,
		getEmail: operations['transactional.getEmail'].endpoint,
		updateEmail: operations['transactional.updateEmail'].endpoint,
		deleteEmail: operations['transactional.deleteEmail'].endpoint,
		sendEmail: operations['transactional.sendEmail'].endpoint,
	},
	events: {
		getEventSample: operations['events.getEventSample'].endpoint,
		getEventSchemas: operations['events.getEventSchemas'].endpoint,
	},
	senderProfiles: {
		list: operations['senderProfiles.list'].endpoint,
		update: operations['senderProfiles.update'].endpoint,
		delete: operations['senderProfiles.delete'].endpoint,
	},
	tags: {
		list: operations['tags.list'].endpoint,
		create: operations['tags.create'].endpoint,
		update: operations['tags.update'].endpoint,
		delete: operations['tags.delete'].endpoint,
		merge: operations['tags.merge'].endpoint,
	},
	lists: {
		list: operations['lists.list'].endpoint,
		create: operations['lists.create'].endpoint,
		addSubscribersToList: operations['lists.addSubscribersToList'].endpoint,
		update: operations['lists.update'].endpoint,
		delete: operations['lists.delete'].endpoint,
		removeSubscribersFromList:
			operations['lists.removeSubscribersFromList'].endpoint,
	},
	campaigns: {
		createCampaignForAudience:
			operations['campaigns.createCampaignForAudience'].endpoint,
		list: operations['campaigns.list'].endpoint,
		create: operations['campaigns.create'].endpoint,
		get: operations['campaigns.get'].endpoint,
		update: operations['campaigns.update'].endpoint,
		delete: operations['campaigns.delete'].endpoint,
		getCampaignAudience: operations['campaigns.getCampaignAudience'].endpoint,
		schedule: operations['campaigns.schedule'].endpoint,
		send: operations['campaigns.send'].endpoint,
		check: operations['campaigns.check'].endpoint,
		render: operations['campaigns.render'].endpoint,
		sendCampaignTest: operations['campaigns.sendCampaignTest'].endpoint,
		unschedule: operations['campaigns.unschedule'].endpoint,
		cancel: operations['campaigns.cancel'].endpoint,
		pause: operations['campaigns.pause'].endpoint,
		saveCampaignAudienceAsSegment:
			operations['campaigns.saveCampaignAudienceAsSegment'].endpoint,
		resume: operations['campaigns.resume'].endpoint,
		duplicate: operations['campaigns.duplicate'].endpoint,
		resendCampaignToNonOpeners:
			operations['campaigns.resendCampaignToNonOpeners'].endpoint,
	},
	templates: {
		check: operations['templates.check'].endpoint,
		render: operations['templates.render'].endpoint,
		list: operations['templates.list'].endpoint,
		create: operations['templates.create'].endpoint,
		get: operations['templates.get'].endpoint,
		update: operations['templates.update'].endpoint,
		delete: operations['templates.delete'].endpoint,
	},
	sequences: {
		list: operations['sequences.list'].endpoint,
		create: operations['sequences.create'].endpoint,
		editSequenceEmails: operations['sequences.editSequenceEmails'].endpoint,
		get: operations['sequences.get'].endpoint,
		update: operations['sequences.update'].endpoint,
		delete: operations['sequences.delete'].endpoint,
		simulate: operations['sequences.simulate'].endpoint,
		sendSequenceTestEmail:
			operations['sequences.sendSequenceTestEmail'].endpoint,
		enable: operations['sequences.enable'].endpoint,
		pauseSequenceEnrollments:
			operations['sequences.pauseSequenceEnrollments'].endpoint,
		resumeSequenceEnrollments:
			operations['sequences.resumeSequenceEnrollments'].endpoint,
		disable: operations['sequences.disable'].endpoint,
		duplicate: operations['sequences.duplicate'].endpoint,
		archive: operations['sequences.archive'].endpoint,
		unarchive: operations['sequences.unarchive'].endpoint,
		listSequenceEnrollments:
			operations['sequences.listSequenceEnrollments'].endpoint,
		getSequenceEnrollment:
			operations['sequences.getSequenceEnrollment'].endpoint,
		cancelSequenceEnrollments:
			operations['sequences.cancelSequenceEnrollments'].endpoint,
		moveSequenceEnrollments:
			operations['sequences.moveSequenceEnrollments'].endpoint,
		pauseSequenceSubscribers:
			operations['sequences.pauseSequenceSubscribers'].endpoint,
		resumeSequenceSubscribers:
			operations['sequences.resumeSequenceSubscribers'].endpoint,
		enrollSubscribersInSequence:
			operations['sequences.enrollSubscribersInSequence'].endpoint,
		estimateSequenceAudienceEnrollment:
			operations['sequences.estimateSequenceAudienceEnrollment'].endpoint,
		enrollSequenceAudience:
			operations['sequences.enrollSequenceAudience'].endpoint,
		listSequenceAudienceEnrollments:
			operations['sequences.listSequenceAudienceEnrollments'].endpoint,
		getSequenceAudienceEnrollment:
			operations['sequences.getSequenceAudienceEnrollment'].endpoint,
		cancelSequenceAudienceEnrollment:
			operations['sequences.cancelSequenceAudienceEnrollment'].endpoint,
		getSequenceStats: operations['sequences.getSequenceStats'].endpoint,
		listSequenceTemplates:
			operations['sequences.listSequenceTemplates'].endpoint,
		createSequenceFromTemplate:
			operations['sequences.createSequenceFromTemplate'].endpoint,
	},
	sms: {
		getSmsSettings: operations['sms.getSmsSettings'].endpoint,
		updateSmsNumberLabel: operations['sms.updateSmsNumberLabel'].endpoint,
		releaseSmsNumber: operations['sms.releaseSmsNumber'].endpoint,
		getSmsUsage: operations['sms.getSmsUsage'].endpoint,
		sendTest: operations['sms.sendTest'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		create: operations['webhooks.create'].endpoint,
		update: operations['webhooks.update'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
		test: operations['webhooks.test'].endpoint,
		listWebhookDeliveries:
			operations['webhooks.listWebhookDeliveries'].endpoint,
		listWebhookDeliveryAttempts:
			operations['webhooks.listWebhookDeliveryAttempts'].endpoint,
		replayWebhookDelivery:
			operations['webhooks.replayWebhookDelivery'].endpoint,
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
export const sequenzyEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const sequenzyEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const sequenzyEndpointInputSchemas = project('input');
export const sequenzyEndpointOutputSchemas = project('output');
