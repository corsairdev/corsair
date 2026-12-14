import { z } from 'zod';

/**
 * Response shapes of the Sender API v2 (https://api.sender.net/), from the
 * example responses in its reference. Every documented field is typed and
 * optional or nullable, and objects keep any field Sender adds later, so a
 * read keeps working when Sender adds or drops a field.
 *
 * Sender's reference shows some list pages with `data` as one object instead
 * of an array (campaigns, fields, campaign statistics); both are accepted.
 */

const Id = z.union([z.string(), z.number()]);
const Text = z.string().nullish();
const Num = z.number().nullish();
/** Sender sends some flags as booleans and others as 0/1. */
const Flag = z.union([z.boolean(), z.number()]).nullish();

export const PageLinksSchema = z
	.object({ first: Text, last: Text, prev: Text, next: Text })
	.loose();

export const PageMetaSchema = z
	.object({
		current_page: Num,
		from: Num,
		last_page: Num,
		path: Text,
		per_page: z.union([z.number(), z.string()]).nullish(),
		to: Num,
		total: Num,
		links: z.array(z.unknown()).nullish(),
	})
	.loose();

/** A paginated list: `data`, `links`, `meta` (Laravel's paginator). */
function page<T extends z.ZodType>(item: T) {
	return z
		.object({
			data: z.union([z.array(item), item]),
			links: PageLinksSchema.nullish(),
			meta: PageMetaSchema.nullish(),
			has_more_resources: z.boolean().nullish(),
		})
		.loose();
}

/** `{ data: <one record> }`. */
function single<T extends z.ZodType>(item: T) {
	return z.object({ data: item }).loose();
}

/** `{ success, message }`, the acknowledgement of most writes. */
export const AckSchema = z
	.object({
		success: z.boolean().nullish(),
		message: z
			.union([
				z.string(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			])
			.nullish(),
	})
	.loose();

/** An acknowledgement that also returns the record. */
function ackWith<T extends z.ZodType>(item: T) {
	return AckSchema.extend({ data: item.nullish() });
}

const NamedRefSchema = z.object({ id: Id.nullish(), title: Text }).loose();

export const SubscriberColumnSchema = z
	.object({
		id: Id.nullish(),
		title: Text,
		type: Text,
		default: Flag,
		value: z.unknown().optional(),
	})
	.loose();

export const SubscriberSchema = z
	.object({
		id: Id,
		email: Text,
		firstname: Text,
		lastname: Text,
		phone: Text,
		phone_country: z
			.object({ phone_code: Num, country_code: Text })
			.loose()
			.nullish(),
		created: Text,
		status: z.record(z.string(), z.unknown()).nullish(),
		ip_address: Text,
		bounced_at: Text,
		unsubscribed_at: Text,
		unsubscribed: Flag,
		bounced: Flag,
		spam_reported: Flag,
		location: z.unknown().optional(),
		source: Text,
		/** Groups the subscriber is in: `{ id, title }` objects, or ids in segment lists. */
		subscriber_tags: z.array(z.union([NamedRefSchema, z.string()])).nullish(),
		/** Custom field values: `{ fieldId: value }` in lists, column objects on one subscriber. */
		columns: z
			.union([
				z.array(SubscriberColumnSchema),
				z.record(z.string(), z.unknown()),
			])
			.nullish(),
		sms_campaign: z.record(z.string(), z.unknown()).nullish(),
		email_campaign: z.record(z.string(), z.unknown()).nullish(),
	})
	.loose();

export const GroupSchema = z
	.object({
		id: Id,
		title: Text,
		recipient_count: Num,
		active_subscribers: Num,
		opens_rate: Num,
		click_rate: Num,
		unsubscribed_count: Num,
		bounced_count: Num,
		phone_count: Num,
		active_phone_count: Num,
		account_id: Id.nullish(),
		user_id: Id.nullish(),
		created: Text,
		modified: Text,
		is_recalculating_subscribers: z.boolean().nullish(),
	})
	.loose();

const CampaignHtmlSchema = z
	.object({
		id: Id.nullish(),
		thumbnail_url: Text,
		has_preview: z.boolean().nullish(),
		has_snapshots: z.boolean().nullish(),
		html_content: Text,
		html_body: Text,
		styles: Text,
	})
	.loose();

export const CampaignSchema = z
	.object({
		id: Id,
		title: Text,
		subject: Text,
		from: Text,
		reply_to: Text,
		preheader: Text,
		language: Text,
		status: Text,
		editor: Text,
		last_action: Text,
		domain_id: Id.nullish(),
		recipient_count: Num,
		sent_count: Num,
		opens: Num,
		clicks: Num,
		bounces_count: Num,
		send_to_all: Flag,
		schedule_time: Text,
		sent_time: Text,
		created: Text,
		modified: Text,
		auto_followup_active: Flag,
		auto_followup_subject: Text,
		auto_followup_delay: Num,
		html: CampaignHtmlSchema.nullish(),
		campaign_groups: z.array(z.unknown()).nullish(),
		segments: z.array(z.unknown()).nullish(),
	})
	.loose();

export const CampaignErrorsSchema = z
	.object({
		errors: z
			.array(z.object({ title: Text, details: Text, route: Text }).loose())
			.nullish(),
		warnings: z
			.array(z.object({ title: Text, details: Text, route: Text }).loose())
			.nullish(),
	})
	.loose();

/** One row of a campaign report (opens, clicks, sends, bounces...). */
export const CampaignActivitySchema = z
	.object({
		recipient_id: Id.nullish(),
		email: Text,
		created_at: Text,
		link_id: Id.nullish(),
		url: Text,
		message: Text,
	})
	.loose();

export const CampaignGroupStatSchema = z
	.object({
		tag_id: Id.nullish(),
		tag_title: Text,
		opens: Num,
		link_opens: Num,
		recipient_count: Num,
		percentage: z.record(z.string(), z.unknown()).nullish(),
	})
	.loose();

export const FieldSchema = z
	.object({
		/** Null for Sender's built-in fields (email, first name...). */
		id: Id.nullish(),
		title: Text,
		type: Text,
		field_name: Text,
		show: Flag,
		position: Num,
		default: Flag,
		account_id: Id.nullish(),
		user_id: Id.nullish(),
		created: Text,
		modified: Text,
	})
	.loose();

export const SegmentSchema = z
	.object({
		id: Id,
		name: Text,
		account_id: Id.nullish(),
		conditions: z.array(z.unknown()).nullish(),
		created: Text,
		modified: Text,
		subscribers: Num,
		phone_count: Num,
		active_subscribers: Num,
		active_phone_count: Num,
	})
	.loose();

export const WebhookSchema = z
	.object({
		id: Id,
		account_id: Id.nullish(),
		url: Text,
		topic: Text,
		/** The group a groups/* topic watches. */
		group: Id.nullish(),
		total_deliveries: Num,
		total_failures: Num,
		response_time: Num,
		status: Text,
	})
	.loose();

export const TransactionalCampaignSchema = z
	.object({
		id: Id,
		title: Text,
		subject: Text,
		from: Text,
		reply_to: Text,
		domain_id: Id.nullish(),
		account_id: Id.nullish(),
		user_id: Id.nullish(),
		type: Text,
		editor: Text,
		last_action: Text,
		disable_click_tracking: z.boolean().nullish(),
		created: Text,
		modified: Text,
		sent: Num,
		opens: Num,
		clicks: Num,
		bounced: Num,
		unsubscribeCount: Num,
		purchaseCount: Num,
		html: CampaignHtmlSchema.nullish(),
	})
	.loose();

/** One row of a transactional campaign report (sent, opens, clicks, bounces, complaints). */
export const TransactionalActivitySchema = z
	.object({
		emailId: Text,
		email: Text,
		subscriber_id: Id.nullish(),
		account_id: Id.nullish(),
		created: Text,
		has_preview: z.boolean().nullish(),
		url: Text,
		link_id: Id.nullish(),
		bounce_type: Text,
		message: Text,
		type: z.union([z.number(), z.string()]).nullish(),
	})
	.loose();

const ReportPointSchema = z
	.object({
		date: z.object({ from: Text, to: Text }).loose().nullish(),
		count: Num,
	})
	.loose();

export const TransactionalReportSchema = z
	.object({
		sent: z.array(ReportPointSchema).nullish(),
		opens: z.array(ReportPointSchema).nullish(),
		clicks: z.array(ReportPointSchema).nullish(),
		bounces: z.array(ReportPointSchema).nullish(),
		soft_bounces: z.array(ReportPointSchema).nullish(),
		hard_bounces: z.array(ReportPointSchema).nullish(),
		unsubscribes: z.array(ReportPointSchema).nullish(),
		complaints: z.array(ReportPointSchema).nullish(),
		totals: z.record(z.string(), z.unknown()).nullish(),
	})
	.loose();

export const SendResultSchema = AckSchema.extend({
	/** The id of the email, as later reported in bounces and webhooks. */
	emailId: Text,
});

const WorkflowReportSchema = z
	.object({
		sent: Num,
		opened: Num,
		clicked: Num,
		unsubscribed: Num,
		bounced: Num,
		open_rate: Num,
		click_rate: Num,
		unsubscribe_rate: Num,
		bounce_rate: Num,
	})
	.loose();

export const WorkflowSchema = z
	.object({
		id: Id,
		title: Text,
		status: Text,
		type: Text,
		description: Text,
		thumbnail: Text,
		emails_sent: Num,
		workflow_category_id: Id.nullish(),
		account_id: Id.nullish(),
		user_id: Id.nullish(),
		created: Text,
		modified: Text,
		report: WorkflowReportSchema.nullish(),
		index_report: WorkflowReportSchema.nullish(),
	})
	.loose();

export const WorkflowStepSchema = z
	.object({
		id: Id,
		workflow_id: Id.nullish(),
		parent_id: Id.nullish(),
		type: Text,
		trigger_type: Text,
		delay_type: Text,
		condition_path: z.unknown().optional(),
		complete: z.boolean().nullish(),
		active_subscribers_count: Num,
		thumbnail_url: Text,
		trigger_definition: z.record(z.string(), z.unknown()).nullish(),
		children: z.array(z.unknown()).nullish(),
	})
	.loose();

export const SubscribersPageSchema = page(SubscriberSchema).extend({
	has_more_not_deleted_subscribers: z.boolean().nullish(),
});
export const SubscriberResultSchema = single(SubscriberSchema);
export const SubscriberWriteSchema = ackWith(
	z.union([SubscriberSchema, z.array(z.unknown())]),
);
export const SubscribersDeleteSchema = z
	.object({
		message: Text,
		delete_instance: Text,
		success: z.boolean().nullish(),
	})
	.loose();
export const SubscriberEventsSchema = z
	.object({
		email: z.record(z.string(), z.unknown()).nullish(),
		sms: z.unknown().optional(),
		temail: z.unknown().optional(),
		sms_campaign: z.record(z.string(), z.unknown()).nullish(),
		email_campaign: z.record(z.string(), z.unknown()).nullish(),
	})
	.loose();

export const GroupsPageSchema = page(GroupSchema);
export const GroupResultSchema = single(GroupSchema);
export const GroupWriteSchema = ackWith(GroupSchema);

export const CampaignsPageSchema = page(CampaignSchema);
export const CampaignResultSchema = single(CampaignSchema);
export const CampaignWriteSchema = ackWith(CampaignSchema);
export const CampaignActivityPageSchema = page(CampaignActivitySchema);
export const CampaignGroupStatsSchema = z.array(CampaignGroupStatSchema);

export const FieldsPageSchema = page(FieldSchema);
export const FieldWriteSchema = ackWith(FieldSchema);

export const SegmentsPageSchema = page(SegmentSchema);
export const SegmentResultSchema = single(SegmentSchema);

export const WebhooksPageSchema = page(WebhookSchema);
/** Create answers `{ success, message, data }`; get answers the bare webhook. */
export const WebhookResultSchema = single(WebhookSchema);

export const TransactionalCampaignsPageSchema = page(
	TransactionalCampaignSchema,
);
export const TransactionalCampaignResultSchema = single(
	TransactionalCampaignSchema,
);
export const TransactionalActivityPageSchema = page(
	TransactionalActivitySchema,
);

export const WorkflowsPageSchema = page(WorkflowSchema);
export const WorkflowResultSchema = single(WorkflowSchema);
export const WorkflowStepsSchema = z
	.object({
		data: z.array(WorkflowStepSchema),
		/** Present when the workflow has more steps: pass it as `batch_no`. */
		next_batch: Num,
	})
	.loose();
export const WorkflowStatisticsSchema = ackWith(WorkflowReportSchema);
export const WorkflowPerformanceSchema = ackWith(
	z
		.object({
			revenue: Num,
			number_of_orders: Num,
			roi: Num,
			currency: Text,
			revenue_per_customer: Num,
		})
		.loose(),
);
