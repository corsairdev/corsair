// API contracts from https://docs.buttondown.com/openapi.json.
import { z } from 'zod';

export const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
// Subscriber lookup also accepts an email. Reserved characters in its
// local part are safe once the entire address is encoded as one segment.
export const subscriberId = z.union([
	pathId,
	z
		.email({ pattern: z.regexes.html5Email })
		.max(254)
		.regex(z.regexes.rfc5322Email),
]);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const httpsUrl = z.url({ protocol: /^https$/ }).refine((raw) => {
	try {
		const u = new URL(raw);
		return !u.username && !u.password && !u.hash;
	} catch {
		return false;
	}
});
const outAccount = z.looseObject({
	username: z.string(),
	email_address: z.string(),
});
const outAdvertisingSKUStatus = z.string();
const outAdvertisingSlotStatus = z.string();
const outAdvertisingSlot = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	date: z.string().nullish(),
	status: outAdvertisingSlotStatus.nullish(),
	invoice_url: z.string().nullable().nullish(),
	sku_id: z.string().nullish(),
	submission_url: z.string().nullish(),
	sponsor_company: z.string().nullish(),
	sponsor_email: z.string().nullish(),
	sponsor_name: z.string().nullish(),
	content: z.string().nullish(),
	content_image_id: z.string().nullable().nullish(),
	content_url: z.string().nullish(),
	content_approved_at: z.string().nullable().nullish(),
	content_rejected_at: z.string().nullable().nullish(),
	content_rejection_reason: z.string().nullish(),
	content_submitted_at: z.string().nullable().nullish(),
	inquiry_message: z.string().nullish(),
});
const outAdvertisingUnit = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	status: outAdvertisingSKUStatus.nullish(),
	slots: z.array(outAdvertisingSlot).nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	behavior: z.string().nullish(),
	url: z.string().nullish(),
	price: numeric.nullable().nullish(),
	allows_html: z.boolean().nullish(),
	allows_image: z.boolean().nullish(),
	max_characters: numeric.nullable().nullish(),
	submission_deadline_days: numeric.nullish(),
});
const outAdvertisingUnitPage = z.looseObject({
	results: z.array(outAdvertisingUnit),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inAdvertisingUnitInput = z.strictObject({
	title: z.string().max(100),
	description: z.string().optional(),
	behavior: z.string().optional(),
	url: httpsUrl.optional(),
	price: z.number().int().nullable().optional(),
	allows_html: z.boolean().optional(),
	allows_image: z.boolean().optional(),
	max_characters: z.number().int().nullable().optional(),
	submission_deadline_days: z.number().int().optional(),
});
const inAdvertisingUnitUpdateInput = z.strictObject({
	title: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	dates: z.array(z.string()).nullable().optional(),
	behavior: z.string().nullable().optional(),
	url: httpsUrl.nullable().optional(),
	price: z.number().int().nullable().optional(),
	allows_html: z.boolean().nullable().optional(),
	allows_image: z.boolean().nullable().optional(),
	max_characters: z.number().int().nullable().optional(),
	submission_deadline_days: z.number().int().nullable().optional(),
});
const inAdvertisingSlotUpdateInput = z.strictObject({
	content: z.string().nullable().optional(),
	content_approved_at: z.string().nullable().optional(),
	content_image_id: z.string().nullable().optional(),
	content_rejection_reason: z.string().nullable().optional(),
	content_url: httpsUrl.nullable().optional(),
	sponsor_company: z.string().nullable().optional(),
	sponsor_email: z.string().nullable().optional(),
	sponsor_name: z.string().nullable().optional(),
	status: z
		.enum(['approve', 'hold_accept', 'hold_decline', 'reject'])
		.nullable()
		.optional(),
});
const outAttachment = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	name: z.string(),
	file: z.string().nullish(),
	size: numeric.nullish(),
});
const outAttachmentPage = z.looseObject({
	results: z.array(outAttachment),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outAutomationStatus = z.string();
const outExternalEventType = z.string();
const outAddMetadataActionMetadata = z.looseObject({
	metadata: z.record(z.string(), z.json()),
});
const outDelay = z.looseObject({
	value: z.string(),
	unit: z.string(),
	time_of_day: z.string().nullable().nullish(),
});
const outTiming = z.looseObject({
	time: z.string(),
	delay: outDelay.nullable().nullish(),
});
const outAddMetadataAction = z.looseObject({
	type: z.literal('add_metadata'),
	metadata: outAddMetadataActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outArchivalMode = z.string();
const outArchivalModeActionMetadata = z.looseObject({
	archival_mode: outArchivalMode.nullable().nullish(),
	email_type: z.string().nullish(),
});
const outArchivalModeAction = z.looseObject({
	type: z.literal('update_email_type'),
	metadata: outArchivalModeActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outArenaPostActionMetadata = z.looseObject({
	channel_slug: z.string().nullish(),
	message: z.string().nullish(),
	social_account_id: numeric.nullable().nullish(),
});
const outArenaPostAction = z.looseObject({
	type: z.literal('create_arena_post'),
	metadata: outArenaPostActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outExportCollection = z.string();
const outCreateExportActionMetadata = z.looseObject({
	collections: z.array(outExportCollection),
});
const outCreateExportAction = z.looseObject({
	type: z.literal('create_export'),
	metadata: outCreateExportActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outCreateGiftSubscriberActionMetadata = z.looseObject({
	email_address_metadata_key: z.string().nullish(),
	gift_duration_months: numeric.nullish(),
	message_metadata_key: z.string().nullish(),
	newsletter_id: z.string().nullish(),
	tag_ids: z.array(z.string()).nullish(),
});
const outCreateGiftSubscriberAction = z.looseObject({
	type: z.literal('create_gift_subscriber'),
	metadata: outCreateGiftSubscriberActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outCreateSubscriberActionMetadata = z.looseObject({
	newsletter_id: z.string().nullish(),
	skip_double_optin: z.boolean().nullish(),
	tag_ids: z.array(z.string()).nullish(),
});
const outCreateSubscriberAction = z.looseObject({
	type: z.literal('create_subscriber'),
	metadata: outCreateSubscriberActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outEmptyActionMetadata = z.record(z.string(), z.json());
const outEmptyAction = z.looseObject({
	type: z.string(),
	metadata: outEmptyActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outForwardReplyActionMetadata = z.looseObject({ recipient: z.string() });
const outForwardReplyAction = z.looseObject({
	type: z.literal('forward_reply'),
	metadata: outForwardReplyActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outPostActionMetadata = z.looseObject({
	message: z.string().nullish(),
	social_account_id: numeric.nullable().nullish(),
});
const outPostAction = z.looseObject({
	type: z.string(),
	metadata: outPostActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outRemoveMetadataActionMetadata = z.looseObject({
	keys: z.array(z.string()),
});
const outRemoveMetadataAction = z.looseObject({
	type: z.literal('remove_metadata'),
	metadata: outRemoveMetadataActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outSendEmailActionMetadata = z.looseObject({
	attachment_ids: z.array(z.string()).nullish(),
	body: z.string().nullish(),
	email_id: z.string().nullish(),
	subject: z.string().nullish(),
	template: z.string().nullish(),
});
const outSendEmailAction = z.looseObject({
	type: z.literal('send_email'),
	metadata: outSendEmailActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outSendNotificationActionMetadata = z.looseObject({
	body: z.string().nullish(),
	recipient: z.string().nullish(),
});
const outSendNotificationAction = z.looseObject({
	type: z.literal('send_notification'),
	metadata: outSendNotificationActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outSendPostRequestActionMetadata = z.looseObject({
	body: z.string().nullish(),
	url: z.string().nullish(),
});
const outSendPostRequestAction = z.looseObject({
	type: z.literal('send_post_request'),
	metadata: outSendPostRequestActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outShopifyCustomerActionMetadata = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
});
const outShopifyCustomerAction = z.looseObject({
	type: z.literal('shopify_create_customer'),
	metadata: outShopifyCustomerActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outShopifySetTagsActionMetadata = z.looseObject({
	tags: z.array(z.string()),
});
const outShopifySetTagsAction = z.looseObject({
	type: z.literal('shopify_set_tags'),
	metadata: outShopifySetTagsActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outTagsActionMetadata = z.looseObject({
	newsletter_id: z.string().nullish(),
	tag_ids: z.array(z.string()).nullish(),
});
const outTagsAction = z.looseObject({
	type: z.string(),
	metadata: outTagsActionMetadata,
	timing: outTiming.nullable().nullish(),
});
const outOperator = z.string();
const outFilter = z.looseObject({
	field: z.string().nullish(),
	operator: outOperator.nullish(),
	value: z.string().nullish(),
});
const outFilterGroup = z.looseObject({
	filters: z.array(outFilter).nullish(),
	groups: z.array(z.json()),
	predicate: z.string().nullish(),
});
const outAutomation = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	name: z.string(),
	status: outAutomationStatus.nullish(),
	trigger: outExternalEventType.nullish(),
	actions: z
		.array(
			z.union([
				outAddMetadataAction,
				outArchivalModeAction,
				outArenaPostAction,
				outCreateExportAction,
				outCreateGiftSubscriberAction,
				outCreateSubscriberAction,
				outEmptyAction,
				outForwardReplyAction,
				outPostAction,
				outRemoveMetadataAction,
				outSendEmailAction,
				outSendNotificationAction,
				outSendPostRequestAction,
				outShopifyCustomerAction,
				outShopifySetTagsAction,
				outTagsAction,
			]),
		)
		.nullish(),
	filters: outFilterGroup.nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	should_evaluate_filter_after_delay: z.boolean().nullish(),
});
const outAutomationPage = z.looseObject({
	results: z.array(outAutomation),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outFailureBreakdownItem = z.looseObject({
	code: z.string(),
	count: numeric,
});
const outAnalytics = z.looseObject({
	recipients: numeric.nullish(),
	attempts: numeric.nullish(),
	deliveries: numeric.nullish(),
	opens: numeric.nullish(),
	clicks: numeric.nullish(),
	temporary_failures: numeric.nullish(),
	permanent_failures: numeric.nullish(),
	unsubscriptions: numeric.nullish(),
	complaints: numeric.nullish(),
	survey_responses: numeric.nullish(),
	webmentions: numeric.nullish(),
	page_views_lifetime: numeric.nullish(),
	page_views_30: numeric.nullish(),
	page_views_7: numeric.nullish(),
	subscriptions: numeric.nullish(),
	paid_subscriptions: numeric.nullish(),
	replies: numeric.nullish(),
	comments: numeric.nullish(),
	social_mentions: numeric.nullish(),
	temporary_failure_breakdown: z.array(outFailureBreakdownItem).nullish(),
	permanent_failure_breakdown: z.array(outFailureBreakdownItem).nullish(),
});
const outBook = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	title: z.string().nullish(),
	url: z.string().nullish(),
	image_url: z.string().nullish(),
	description: z.string().nullish(),
	year: numeric.nullable().nullish(),
	isbn: z.string().nullish(),
	shared: z.boolean().nullish(),
});
const inBookInput = z.strictObject({
	title: z.string().min(1).max(500),
	url: httpsUrl.optional(),
	image_url: httpsUrl.optional(),
	description: z.string().optional(),
	year: z.number().int().min(-2147483648).max(2147483647).nullable().optional(),
	isbn: z.string().max(20).optional(),
	shared: z.boolean().optional(),
});
const outBookPage = z.looseObject({
	results: z.array(outBook),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inBookUpdateInput = z.strictObject({
	title: z.string().max(500).nullable().optional(),
	url: httpsUrl.nullable().optional(),
	image_url: httpsUrl.nullable().optional(),
	description: z.string().nullable().optional(),
	year: z.number().int().min(-2147483648).max(2147483647).nullable().optional(),
	isbn: z.string().max(20).nullable().optional(),
	shared: z.boolean().nullable().optional(),
});
const outBulkActionType = z.string();
const outBulkActionStatus = z.string();
const outBulkAction = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	type: outBulkActionType,
	metadata: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.array(z.string()),
				z.record(z.string(), z.json()),
			]),
		)
		.nullish(),
	status: outBulkActionStatus.nullish(),
	completion_date: z.string().nullable().nullish(),
});
const outCommentStatus = z.string();
const outSubscriberUndeliverabilityReason = z.string();
const outSubscriberSource = z.string();
const outStripeCoupon = z.looseObject({
	coupon_id: z.string(),
	percent_off: z.string().nullable().nullish(),
	amount_off: numeric.nullable().nullish(),
	name: z.string().nullable().nullish(),
});
const outSubscriberType = z.string();
const outTransition = z.looseObject({
	date: z.string(),
	type: outSubscriberType,
});
const outEmailTransition = z.looseObject({
	date: z.string(),
	old_email_address: z.string().nullable().nullish(),
	new_email_address: z.string(),
});
const outFirewallReasonCode = z.string();
const outFirewallReason = z.looseObject({
	code: outFirewallReasonCode,
	reason: z.string(),
});
const outSubscriber = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	avatar_url: z.string().nullable().nullish(),
	bounce_date: z.string().nullable().nullish(),
	bounce_reason: outSubscriberUndeliverabilityReason.nullable().nullish(),
	churn_date: z.string().nullable().nullish(),
	commenting_disabled: z.boolean().nullish(),
	country: z.string().nullable().nullish(),
	email_address: z.string().nullish(),
	gift_subscription_end_date: z.string().nullable().nullish(),
	gift_subscription_message: z.string().nullable().nullish(),
	last_click_date: z.string().nullable().nullish(),
	last_open_date: z.string().nullable().nullish(),
	last_reply_date: z.string().nullable().nullish(),
	delivered_count: numeric.nullable().nullish(),
	open_count: numeric.nullable().nullish(),
	clicked_count: numeric.nullable().nullish(),
	open_rate: numeric.nullable().nullish(),
	click_rate: numeric.nullable().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	notes: z.string().nullish(),
	purchased_by: z.string().nullable().nullish(),
	purchased_message: z.string().nullable().nullish(),
	referral_code: z.string().nullish(),
	referrer_url: z.string().nullish(),
	risk_score: numeric.nullable().nullish(),
	secondary_id: numeric.nullish(),
	source: outSubscriberSource.nullish(),
	stripe_coupon: outStripeCoupon.nullable().nullish(),
	stripe_customer_id: z.string().nullable().nullish(),
	subscriber_import_id: z.string().nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	transitions: z.array(outTransition).nullish(),
	email_transitions: z.array(outEmailTransition).nullish(),
	form_id: z.string().nullable().nullish(),
	firewall_reasons: z.array(outFirewallReason).nullish(),
	type: outSubscriberType,
	undeliverability_date: z.string().nullable().nullish(),
	undeliverability_reason: outSubscriberUndeliverabilityReason
		.nullable()
		.nullish(),
	unsubscription_date: z.string().nullable().nullish(),
	unsubscription_reason: z.string().nullable().nullish(),
	upgrade_date: z.string().nullable().nullish(),
	utm_campaign: z.string().nullish(),
	utm_medium: z.string().nullish(),
	utm_source: z.string().nullish(),
	stripe_customer: z.record(z.string(), z.json()).nullable().nullish(),
	stripe_subscription: z.record(z.string(), z.json()).nullable().nullish(),
});
const outCallout = z.string();
const outEmailCommentingMode = z.string();
const outEmailType = z.string();
const outEmailSource = z.string();
const outEmailStatus = z.string();
const outNewsletterEmailTemplate = z.string();
const outEmail = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	absolute_url: z.string().nullish(),
	analytics: outAnalytics.nullable().nullish(),
	callouts: z.array(outCallout).nullish(),
	attachments: z.array(z.string()).nullable().nullish(),
	body: z.string().nullish(),
	canonical_url: z.string().nullish(),
	commenting_mode: outEmailCommentingMode.nullish(),
	description: z.string().nullish(),
	archival_mode: outArchivalMode.nullish(),
	email_type: outEmailType.nullish(),
	featured: z.boolean().nullish(),
	filters: outFilterGroup.nullish(),
	image: z.string().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	modification_date: z.string().nullish(),
	publish_date: z.string().nullable().nullish(),
	related_email_ids: z.array(z.string()).nullish(),
	secondary_id: numeric.nullable().nullish(),
	should_trigger_pay_per_email_billing: z.boolean().nullish(),
	slug: z.string().nullable().nullish(),
	source: outEmailSource.nullish(),
	status: outEmailStatus.nullish(),
	subject: z.string().nullish(),
	template: outNewsletterEmailTemplate.nullable().nullish(),
});
const outComment = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	email_id: z.string().nullish(),
	subscriber_id: z.string().nullable().nullish(),
	parent_id: z.string().nullable().nullish(),
	text: z.string().nullish(),
	status: outCommentStatus.nullish(),
	subscriber: outSubscriber.nullable().nullish(),
	email: outEmail.nullable().nullish(),
});
// Buttondown accepts a UUID, a prefixed UUID or a prefixed ULID.
const uuid = z.guid();
const ulid = /^[0-7][0-9abcdefghjkmnpqrstvwxyz]{25}$/;
function resourceId(prefix: 'em_' | 'com_' | 'att_') {
	return z.string().refine((value) => {
		if (uuid.safeParse(value).success) return true;
		if (!value.startsWith(prefix)) return false;
		const id = value.slice(prefix.length);
		return uuid.safeParse(id).success || ulid.test(id);
	});
}
const attachmentIds = z.array(resourceId('att_'));
const inCommentInput = z
	.strictObject({
		text: z.string().min(1),
		parent_id: resourceId('com_').nullish(),
		email_id: resourceId('em_').nullish(),
		subscriber_id: z.string().nullable().optional(),
	})
	.refine((body) => Boolean(body.email_id || body.parent_id));
const outCommentPage = z.looseObject({
	results: z.array(outComment),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inCommentStatus = z.enum(['pending', 'active', 'spammy']);
const inCommentUpdateInput = z.strictObject({
	status: z.enum(['active', 'spammy']),
});
const outStripeCouponPage = z.looseObject({
	results: z.array(outStripeCoupon),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inArchivalMode = z.enum([
	'archive_only',
	'disabled',
	'enabled',
	'enabled_for_paid_subscribers',
	'enabled_for_subscribers',
]);
const inEmailStatus = z.enum([
	'draft',
	'managed_by_rss',
	'about_to_send',
	'scheduled',
	'in_flight',
	'paused',
	'deleted',
	'errored',
	'sent',
	'partially_sent',
	'imported',
	'throttled',
	'resending',
	'transactional',
]);
const inOperator = z.enum([
	'equals',
	'not_equals',
	'contains',
	'not_contains',
	'is_empty',
	'is_not_empty',
	'greater_than',
	'less_than',
]);
const inEmailFilter = z.strictObject({
	field: z.union([
		z.enum([
			'subscriber.churn_date',
			'subscriber.click_rate',
			'subscriber.last_click_date',
			'subscriber.last_open_date',
			'subscriber.last_reply_date',
			'subscriber.open_rate',
			'subscriber.price',
			'subscriber.source',
			'subscriber.status',
			'subscriber.subscription_date',
			'subscriber.tags',
			'subscriber.upgrade_date',
		]),
		z.string().regex(/^subscriber\.metadata\..+$/),
	]),
	operator: inOperator,
	value: z.string(),
});
export type EmailFilterGroup = {
	filters: z.infer<typeof inEmailFilter>[];
	groups: EmailFilterGroup[];
	predicate: 'and' | 'or';
};
const inEmailFilterGroup: z.ZodType<EmailFilterGroup, EmailFilterGroup> =
	z.strictObject({
		filters: z.array(inEmailFilter),
		groups: z.array(z.lazy(() => inEmailFilterGroup)),
		predicate: z.enum(['and', 'or']),
	});
const inNewsletterEmailTemplate = z.enum([
	'classic',
	'custom',
	'modern',
	'plaintext',
	'naked',
]);
const inEmailCommentingMode = z.enum([
	'disabled',
	'enabled',
	'enabled_for_paid_subscribers',
]);
const inEmailInput = z.strictObject({
	attachments: attachmentIds.optional(),
	publish_date: z.string().nullable().optional(),
	subject: z.string().max(2000),
	slug: z.string().max(100).nullable().optional(),
	description: z.string().optional(),
	canonical_url: httpsUrl.optional(),
	image: z.string().optional(),
	body: z.string().optional(),
	archival_mode: inArchivalMode.optional(),
	status: inEmailStatus.optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	secondary_id: z.number().int().min(1).max(1000000000).nullable().optional(),
	filters: inEmailFilterGroup.optional(),
	template: inNewsletterEmailTemplate.nullable().optional(),
	commenting_mode: inEmailCommentingMode.optional(),
	related_email_ids: z.array(z.string()).optional(),
	featured: z.boolean().optional(),
	should_trigger_pay_per_email_billing: z.boolean().optional(),
});
const outEmailPage = z.looseObject({
	results: z.array(outEmail),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inEmailExcludableField = z.enum(['body']);
const inEmailSource = z.enum(['api', 'import', 'app', 'external_feed', 'smtp']);
const inEmailUpdateInput = z.strictObject({
	attachments: attachmentIds.nullish(),
	publish_date: z
		.union([z.string(), z.literal('none')])
		.nullable()
		.optional(),
	subject: z.string().max(2000).nullable().optional(),
	description: z.string().nullable().optional(),
	canonical_url: httpsUrl.nullable().optional(),
	body: z.string().nullable().optional(),
	archival_mode: inArchivalMode.nullable().optional(),
	status: inEmailStatus.nullable().optional(),
	metadata: z.record(z.string(), z.json()).nullable().optional(),
	image: z.string().optional(),
	slug: z.string().max(100).nullable().optional(),
	secondary_id: z.number().int().min(1).max(1000000000).nullable().optional(),
	filters: inEmailFilterGroup.nullable().optional(),
	template: z
		.union([inNewsletterEmailTemplate, z.literal('none')])
		.nullable()
		.optional(),
	commenting_mode: inEmailCommentingMode.nullable().optional(),
	related_email_ids: z.array(z.string()).nullable().optional(),
	featured: z.boolean().nullable().optional(),
	should_trigger_pay_per_email_billing: z.boolean().nullable().optional(),
});
const outAccessLevel = z.string();
const outPermissions = z.looseObject({
	subscriber: outAccessLevel.nullish(),
	email: outAccessLevel.nullish(),
	sending: outAccessLevel.nullish(),
	styling: outAccessLevel.nullish(),
	administrivia: outAccessLevel.nullish(),
	automations: outAccessLevel.nullish(),
	surveys: outAccessLevel.nullish(),
	forms: outAccessLevel.nullish(),
});
const outInvitationStatus = z.string();
const outUser = z.looseObject({
	permissions: outPermissions.nullish(),
	email_address: z.string().nullish(),
	id: z.string(),
	creation_date: z.string().nullish(),
	status: outInvitationStatus.nullish(),
	last_logged_in: z.string().nullable().nullish(),
});
const outHistory = z.looseObject({
	history_id: numeric.nullish(),
	creation_date: z.string().nullish(),
	value: z.string().nullish(),
	user_id: z.string().nullable().nullish(),
	user: outUser.nullable().nullish(),
});
const outHistoryPage = z.looseObject({
	results: z.array(outHistory),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outRender = z.looseObject({ content: z.string() });
const outEmailEvent = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	subscriber_id: z.string().nullable().nullish(),
	email_id: z.string().nullable().nullish(),
	automation_id: z.string().nullable().nullish(),
	metadata: z.record(z.string(), z.string()).nullish(),
	event_type: outExternalEventType.nullish(),
	subscriber: outSubscriber.nullable().nullish(),
	email: outEmail.nullable().nullish(),
	automation: outAutomation.nullable().nullish(),
});
const outEmailEventPage = z.looseObject({
	results: z.array(outEmailEvent),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inExternalEventType = z.enum([
	'advertising_slot.inquiry',
	'advertising_slot.purchased',
	'automation.invoked',
	'date.day.started',
	'date.month.started',
	'date.week.started',
	'date.year.started',
	'bigcommerce.customer.created',
	'bigcommerce.customer.updated',
	'bigcommerce.order.created',
	'bigcommerce.order.updated',
	'email.created',
	'email.deleted',
	'email.send.started',
	'email.sent',
	'email.status.changed',
	'email.updated',
	'external_feed_item.created',
	'export.completed',
	'export.created',
	'export.failed',
	'firewall.blocked',
	'mention.created',
	'memberful.member.updated',
	'memberful.subscription.created',
	'memberful.subscription.deleted',
	'note.created',
	'note.deleted',
	'patreon.member.updated',
	'patreon.membership.created',
	'patreon.membership.deleted',
	'shopify.customer.created',
	'shopify.customer.updated',
	'social_mention.created',
	'stripe.charge.succeeded',
	'stripe.checkout.session.completed',
	'stripe.customer.updated',
	'stripe.invoice.upcoming',
	'stripe.subscription.activated',
	'stripe.subscription.churning',
	'stripe.subscription.deactivated',
	'subscriber.activation_bounced',
	'subscriber.activation_clicked',
	'subscriber.activation_complained',
	'subscriber.activation_deferred',
	'subscriber.activation_delivered',
	'subscriber.activation_opened',
	'subscriber.activation_rejected',
	'subscriber.bounced',
	'subscriber.changed_email',
	'subscriber.churned',
	'subscriber.clicked',
	'subscriber.commented',
	'subscriber.complained',
	'subscriber.confirmed',
	'subscriber.created',
	'subscriber.deferred',
	'subscriber.deleted',
	'subscriber.delivered',
	'subscriber.dropped_from_import',
	'subscriber.imported',
	'subscriber.opened',
	'subscriber.paid',
	'subscriber.paused',
	'subscriber.resumed',
	'subscriber.referred',
	'subscriber.referred.paid',
	'subscriber.rejected',
	'subscriber.replied',
	'subscriber.sent',
	'subscriber.responded_to_survey',
	'subscriber.tags.changed',
	'subscriber.trial_ended',
	'subscriber.trial_started',
	'subscriber.type.changed',
	'subscriber.unsubscribed',
	'subscriber.updated',
	'subscriber.viewed_checkout_page',
	'survey.cleared_responses',
	'survey.created',
	'survey.deleted',
	'survey.updated',
	'form.created',
	'form.deleted',
	'form.updated',
]);
const outExportFormat = z.string();
const outExportStatus = z.string();
const outExport = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	collections: z.array(outExportCollection).nullish(),
	parameters: z.record(z.string(), z.json()).nullable().nullish(),
	format: outExportFormat.nullish(),
	columns: z.array(z.string()).nullable().nullish(),
	url: z.string().nullable().nullish(),
	completion_date: z.string().nullable().nullish(),
	status: outExportStatus.nullish(),
});
const outExportPage = z.looseObject({
	results: z.array(outExport),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outExternalFeedAutomationStatus = z.string();
const outExternalFeedAutomationBehavior = z.string();
const outExternalFeedAutomationCadence = z.string();
const outExternalFeed = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	last_checked_date: z.string().nullable().nullish(),
	status: outExternalFeedAutomationStatus.nullish(),
	error: z.string().nullable().nullish(),
	behavior: outExternalFeedAutomationBehavior.nullish(),
	cadence: outExternalFeedAutomationCadence.nullish(),
	cadence_metadata: z.record(z.string(), z.string()).nullish(),
	filters: outFilterGroup.nullish(),
	url: z.string().nullish(),
	subject: z.string().nullish(),
	body: z.string().nullish(),
	label: z.string().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	skip_old_items: z.boolean().nullish(),
});
const outExternalFeedPage = z.looseObject({
	results: z.array(outExternalFeed),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outExternalFeedItemStatus = z.string();
const outExternalFeedItem = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	status: outExternalFeedItemStatus.nullish(),
	url: z.string().nullish(),
	publish_date: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	content: z.string().nullish(),
	author: z.string().nullish(),
	enclosure: z.string().nullable().nullish(),
	email_id: z.string().nullable().nullish(),
	email: outEmail.nullable().nullish(),
});
const outExternalFeedItemPage = z.looseObject({
	results: z.array(outExternalFeedItem),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outFormStatus = z.string();
const outForm = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	title: z.string().nullish(),
	slug: z.string().nullish(),
	body: z.string().nullish(),
	css: z.string().nullish(),
	success_body: z.string().nullish(),
	surveys: z.array(z.string()).nullish(),
	tags: z.array(z.string()).nullish(),
	admin: z.boolean().nullish(),
	status: outFormStatus.nullish(),
	subscriber_count: numeric.nullish(),
	confirmed_subscriber_count: numeric.nullish(),
	page_view_count: numeric.nullish(),
});
const inFormStatus = z.enum(['active', 'inactive']);
const inFormInput = z.strictObject({
	title: z.string().max(255),
	slug: z.string().max(100),
	body: z.string().optional(),
	css: z.string().optional(),
	success_body: z.string().optional(),
	surveys: z.array(z.string()).optional(),
	tags: z.array(z.string()).optional(),
	admin: z.boolean().optional(),
	status: inFormStatus.optional(),
});
const outFormPage = z.looseObject({
	results: z.array(outForm),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inFormUpdateInput = z.strictObject({
	title: z.string().max(255).nullable().optional(),
	slug: z.string().max(100).nullable().optional(),
	body: z.string().nullable().optional(),
	css: z.string().nullable().optional(),
	success_body: z.string().nullable().optional(),
	surveys: z.array(z.string()).nullable().optional(),
	tags: z.array(z.string()).nullable().optional(),
	admin: z.boolean().nullable().optional(),
	status: inFormStatus.nullable().optional(),
});
const outImage = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	image: z.string().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
});
const outImagePage = z.looseObject({
	results: z.array(outImage),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inImageUpdateInput = z.strictObject({
	metadata: z.record(z.string(), z.json()).optional(),
});
const outImportType = z.string();
const outImportStatus = z.string();
const outArchiveImportStatus = z.string();
const outImportSource = z.string();
const outArchiveImportSource = z.string();
const outImportResult = z.looseObject({
	new_subscribers: numeric.nullable().nullish(),
	updated_subscribers: numeric.nullable().nullish(),
	existing_subscribers: numeric.nullable().nullish(),
	reason_to_bad_subscribers: z
		.record(z.string(), z.array(z.string()))
		.nullish(),
	new_tags: numeric.nullable().nullish(),
});
const outImport = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	type: outImportType,
	status: z.union([outImportStatus, outArchiveImportStatus]).nullish(),
	source: z.union([outImportSource, outArchiveImportSource]).nullish(),
	label: z.string().nullable().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	results: outImportResult.nullable().nullish(),
	error_message: z.string().nullable().nullish(),
	email_count: numeric.nullable().nullish(),
	subscriber_imports: z.array(z.json()).nullable().nullish(),
});
const outImportPage = z.looseObject({
	results: z.array(outImport),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outNewsletterAnnouncementBarVisibility = z.string();
const outNewsletterArchiveTheme = z.string();
const outArchiveVisibility = z.string();
const outNewsletterAuditingMode = z.string();
const outHostingDomainStatus = z.string();
const outNewsletterLocale = z.string();
const outSendingDomainStatus = z.string();
const outSocialAccountType = z.string();
const outSocialAccountSchema = z.looseObject({
	type: outSocialAccountType,
	url: z.string(),
	label: z.string().nullable().nullish(),
});
const outNewsletter = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	announcement_bar_background_color: z.string().nullish(),
	announcement_bar_text: z.string().nullish(),
	announcement_bar_visibility: outNewsletterAnnouncementBarVisibility.nullish(),
	archive_theme: outNewsletterArchiveTheme.nullish(),
	archive_visibility: outArchiveVisibility.nullish(),
	auditing_mode: outNewsletterAuditingMode.nullable().nullish(),
	css: z.string().nullish(),
	custom_churn_email_body: z.string().nullish(),
	custom_churn_email_subject: z.string().nullish(),
	custom_churn_email_template: outNewsletterEmailTemplate.nullable().nullish(),
	custom_email_template: z.string().nullable().nullish(),
	custom_expired_trial_notification_body: z.string().nullish(),
	custom_expired_trial_notification_subject: z.string().nullish(),
	custom_gift_subscription_email_body: z.string().nullish(),
	custom_gift_subscription_email_subject: z.string().nullish(),
	custom_gift_unsubscription_email_body: z.string().nullish(),
	custom_gift_unsubscription_email_subject: z.string().nullish(),
	custom_gift_unsubscription_email_template: outNewsletterEmailTemplate
		.nullable()
		.nullish(),
	custom_premium_confirmation_email_body: z.string().nullish(),
	custom_premium_confirmation_email_subject: z.string().nullish(),
	custom_premium_confirmation_email_template: outNewsletterEmailTemplate
		.nullable()
		.nullish(),
	custom_subscription_confirmation_email_subject: z.string().nullish(),
	custom_subscription_confirmation_email_template: outNewsletterEmailTemplate
		.nullable()
		.nullish(),
	custom_subscription_confirmation_email_text: z.string().nullish(),
	custom_subscription_confirmation_reminder_email_subject: z.string().nullish(),
	custom_subscription_confirmation_reminder_email_text: z.string().nullish(),
	custom_subscription_confirmed_email_subject: z.string().nullish(),
	custom_subscription_confirmed_email_template: outNewsletterEmailTemplate
		.nullable()
		.nullish(),
	custom_subscription_confirmed_email_text: z.string().nullish(),
	description: z.string().nullish(),
	domain: z.string().nullish(),
	email_address: z.string().nullish(),
	email_domain: z.string().nullish(),
	enabled_features: z.array(z.string()).nullish(),
	footer: z.string().nullish(),
	from_name: z.string().nullish(),
	header: z.string().nullish(),
	hosting_domain_status: outHostingDomainStatus.nullish(),
	icon: z.string().nullable().nullish(),
	icon_alt_text: z.string().nullish(),
	image: z.string().nullable().nullish(),
	locale: outNewsletterLocale.nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	name: z.string(),
	reply_to_address: z.string().nullish(),
	sending_domain_status: outSendingDomainStatus.nullish(),
	sharing_networks: z.array(z.string()).nullish(),
	socials: z.array(outSocialAccountSchema).nullish(),
	sort: z.string().nullish(),
	subscription_confirmation_redirect_url: z.string().nullish(),
	subscription_redirect_url: z.string().nullish(),
	template: outNewsletterEmailTemplate.nullish(),
	test_mode: z.boolean().nullish(),
	theme_configuration: z.record(z.string(), z.string()).nullish(),
	timezone: z.string().nullish(),
	tint_color: z.string().nullish(),
	username: z.string(),
	web_css: z.string().nullish(),
});
const outNewsletterPage = z.looseObject({
	results: z.array(outNewsletter),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outRequirementRecord = z.looseObject({
	record_type: z.string().nullish(),
	name: z.string(),
	is_valid: z.boolean().nullish(),
	required_value: z.string().nullish(),
	current_values: z.array(z.string()).nullish(),
	context: z.string().nullish(),
	is_optional: z.boolean().nullish(),
	is_outdated: z.boolean().nullish(),
});
const outProxyToggle = z.looseObject({
	label: z.string().nullish(),
	off_value: z.string().nullish(),
	record_types: z.array(z.string()).nullish(),
});
const outRecordEditor = z.looseObject({
	dns_page_url: z.string().nullish(),
	location: z.array(z.string()).nullish(),
	host_label: z.string().nullish(),
	value_label: z.string().nullish(),
	apex_host: z.string().nullish(),
	proxy_toggle: outProxyToggle.nullable().nullish(),
});
const outApexAliasProvider = z.looseObject({
	id: z.string(),
	name: z.string(),
	apex_alias_support: z.string().nullish(),
	wording_kind: z.string().nullish(),
	nameserver_regexes: z.array(z.string()).nullish(),
	support_doc_url: z.string().nullable().nullish(),
	side_notes: z.string().nullish(),
	buttondown_guide_url: z.string().nullable().nullish(),
	supports_nameserver_delegation: z.boolean().nullish(),
	record_editor: outRecordEditor.nullable().nullish(),
});
const outSendingDomainRecord = z.looseObject({
	id: z.string(),
	domain: z.string().nullish(),
	status: outSendingDomainStatus.nullish(),
	warnings: z.array(z.json()).nullish(),
	requirements: z.array(outRequirementRecord).nullish(),
	existing_mail_provider: z.string().nullable().nullish(),
	detected_dns_provider: outApexAliasProvider.nullable().nullish(),
	checked_date: z.string().nullable().nullish(),
	is_checking: z.boolean().nullish(),
});
const outHostingDomainRecord = z.looseObject({
	domain: z.string().nullish(),
	record_type: z.string().nullish(),
	data: z.array(z.string()),
	nameservers: z.array(z.string()).nullish(),
	apex_alias_provider: outApexAliasProvider.nullable().nullish(),
	status: outHostingDomainStatus.nullish(),
});
const outNote = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	body: z.string().nullish(),
	model_type: z.string().nullish(),
	model_id: z.string().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	source: z.string().nullish(),
	user_id: z.string().nullable().nullish(),
	user: outUser.nullable().nullish(),
});
const inNoteInput = z.strictObject({
	body: z.string().min(1),
	model_type: z.enum([
		'automation',
		'comment',
		'conversation',
		'email',
		'external_feed',
		'invitation',
		'socialmention',
		'stripe_customer',
		'subscriber',
		'survey',
		'tag',
		'webmention',
	]),
	model_id: z.string().max(50),
	metadata: z.record(z.string(), z.json()).optional(),
});
const outNotePage = z.looseObject({
	results: z.array(outNote),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outEmpty = z.record(z.string(), z.json());
const outProduct = z.looseObject({
	id: z.string(),
	product_id: z.string().nullish(),
	name: z.string(),
	creation_date: z.string().nullish(),
	active: z.boolean().nullish(),
	default_price: z.string().nullable().nullish(),
});
const outPrice = z.looseObject({
	amount: numeric.nullable().nullish(),
	cadence: z.string().nullish(),
	currency: z.string().nullish(),
	description: z.string().nullable().nullish(),
	maximum_amount: numeric.nullable().nullish(),
	minimum_amount: numeric.nullable().nullish(),
	product_id: z.string().nullable().nullish(),
	style: z.string().nullish(),
	suggested_amount: numeric.nullable().nullish(),
	id: z.string(),
	product: outProduct.nullable().nullish(),
});
const outPricePage = z.looseObject({
	results: z.array(outPrice),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outPublicEmail = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	subject: z.string().nullish(),
	slug: z.string().nullable().nullish(),
	publish_date: z.string().nullable().nullish(),
	description: z.string().nullish(),
	absolute_url: z.string().nullish(),
});
const outPublicEmailPage = z.looseObject({
	results: z.array(outPublicEmail),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outEmailFilter = z.looseObject({
	field: z.string().nullish(),
	operator: outOperator.nullish(),
	value: z.string().nullish(),
});
const outEmailFilterGroup = z.looseObject({
	filters: z.array(outEmailFilter).nullish(),
	groups: z.array(z.json()),
	predicate: z.string().nullish(),
});
const outSegment = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	name: z.string(),
	description: z.string().nullish(),
	filters: outEmailFilterGroup.nullish(),
});
const inSegmentInput = z.strictObject({
	name: z.string().min(1).max(100),
	description: z.string().optional(),
	filters: inEmailFilterGroup,
});
const outSegmentPage = z.looseObject({
	results: z.array(outSegment),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inSegmentUpdateInput = z.strictObject({
	name: z.string().min(1).max(100).nullable().optional(),
	description: z.string().nullable().optional(),
	filters: inEmailFilterGroup.nullable().optional(),
});
const outSnippetMode = z.string();
const outSnippet = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	identifier: z.string().nullish(),
	name: z.string(),
	content: z.string().nullish(),
	mode: outSnippetMode.nullish(),
	reference_count: numeric.nullish(),
});
const inSnippetMode = z.enum(['fancy', 'naked', 'plaintext']);
const inSnippetInput = z.strictObject({
	identifier: z.string().min(1).max(100),
	name: z.string().min(1).max(255),
	content: z.string().optional(),
	mode: inSnippetMode.optional(),
});
const outSnippetPage = z.looseObject({
	results: z.array(outSnippet),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inSnippetUpdateInput = z.strictObject({
	identifier: z.string().min(1).max(100).nullable().optional(),
	name: z.string().min(1).max(255).nullable().optional(),
	content: z.string().nullable().optional(),
	mode: inSnippetMode.nullable().optional(),
});
const inSubscriberType = z.enum([
	'blocked',
	'complained',
	'churning',
	'churned',
	'gifted',
	'unactivated',
	'unpaid',
	'undeliverable',
	'premium',
	'past_due',
	'paused',
	'regular',
	'removed',
	'trialed',
	'unsubscribed',
	'upcoming',
]);
const inSubscriberInput = z.strictObject({
	email_address: z.email(),
	notes: z.string().optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	tags: z.array(z.string()).optional(),
	referrer_url: httpsUrl.optional(),
	utm_campaign: z.string().max(300).optional(),
	utm_medium: z.string().max(300).optional(),
	utm_source: z.string().max(300).optional(),
	referring_subscriber_id: z.string().nullable().optional(),
	type: inSubscriberType.nullable().optional(),
});
const outSubscriberPage = z.looseObject({
	results: z.array(outSubscriber),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inSubscriberUndeliverabilityReason = z.enum([
	'access_denied',
	'authentication_issue',
	'delivery_expired',
	'domain_blocked',
	'email_blocked',
	'hard_bounce',
	'ip_blocked',
	'ip_undeliverable',
	'malformed',
	'on_esp_denylist',
	'other',
	'out_of_storage',
	'problematic_url',
	'rate_limited',
	'spam',
	'transient',
	'disabled',
	'does_not_exist',
	'spf_failed',
	'unreachable',
]);
const inSubscriberSource = z.enum([
	'admin',
	'api',
	'carrd',
	'comment',
	'embedded_form',
	'form',
	'import',
	'memberful',
	'netlify',
	'organic',
	'patreon',
	'shopify',
	'stripe',
	'user',
	'zapier',
]);
const inSubscriberUpdateInput = z.strictObject({
	commenting_disabled: z.boolean().nullable().optional(),
	email_address: z.email().nullable().optional(),
	notes: z.string().nullable().optional(),
	metadata: z.record(z.string(), z.json()).nullable().optional(),
	tags: z.array(z.string()).nullable().optional(),
	referrer_url: httpsUrl.nullable().optional(),
	type: inSubscriberType.nullable().optional(),
	unsubscription_reason: z.string().nullable().optional(),
	email_which_prompted_unsubscription_id: z.string().nullable().optional(),
});
const outAutomationAttemptStatus = z.string();
const outAutomationAttemptError = z.string();
const outAutomationForSubscriber = z.looseObject({
	id: z.string(),
	name: z.string(),
	status: outAutomationAttemptStatus.nullish(),
	automation_id: z.string().nullish(),
	execution_date: z.string().nullish(),
	actions: z.array(z.record(z.string(), z.json())).nullish(),
	error: outAutomationAttemptError.nullable().nullish(),
});
const outAutomationForSubscriberPage = z.looseObject({
	results: z.array(outAutomationForSubscriber),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inAutomationAttemptUpdateInput = z.strictObject({
	status: z.literal('skipped'),
});
const outSurveyResponseCadence = z.string();
const outSurveyStatus = z.string();
const outSurveyInputType = z.string();
const outSurvey = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	identifier: z.string().nullish(),
	question: z.string().nullish(),
	response_count: numeric.nullish(),
	answers: z.array(z.string()).nullish(),
	notes: z.string().nullish(),
	randomize_answers: z.boolean().nullish(),
	response_cadence: outSurveyResponseCadence.nullish(),
	status: outSurveyStatus.nullish(),
	is_freeform_response_enabled: z.boolean().nullish(),
	input_type: outSurveyInputType.nullish(),
});
const outResponse = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	answer: z.string().nullish(),
	text: z.string().nullish(),
	survey_id: z.string().nullish(),
	subscriber_id: z.string().nullish(),
	email_id: z.string().nullable().nullish(),
	automation_id: z.string().nullable().nullish(),
	source: z.string().nullable().nullish(),
	subscriber: outSubscriber.nullable().nullish(),
	survey: outSurvey.nullable().nullish(),
	email: outEmail.nullable().nullish(),
	automation: outAutomation.nullable().nullish(),
});
const outResponsePage = z.looseObject({
	results: z.array(outResponse),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inResponseInput = z.strictObject({
	subscriber_id: z.string().max(50),
	survey_id: z.string().max(50),
	email_id: z.string().min(1).max(100),
	answer: z.number().int().min(1),
});
const inResponseUpdateInput = z.strictObject({
	text: z.string().nullable().optional(),
});
const inSurveyResponseCadence = z.enum(['once', 'once_per_email']);
const inSurveyInputType = z.enum(['radio', 'checkbox', 'text']);
const inSurveyInput = z.strictObject({
	identifier: z.string().min(1).max(100),
	question: z.string().max(500),
	answers: z.array(z.string().max(500)),
	notes: z.string().optional(),
	response_cadence: inSurveyResponseCadence.optional(),
	is_freeform_response_enabled: z.boolean().optional(),
	input_type: inSurveyInputType.optional(),
	randomize_answers: z.boolean().optional(),
});
const outSurveyPage = z.looseObject({
	results: z.array(outSurvey),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inSurveyStatus = z.enum(['active', 'inactive']);
const inSurveyUpdateInput = z.strictObject({
	notes: z.string().nullable().optional(),
	answers: z.array(z.string().max(500)).min(2).nullable().optional(),
	response_cadence: inSurveyResponseCadence.nullable().optional(),
	status: inSurveyStatus.nullable().optional(),
	is_freeform_response_enabled: z.boolean().nullable().optional(),
	input_type: inSurveyInputType.nullable().optional(),
	randomize_answers: z.boolean().nullable().optional(),
});
const outTag = z.looseObject({
	id: z.string(),
	creation_date: z.string().nullish(),
	name: z.string(),
	color: z.string().nullish(),
	description: z.string().nullable().nullish(),
	public_description: z.string().nullable().nullish(),
	subscriber_editable: z.boolean().nullish(),
	secondary_id: numeric.nullish(),
});
const inTagInput = z.strictObject({
	name: z.string().min(1).max(100),
	color: z.string().min(4).max(7),
	description: z.string().nullable().optional(),
	public_description: z.string().nullable().optional(),
	subscriber_editable: z.boolean().optional(),
});
const outTagPage = z.looseObject({
	results: z.array(outTag),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inTagUpdateInput = z.strictObject({
	name: z.string().min(1).max(100).nullable().optional(),
	color: z.string().min(4).max(7).nullable().optional(),
	description: z.string().nullable().optional(),
	public_description: z.string().nullable().optional(),
	secondary_id: z.number().int().min(1).max(1000000000).nullable().optional(),
	subscriber_editable: z.boolean().nullable().optional(),
});
const outTagAnalytics = z.looseObject({
	created_subscribers: numeric.nullish(),
	click_rate: numeric.nullish(),
	open_rate: numeric.nullish(),
});
const outUserPage = z.looseObject({
	results: z.array(outUser),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const outWebhookStatus = z.string();
const outWebhook = z.object({
	id: z.string(),
	// The private subscription handler needs the exact receiver URL. Public
	// reads omit userinfo, query credentials, fragments and opaque path tokens.
	url: z
		.url({ protocol: /^https?$/ })
		.transform((raw) => {
			const receiver = new URL(raw);
			const path = receiver.pathname.replace(/[^/]{24,}/g, '[redacted]');
			return receiver.origin + path;
		})
		.nullish(),
	creation_date: z.string().nullish(),
	status: outWebhookStatus.nullish(),
	event_types: z.array(outExternalEventType).nullish(),
	description: z.string().nullish(),
});
const outWebhookPage = z.object({
	results: z.array(outWebhook),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inWebhookStatus = z.enum(['enabled', 'disabled']);
const outWebhookAttemptOutput = z.object({
	id: z.string(),
	creation_date: z.string().nullish(),
	status: z.string().nullish(),
	event_type: z.string().nullable().nullish(),
	attempt_count: numeric.nullish(),
	completion_date: z.string().nullable().nullish(),
	duration_ms: numeric.nullable().nullish(),
});
const outWebhookAttemptOutputPage = z.object({
	results: z.array(outWebhookAttemptOutput),
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	count: numeric,
});
const inWebhookAttemptStatus = z.enum(['unattempted', 'successful', 'failed']);
export const buttondownEndpointInputSchemas = {
	'accounts.me': z.strictObject({}),
	'advertisingUnits.list': z.strictObject({
		page: z.number().int().optional(),
	}),
	'advertisingUnits.create': z.strictObject({ body: inAdvertisingUnitInput }),
	'advertisingUnits.update': z.strictObject({
		id: pathId,
		body: inAdvertisingUnitUpdateInput,
	}),
	'advertisingUnits.remove': z.strictObject({ id: pathId }),
	'advertisingSlots.update': z.strictObject({
		id: pathId,
		body: inAdvertisingSlotUpdateInput,
	}),
	'attachments.list': z.strictObject({
		ids: z.array(z.string().max(50)).optional(),
		page_size: z.number().int().min(1).max(1000).optional(),
		page: z.number().int().optional(),
	}),
	'attachments.get': z.strictObject({ id: pathId }),
	'attachments.remove': z.strictObject({ id: pathId }),
	'automations.list': z.strictObject({ page: z.number().int().optional() }),
	'automations.get': z.strictObject({ id: pathId }),
	'automations.analytics': z.strictObject({ id: pathId }),
	'books.create': z.strictObject({ body: inBookInput }),
	'books.list': z.strictObject({ page: z.number().int().optional() }),
	'books.get': z.strictObject({ id: pathId }),
	'books.update': z.strictObject({ id: pathId, body: inBookUpdateInput }),
	'books.remove': z.strictObject({ id: pathId }),
	'bulkActions.get': z.strictObject({ id: pathId }),
	'comments.create': z.strictObject({ body: inCommentInput }),
	'comments.list': z.strictObject({
		date__end: z.string().optional(),
		date__start: z.string().optional(),
		email_id: z.array(z.string()).optional(),
		expand: z.array(z.enum(['subscriber', 'email'])).optional(),
		ordering: z
			.enum([
				'creation_date',
				'-creation_date',
				'email',
				'-email',
				'subscriber',
				'-subscriber',
			])
			.optional(),
		parent_id: z.string().optional(),
		status: z.array(inCommentStatus).optional(),
		subscriber_id: z.string().optional(),
		page: z.number().int().optional(),
	}),
	'comments.get': z.strictObject({ id: pathId }),
	'comments.update': z.strictObject({ id: pathId, body: inCommentUpdateInput }),
	'comments.remove': z.strictObject({ id: pathId }),
	'coupons.list': z.strictObject({ page: z.number().int().optional() }),
	'emails.create': z.strictObject({ body: inEmailInput }),
	'emails.list': z.strictObject({
		status: z.array(inEmailStatus).optional(),
		'-status': z.array(inEmailStatus).optional(),
		ids: z.array(z.string()).optional(),
		ordering: z
			.enum([
				'creation_date',
				'-creation_date',
				'status',
				'-status',
				'publish_date',
				'-publish_date',
				'subject',
				'-subject',
				'email_type',
				'-email_type',
				'modification_date',
				'-modification_date',
				'clicks',
				'-clicks',
				'opens',
				'-opens',
				'click_rate',
				'-click_rate',
				'open_rate',
				'-open_rate',
				'page_views_lifetime',
				'-page_views_lifetime',
				'page_views_30',
				'-page_views_30',
				'page_views_7',
				'-page_views_7',
				'webmentions',
				'-webmentions',
				'subscriptions',
				'-subscriptions',
				'paid_subscriptions',
				'-paid_subscriptions',
				'unsubscriptions',
				'-unsubscriptions',
				'replies',
				'-replies',
				'comments',
				'-comments',
				'social_mentions',
				'-social_mentions',
				'permanent_failure_rate',
				'-permanent_failure_rate',
				'complaint_rate',
				'-complaint_rate',
			])
			.optional(),
		creation_date__start: z.string().optional(),
		creation_date__end: z.string().optional(),
		publish_date__start: z.string().optional(),
		publish_date__end: z.string().optional(),
		excluded_fields: z.array(inEmailExcludableField).optional(),
		source: z.array(inEmailSource).optional(),
		archival_mode: z.array(inArchivalMode).optional(),
		subject: z.string().optional(),
		image_id: z.array(z.string()).optional(),
		attachments: attachmentIds.optional(),
		snippet_id: z.array(z.string()).optional(),
		deliveries__start: z.number().int().optional(),
		deliveries__end: z.number().int().optional(),
		click_rate__start: z.number().optional(),
		click_rate__end: z.number().optional(),
		open_rate__start: z.number().optional(),
		open_rate__end: z.number().optional(),
		page: z.number().int().optional(),
	}),
	'emails.update': z.strictObject({ id: pathId, body: inEmailUpdateInput }),
	'emails.get': z.strictObject({ id: pathId }),
	'emails.remove': z.strictObject({ id: pathId }),
	'emails.history': z.strictObject({
		id: pathId,
		expand: z.array(z.literal('user')).optional(),
		field: z.string().min(1),
		page: z.number().int().optional(),
		ordering: z.enum(['creation_date', '-creation_date']).optional(),
		query: z.string().optional(),
		page_size: z.number().int().optional(),
	}),
	'emails.historyBody': z.strictObject({
		id: pathId,
		history_id: z.number().int(),
		expand: z.array(z.literal('user')).optional(),
	}),
	'emails.analytics': z.strictObject({ id: pathId }),
	'emails.renders': z.strictObject({
		id: pathId,
		target: z.enum(['email', 'html']),
	}),
	'emails.publish': z.strictObject({ id: pathId, body: inEmailUpdateInput }),
	'events.list': z.strictObject({
		event_type: z.array(inExternalEventType).optional(),
		ordering: z.enum(['creation_date', '-creation_date']).optional(),
		expand: z.array(z.enum(['automation', 'subscriber', 'email'])).optional(),
		email_id: z.string().optional(),
		automation_id: z.string().optional(),
		subscriber_id: z.string().optional(),
		cursor: z.string().optional(),
		page_size: z.number().int().min(1).max(5000).optional(),
		page: z.number().int().optional(),
	}),
	'events.get': z.strictObject({
		id: pathId,
		expand: z.array(z.enum(['automation', 'subscriber', 'email'])).optional(),
	}),
	'exports.list': z.strictObject({ page: z.number().int().optional() }),
	'exports.get': z.strictObject({ id: pathId }),
	'externalFeeds.list': z.strictObject({ page: z.number().int().optional() }),
	'externalFeeds.get': z.strictObject({ id: pathId }),
	'feeds.items': z.strictObject({
		id: pathId,
		expand: z.array(z.literal('email')).optional(),
		page: z.number().int().optional(),
	}),
	'forms.create': z.strictObject({ body: inFormInput }),
	'forms.list': z.strictObject({
		status: z.array(inFormStatus).optional(),
		'-status': z.array(inFormStatus).optional(),
		admin: z.boolean().optional(),
		ordering: z
			.enum([
				'creation_date',
				'-creation_date',
				'title',
				'-title',
				'slug',
				'-slug',
				'status',
				'-status',
			])
			.optional(),
		page: z.number().int().optional(),
	}),
	'forms.get': z.strictObject({ id: pathId }),
	'forms.update': z.strictObject({ id: pathId, body: inFormUpdateInput }),
	'forms.remove': z.strictObject({ id: pathId }),
	'images.list': z.strictObject({
		ids: z.array(z.string().max(50)).optional(),
		page: z.number().int().min(1).optional(),
		page_size: z.number().int().min(1).max(1000).optional(),
	}),
	'images.update': z.strictObject({ id: pathId, body: inImageUpdateInput }),
	'images.remove': z.strictObject({ id: pathId }),
	'imports.list': z.strictObject({
		ordering: z.enum(['creation_date', '-creation_date']).optional(),
		page: z.number().int().optional(),
	}),
	'imports.get': z.strictObject({ id: pathId }),
	'newsletters.list': z.strictObject({ page: z.number().int().optional() }),
	'newsletters.get': z.strictObject({ id: pathId }),
	'newsletters.sendingDomain': z.strictObject({
		id: pathId,
		force: z.boolean().optional(),
	}),
	'newsletters.hostingDomain': z.strictObject({ id: pathId }),
	'notes.create': z.strictObject({ body: inNoteInput }),
	'notes.list': z.strictObject({
		model_type: z
			.enum([
				'automation',
				'comment',
				'conversation',
				'email',
				'external_feed',
				'invitation',
				'socialmention',
				'stripe_customer',
				'subscriber',
				'survey',
				'tag',
				'webmention',
			])
			.optional(),
		model_id: z.string().max(50).optional(),
		expand: z.array(z.literal('user')).optional(),
		page: z.number().int().optional(),
	}),
	'notes.remove': z.strictObject({ id: pathId }),
	'service.ping': z.strictObject({}),
	'prices.list': z.strictObject({
		expand: z.array(z.literal('product')).optional(),
		page: z.number().int().optional(),
	}),
	'archives.list': z.strictObject({
		username: pathId,
		q: z.string().optional(),
		page: z.number().int().min(1).optional(),
	}),
	'segments.create': z.strictObject({ body: inSegmentInput }),
	'segments.list': z.strictObject({ page: z.number().int().optional() }),
	'segments.get': z.strictObject({ id: pathId }),
	'segments.update': z.strictObject({ id: pathId, body: inSegmentUpdateInput }),
	'segments.remove': z.strictObject({ id: pathId }),
	'snippets.create': z.strictObject({ body: inSnippetInput }),
	'snippets.list': z.strictObject({ page: z.number().int().min(1).optional() }),
	'snippets.get': z.strictObject({ id: pathId }),
	'snippets.update': z.strictObject({ id: pathId, body: inSnippetUpdateInput }),
	'snippets.remove': z.strictObject({ id: pathId }),
	'subscribers.create': z.strictObject({ body: inSubscriberInput }),
	'subscribers.list': z.strictObject({
		bounce_date__end: z.string().optional(),
		bounce_date__start: z.string().optional(),
		bounce_reason: z.array(inSubscriberUndeliverabilityReason).optional(),
		churn_date__end: z.string().optional(),
		churn_date__start: z.string().optional(),
		country: z.array(z.string()).optional(),
		coupon: z.array(z.string()).optional(),
		current_price: z.array(z.string()).optional(),
		date__end: z.string().optional(),
		date__start: z.string().optional(),
		domain: z.array(z.string()).optional(),
		email_address: z.union([z.string(), z.array(z.string())]).optional(),
		expand: z
			.array(z.enum(['stripe_customer', 'stripe_subscription']))
			.optional(),
		form: z.array(z.string()).optional(),
		ids: z.array(z.string()).optional(),
		last_click_date__end: z.string().optional(),
		last_click_date__start: z.string().optional(),
		last_open_date__end: z.string().optional(),
		last_open_date__start: z.string().optional(),
		last_reply_date__end: z.string().optional(),
		last_reply_date__start: z.string().optional(),
		'-domain': z.array(z.string()).optional(),
		'-tag': z.string().optional(),
		'-type': z.array(inSubscriberType).optional(),
		ordering: z
			.union([
				z.enum([
					'creation_date',
					'-creation_date',
					'email_address',
					'-email_address',
					'tags',
					'-tags',
					'unsubscription_date',
					'-unsubscription_date',
					'unsubscription_reason',
					'-unsubscription_reason',
					'subscriber_type',
					'-subscriber_type',
					'subscription_date',
					'-subscription_date',
					'bounce_date',
					'-bounce_date',
					'bounce_reason',
					'-bounce_reason',
					'churn_date',
					'-churn_date',
					'undeliverability_date',
					'-undeliverability_date',
					'utm_source',
					'-utm_source',
					'utm_medium',
					'-utm_medium',
					'utm_campaign',
					'-utm_campaign',
					'referrer_url',
					'-referrer_url',
					'last_open_date',
					'-last_open_date',
					'last_click_date',
					'-last_click_date',
					'last_reply_date',
					'-last_reply_date',
					'upgrade_date',
					'-upgrade_date',
					'undeliverability_reason',
					'-undeliverability_reason',
					'click_rate',
					'-click_rate',
					'open_rate',
					'-open_rate',
					'risk_score',
					'-risk_score',
				]),
				z.string().regex(/^-?metadata:.+$/),
			])
			.optional(),
		price: z.array(z.string()).optional(),
		referral_code: z.array(z.string()).optional(),
		referrer_url: z.array(httpsUrl).optional(),
		open_rate__end: z.number().optional(),
		open_rate__start: z.number().optional(),
		click_rate__end: z.number().optional(),
		click_rate__start: z.number().optional(),
		risk_score__end: z.number().optional(),
		risk_score__start: z.number().optional(),
		segment: z.array(z.string()).optional(),
		source: z.array(inSubscriberSource).optional(),
		subscriber_import: z.array(z.string()).optional(),
		tag: z.array(z.string()).optional(),
		type: z.array(inSubscriberType).optional(),
		undeliverability_date__end: z.string().optional(),
		undeliverability_date__start: z.string().optional(),
		undeliverability_reason: z
			.array(inSubscriberUndeliverabilityReason)
			.optional(),
		unsubscription_date__end: z.string().optional(),
		unsubscription_date__start: z.string().optional(),
		unsubscription_reason: z.array(z.string()).optional(),
		upgrade_date__end: z.string().optional(),
		upgrade_date__start: z.string().optional(),
		utm_campaign: z.array(z.string()).optional(),
		utm_medium: z.array(z.string()).optional(),
		utm_source: z.array(z.string()).optional(),
		page: z.number().int().optional(),
	}),
	'subscribers.get': z.strictObject({
		id_or_email: subscriberId,
		expand: z
			.array(z.enum(['stripe_customer', 'stripe_subscription']))
			.optional(),
	}),
	'subscribers.remove': z.strictObject({ id_or_email: subscriberId }),
	'subscribers.update': z.strictObject({
		id_or_email: subscriberId,
		body: inSubscriberUpdateInput,
	}),
	'subscribers.sendEmail': z.strictObject({
		id_or_email: subscriberId,
		email_id: pathId,
	}),
	'subscribers.referrals': z.strictObject({
		id_or_email: subscriberId,
		page: z.number().int().optional(),
	}),
	'subscribers.automations': z.strictObject({
		id_or_email: subscriberId,
		page: z.number().int().optional(),
	}),
	'subscribers.updateAutomation': z.strictObject({
		id_or_email: subscriberId,
		automation_attempt_id: pathId,
		body: inAutomationAttemptUpdateInput,
	}),
	'surveyResponses.list': z.strictObject({
		ordering: z.enum(['creation_date', '-creation_date']).optional(),
		email_id: z.array(z.string().max(50)).optional(),
		automation_id: z.array(z.string().max(50)).optional(),
		subscriber_id: z.array(z.string().max(50)).optional(),
		source: z.array(z.string().min(1).max(100)).optional(),
		survey_id: z.array(z.string().max(50)).optional(),
		creation_date__start: z.string().optional(),
		creation_date__end: z.string().optional(),
		expand: z
			.array(z.enum(['email', 'subscriber', 'survey', 'automation']))
			.optional(),
		page: z.number().int().optional(),
	}),
	'surveyResponses.create': z.strictObject({ body: inResponseInput }),
	'surveyResponses.update': z.strictObject({
		id: pathId,
		body: inResponseUpdateInput,
	}),
	'surveys.create': z.strictObject({ body: inSurveyInput }),
	'surveys.list': z.strictObject({
		status: z.array(inSurveyStatus).optional(),
		'-status': z.array(inSurveyStatus).optional(),
		ordering: z
			.enum([
				'creation_date',
				'-creation_date',
				'question',
				'-question',
				'identifier',
				'-identifier',
				'status',
				'-status',
				'response_count',
				'-response_count',
			])
			.optional(),
		page: z.number().int().optional(),
	}),
	'surveys.get': z.strictObject({ id: pathId }),
	'surveys.update': z.strictObject({ id: pathId, body: inSurveyUpdateInput }),
	'surveys.remove': z.strictObject({ id: pathId }),
	'tags.create': z.strictObject({ body: inTagInput }),
	'tags.list': z.strictObject({
		ids: z.array(z.string()).optional(),
		page_size: z.number().int().min(1).max(1000).optional(),
		page: z.number().int().optional(),
	}),
	'tags.get': z.strictObject({ id: pathId }),
	'tags.update': z.strictObject({ id: pathId, body: inTagUpdateInput }),
	'tags.remove': z.strictObject({ id: pathId }),
	'tags.analytics': z.strictObject({ id: pathId }),
	'users.list': z.strictObject({ page: z.number().int().optional() }),
	'users.get': z.strictObject({ id: pathId }),
	'webhooks.list': z.strictObject({
		status: inWebhookStatus.optional(),
		page: z.number().int().optional(),
	}),
	'webhooks.get': z.strictObject({ id: pathId }),
	'webhooks.remove': z.strictObject({ id: pathId }),
	'webhooks.attempts': z.strictObject({
		id: pathId,
		status: inWebhookAttemptStatus.optional(),
		page: z.number().int().optional(),
	}),
	'webhooks.test': z.strictObject({
		id: pathId,
		event_type: inExternalEventType.optional(),
	}),
};
export const buttondownEndpointOutputSchemas = {
	'accounts.me': outAccount,
	'advertisingUnits.list': outAdvertisingUnitPage,
	'advertisingUnits.create': outAdvertisingUnit,
	'advertisingUnits.update': outAdvertisingUnit,
	'advertisingUnits.remove': z.null(),
	'advertisingSlots.update': outAdvertisingSlot,
	'attachments.list': outAttachmentPage,
	'attachments.get': outAttachment,
	'attachments.remove': z.null(),
	'automations.list': outAutomationPage,
	'automations.get': outAutomation,
	'automations.analytics': outAnalytics,
	'books.create': outBook,
	'books.list': outBookPage,
	'books.get': outBook,
	'books.update': outBook,
	'books.remove': z.null(),
	'bulkActions.get': outBulkAction,
	'comments.create': outComment,
	'comments.list': outCommentPage,
	'comments.get': outComment,
	'comments.update': outComment,
	'comments.remove': z.null(),
	'coupons.list': outStripeCouponPage,
	'emails.create': outEmail,
	'emails.list': outEmailPage,
	'emails.update': outEmail,
	'emails.get': outEmail,
	'emails.remove': z.null(),
	'emails.history': outHistoryPage,
	'emails.historyBody': outHistory,
	'emails.analytics': outAnalytics,
	'emails.renders': outRender,
	'emails.publish': outEmail,
	'events.list': outEmailEventPage,
	'events.get': outEmailEvent,
	'exports.list': outExportPage,
	'exports.get': outExport,
	'externalFeeds.list': outExternalFeedPage,
	'externalFeeds.get': outExternalFeed,
	'feeds.items': outExternalFeedItemPage,
	'forms.create': outForm,
	'forms.list': outFormPage,
	'forms.get': outForm,
	'forms.update': outForm,
	'forms.remove': z.null(),
	'images.list': outImagePage,
	'images.update': outImage,
	'images.remove': z.null(),
	'imports.list': outImportPage,
	'imports.get': outImport,
	'newsletters.list': outNewsletterPage,
	'newsletters.get': outNewsletter,
	'newsletters.sendingDomain': outSendingDomainRecord,
	'newsletters.hostingDomain': outHostingDomainRecord,
	'notes.create': outNote,
	'notes.list': outNotePage,
	'notes.remove': z.null(),
	'service.ping': outEmpty,
	'prices.list': outPricePage,
	'archives.list': outPublicEmailPage,
	'segments.create': outSegment,
	'segments.list': outSegmentPage,
	'segments.get': outSegment,
	'segments.update': outSegment,
	'segments.remove': z.null(),
	'snippets.create': outSnippet,
	'snippets.list': outSnippetPage,
	'snippets.get': outSnippet,
	'snippets.update': outSnippet,
	'snippets.remove': z.null(),
	'subscribers.create': outSubscriber,
	'subscribers.list': outSubscriberPage,
	'subscribers.get': outSubscriber,
	'subscribers.remove': z.null(),
	'subscribers.update': outSubscriber,
	'subscribers.sendEmail': outEmpty,
	'subscribers.referrals': outSubscriberPage,
	'subscribers.automations': outAutomationForSubscriberPage,
	'subscribers.updateAutomation': outAutomationForSubscriber,
	'surveyResponses.list': outResponsePage,
	'surveyResponses.create': outResponse,
	'surveyResponses.update': outResponse,
	'surveys.create': outSurvey,
	'surveys.list': outSurveyPage,
	'surveys.get': outSurvey,
	'surveys.update': outSurvey,
	'surveys.remove': z.null(),
	'tags.create': outTag,
	'tags.list': outTagPage,
	'tags.get': outTag,
	'tags.update': outTag,
	'tags.remove': z.null(),
	'tags.analytics': outTagAnalytics,
	'users.list': outUserPage,
	'users.get': outUser,
	'webhooks.list': outWebhookPage,
	'webhooks.get': outWebhook,
	'webhooks.remove': z.null(),
	'webhooks.attempts': outWebhookAttemptOutputPage,
	'webhooks.test': z.null(),
};
