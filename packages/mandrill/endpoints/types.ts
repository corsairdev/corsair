// Typed contracts for Mailchimp Transactional. Send and schedule transactional email, manage templates and rejection lists, and inspect delivery and sender statistics.
import { z } from 'zod';

const allowlistsAddBody = z.strictObject({
	email: z.string().email(),
	comment: z.string().max(255).optional(),
});
const allowlistsAddResult = z.object({
	email: z.string(),
	added: z.boolean().optional(),
});
const allowlistsListBody = z.strictObject({
	email: z.string().email().optional(),
});
const allowlistsListResultItem = z.object({
	email: z.string().optional(),
	detail: z.string().optional(),
	created_at: z.string().optional(),
});
const allowlistsDeleteBody = z.strictObject({ email: z.string().email() });
const allowlistsDeleteResult = z.object({
	email: z.string(),
	deleted: z.boolean().optional(),
});
const inboundDomainsResultItem = z.object({
	domain: z.string().optional(),
	created_at: z.string().optional(),
	valid_mx: z.boolean().optional(),
});
const inboundAddDomainBody = z.strictObject({ domain: z.string() });
const inboundAddDomainResult = z
	.object({
		domain: z.string().optional(),
		created_at: z.string().optional(),
		valid_mx: z.boolean().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const inboundRoutesBody = z.strictObject({
	domain: z.string().optional(),
	phone: z.string().optional(),
});
const inboundRoutesResultItem = z.object({
	id: z.string().optional(),
	pattern: z.string().optional(),
	url: z.string().optional(),
});
const inboundAddRouteBody = z.strictObject({
	domain: z.string().optional(),
	phone: z.string().optional(),
	pattern: z.string().optional(),
	url: z
		.string()
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success),
});
const inboundAddRouteResult = z.object({
	id: z.string(),
	pattern: z.string().optional(),
	url: z.string().optional(),
});
const inboundUpdateRouteBody = z.strictObject({
	id: z.string(),
	pattern: z.string().optional(),
	url: z
		.string()
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success)
		.optional(),
});
const inboundDeleteRouteBody = z.strictObject({ id: z.string() });
const ipsListResultItemCustomDns = z.object({
	enabled: z.boolean().optional(),
	valid: z.boolean().optional(),
	error: z.string().optional(),
});
const ipsListResultItemWarmup = z.object({
	warming_up: z.boolean().optional(),
	start_at: z.string().optional(),
	end_at: z.string().optional(),
});
const ipsListResultItem = z.object({
	ip: z.string().optional(),
	created_at: z.string().optional(),
	pool: z.string().optional(),
	domain: z.string().optional(),
	custom_dns: ipsListResultItemCustomDns.optional(),
	warmup: ipsListResultItemWarmup.optional(),
});
const ipsInfoBody = z.strictObject({ ip: z.string().optional() });
const ipsInfoResult = z
	.object({
		ip: z.string().optional(),
		created_at: z.string().optional(),
		pool: z.string().optional(),
		domain: z.string().optional(),
		custom_dns: ipsListResultItemCustomDns.optional(),
		warmup: ipsListResultItemWarmup.optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const ipsListPoolsResultItem = z.object({
	name: z.string().optional(),
	created_at: z.string().optional(),
	ips: z.array(ipsListResultItem).optional(),
});
const ipsPoolInfoBody = z.strictObject({ pool: z.string() });
const ipsPoolInfoResult = z.object({
	name: z.string(),
	created_at: z.string().optional(),
	ips: z.array(ipsListResultItem).optional(),
});
const ipsCheckCustomDnsBody = z.strictObject({
	ip: z.string(),
	domain: z.string(),
});
const ipsCheckCustomDnsResult = z
	.object({ valid: z.string().optional(), error: z.string().optional() })
	.refine((item) => Object.keys(item).length > 0);
const mctemplatesInfoBody = z.strictObject({ mc_template_id: z.int() });
const mctemplatesInfoResult = z
	.object({
		mc_template_id: z.int().optional(),
		mc_template_name: z.string().optional(),
		labels: z.array(z.string()).optional(),
		code: z.string().optional(),
		subject: z.string().optional(),
		from_email: z.string().optional(),
		from_name: z.string().optional(),
		text: z.string().optional(),
		publish_code: z.string().optional(),
		publish_text: z.string().optional(),
		published_at: z.string().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
		draft_updated_at: z.string().optional(),
		is_broken_template: z.boolean().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const mctemplatesListBody = z.strictObject({
	search_query: z.string().nullable().optional(),
});
const mctemplatesListResultItem = z.object({
	mc_template_id: z.int().optional(),
	mc_template_name: z.string().optional(),
	labels: z.array(z.string()).optional(),
	code: z.string().optional(),
	subject: z.string().optional(),
	from_email: z.string().optional(),
	from_name: z.string().optional(),
	text: z.string().optional(),
	publish_code: z.string().optional(),
	publish_text: z.string().optional(),
	published_at: z.string().optional(),
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
	draft_updated_at: z.string().optional(),
	is_broken_template: z.boolean().optional(),
});
const mctemplatesRenderBodyMergeVarsItem = z.strictObject({
	name: z.string().optional(),
	content: z.string().optional(),
});
const mctemplatesRenderBody = z.strictObject({
	mc_template_id: z.int(),
	mc_template_version: z.enum(['published', 'draft']).optional(),
	merge_vars: z.array(mctemplatesRenderBodyMergeVarsItem).optional(),
});
const mctemplatesRenderResult = z
	.object({ html: z.string().optional() })
	.refine((item) => Object.keys(item).length > 0);
const mctemplatesTimeSeriesResultItem = z.object({
	time: z.string().optional(),
	sent: z.int().optional(),
	hard_bounces: z.int().optional(),
	soft_bounces: z.int().optional(),
	rejects: z.int().optional(),
	complaints: z.int().optional(),
	unsubs: z.int().optional(),
	opens: z.int().optional(),
	unique_opens: z.int().optional(),
	clicks: z.int().optional(),
	unique_clicks: z.int().optional(),
});
const messagesSendSmsBodyMessageSms = z.strictObject({
	text: z.string(),
	to: z.array(z.string()),
	from: z.string(),
	consent: z.enum(['onetime', 'recurring', 'recurring-no-confirm']),
	track_clicks: z.boolean().optional(),
});
const messagesSendSmsBodyMessage = z.strictObject({
	sms: messagesSendSmsBodyMessageSms.optional(),
});
const messagesSendSmsBody = z.strictObject({
	message: messagesSendSmsBodyMessage,
	async: z.boolean().optional(),
});
const messagesSendSmsResultItem = z.object({
	to: z.string().optional(),
	from: z.string().optional(),
	status: z
		.enum(['sent', 'queued', 'scheduled', 'rejected', 'invalid'])
		.optional(),
	reject_reason: z
		.enum([
			'hard-bounce',
			'soft-bounce',
			'spam',
			'unsub',
			'custom',
			'invalid-sender',
			'invalid',
			'test-mode-limit',
			'unsigned',
			'rule',
		])
		.nullish(),
	queue_reason: z
		.enum(['multiple recipients', 'async requested by user'])
		.optional(),
	_id: z.string().optional(),
});
const messagesSendBodyMessageToItem = z.strictObject({
	email: z.string().email(),
	name: z.string().optional(),
	type: z.enum(['to', 'cc', 'bcc']).optional(),
});
const messagesSendBodyMessageMergeVarsItem = z.strictObject({
	rcpt: z.string().email(),
	vars: z.array(mctemplatesRenderBodyMergeVarsItem).optional(),
});
const messagesSendBodyMessageMetadata = z.strictObject({
	website: z.string().optional(),
});
const messagesSendBodyMessageRecipientMetadataItemValues = z.strictObject({
	user_id: z.int().optional(),
});
const messagesSendBodyMessageRecipientMetadataItem = z.strictObject({
	rcpt: z.string().email().optional(),
	values: messagesSendBodyMessageRecipientMetadataItemValues.optional(),
});
const messagesSendBodyMessageAttachmentsItem = z.strictObject({
	type: z.string().optional(),
	name: z.string().optional(),
	content: z.string().optional(),
});
const messagesSendBodyMessage = z
	.strictObject({
		html: z.string().optional(),
		text: z.string().optional(),
		subject: z.string().optional(),
		from_email: z.string().email().optional(),
		from_name: z.string().optional(),
		to: z.array(messagesSendBodyMessageToItem).optional(),
		headers: z.record(z.string(), z.json()).optional(),
		important: z.boolean().optional(),
		track_opens: z.boolean().optional(),
		track_clicks: z.boolean().optional(),
		auto_text: z.boolean().optional(),
		auto_html: z.boolean().optional(),
		inline_css: z.boolean().optional(),
		url_strip_qs: z.boolean().optional(),
		preserve_recipients: z.boolean().optional(),
		view_content_link: z.boolean().optional(),
		bcc_address: z.string().email().optional(),
		tracking_domain: z.string().optional(),
		signing_domain: z.string().optional(),
		return_path_domain: z.string().optional(),
		merge: z.boolean().optional(),
		merge_language: z.enum(['mailchimp', 'handlebars']).optional(),
		global_merge_vars: z.array(mctemplatesRenderBodyMergeVarsItem).optional(),
		merge_vars: z.array(messagesSendBodyMessageMergeVarsItem).optional(),
		tags: z.array(z.string()).optional(),
		subaccount: z.string().optional(),
		google_analytics_domains: z.array(z.string()).optional(),
		google_analytics_campaign: z.string().optional(),
		metadata: messagesSendBodyMessageMetadata.optional(),
		recipient_metadata: z
			.array(messagesSendBodyMessageRecipientMetadataItem)
			.optional(),
		attachments: z.array(messagesSendBodyMessageAttachmentsItem).optional(),
		images: z.array(messagesSendBodyMessageAttachmentsItem).optional(),
	})
	.refine((v) => Boolean(v.from_email?.trim() && v.to?.length));
const messagesSendBody = z.strictObject({
	message: messagesSendBodyMessage,
	async: z.boolean().optional(),
	ip_pool: z.string().optional(),
	send_at: z.string().optional(),
});
const messagesSendResultItem = z.object({
	email: z.string().optional(),
	status: z
		.enum(['sent', 'queued', 'scheduled', 'rejected', 'invalid'])
		.optional(),
	reject_reason: z
		.enum([
			'hard-bounce',
			'soft-bounce',
			'spam',
			'unsub',
			'custom',
			'invalid-sender',
			'invalid',
			'test-mode-limit',
			'unsigned',
			'rule',
		])
		.nullish(),
	queued_reason: z
		.enum([
			'attachments',
			'multiple-recipients',
			'free-trial-sends-exhausted',
			'hourly-quota-exhausted',
			'monthly-limit-reached',
			'sending-paused',
			'sending-suspended',
			'account-suspended',
			'sending-backlogged',
		])
		.nullish(),
	_id: z.string().optional(),
});
const messagesSendTemplateBodyMessage = z.strictObject({
	html: z.string().optional(),
	text: z.string().optional(),
	subject: z.string().optional(),
	from_email: z.string().email().optional(),
	from_name: z.string().optional(),
	to: z.array(messagesSendBodyMessageToItem).optional(),
	headers: z.record(z.string(), z.json()).optional(),
	important: z.boolean().optional(),
	track_opens: z.boolean().optional(),
	track_clicks: z.boolean().optional(),
	auto_text: z.boolean().optional(),
	auto_html: z.boolean().optional(),
	inline_css: z.boolean().optional(),
	url_strip_qs: z.boolean().optional(),
	preserve_recipients: z.boolean().optional(),
	view_content_link: z.boolean().optional(),
	bcc_address: z.string().email().optional(),
	tracking_domain: z.string().optional(),
	signing_domain: z.string().optional(),
	return_path_domain: z.string().optional(),
	merge: z.boolean().optional(),
	merge_language: z.enum(['mailchimp', 'handlebars']).optional(),
	global_merge_vars: z.array(mctemplatesRenderBodyMergeVarsItem).optional(),
	merge_vars: z.array(messagesSendBodyMessageMergeVarsItem).optional(),
	tags: z.array(z.string()).optional(),
	subaccount: z.string().optional(),
	google_analytics_domains: z.array(z.string()).optional(),
	google_analytics_campaign: z.string().optional(),
	metadata: messagesSendBodyMessageMetadata.optional(),
	recipient_metadata: z
		.array(messagesSendBodyMessageRecipientMetadataItem)
		.optional(),
	attachments: z.array(messagesSendBodyMessageAttachmentsItem).optional(),
	images: z.array(messagesSendBodyMessageAttachmentsItem).optional(),
});
const messagesSendTemplateBody = z.strictObject({
	template_name: z.string(),
	template_content: z.array(mctemplatesRenderBodyMergeVarsItem),
	message: messagesSendTemplateBodyMessage,
	async: z.boolean().optional(),
	ip_pool: z.string().optional(),
	send_at: z.string().optional(),
});
const messagesSendTemplateResultItem = z.object({
	email: z.string().optional(),
	status: z
		.enum(['sent', 'queued', 'scheduled', 'rejected', 'invalid'])
		.optional(),
	reject_reason: z
		.enum([
			'hard-bounce',
			'soft-bounce',
			'spam',
			'unsub',
			'custom',
			'invalid-sender',
			'invalid',
			'test-mode-limit',
			'unsigned',
			'rule',
		])
		.nullish(),
	queued_reason: z
		.enum([
			'attachments',
			'multiple-recipients',
			'free-trial-sends-exhausted',
			'hourly-quota-exhausted',
			'monthly-limit-reached',
			'sending-paused',
			'sending-suspended',
			'account-suspended',
			'sending-backlogged',
		])
		.nullish(),
	_id: z.string().optional(),
});
const messagesSendMcTemplateBody = z.strictObject({
	mc_template_id: z.int(),
	mc_template_version: z.enum(['draft', 'published']).optional(),
	message: messagesSendTemplateBodyMessage,
	async: z.boolean().optional(),
	ip_pool: z.string().optional(),
	send_at: z.string().optional(),
});
const messagesSearchBody = z.strictObject({
	query: z.string().optional(),
	date_from: z.string().optional(),
	date_to: z.string().optional(),
	tags: z.array(z.string()).optional(),
	senders: z.array(z.string().email()).optional(),
	api_keys: z.array(z.string()).optional(),
	limit: z.int().min(100).max(1000).optional(),
});
const messagesSearchResultItemOpensDetailItem = z.object({
	ts: z.int().optional(),
	ip: z.string().optional(),
	location: z.string().optional(),
	ua: z.string().optional(),
});
const messagesSearchResultItemClicksDetailItem = z.object({
	ts: z.int().optional(),
	url: z.string().optional(),
	ip: z.string().optional(),
	location: z.string().optional(),
	ua: z.string().optional(),
});
const messagesSearchResultItem = z.object({
	ts: z.int().optional(),
	_id: z.string().optional(),
	sender: z.string().optional(),
	template: z.string().optional(),
	subject: z.string().optional(),
	email: z.string().optional(),
	tags: z.array(z.string()).optional(),
	opens: z.int().optional(),
	opens_detail: z.array(messagesSearchResultItemOpensDetailItem).optional(),
	clicks: z.int().optional(),
	clicks_detail: z.array(messagesSearchResultItemClicksDetailItem).optional(),
	state: z.enum(['sent', 'bounced', 'rejected']).optional(),
	metadata: z.record(z.string(), z.json()).optional(),
});
const messagesSearchTimeSeriesBody = z.strictObject({
	query: z.string().optional(),
	date_from: z.string().optional(),
	date_to: z.string().optional(),
	tags: z.array(z.string()).optional(),
	senders: z.array(z.string()).optional(),
});
const messagesInfoResultSmtpEventsItem = z.object({
	ts: z.int().optional(),
	type: z.string().optional(),
	diag: z.string().optional(),
});
const messagesInfoResult = z.object({
	ts: z.int().optional(),
	_id: z.string(),
	sender: z.string().optional(),
	template: z.string().optional(),
	subject: z.string().optional(),
	email: z.string().optional(),
	tags: z.array(z.string()).optional(),
	opens: z.int().optional(),
	opens_detail: z.array(messagesSearchResultItemOpensDetailItem).optional(),
	clicks: z.int().optional(),
	clicks_detail: z.array(messagesSearchResultItemClicksDetailItem).optional(),
	state: z.enum(['sent', 'bounced', 'rejected']).optional(),
	metadata: z.record(z.string(), z.json()).optional(),
	smtp_events: z.array(messagesInfoResultSmtpEventsItem).optional(),
});
const messagesContentResultTo = z.object({
	email: z.string().optional(),
	name: z.string().optional(),
});
const messagesContentResultAttachmentsItem = z.object({
	name: z.string().optional(),
	type: z.string().optional(),
	content: z.string().optional(),
});
const messagesContentResult = z.object({
	ts: z.int().optional(),
	_id: z.string(),
	from_email: z.string().optional(),
	from_name: z.string().optional(),
	subject: z.string().optional(),
	to: messagesContentResultTo.optional(),
	tags: z.array(z.string()).optional(),
	headers: z.record(z.string(), z.json()).optional(),
	text: z.string().optional(),
	html: z.string().optional(),
	attachments: z.array(messagesContentResultAttachmentsItem).optional(),
});
const messagesParseBody = z.strictObject({ raw_message: z.string() });
const messagesParseResultAttachmentsItem = z.object({
	name: z.string().optional(),
	type: z.string().optional(),
	binary: z.boolean().optional(),
	content: z.string().optional(),
});
const messagesParseResult = z
	.object({
		subject: z.string().optional(),
		from_email: z.string().optional(),
		from_name: z.string().optional(),
		to: z.array(messagesContentResultTo).optional(),
		headers: z.record(z.string(), z.json()).optional(),
		text: z.string().optional(),
		html: z.string().optional(),
		attachments: z.array(messagesParseResultAttachmentsItem).optional(),
		images: z.array(messagesContentResultAttachmentsItem).optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const messagesSendRawBody = z.strictObject({
	raw_message: z.string(),
	from_email: z.string().email().optional(),
	from_name: z.string().optional(),
	to: z.array(z.string()).optional(),
	async: z.boolean().optional(),
	ip_pool: z.string().optional(),
	send_at: z.string().optional(),
	return_path_domain: z.string().optional(),
});
const messagesListScheduledBody = z.strictObject({
	to: z.string().email().optional(),
});
const messagesListScheduledResultItem = z.object({
	_id: z.string().optional(),
	created_at: z.string().optional(),
	send_at: z.string().optional(),
	from_email: z.string().optional(),
	to: z.string().optional(),
	subject: z.string().optional(),
});
const messagesRescheduleBody = z.strictObject({
	id: z.string(),
	send_at: z.string(),
});
const metadataListResultItem = z.object({
	name: z.string().optional(),
	state: z.enum(['active', 'delete', 'index']).optional(),
	view_template: z.string().optional(),
});
const metadataAddBody = z.strictObject({
	name: z.string().max(64),
	view_template: z.string().max(1024).optional(),
});
const metadataAddResult = z.object({
	name: z.string(),
	state: z.enum(['active', 'delete', 'index']).optional(),
	view_template: z.string().optional(),
});
const metadataUpdateBody = z.strictObject({
	name: z.string(),
	view_template: z.string().max(1024),
});
const metadataDeleteBody = z.strictObject({ name: z.string() });
const rejectsAddBody = z.strictObject({
	email: z.string().email(),
	comment: z.string().optional(),
	subaccount: z.string().max(255).optional(),
});
const rejectsListBody = z.strictObject({
	email: z.string().email().optional(),
	include_expired: z.boolean().optional(),
	subaccount: z.string().max(255).optional(),
});
const rejectsListResultItemSender = z.object({
	address: z.string().optional(),
	created_at: z.string().optional(),
	sent: z.int().optional(),
	hard_bounces: z.int().optional(),
	soft_bounces: z.int().optional(),
	rejects: z.int().optional(),
	complaints: z.int().optional(),
	unsubs: z.int().optional(),
	opens: z.int().optional(),
	clicks: z.int().optional(),
	unique_opens: z.int().optional(),
	unique_clicks: z.int().optional(),
});
const rejectsListResultItem = z.object({
	email: z.string().optional(),
	reason: z.string().optional(),
	detail: z.string().optional(),
	created_at: z.string().optional(),
	last_event_at: z.string().optional(),
	expires_at: z.string().optional(),
	expired: z.boolean().optional(),
	sender: rejectsListResultItemSender.optional(),
	subaccount: z.string().optional(),
});
const rejectsDeleteBody = z.strictObject({
	email: z.string().email(),
	subaccount: z.string().max(255).optional(),
});
const rejectsDeleteResult = z.object({
	email: z.string(),
	deleted: z.boolean().optional(),
	subaccount: z.string().optional(),
});
const sendersDomainsResultItemSpf = z.object({
	valid: z.boolean().optional(),
	valid_after: z.string().optional(),
	error: z.string().optional(),
});
const sendersDomainsResultItemDmarc = z.object({
	valid: z.boolean().optional(),
	error: z.string().optional(),
});
const sendersDomainsResultItem = z.object({
	domain: z.string().optional(),
	created_at: z.string().optional(),
	last_tested_at: z.string().optional(),
	spf: sendersDomainsResultItemSpf.optional(),
	dkim: sendersDomainsResultItemSpf.optional(),
	dkim2: sendersDomainsResultItemSpf.optional(),
	dmarc: sendersDomainsResultItemDmarc.optional(),
	verified_at: z.string().optional(),
	valid_signing: z.boolean().optional(),
	verify_txt_key: z.string().optional(),
});
const sendersAddDomainResult = z
	.object({
		domain: z.string().optional(),
		created_at: z.string().optional(),
		last_tested_at: z.string().optional(),
		spf: sendersDomainsResultItemSpf.optional(),
		dkim: sendersDomainsResultItemSpf.optional(),
		verified_at: z.string().optional(),
		valid_signing: z.boolean().optional(),
		verify_txt_key: z.string().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const sendersDeleteDomainResult = z
	.object({
		domain: z.string().optional(),
		created_at: z.string().optional(),
		last_tested_at: z.string().optional(),
		spf: sendersDomainsResultItemSpf.optional(),
		dkim: sendersDomainsResultItemSpf.optional(),
		dkim2: sendersDomainsResultItemSpf.optional(),
		dmarc: sendersDomainsResultItemDmarc.optional(),
		verified_at: z.string().optional(),
		valid_signing: z.boolean().optional(),
		verify_txt_key: z.string().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const sendersVerifyDomainBody = z.strictObject({
	domain: z.string(),
	mailbox: z.string(),
});
const sendersVerifyDomainResult = z.object({
	status: z.string(),
	domain: z.string().optional(),
	email: z.string().optional(),
});
const sendersInfoBody = z.strictObject({ address: z.string().email() });
const sendersInfoResultStatsToday = z.object({
	sent: z.int().optional(),
	hard_bounces: z.int().optional(),
	soft_bounces: z.int().optional(),
	rejects: z.int().optional(),
	complaints: z.int().optional(),
	unsubs: z.int().optional(),
	opens: z.int().optional(),
	unique_opens: z.int().optional(),
	clicks: z.int().optional(),
	unique_clicks: z.int().optional(),
});
const sendersInfoResultStats = z.object({
	today: sendersInfoResultStatsToday.optional(),
	last_7_days: sendersInfoResultStatsToday.optional(),
	last_30_days: sendersInfoResultStatsToday.optional(),
	last_60_days: sendersInfoResultStatsToday.optional(),
	last_90_days: sendersInfoResultStatsToday.optional(),
});
const sendersInfoResult = z
	.object({
		address: z.string().optional(),
		created_at: z.string().optional(),
		sent: z.int().optional(),
		hard_bounces: z.int().optional(),
		soft_bounces: z.int().optional(),
		rejects: z.int().optional(),
		complaints: z.int().optional(),
		unsubs: z.int().optional(),
		opens: z.int().optional(),
		clicks: z.int().optional(),
		stats: sendersInfoResultStats.optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const sendersTimeSeriesResultItem = z.object({
	time: z.string().optional(),
	sent: z.int().optional(),
	hard_bounces: z.int().optional(),
	soft_bounces: z.int().optional(),
	rejects: z.int().optional(),
	complaints: z.int().optional(),
	opens: z.int().optional(),
	unique_opens: z.int().optional(),
	clicks: z.int().optional(),
	unique_clicks: z.int().optional(),
});
const subaccountsListBody = z.strictObject({ q: z.string().optional() });
const subaccountsListResultItem = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
	custom_quota: z.int().optional(),
	status: z.enum(['active', 'paused']).optional(),
	reputation: z.int().optional(),
	created_at: z.string().optional(),
	first_sent_at: z.string().optional(),
	sent_weekly: z.int().optional(),
	sent_monthly: z.int().optional(),
	sent_total: z.int().optional(),
});
const subaccountsAddBody = z.strictObject({
	id: z.string().max(255),
	name: z.string().max(1024).optional(),
	notes: z.string().optional(),
	custom_quota: z.int().min(0).optional(),
});
const subaccountsAddResult = z.object({
	id: z.string(),
	name: z.string().optional(),
	custom_quota: z.int().optional(),
	status: z.enum(['active', 'paused']).optional(),
	reputation: z.int().optional(),
	created_at: z.string().optional(),
	first_sent_at: z.string().optional(),
	sent_weekly: z.int().optional(),
	sent_monthly: z.int().optional(),
	sent_total: z.int().optional(),
});
const subaccountsInfoResult = z.object({
	id: z.string(),
	name: z.string().optional(),
	notes: z.string().optional(),
	custom_quota: z.int().optional(),
	status: z.enum(['active', 'paused']).optional(),
	reputation: z.int().optional(),
	created_at: z.string().optional(),
	first_sent_at: z.string().optional(),
	sent_weekly: z.int().optional(),
	sent_monthly: z.int().optional(),
	sent_total: z.int().optional(),
	sent_hourly: z.int().optional(),
	hourly_quota: z.int().optional(),
	last_30_days: sendersInfoResultStatsToday.optional(),
});
const subaccountsUpdateBody = z.strictObject({
	id: z.string(),
	name: z.string().max(1024).optional(),
	notes: z.string().optional(),
	custom_quota: z.int().min(0).optional(),
});
const tagsListResultItem = z.object({
	tag: z.string().optional(),
	reputation: z.int().optional(),
	sent: z.int().optional(),
	hard_bounces: z.int().optional(),
	soft_bounces: z.int().optional(),
	rejects: z.int().optional(),
	complaints: z.int().optional(),
	unsubs: z.int().optional(),
	opens: z.int().optional(),
	clicks: z.int().optional(),
	unique_opens: z.int().optional(),
	unique_clicks: z.int().optional(),
});
const tagsDeleteBody = z.strictObject({ tag: z.string() });
const tagsDeleteResult = z
	.object({
		tag: z.string().optional(),
		reputation: z.int().optional(),
		sent: z.int().optional(),
		hard_bounces: z.int().optional(),
		soft_bounces: z.int().optional(),
		rejects: z.int().optional(),
		complaints: z.int().optional(),
		unsubs: z.int().optional(),
		opens: z.int().optional(),
		clicks: z.int().optional(),
		unique_opens: z.int().optional(),
		unique_clicks: z.int().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const tagsInfoResult = z
	.object({
		tag: z.string().optional(),
		sent: z.int().optional(),
		hard_bounces: z.int().optional(),
		soft_bounces: z.int().optional(),
		rejects: z.int().optional(),
		complaints: z.int().optional(),
		unsubs: z.int().optional(),
		opens: z.int().optional(),
		clicks: z.int().optional(),
		stats: sendersInfoResultStats.optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const templatesAddBody = z.strictObject({
	name: z.string(),
	from_email: z.string().email().optional(),
	from_name: z.string().optional(),
	subject: z.string().optional(),
	code: z.string().optional(),
	text: z.string().optional(),
	publish: z.boolean().optional(),
	labels: z.array(z.string().max(100)).max(10).optional(),
});
const templatesAddResult = z.object({
	slug: z.string(),
	name: z.string().optional(),
	labels: z.array(z.string()).optional(),
	code: z.string().optional(),
	subject: z.string().optional(),
	from_email: z.string().optional(),
	from_name: z.string().optional(),
	text: z.string().optional(),
	publish_name: z.string().optional(),
	publish_code: z.string().optional(),
	publish_subject: z.string().optional(),
	publish_from_email: z.string().optional(),
	publish_from_name: z.string().optional(),
	publish_text: z.string().optional(),
	published_at: z.string().optional(),
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
	is_broken_template: z.boolean().optional(),
});
const templatesListBody = z.strictObject({ label: z.string().optional() });
const templatesListResultItem = z.object({
	slug: z.string().optional(),
	name: z.string().optional(),
	labels: z.array(z.string()).optional(),
	code: z.string().optional(),
	subject: z.string().optional(),
	from_email: z.string().optional(),
	from_name: z.string().optional(),
	text: z.string().optional(),
	publish_name: z.string().optional(),
	publish_code: z.string().optional(),
	publish_subject: z.string().optional(),
	publish_from_email: z.string().optional(),
	publish_from_name: z.string().optional(),
	publish_text: z.string().optional(),
	published_at: z.string().optional(),
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
	is_broken_template: z.boolean().optional(),
});
const templatesRenderBodyTemplateContentItem = z.strictObject({
	name: z.string(),
	content: z.string(),
});
const templatesRenderBody = z.strictObject({
	template_name: z.string(),
	template_content: z.array(templatesRenderBodyTemplateContentItem),
	merge_vars: z.array(mctemplatesRenderBodyMergeVarsItem).optional(),
});
const urlsTrackingDomainsResultItem = z.object({
	domain: z.string().optional(),
	created_at: z.string().optional(),
	last_tested_at: z.string().optional(),
	cname: sendersDomainsResultItemSpf.optional(),
	valid_tracking: z.boolean().optional(),
});
const urlsAddTrackingDomainResult = z
	.object({
		domain: z.string().optional(),
		created_at: z.string().optional(),
		last_tested_at: z.string().optional(),
		cname: sendersDomainsResultItemSpf.optional(),
		valid_tracking: z.boolean().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const urlsDeleteTrackingDomainResultCname = z.object({
	valid: z.boolean(),
	valid_after: z.string(),
	error: z.json(),
});
const urlsDeleteTrackingDomainResult = z
	.object({
		domain: z.string().optional(),
		created_at: z.string().optional(),
		last_tested_at: z.string().optional(),
		cname: urlsDeleteTrackingDomainResultCname.optional(),
		valid_tracking: z.boolean().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const usersInfoResultStats = z.object({
	today: sendersInfoResultStatsToday.optional(),
	last_7_days: sendersInfoResultStatsToday.optional(),
	last_30_days: sendersInfoResultStatsToday.optional(),
	last_60_days: sendersInfoResultStatsToday.optional(),
	last_90_days: sendersInfoResultStatsToday.optional(),
	all_time: sendersInfoResultStatsToday.optional(),
});
const usersInfoResult = z.object({
	username: z.string(),
	created_at: z.string().optional(),
	public_id: z.string().optional(),
	reputation: z.int().optional(),
	hourly_quota: z.int().optional(),
	backlog: z.int().optional(),
	stats: usersInfoResultStats.optional(),
});
const usersPing2Result = z
	.object({ PING: z.string().optional() })
	.refine((item) => Object.keys(item).length > 0);
const webhooksListResultItem = z.object({
	id: z.int().optional(),
	url: z.string().optional(),
	description: z.string().optional(),
	events: z
		.array(
			z.enum([
				'send',
				'hard_bounce',
				'soft_bounce',
				'open',
				'click',
				'spam',
				'unsub',
				'reject',
			]),
		)
		.optional(),
	created_at: z.string().optional(),
	last_sent_at: z.string().optional(),
	batches_sent: z.int().optional(),
	events_sent: z.int().optional(),
	last_error: z.string().optional(),
});
const webhooksInfoBody = z.strictObject({ id: z.int() });
const webhooksInfoResult = z.object({
	id: z.int(),
	url: z.string().optional(),
	description: z.string().optional(),
	events: z
		.array(
			z.enum([
				'send',
				'hard_bounce',
				'soft_bounce',
				'open',
				'click',
				'spam',
				'unsub',
				'reject',
			]),
		)
		.optional(),
	created_at: z.string().optional(),
	last_sent_at: z.string().optional(),
	batches_sent: z.int().optional(),
	events_sent: z.int().optional(),
	last_error: z.string().optional(),
});
const webhooksUpdateBody = z.strictObject({
	id: z.number(),
	url: z
		.string()
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success),
	description: z.string().optional(),
	events: z
		.array(
			z.enum([
				'send',
				'hard_bounce',
				'soft_bounce',
				'open',
				'click',
				'spam',
				'unsub',
				'reject',
				'blacklist',
				'whitelist',
			]),
		)
		.optional(),
});
const rejectsAddSmsBody = z.strictObject({
	phone: z.string(),
	comment: z.string().optional(),
	subaccount: z.string().max(255).optional(),
});
const rejectsAddSmsResult = z
	.object({
		phone: z.string().optional(),
		added: z.boolean().optional(),
		subaccount: z.string().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const rejectsListSmsBody = z.strictObject({
	phone: z.string().optional(),
	include_expired: z.boolean().optional(),
	subaccount: z.string().max(255).optional(),
});
const rejectsListSmsResultItem = z.object({
	phone: z.string().optional(),
	created_at: z.string().optional(),
	expires_at: z.string().optional(),
	expired: z.boolean().optional(),
	subaccount: z.string().optional(),
});
const rejectsDeleteSmsBody = z.strictObject({
	phone: z.string(),
	subaccount: z.string().max(255).optional(),
});
const rejectsDeleteSmsResult = z
	.object({
		phone: z.string().optional(),
		deleted: z.boolean().optional(),
		subaccount: z.string().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
export const mandrillEndpointInputSchemas = {
	'allowlists.add': z.strictObject({ body: allowlistsAddBody }),
	'allowlists.list': z.strictObject({ body: allowlistsListBody }),
	'allowlists.delete': z.strictObject({ body: allowlistsDeleteBody }),
	'inbound.domains': z.strictObject({}),
	'inbound.addDomain': z.strictObject({ body: inboundAddDomainBody }),
	'inbound.checkDomain': z.strictObject({ body: inboundAddDomainBody }),
	'inbound.deleteDomain': z.strictObject({ body: inboundAddDomainBody }),
	'inbound.routes': z.strictObject({ body: inboundRoutesBody }),
	'inbound.addRoute': z.strictObject({ body: inboundAddRouteBody }),
	'inbound.updateRoute': z.strictObject({ body: inboundUpdateRouteBody }),
	'inbound.deleteRoute': z.strictObject({ body: inboundDeleteRouteBody }),
	'ips.list': z.strictObject({}),
	'ips.info': z.strictObject({ body: ipsInfoBody }),
	'ips.listPools': z.strictObject({}),
	'ips.poolInfo': z.strictObject({ body: ipsPoolInfoBody }),
	'ips.checkCustomDns': z.strictObject({ body: ipsCheckCustomDnsBody }),
	'mctemplates.info': z.strictObject({ body: mctemplatesInfoBody }),
	'mctemplates.list': z.strictObject({ body: mctemplatesListBody }),
	'mctemplates.render': z.strictObject({ body: mctemplatesRenderBody }),
	'mctemplates.timeSeries': z.strictObject({ body: mctemplatesInfoBody }),
	'messages.sendSms': z.strictObject({ body: messagesSendSmsBody }),
	'messages.send': z.strictObject({ body: messagesSendBody }),
	'messages.sendTemplate': z.strictObject({ body: messagesSendTemplateBody }),
	'messages.sendMcTemplate': z.strictObject({
		body: messagesSendMcTemplateBody,
	}),
	'messages.search': z.strictObject({ body: messagesSearchBody }),
	'messages.searchTimeSeries': z.strictObject({
		body: messagesSearchTimeSeriesBody,
	}),
	'messages.info': z.strictObject({ body: inboundDeleteRouteBody }),
	'messages.content': z.strictObject({ body: inboundDeleteRouteBody }),
	'messages.parse': z.strictObject({ body: messagesParseBody }),
	'messages.sendRaw': z.strictObject({ body: messagesSendRawBody }),
	'messages.listScheduled': z.strictObject({ body: messagesListScheduledBody }),
	'messages.cancelScheduled': z.strictObject({ body: inboundDeleteRouteBody }),
	'messages.reschedule': z.strictObject({ body: messagesRescheduleBody }),
	'metadata.list': z.strictObject({}),
	'metadata.add': z.strictObject({ body: metadataAddBody }),
	'metadata.update': z.strictObject({ body: metadataUpdateBody }),
	'metadata.delete': z.strictObject({ body: metadataDeleteBody }),
	'rejects.add': z.strictObject({ body: rejectsAddBody }),
	'rejects.list': z.strictObject({ body: rejectsListBody }),
	'rejects.delete': z.strictObject({ body: rejectsDeleteBody }),
	'senders.list': z.strictObject({}),
	'senders.domains': z.strictObject({}),
	'senders.addDomain': z.strictObject({ body: inboundAddDomainBody }),
	'senders.deleteDomain': z.strictObject({ body: inboundAddDomainBody }),
	'senders.checkDomain': z.strictObject({ body: inboundAddDomainBody }),
	'senders.verifyDomain': z.strictObject({ body: sendersVerifyDomainBody }),
	'senders.info': z.strictObject({ body: sendersInfoBody }),
	'senders.timeSeries': z.strictObject({ body: sendersInfoBody }),
	'subaccounts.list': z.strictObject({ body: subaccountsListBody }),
	'subaccounts.add': z.strictObject({ body: subaccountsAddBody }),
	'subaccounts.info': z.strictObject({ body: inboundDeleteRouteBody }),
	'subaccounts.update': z.strictObject({ body: subaccountsUpdateBody }),
	'subaccounts.delete': z.strictObject({ body: inboundDeleteRouteBody }),
	'subaccounts.pause': z.strictObject({ body: inboundDeleteRouteBody }),
	'subaccounts.resume': z.strictObject({ body: inboundDeleteRouteBody }),
	'tags.list': z.strictObject({}),
	'tags.delete': z.strictObject({ body: tagsDeleteBody }),
	'tags.info': z.strictObject({ body: tagsDeleteBody }),
	'tags.timeSeries': z.strictObject({ body: tagsDeleteBody }),
	'tags.allTimeSeries': z.strictObject({}),
	'templates.add': z.strictObject({ body: templatesAddBody }),
	'templates.info': z.strictObject({ body: metadataDeleteBody }),
	'templates.update': z.strictObject({ body: templatesAddBody }),
	'templates.publish': z.strictObject({ body: metadataDeleteBody }),
	'templates.delete': z.strictObject({ body: metadataDeleteBody }),
	'templates.list': z.strictObject({ body: templatesListBody }),
	'templates.timeSeries': z.strictObject({ body: metadataDeleteBody }),
	'templates.render': z.strictObject({ body: templatesRenderBody }),
	'urls.trackingDomains': z.strictObject({}),
	'urls.addTrackingDomain': z.strictObject({ body: inboundAddDomainBody }),
	'urls.deleteTrackingDomain': z.strictObject({ body: inboundAddDomainBody }),
	'urls.checkTrackingDomain': z.strictObject({ body: inboundAddDomainBody }),
	'users.info': z.strictObject({}),
	'users.ping': z.strictObject({}),
	'users.ping2': z.strictObject({}),
	'users.senders': z.strictObject({}),
	'webhooks.list': z.strictObject({}),
	'webhooks.info': z.strictObject({ body: webhooksInfoBody }),
	'webhooks.update': z.strictObject({ body: webhooksUpdateBody }),
	'webhooks.delete': z.strictObject({ body: webhooksInfoBody }),
	'rejects.addSms': z.strictObject({ body: rejectsAddSmsBody }),
	'rejects.listSms': z.strictObject({ body: rejectsListSmsBody }),
	'rejects.deleteSms': z.strictObject({ body: rejectsDeleteSmsBody }),
};
export const mandrillEndpointOutputSchemas = {
	'allowlists.add': allowlistsAddResult,
	'allowlists.list': z.array(allowlistsListResultItem),
	'allowlists.delete': allowlistsDeleteResult,
	'inbound.domains': z.array(inboundDomainsResultItem),
	'inbound.addDomain': inboundAddDomainResult,
	'inbound.checkDomain': inboundAddDomainResult,
	'inbound.deleteDomain': inboundAddDomainResult,
	'inbound.routes': z.array(inboundRoutesResultItem),
	'inbound.addRoute': inboundAddRouteResult,
	'inbound.updateRoute': inboundAddRouteResult,
	'inbound.deleteRoute': inboundAddRouteResult,
	'ips.list': z.array(ipsListResultItem),
	'ips.info': ipsInfoResult,
	'ips.listPools': z.array(ipsListPoolsResultItem),
	'ips.poolInfo': ipsPoolInfoResult,
	'ips.checkCustomDns': ipsCheckCustomDnsResult,
	'mctemplates.info': mctemplatesInfoResult,
	'mctemplates.list': z.array(mctemplatesListResultItem),
	'mctemplates.render': mctemplatesRenderResult,
	'mctemplates.timeSeries': z.array(mctemplatesTimeSeriesResultItem),
	'messages.sendSms': z.array(messagesSendSmsResultItem),
	'messages.send': z.array(messagesSendResultItem),
	'messages.sendTemplate': z.array(messagesSendTemplateResultItem),
	'messages.sendMcTemplate': z.array(messagesSendTemplateResultItem),
	'messages.search': z.array(messagesSearchResultItem),
	'messages.searchTimeSeries': z.array(mctemplatesTimeSeriesResultItem),
	'messages.info': messagesInfoResult,
	'messages.content': messagesContentResult,
	'messages.parse': messagesParseResult,
	'messages.sendRaw': z.array(messagesSendResultItem),
	'messages.listScheduled': z.array(messagesListScheduledResultItem),
	'messages.cancelScheduled': z.array(messagesListScheduledResultItem),
	'messages.reschedule': z.array(messagesListScheduledResultItem),
	'metadata.list': z.array(metadataListResultItem),
	'metadata.add': metadataAddResult,
	'metadata.update': metadataAddResult,
	'metadata.delete': metadataAddResult,
	'rejects.add': allowlistsAddResult,
	'rejects.list': z.array(rejectsListResultItem),
	'rejects.delete': rejectsDeleteResult,
	'senders.list': z.array(rejectsListResultItemSender),
	'senders.domains': z.array(sendersDomainsResultItem),
	'senders.addDomain': sendersAddDomainResult,
	'senders.deleteDomain': sendersDeleteDomainResult,
	'senders.checkDomain': sendersDeleteDomainResult,
	'senders.verifyDomain': sendersVerifyDomainResult,
	'senders.info': sendersInfoResult,
	'senders.timeSeries': z.array(sendersTimeSeriesResultItem),
	'subaccounts.list': z.array(subaccountsListResultItem),
	'subaccounts.add': subaccountsAddResult,
	'subaccounts.info': subaccountsInfoResult,
	'subaccounts.update': subaccountsAddResult,
	'subaccounts.delete': subaccountsAddResult,
	'subaccounts.pause': subaccountsAddResult,
	'subaccounts.resume': subaccountsAddResult,
	'tags.list': z.array(tagsListResultItem),
	'tags.delete': tagsDeleteResult,
	'tags.info': tagsInfoResult,
	'tags.timeSeries': z.array(mctemplatesTimeSeriesResultItem),
	'tags.allTimeSeries': z.array(mctemplatesTimeSeriesResultItem),
	'templates.add': templatesAddResult,
	'templates.info': templatesAddResult,
	'templates.update': templatesAddResult,
	'templates.publish': templatesAddResult,
	'templates.delete': templatesAddResult,
	'templates.list': z.array(templatesListResultItem),
	'templates.timeSeries': z.array(sendersTimeSeriesResultItem),
	'templates.render': mctemplatesRenderResult,
	'urls.trackingDomains': z.array(urlsTrackingDomainsResultItem),
	'urls.addTrackingDomain': urlsAddTrackingDomainResult,
	'urls.deleteTrackingDomain': urlsDeleteTrackingDomainResult,
	'urls.checkTrackingDomain': urlsAddTrackingDomainResult,
	'users.info': usersInfoResult,
	'users.ping': z.literal('PONG!'),
	'users.ping2': usersPing2Result,
	'users.senders': z.array(rejectsListResultItemSender),
	'webhooks.list': z.array(webhooksListResultItem),
	'webhooks.info': webhooksInfoResult,
	'webhooks.update': webhooksInfoResult,
	'webhooks.delete': webhooksInfoResult,
	'rejects.addSms': rejectsAddSmsResult,
	'rejects.listSms': z.array(rejectsListSmsResultItem),
	'rejects.deleteSms': rejectsDeleteSmsResult,
};
