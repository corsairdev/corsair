import { z } from 'zod';

// Generated from the ops table in corsair-brain kits/plugin-gen/v1/configs/sender.py: one input schema per operation.

export const SubscribersListInput = z.object({
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const SubscribersGetInput = z.object({
	subscriber: z
		.string()
		.min(1)
		.describe("The subscriber's id, email address or phone number."),
});

export const SubscribersCreateInput = z.object({
	email: z.string().min(3).describe('Email address.'),
	firstname: z.string().optional().describe('First name.'),
	lastname: z.string().optional().describe('Last name.'),
	groups: z
		.array(z.string())
		.optional()
		.describe('Group ids to add the subscriber to.'),
	fields: z
		.record(
			z.string(),
			z.union([z.string(), z.number(), z.boolean(), z.null()]),
		)
		.optional()
		.describe(
			'Custom field values keyed by field name, e.g. {"{$company}": "Acme"}.',
		),
	phone: z
		.string()
		.optional()
		.describe('Phone number with country code (+370...).'),
	trigger_automation: z
		.boolean()
		.optional()
		.describe('Start automations for this change (default true).'),
});

export const SubscribersUpdateInput = z.object({
	subscriber: z
		.string()
		.min(1)
		.describe("The subscriber's id, email address or phone number."),
	firstname: z.string().optional().describe('First name.'),
	lastname: z.string().optional().describe('Last name.'),
	groups: z
		.array(z.string())
		.optional()
		.describe('Group ids the subscriber should be in.'),
	fields: z
		.record(
			z.string(),
			z.union([z.string(), z.number(), z.boolean(), z.null()]),
		)
		.optional()
		.describe('Custom field values keyed by field name.'),
	phone: z.string().optional().describe('Phone number with country code.'),
	subscriber_status: z
		.enum(['ACTIVE', 'UNSUBSCRIBED', 'BOUNCED', 'SPAM_REPORTED'])
		.optional()
		.describe('Email status.'),
	sms_status: z
		.enum(['ACTIVE', 'UNSUBSCRIBED', 'BOUNCED', 'SPAM_REPORTED'])
		.optional()
		.describe('SMS status.'),
	transactional_email_status: z
		.enum(['ACTIVE', 'UNSUBSCRIBED', 'BOUNCED', 'SPAM_REPORTED'])
		.optional()
		.describe('Transactional email status.'),
	trigger_automation: z
		.boolean()
		.optional()
		.describe('Start automations for this change (default true).'),
});

export const SubscribersDeleteInput = z.object({
	subscribers: z
		.array(z.string().min(1))
		.min(1)
		.describe('Email addresses to delete.'),
});

export const SubscribersEventsInput = z.object({
	subscriber: z
		.string()
		.min(1)
		.describe("The subscriber's id, email address or phone number."),
	actions: z
		.array(z.enum(['opened', 'bounced', 'clicked', 'unsubscribed', 'got']))
		.min(1)
		.describe('Which activity to return.'),
});

export const SubscribersAddToGroupInput = z.object({
	groupId: z.string().min(1).describe('The group id.'),
	subscribers: z
		.array(z.string().min(1))
		.min(1)
		.describe('Email addresses of existing subscribers.'),
	trigger_automation: z
		.boolean()
		.optional()
		.describe('Start automations for this change (default true).'),
});

export const SubscribersRemoveFromGroupInput = z.object({
	groupId: z.string().min(1).describe('The group id.'),
	subscribers: z
		.array(z.string().min(1))
		.min(1)
		.describe('Email addresses to remove from the group.'),
	trigger_automation: z
		.boolean()
		.optional()
		.describe('Start automations for this change (default true).'),
});

export const SubscribersRemovePhoneInput = z.object({
	id: z.string().min(1).describe('The subscriber id.'),
});

export const GroupsListInput = z.object({
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const GroupsGetInput = z.object({
	id: z.string().min(1).describe('The group id.'),
});

export const GroupsCreateInput = z.object({
	title: z.string().min(1).describe('Group name.'),
});

export const GroupsUpdateInput = z.object({
	id: z.string().min(1).describe('The group id.'),
	title: z.string().min(1).describe('New name.'),
});

export const GroupsDeleteInput = z.object({
	id: z.string().min(1).describe('The group id.'),
	delete_subscribers: z
		.boolean()
		.optional()
		.describe("Also delete the group's subscribers (default false)."),
});

export const GroupsSubscribersInput = z.object({
	id: z.string().min(1).describe('The group id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const SegmentsListInput = z.object({
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const SegmentsGetInput = z.object({
	id: z.string().min(1).describe('The segment id.'),
});

export const SegmentsDeleteInput = z.object({
	id: z.string().min(1).describe('The segment id.'),
});

export const SegmentsSubscribersInput = z.object({
	id: z.string().min(1).describe('The segment id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const FieldsListInput = z.object({
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const FieldsCreateInput = z.object({
	title: z.string().min(1).describe('Field name.'),
	type: z.enum(['number', 'text', 'datetime']).describe('Field type.'),
});

export const FieldsUpdateInput = z.object({
	id: z.string().min(1).describe('The field id.'),
	title: z.string().optional().describe('New name.'),
	show: z
		.boolean()
		.optional()
		.describe('Show it as a filter in the subscribers dashboard.'),
});

export const FieldsDeleteInput = z.object({
	id: z.string().min(1).describe('The field id.'),
});

export const CampaignsListInput = z.object({
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
	status: z
		.enum(['SCHEDULED', 'SENDING', 'SENT', 'DRAFT'])
		.optional()
		.describe('Only campaigns with this status.'),
});

export const CampaignsGetInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
});

export const CampaignsCreateInput = z.object({
	subject: z.string().min(1).describe('Subject line.'),
	from: z.string().min(1).describe('Sender name shown to subscribers.'),
	reply_to: z
		.string()
		.min(1)
		.describe('Reply-to address; must be on a verified domain of the account.'),
	content_type: z
		.enum(['editor', 'html', 'text'])
		.describe(
			'Content type. The API can set html or text content; editor needs the app.',
		),
	title: z.string().optional().describe('Campaign name shown in reports.'),
	preheader: z.string().optional().describe('Preview text.'),
	content: z
		.string()
		.optional()
		.describe('Campaign content (HTML or plain text).'),
	groups: z.array(z.string()).optional().describe('Group ids to send to.'),
	segments: z.array(z.string()).optional().describe('Segment ids to send to.'),
	google_analytics: z
		.union([z.literal(0), z.literal(1)])
		.optional()
		.describe('1 adds Google Analytics tracking to links.'),
	auto_followup_active: z
		.boolean()
		.optional()
		.describe('Send a follow-up to subscribers who did not open.'),
	auto_followup_subject: z.string().optional().describe('Follow-up subject.'),
	auto_followup_delay: z
		.union([
			z.literal(12),
			z.literal(24),
			z.literal(48),
			z.literal(72),
			z.literal(96),
			z.literal(120),
			z.literal(144),
			z.literal(168),
		])
		.optional()
		.describe('Hours before the follow-up.'),
});

export const CampaignsCopyInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
});

export const CampaignsSendInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
});

export const CampaignsScheduleInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
	schedule_time: z
		.string()
		.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/, 'Y-m-d H:i:s')
		.describe('When to send, "YYYY-MM-DD HH:MM:SS".'),
});

export const CampaignsCancelScheduleInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
});

export const CampaignsCancelFollowupInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
});

export const CampaignsDeleteInput = z.object({
	ids: z
		.union([z.array(z.string().min(1)).min(1), z.literal('all')])
		.describe('Campaign ids, or "all".'),
	status: z
		.enum(['DRAFT', 'SENT', 'PENDING', 'PREPARING'])
		.optional()
		.describe('Only campaigns with this status.'),
	title: z.string().optional().describe('Only campaigns with this title.'),
});

export const CampaignsErrorsInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
});

export const CampaignsOpensInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const CampaignsClicksInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const CampaignsSentInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const CampaignsUnsubscribesInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const CampaignsHardBouncesInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const CampaignsSoftBouncesInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const CampaignsComplaintsInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const CampaignsGroupStatsInput = z.object({
	id: z.string().min(1).describe('The campaign id.'),
});

export const TransactionalListInput = z.object({
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const TransactionalGetInput = z.object({
	id: z.string().min(1).describe('The transactional campaign id.'),
});

export const TransactionalCreateInput = z.object({
	subject: z.string().min(1).describe('Subject line; can use {{variables}}.'),
	from: z.string().min(1).describe('Sender name.'),
	reply_to: z
		.string()
		.min(1)
		.describe('Sender address; must be on a verified domain.'),
	editor: z.enum(['plain', 'html', 'builder']).describe('Content type.'),
	title: z.string().optional().describe('Name shown in reports.'),
	preheader: z.string().optional().describe('Preview text.'),
	content: z.string().optional().describe('Plain text or HTML content.'),
});

export const TransactionalUpdateInput = z.object({
	id: z.string().min(1).describe('The transactional campaign id.'),
	title: z.string().optional().describe('Name shown in reports.'),
	subject: z.string().optional().describe('Subject line.'),
	from: z.string().optional().describe('Sender name.'),
	reply_to: z
		.string()
		.optional()
		.describe('Sender address on a verified domain.'),
	editor: z
		.enum(['plain', 'html', 'builder'])
		.optional()
		.describe('Content type.'),
	preheader: z.string().optional().describe('Preview text.'),
	last_action: z.string().optional().describe('Editor progress step.'),
});

export const TransactionalDeleteInput = z.object({
	ids: z
		.union([z.array(z.string().min(1)).min(1), z.literal('all')])
		.describe('Transactional campaign ids, or "all".'),
});

export const TransactionalSendInput = z.object({
	id: z.string().min(1).describe('The transactional campaign id.'),
	to: z
		.object({ email: z.string().min(1), name: z.string().optional() })
		.describe('Recipient: email and optional name.'),
	variables: z
		.record(z.string(), z.unknown())
		.optional()
		.describe("Values for the template's {{variables}}."),
	attachments: z
		.record(z.string(), z.string())
		.optional()
		.describe('Files to attach: file name -> public URL.'),
	text: z
		.string()
		.optional()
		.describe("Plain-text body; replaces the template's."),
	html: z.string().optional().describe("HTML body; replaces the template's."),
	headers: z
		.record(z.string(), z.string())
		.optional()
		.describe('Extra email headers.'),
});

export const TransactionalSentInput = z.object({
	id: z.string().min(1).describe('The transactional campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	email_address: z
		.string()
		.optional()
		.describe('Only emails to this recipient address.'),
	direction: z.enum(['asc', 'desc']).optional().describe('Sort direction.'),
});

export const TransactionalOpensInput = z.object({
	id: z.string().min(1).describe('The transactional campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	email_address: z
		.string()
		.optional()
		.describe('Only emails to this recipient address.'),
	order: z
		.string()
		.optional()
		.describe('Column to sort by (id sorts by created).'),
	direction: z.enum(['asc', 'desc']).optional().describe('Sort direction.'),
});

export const TransactionalClicksInput = z.object({
	id: z.string().min(1).describe('The transactional campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	email_address: z
		.string()
		.optional()
		.describe('Only emails to this recipient address.'),
	order: z
		.string()
		.optional()
		.describe('Column to sort by (id sorts by created).'),
	direction: z.enum(['asc', 'desc']).optional().describe('Sort direction.'),
});

export const TransactionalBouncesInput = z.object({
	id: z.string().min(1).describe('The transactional campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	email_address: z
		.string()
		.optional()
		.describe('Only emails to this recipient address.'),
	order: z
		.string()
		.optional()
		.describe('Column to sort by (id sorts by created).'),
	direction: z.enum(['asc', 'desc']).optional().describe('Sort direction.'),
});

export const TransactionalComplaintsInput = z.object({
	id: z.string().min(1).describe('The transactional campaign id.'),
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	email_address: z
		.string()
		.optional()
		.describe('Only emails to this recipient address.'),
	order: z
		.string()
		.optional()
		.describe('Column to sort by (id sorts by created).'),
	direction: z.enum(['asc', 'desc']).optional().describe('Sort direction.'),
});

export const TransactionalReportInput = z.object({
	id: z.string().min(1).describe('The transactional campaign id.'),
	from: z
		.string()
		.regex(/^\d{4}-\d{2}-\d{2}$/, 'YYYY-MM-DD')
		.describe('Start date, YYYY-MM-DD.'),
	to: z
		.string()
		.regex(/^\d{4}-\d{2}-\d{2}$/, 'YYYY-MM-DD')
		.describe('End date, YYYY-MM-DD.'),
	period: z.enum(['day', 'week', 'month', 'year']).describe('Bucket size.'),
});

export const MessagesSendInput = z.object({
	from: z
		.object({ email: z.string().min(1), name: z.string().min(1) })
		.describe('Sender address (verified domain) and name.'),
	to: z
		.object({ email: z.string().min(1), name: z.string().optional() })
		.describe('Recipient: email and optional name.'),
	subject: z.string().min(1).describe('Subject line.'),
	text: z.string().optional().describe('Plain-text body.'),
	html: z.string().optional().describe('HTML body.'),
	variables: z
		.record(z.string(), z.unknown())
		.optional()
		.describe('Values for {{variables}} in the content.'),
	attachments: z
		.record(z.string(), z.string())
		.optional()
		.describe('Files to attach: file name -> public URL.'),
	headers: z
		.record(z.string(), z.string())
		.optional()
		.describe('Extra email headers.'),
});

export const WorkflowsListInput = z.object({
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Items per page (1-100, default 10).'),
	status: z
		.enum(['DRAFT', 'ACTIVE', 'PAUSED'])
		.optional()
		.describe('Only workflows with this status.'),
	title: z
		.string()
		.optional()
		.describe('Only workflows whose title starts with this.'),
});

export const WorkflowsGetInput = z.object({
	id: z.string().min(1).describe('The workflow id.'),
});

export const WorkflowsStepsInput = z.object({
	id: z.string().min(1).describe('The workflow id.'),
	batch_no: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Batch index from 0; the response gives next_batch when there is more.',
		),
});

export const WorkflowsStatisticsInput = z.object({
	id: z.string().min(1).describe('The workflow id.'),
});

export const WorkflowsPerformanceInput = z.object({
	id: z.string().min(1).describe('The workflow id.'),
});

export const WorkflowsStartInput = z.object({
	id: z.string().min(1).describe('The workflow id.'),
	email: z.string().min(3).describe("The subscriber's email address."),
});

export const EventsCreateInput = z.object({
	subscriber: z
		.object({
			id: z.string().optional(),
			email: z.string().optional(),
			phone: z.string().optional(),
		})
		.refine(
			(s) => !!(s.id || s.email || s.phone),
			'Give the subscriber id, email or phone.',
		)
		.describe('The subscriber: id, email or phone.'),
	type: z.string().min(1).describe('Event name, e.g. product_viewed.'),
	value: z
		.number()
		.optional()
		.describe('A number for the event, e.g. an order total.'),
	value_currency: z
		.string()
		.length(3)
		.optional()
		.describe('ISO 4217 currency of value.'),
	properties: z
		.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
		.optional()
		.describe('Flat custom properties (each text up to 2 KB, 8 KB in all).'),
});

export const WebhooksListInput = z.object({
	page: z.number().int().positive().optional().describe('Page number, from 1.'),
	limit: z.number().int().positive().optional().describe('Items per page.'),
	order: z
		.string()
		.optional()
		.describe('Field to sort by, any key of the returned records.'),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort direction (default desc).'),
});

export const WebhooksGetInput = z.object({
	id: z.string().min(1).describe('The webhook id.'),
});

export const WebhooksCreateInput = z.object({
	url: z.string().url().describe('Where Sender sends the events.'),
	topic: z
		.enum([
			'subscribers/new',
			'subscribers/updated',
			'subscribers/unsubscribed',
			'groups/new-subscriber',
			'groups/unsubscribed',
			'groups/new',
			'campaigns/new',
			'bounces/new',
		])
		.describe('The event topic.'),
	relation_id: z
		.string()
		.optional()
		.describe(
			'Group id; required for groups/new-subscriber and groups/unsubscribed.',
		),
});

export const WebhooksUpdateInput = z.object({
	id: z.string().min(1).describe('The webhook id.'),
	url: z.string().url().optional().describe('New URL.'),
	topic: z
		.enum([
			'subscribers/new',
			'subscribers/updated',
			'subscribers/unsubscribed',
			'groups/new-subscriber',
			'groups/unsubscribed',
			'groups/new',
			'campaigns/new',
			'bounces/new',
		])
		.optional()
		.describe('New topic.'),
	relation_id: z.string().optional().describe('Group id for groups/* topics.'),
	status: z
		.enum(['ACTIVE', 'PAUSED'])
		.optional()
		.describe('Pause or resume deliveries.'),
});

export const WebhooksDeleteInput = z.object({
	id: z.string().min(1).describe('The webhook id.'),
});
