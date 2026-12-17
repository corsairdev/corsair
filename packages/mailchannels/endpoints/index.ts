import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { MailChannelsContext } from '../index';

function operation<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Parameters<typeof send>[1],
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	emptyStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		MailChannelsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid MailChannels ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			emptyStatus,
		);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error('Invalid MailChannels ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const inputEmailDkimSetting = z.strictObject({
	dkim_domain: z.string().optional(),
	dkim_selector: z.string().optional(),
});
const inputEmailCheckDomainBody = z.strictObject({
	dkim_settings: z.array(inputEmailDkimSetting).max(10).optional(),
	domain: z.string(),
	envelope_from_domain: z.string().optional(),
	sender_id: z.string().optional(),
});
const outputEmailDkimResult = z
	.object({
		dkim_domain: z.string().optional(),
		dkim_key_status: z.string().optional(),
		dkim_selector: z.string().optional(),
		reason: z.string().optional(),
		verdict: z.enum(['passed', 'failed']).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputEmailLockdownResult = z
	.object({
		reason: z.string().optional(),
		verdict: z.enum(['passed', 'failed']).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputEmailSenderDomainResult = z
	.object({
		a: z
			.object({
				reason: z.string().optional(),
				verdict: z.enum(['passed', 'failed']).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		mx: z
			.object({
				reason: z.string().optional(),
				verdict: z.enum(['passed', 'failed']).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		verdict: z.enum(['passed', 'failed']).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputEmailSpfResult = z
	.object({
		reason: z.string().optional(),
		spfRecord: z.string().optional(),
		spfRecordError: z.string().optional(),
		verdict: z
			.enum([
				'passed',
				'failed',
				'soft failed',
				'temporary error',
				'permanent error',
				'neutral',
				'none',
				'unknown',
			])
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputEmailCheckResults = z
	.object({
		dkim: z.array(outputEmailDkimResult).optional(),
		domain_lockdown: outputEmailLockdownResult.optional(),
		sender_domain: outputEmailSenderDomainResult.optional(),
		spf: outputEmailSpfResult.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputEmailCheckDomainResult = z
	.object({
		check_results: outputEmailCheckResults.optional(),
		references: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputEmailCustomTrackingDomain = z.object({
	created_at: z.string(),
	hostname: z.string(),
	name: z.string(),
	scope: z.enum(['click', 'open', 'unsubscribe']),
	status: z.enum(['active', 'disabled']),
});
const outputEmailCustomTrackingDomainListResponse = z.object({
	custom_tracking_domains: z.array(outputEmailCustomTrackingDomain),
	total: z.number().refine(Number.isInteger),
});
const inputEmailPostCustomTrackingDomainRequest = z.strictObject({
	hostname: z.string(),
	name: z.string().max(64),
	scope: z.enum(['click', 'open', 'unsubscribe']),
});
const inputEmailPatchCustomTrackingDomainRequest = z.strictObject({
	name: z.string().max(64).optional(),
	status: z.enum(['active', 'disabled']).optional(),
});
const outputEmailDKIMDnsRecord = z
	.object({ name: z.string(), type: z.string(), value: z.string() })
	.nullable();
const outputEmailDKIMKeyInfo = z.object({
	algorithm: z.string(),
	created_at: z.string().nullable().optional(),
	dkim_dns_records: z.array(outputEmailDKIMDnsRecord).optional(),
	domain: z.string(),
	gracePeriodExpiresAt: z.string().nullable().optional(),
	key_length: z.number().refine(Number.isInteger).optional(),
	public_key: z.string(),
	retiresAt: z.string().nullable().optional(),
	selector: z.string(),
	status: z.enum(['active', 'retired', 'revoked', 'rotated']),
	status_modified_at: z.string().nullable().optional(),
});
const outputEmailDKIMKeyList = z.object({
	keys: z.array(outputEmailDKIMKeyInfo),
});
const inputEmailDKIMKeyPairCreateRequest = z.strictObject({
	algorithm: z.enum(['rsa']).optional(),
	key_length: z.int().min(1024).max(4096).optional(),
	selector: z.string().min(1).max(63),
});
const inputEmailDKIMKeyPairUpdateRequest = z.strictObject({
	status: z.enum(['revoked', 'retired', 'rotated']),
});
const inputEmailNewKey = z.strictObject({
	selector: z.string().min(1).max(63),
});
const inputEmailDKIMKeyRotateRequest = z.strictObject({
	new_key: inputEmailNewKey,
});
const outputEmailDKIMKeyRotateResponse = z.object({
	new_key: outputEmailDKIMKeyInfo,
	rotated_key: outputEmailDKIMKeyInfo,
});
const outputEmailMetricsBucket = z.object({
	count: z.number().refine(Number.isInteger),
	period_start: z.string(),
});
const outputEmailMetricsEngagement = z.object({
	buckets: z.object({
		click: z.array(outputEmailMetricsBucket),
		click_tracking_delivered: z.array(outputEmailMetricsBucket),
		open: z.array(outputEmailMetricsBucket),
		open_tracking_delivered: z.array(outputEmailMetricsBucket),
		unique_click: z.array(outputEmailMetricsBucket).optional(),
		unique_click_tracking_delivered: z
			.array(outputEmailMetricsBucket)
			.optional(),
		unique_open: z.array(outputEmailMetricsBucket).optional(),
		unique_open_tracking_delivered: z
			.array(outputEmailMetricsBucket)
			.optional(),
	}),
	click: z.number().refine(Number.isInteger),
	click_tracking_delivered: z.number().refine(Number.isInteger),
	end_time: z.string().optional(),
	open: z.number().refine(Number.isInteger),
	open_tracking_delivered: z.number().refine(Number.isInteger),
	start_time: z.string().optional(),
	unique_click: z.number().refine(Number.isInteger).optional(),
	unique_click_tracking_delivered: z
		.number()
		.refine(Number.isInteger)
		.optional(),
	unique_open: z.number().refine(Number.isInteger).optional(),
	unique_open_tracking_delivered: z
		.number()
		.refine(Number.isInteger)
		.optional(),
});
const outputEmailMetricsPerformance = z.object({
	bounced: z.number().refine(Number.isInteger),
	buckets: z.object({
		bounced: z.array(outputEmailMetricsBucket),
		complained: z.array(outputEmailMetricsBucket),
		delivered: z.array(outputEmailMetricsBucket),
		processed: z.array(outputEmailMetricsBucket),
	}),
	complained: z.number().refine(Number.isInteger),
	delivered: z.number().refine(Number.isInteger),
	end_time: z.string().optional(),
	processed: z.number().refine(Number.isInteger),
	start_time: z.string().optional(),
});
const outputEmailMetricsRecipientBehaviour = z.object({
	buckets: z.object({
		unsubscribe_delivered: z.array(outputEmailMetricsBucket),
		unsubscribed: z.array(outputEmailMetricsBucket),
	}),
	end_time: z.string().optional(),
	start_time: z.string().optional(),
	unsubscribe_delivered: z.number().refine(Number.isInteger),
	unsubscribed: z.number().refine(Number.isInteger),
});
const outputEmailMetricsSender = z.object({
	bounced: z.number().refine(Number.isInteger),
	delivered: z.number().refine(Number.isInteger),
	dropped: z.number().refine(Number.isInteger),
	name: z.string(),
	processed: z.number().refine(Number.isInteger),
});
const outputEmailMetricsSenderResponse = z.object({
	end_time: z.string().optional(),
	limit: z.number().refine(Number.isInteger),
	offset: z.number().refine(Number.isInteger),
	senders: z.array(outputEmailMetricsSender),
	start_time: z.string().optional(),
	total: z.number().refine(Number.isInteger),
});
const outputEmailMetricsVolume = z.object({
	buckets: z.object({
		delivered: z.array(outputEmailMetricsBucket),
		dropped: z.array(outputEmailMetricsBucket),
		processed: z.array(outputEmailMetricsBucket),
	}),
	delivered: z.number().refine(Number.isInteger),
	dropped: z.number().refine(Number.isInteger),
	end_time: z.string().optional(),
	processed: z.number().refine(Number.isInteger),
	start_time: z.string().optional(),
});
const inputEmailAttachment = z.strictObject({
	content: z.string(),
	content_id: z.string().max(255).optional(),
	filename: z.string(),
	type: z.string().optional(),
});
const inputEmailContentItem = z.strictObject({
	template_type: z.enum(['mustache']).optional(),
	type: z.string(),
	value: z.string(),
});
const inputEmailEmailAddress = z.strictObject({
	email: z.string(),
	name: z.string().optional(),
});
const inputEmailPersonalization = z.strictObject({
	bcc: z.array(inputEmailEmailAddress).max(1000).optional(),
	cc: z.array(inputEmailEmailAddress).max(1000).optional(),
	dkim_domain: z.string().optional(),
	dkim_selector: z.string().optional(),
	dynamic_template_data: z.record(z.string(), z.json()).optional(),
	envelope_from: inputEmailEmailAddress.optional(),
	from: inputEmailEmailAddress.optional(),
	headers: z.record(z.string(), z.string()).optional(),
	reply_to: inputEmailEmailAddress.optional(),
	subject: z.string().optional(),
	to: z.array(inputEmailEmailAddress).min(1).max(1000),
});
const inputEmailMailSendBody = z.strictObject({
	attachments: z.array(inputEmailAttachment).max(1000).optional(),
	campaign_id: z.string().optional(),
	content: z.array(inputEmailContentItem),
	dkim_domain: z.string().optional(),
	dkim_selector: z.string().optional(),
	envelope_from: inputEmailEmailAddress.optional(),
	from: inputEmailEmailAddress,
	headers: z.record(z.string(), z.string()).optional(),
	personalizations: z.array(inputEmailPersonalization).max(1000),
	reply_to: inputEmailEmailAddress.optional(),
	subject: z.string(),
	tracking_settings: z
		.strictObject({
			click_tracking: z
				.strictObject({
					custom_domain_name: z.string().max(64).optional(),
					enable: z.boolean().optional(),
				})
				.optional(),
			open_tracking: z
				.strictObject({
					custom_domain_name: z.string().max(64).optional(),
					enable: z.boolean().optional(),
				})
				.optional(),
		})
		.optional(),
	transactional: z.boolean().nullable().optional(),
	unsubscribe_settings: z
		.strictObject({ custom_domain_name: z.string().max(64).optional() })
		.optional(),
});
const outputEmailMessage = z.object({ data: z.array(z.string()) });
const outputEmailSendResult = z.object({
	index: z.number().refine(Number.isInteger),
	message_id: z.string().optional(),
	reason: z.string().optional(),
	status: z.enum(['sent', 'failed']).optional(),
});
const outputEmailSendResults = z.object({
	request_id: z.string().optional(),
	results: z.array(outputEmailSendResult),
});
const outputEmailAsyncSendResponse = z.object({
	queued_at: z.string(),
	request_id: z.string(),
});
const outputEmailSubAccountDetails = z.object({
	company_name: z.string().optional(),
	enabled: z.boolean(),
	handle: z.string(),
});
const inputEmailSubAccountData = z.strictObject({
	company_name: z.string(),
	handle: z.string().optional(),
});
const outputEmailLimit = z.object({
	sends: z.number().refine(Number.isInteger),
});
const inputEmailLimitInput = z.strictObject({ sends: z.int().min(0) });
const outputEmailLimitUpdateResult = z
	.object({ limit: outputEmailLimit.optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputEmailUsageStats = z.object({
	monthly_limit: z.number().refine(Number.isInteger),
	period_end_date: z.string().optional(),
	period_start_date: z.string().optional(),
	total_usage: z.number().refine(Number.isInteger),
});
const outputEmailSuppressionEntryResponse = z.object({
	created_at: z.string().optional(),
	notes: z.string().nullable().optional(),
	recipient: z.string(),
	sender: z.string().nullable().optional(),
	source: z
		.enum([
			'api',
			'unsubscribe_link',
			'list_unsubscribe',
			'hard_bounce',
			'spam_complaint',
		])
		.optional(),
	suppression_types: z
		.array(z.enum(['transactional', 'non-transactional']))
		.optional(),
});
const outputEmailSuppressionListResponse = z.object({
	suppression_list: z.array(outputEmailSuppressionEntryResponse),
});
const inputEmailSuppressionEntry = z.strictObject({
	notes: z.string().max(1024).nullable().optional(),
	recipient: z.string().max(255),
	suppression_types: z
		.array(z.enum(['transactional', 'non-transactional']))
		.optional(),
});
const inputEmailSuppressionListInput = z.strictObject({
	add_to_sub_accounts: z.boolean().optional(),
	suppression_entries: z.array(inputEmailSuppressionEntry),
});
const outputEmailWebhook = z.object({
	failure_threshold: z.number().refine(Number.isInteger).nullable().optional(),
	webhook: z.string(),
});
const inputEmailWebhookPatchRequestBody = z.strictObject({
	failure_threshold: z.int().min(1),
});
const outputEmailWebhookBatchDuration = z.object({
	unit: z.enum(['milliseconds']),
	value: z.number().refine(Number.isInteger),
});
const outputEmailWebhookBatch = z.object({
	batch_id: z.number().refine(Number.isInteger),
	created_at: z.string(),
	customer_handle: z.string(),
	duration: outputEmailWebhookBatchDuration.optional(),
	event_count: z.number().refine(Number.isInteger),
	status: z.enum([
		'1xx_response',
		'2xx_response',
		'3xx_response',
		'4xx_response',
		'5xx_response',
		'no_response',
	]),
	status_code: z.number().refine(Number.isInteger).nullable().optional(),
	webhook: z.string(),
});
const outputEmailWebhookBatchResult = z.object({
	webhook_batches: z.array(outputEmailWebhookBatch),
});
const outputEmailWebhookResendResponse = z.object({
	batch_id: z.number().refine(Number.isInteger),
	created_at: z.string(),
	customer_handle: z.string(),
	duration_in_ms: z.number().refine(Number.isInteger).nullable().optional(),
	event_count: z.number().refine(Number.isInteger),
	status_code: z.number().refine(Number.isInteger).nullable().optional(),
	webhook: z.string(),
});
const inputEmailWebhookValidationRequestBody = z.strictObject({
	request_id: z.string().max(28).optional(),
});
const outputEmailWebhookResponse = z
	.object({
		body: z.string().optional(),
		status: z.number().refine(Number.isInteger),
	})
	.nullable();
const outputEmailWebhookValidationResult = z.object({
	response: outputEmailWebhookResponse,
	result: z.enum(['passed', 'failed']),
	webhook: z.string(),
});
const outputEmailWebhookValidationResults = z.object({
	all_passed: z.boolean(),
	results: z.array(outputEmailWebhookValidationResult),
});
const outputInboundListItem = z
	.object({
		item: z.string().optional(),
		item_type: z.string().optional(),
		action: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputInboundListPost = z.strictObject({ item: z.string() });
const outputInboundDomainSettings = z
	.object({
		abusePolicy: z.enum(['block', 'flag', 'quarantine']).nullable().optional(),
		abusePolicyOverride: z.boolean().nullable().optional(),
		spamHeaderName: z.string().nullable().optional(),
		spamHeaderValue: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputInboundDownstreamAddress = z.object({
	priority: z.number().refine(Number.isInteger),
	weight: z.number().refine(Number.isInteger),
	port: z.number().refine(Number.isInteger),
	target: z.string(),
});
const outputInboundDomain = z.object({
	domain: z.string(),
	subscriptionHandle: z.string(),
	settings: outputInboundDomainSettings.optional(),
	admins: z.array(z.string()),
	downstreamAddresses: z.array(outputInboundDownstreamAddress),
	aliases: z.array(z.string()),
});
const outputInboundGetDomainsResponse = z.object({
	domains: z.array(outputInboundDomain),
	total: z.number().refine(Number.isInteger),
});
const inputInboundDomainSettings = z.strictObject({
	abusePolicy: z.enum(['block', 'flag', 'quarantine']).nullable().optional(),
	abusePolicyOverride: z.boolean().nullable().optional(),
	spamHeaderName: z.string().min(1).nullable().optional(),
	spamHeaderValue: z.string().min(1).nullable().optional(),
});
const inputInboundDownstreamAddress = z.strictObject({
	priority: z.int().min(0),
	weight: z.int().min(0),
	port: z.int().min(0),
	target: z.string().max(255),
});
const inputInboundDomain = z.strictObject({
	domain: z.string(),
	subscriptionHandle: z.string(),
	settings: inputInboundDomainSettings.optional(),
	admins: z.array(z.string()),
	downstreamAddresses: z.array(inputInboundDownstreamAddress),
	aliases: z.array(z.string()),
});
const outputInboundCommentedDomain = z.object({
	domain: outputInboundDomain,
	code: z.number().refine(Number.isInteger),
	comment: z.string().optional(),
});
const outputInboundAlias = z.object({
	domain: outputInboundDomain,
	alias: z.string(),
});
const inputInboundCompleteDomainSettings = z.strictObject({
	abusePolicy: z.enum(['block', 'flag', 'quarantine']).nullable().optional(),
	abusePolicyOverride: z.boolean().nullable().optional(),
	spamHeaderName: z.string().min(1).nullable().optional(),
	spamHeaderValue: z.string().min(1).nullable().optional(),
	admins: z.array(z.string()).optional(),
	downstreamAddresses: z.array(inputInboundDownstreamAddress).optional(),
	aliases: z.array(z.string()).optional(),
});
const outputInboundPlan = z.object({ handle: z.string(), name: z.string() });
const outputInboundLimit = z.object({
	featureHandle: z.string(),
	value: z.string(),
});
const outputInboundSubscription = z.object({
	handle: z.string(),
	active: z.boolean(),
	plan: outputInboundPlan,
	limits: z.array(outputInboundLimit),
	activeAccountsCount: z.number().refine(Number.isInteger),
});
const inputInboundEnvelopeInformation = z.strictObject({
	ehlo: z.string().optional(),
	mailFrom: z.string().optional(),
	rcptTo: z.string().optional(),
});
const inputInboundHostInformation = z.strictObject({
	name: z.string().optional(),
});
const inputInboundReport = z.strictObject({
	messageContent: z.string(),
	smtpEnvelopeInformation: inputInboundEnvelopeInformation.optional(),
	sendingHostInformation: inputInboundHostInformation.optional(),
});
const inputOutboundSearchRequest = z.strictObject({
	delivered: z.enum(['Y', 'N']).optional(),
	end_date: z.string().optional(),
	lastcmd: z.string().optional(),
	message_id: z.string().optional(),
	rcpt: z.string().optional(),
	rspcode: z.int().optional(),
	rspmsg: z.string().optional(),
	sender: z.string().optional(),
	sender_id: z.string().optional(),
	spam_disposition: z
		.enum(['CONFIRMED', 'SUSPECT', 'BULK', 'UNKNOWN'])
		.optional(),
	start_date: z.string().optional(),
	subject: z.string().optional(),
	upstream: z.string().optional(),
	upstream_hostname: z.string().optional(),
	virus_disposition: z
		.enum(['CONFIRMED', 'HIGH', 'MEDIUM', 'UNKNOWN'])
		.optional(),
});
const outputOutboundSearchResult = z
	.object({
		'@timestamp': z.string().optional(),
		auth: z.string().optional(),
		delivered: z.string().optional(),
		lastcmd: z.string().optional(),
		message_id: z.string().optional(),
		rcpt: z.string().optional(),
		remediation_options: z.enum(['DELIST']).optional(),
		rspcode: z.string().optional(),
		rspmsg: z.string().optional(),
		sender: z.string().optional(),
		sender_id: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		spam_disposition: z.string().optional(),
		subject: z.string().optional(),
		upstream_hostname: z.string().optional(),
		virus_disposition: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputOutboundSearchResults = z
	.object({
		notice: z.string().optional(),
		results: z.array(outputOutboundSearchResult).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const operations = {
	'email.activateSubAccount': operation(
		'email.activateSubAccount',
		'POST',
		'/tx/v1/sub-account/{handle}/activate',
		z.strictObject({
			handle: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Activate Sub-account',
		'destructive',
		204,
	),
	'email.checkDomain': operation(
		'email.checkDomain',
		'POST',
		'/tx/v1/check-domain',
		z.strictObject({ body: inputEmailCheckDomainBody }),
		outputEmailCheckDomainResult,
		'DKIM, SPF & Domain Lockdown Check',
		'read',
	),
	'email.createDKIMKeyPair': operation(
		'email.createDKIMKeyPair',
		'POST',
		'/tx/v1/domains/{domain}/dkim-keys',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEmailDKIMKeyPairCreateRequest,
		}),
		outputEmailDKIMKeyInfo,
		'Create DKIM Key Pair',
		'destructive',
	),
	'email.createSubAccount': operation(
		'email.createSubAccount',
		'POST',
		'/tx/v1/sub-account',
		z.strictObject({ body: inputEmailSubAccountData }),
		outputEmailSubAccountDetails,
		'Create Sub-account',
		'write',
	),
	'email.createSuppressionEntries': operation(
		'email.createSuppressionEntries',
		'POST',
		'/tx/v1/suppression-list',
		z.strictObject({ body: inputEmailSuppressionListInput }),
		z.object({ status: z.literal(201) }),
		'Create Suppression Entries',
		'destructive',
		201,
	),
	'email.deleteCustomTrackingDomain': operation(
		'email.deleteCustomTrackingDomain',
		'DELETE',
		'/tx/v1/custom-tracking-domains/{hostname}/{scope}',
		z.strictObject({
			hostname: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			scope: z
				.enum(['click', 'open', 'unsubscribe'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Custom Tracking Domain',
		'destructive',
		204,
	),
	'email.deleteCustomerWebhooks': operation(
		'email.deleteCustomerWebhooks',
		'DELETE',
		'/tx/v1/webhook',
		z.strictObject({}),
		z.object({ status: z.literal(204) }),
		'Delete Customer Webhooks',
		'destructive',
		204,
	),
	'email.deleteSubAccount': operation(
		'email.deleteSubAccount',
		'DELETE',
		'/tx/v1/sub-account/{handle}',
		z.strictObject({
			handle: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Sub-account',
		'destructive',
		204,
	),
	'email.deleteSubAccountLimit': operation(
		'email.deleteSubAccountLimit',
		'DELETE',
		'/tx/v1/sub-account/{handle}/limit',
		z.strictObject({
			handle: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Sub-account Limit',
		'destructive',
		204,
	),
	'email.deleteSuppressionEntry': operation(
		'email.deleteSuppressionEntry',
		'DELETE',
		'/tx/v1/suppression-list/recipients/{recipient}',
		z.strictObject({
			recipient: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			source: z
				.enum([
					'api',
					'unsubscribe_link',
					'list_unsubscribe',
					'hard_bounce',
					'spam_complaint',
					'all',
				])
				.optional(),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Suppression Entry',
		'destructive',
		204,
	),
	'email.preview': operation(
		'email.preview',
		'POST',
		'/tx/v1/send',
		z.strictObject({
			'dry-run': z.literal(true),
			body: inputEmailMailSendBody,
		}),
		outputEmailMessage,
		'Render an email without delivery',
		'read',
	),
	'email.registerCustomTrackingDomain': operation(
		'email.registerCustomTrackingDomain',
		'POST',
		'/tx/v1/custom-tracking-domains',
		z.strictObject({ body: inputEmailPostCustomTrackingDomainRequest }),
		outputEmailCustomTrackingDomain,
		'Register Custom Tracking Domain',
		'write',
	),
	'email.removeWebhookFailureThreshold': operation(
		'email.removeWebhookFailureThreshold',
		'DELETE',
		'/tx/v1/webhook/failure-threshold',
		z.strictObject({ endpoint: z.string().max(8000) }),
		z.object({ status: z.literal(204) }),
		'Remove Webhook Failure Threshold',
		'destructive',
		204,
	),
	'email.resendEvents': operation(
		'email.resendEvents',
		'POST',
		'/tx/v1/webhook-batch/{batch_id}/resend',
		z.strictObject({
			batch_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputEmailWebhookResendResponse,
		'Resend Events',
		'destructive',
	),
	'email.retrieveCustomTrackingDomains': operation(
		'email.retrieveCustomTrackingDomains',
		'GET',
		'/tx/v1/custom-tracking-domains',
		z.strictObject({
			name: z.string().optional(),
			status: z.enum(['active', 'disabled']).optional(),
			scope: z.enum(['click', 'open', 'unsubscribe']).optional(),
			limit: z.int().min(1).max(1000).optional(),
			offset: z.int().min(0).optional(),
		}),
		outputEmailCustomTrackingDomainListResponse,
		'Retrieve Custom Tracking Domains',
		'read',
	),
	'email.retrieveCustomerWebhooks': operation(
		'email.retrieveCustomerWebhooks',
		'GET',
		'/tx/v1/webhook',
		z.strictObject({}),
		z.array(outputEmailWebhook),
		'Retrieve Customer Webhooks',
		'read',
	),
	'email.retrieveDKIMKeys': operation(
		'email.retrieveDKIMKeys',
		'GET',
		'/tx/v1/domains/{domain}/dkim-keys',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			selector: z.string().min(1).max(63).optional(),
			status: z.enum(['active', 'retired', 'revoked', 'rotated']).optional(),
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			include_dns_record: z.boolean().optional(),
		}),
		outputEmailDKIMKeyList,
		'Retrieve DKIM Keys',
		'read',
	),
	'email.retrieveEngagementMetrics': operation(
		'email.retrieveEngagementMetrics',
		'GET',
		'/tx/v1/metrics/engagement',
		z.strictObject({
			start_time: z.string().optional(),
			end_time: z.string().optional(),
			campaign_id: z.string().optional(),
			interval: z.enum(['hour', 'day', 'week', 'month']).optional(),
		}),
		outputEmailMetricsEngagement,
		'Retrieve Engagement Metrics',
		'read',
	),
	'email.retrievePerformanceMetrics': operation(
		'email.retrievePerformanceMetrics',
		'GET',
		'/tx/v1/metrics/performance',
		z.strictObject({
			start_time: z.string().optional(),
			end_time: z.string().optional(),
			campaign_id: z.string().optional(),
			interval: z.enum(['hour', 'day', 'week', 'month']).optional(),
		}),
		outputEmailMetricsPerformance,
		'Retrieve Performance Metrics',
		'read',
	),
	'email.retrieveRecipientBehaviourMetrics': operation(
		'email.retrieveRecipientBehaviourMetrics',
		'GET',
		'/tx/v1/metrics/recipient-behaviour',
		z.strictObject({
			start_time: z.string().optional(),
			end_time: z.string().optional(),
			campaign_id: z.string().optional(),
			interval: z.enum(['hour', 'day', 'week', 'month']).optional(),
		}),
		outputEmailMetricsRecipientBehaviour,
		'Retrieve Recipient Behaviour Metrics',
		'read',
	),
	'email.retrieveSenderMetrics': operation(
		'email.retrieveSenderMetrics',
		'GET',
		'/tx/v1/metrics/senders/{sender_type}',
		z.strictObject({
			sender_type: z
				.enum(['campaigns', 'sub-accounts'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			start_time: z.string().optional(),
			end_time: z.string().optional(),
			limit: z.int().min(1).max(1000).optional(),
			offset: z.int().min(0).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
		}),
		outputEmailMetricsSenderResponse,
		'Retrieve Sender Metrics',
		'read',
	),
	'email.retrieveSubAccountLimit': operation(
		'email.retrieveSubAccountLimit',
		'GET',
		'/tx/v1/sub-account/{handle}/limit',
		z.strictObject({
			handle: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputEmailLimit,
		'Retrieve Sub-account Limit',
		'read',
	),
	'email.retrieveSubAccountUsageStats': operation(
		'email.retrieveSubAccountUsageStats',
		'GET',
		'/tx/v1/sub-account/{handle}/usage',
		z.strictObject({
			handle: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputEmailUsageStats,
		'Retrieve Sub-account Usage Stats',
		'read',
	),
	'email.retrieveSubAccounts': operation(
		'email.retrieveSubAccounts',
		'GET',
		'/tx/v1/sub-account',
		z.strictObject({
			limit: z.int().min(1).max(1000).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.array(outputEmailSubAccountDetails),
		'Retrieve Sub-accounts',
		'read',
	),
	'email.retrieveSuppressionList': operation(
		'email.retrieveSuppressionList',
		'GET',
		'/tx/v1/suppression-list',
		z.strictObject({
			recipient: z.string().max(255).optional(),
			source: z
				.enum([
					'api',
					'unsubscribe_link',
					'list_unsubscribe',
					'hard_bounce',
					'spam_complaint',
				])
				.optional(),
			created_before: z.string().optional(),
			created_after: z.string().optional(),
			limit: z.int().min(1).max(1000).optional(),
			offset: z.int().min(0).optional(),
		}),
		outputEmailSuppressionListResponse,
		'Retrieve Suppression List',
		'read',
	),
	'email.retrieveVolumeMetrics': operation(
		'email.retrieveVolumeMetrics',
		'GET',
		'/tx/v1/metrics/volume',
		z.strictObject({
			start_time: z.string().optional(),
			end_time: z.string().optional(),
			campaign_id: z.string().optional(),
			interval: z.enum(['hour', 'day', 'week', 'month']).optional(),
		}),
		outputEmailMetricsVolume,
		'Retrieve Volume Metrics',
		'read',
	),
	'email.retrieveWebhookBatches': operation(
		'email.retrieveWebhookBatches',
		'GET',
		'/tx/v1/webhook-batch',
		z.strictObject({
			created_after: z.string().optional(),
			created_before: z.string().optional(),
			statuses: z
				.array(z.enum(['1xx', '2xx', '3xx', '4xx', '5xx', 'no_response']))
				.max(6)
				.optional(),
			webhook: z.string().optional(),
			limit: z.int().min(1).max(500).optional(),
			offset: z.int().min(0).optional(),
		}),
		outputEmailWebhookBatchResult,
		'Retrieve Webhook Batches',
		'read',
	),
	'email.rotateDKIMKeyPair': operation(
		'email.rotateDKIMKeyPair',
		'POST',
		'/tx/v1/domains/{domain}/dkim-keys/{selector}/rotate',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			selector: z
				.string()
				.min(1)
				.max(63)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEmailDKIMKeyRotateRequest,
		}),
		outputEmailDKIMKeyRotateResponse,
		'Rotate DKIM Key Pair',
		'destructive',
	),
	'email.send': operation(
		'email.send',
		'POST',
		'/tx/v1/send',
		z.strictObject({ body: inputEmailMailSendBody }),
		outputEmailSendResults,
		'Send an Email',
		'destructive',
	),
	'email.sendAsync': operation(
		'email.sendAsync',
		'POST',
		'/tx/v1/send-async',
		z.strictObject({ body: inputEmailMailSendBody }),
		outputEmailAsyncSendResponse,
		'Send an Email Asynchronously',
		'destructive',
	),
	'email.setSubAccountLimit': operation(
		'email.setSubAccountLimit',
		'PUT',
		'/tx/v1/sub-account/{handle}/limit',
		z.strictObject({
			handle: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEmailLimitInput,
		}),
		outputEmailLimitUpdateResult,
		'Set Sub-account Limit',
		'write',
	),
	'email.suspendSubAccount': operation(
		'email.suspendSubAccount',
		'POST',
		'/tx/v1/sub-account/{handle}/suspend',
		z.strictObject({
			handle: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Suspend Sub-account',
		'destructive',
		204,
	),
	'email.updateCustomTrackingDomain': operation(
		'email.updateCustomTrackingDomain',
		'PATCH',
		'/tx/v1/custom-tracking-domains/{hostname}/{scope}',
		z.strictObject({
			hostname: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			scope: z
				.enum(['click', 'open', 'unsubscribe'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEmailPatchCustomTrackingDomainRequest,
		}),
		outputEmailCustomTrackingDomain,
		'Update Custom Tracking Domain',
		'write',
	),
	'email.updateDKIMKeyStatus': operation(
		'email.updateDKIMKeyStatus',
		'PATCH',
		'/tx/v1/domains/{domain}/dkim-keys/{selector}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			selector: z
				.string()
				.min(1)
				.max(63)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputEmailDKIMKeyPairUpdateRequest,
		}),
		z.object({ status: z.literal(204) }),
		'Update DKIM Key Status',
		'destructive',
		204,
	),
	'email.updateWebhookSettings': operation(
		'email.updateWebhookSettings',
		'PATCH',
		'/tx/v1/webhook',
		z.strictObject({
			endpoint: z.string().max(8000),
			body: inputEmailWebhookPatchRequestBody,
		}),
		z.object({ status: z.literal(204) }),
		'Update Webhook Settings',
		'destructive',
		204,
	),
	'email.usage': operation(
		'email.usage',
		'GET',
		'/tx/v1/usage',
		z.strictObject({}),
		outputEmailUsageStats,
		'Retrieve Usage Stats',
		'read',
	),
	'email.validateEnrolledWebhook': operation(
		'email.validateEnrolledWebhook',
		'POST',
		'/tx/v1/webhook/validate',
		z.strictObject({ body: inputEmailWebhookValidationRequestBody }),
		outputEmailWebhookValidationResults,
		'Validate Enrolled Webhook',
		'destructive',
	),
	'inbound.addDomainListEntry': operation(
		'inbound.addDomainListEntry',
		'POST',
		'/inbound/v1/domains/{domain}/lists/{listname}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			listname: z
				.enum(['blocklist', 'safelist', 'blacklist', 'whitelist'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputInboundListPost,
		}),
		outputInboundListItem,
		'Add domain list entry',
		'write',
	),
	'inbound.addItemToCustomerList': operation(
		'inbound.addItemToCustomerList',
		'POST',
		'/inbound/v1/lists/{listname}',
		z.strictObject({
			listname: z
				.enum(['blocklist', 'safelist', 'blacklist', 'whitelist'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputInboundListPost,
		}),
		outputInboundListItem,
		'Add item to customer list',
		'write',
	),
	'inbound.addItemToRecipientList': operation(
		'inbound.addItemToRecipientList',
		'POST',
		'/inbound/v1/users/{email}/lists/{listname}',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			listname: z
				.enum(['blocklist', 'safelist', 'blacklist', 'whitelist'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputInboundListPost,
		}),
		outputInboundListItem,
		'Add item to recipient list',
		'write',
	),
	'inbound.bulkProvisionDomains': operation(
		'inbound.bulkProvisionDomains',
		'POST',
		'/inbound/v1/domains/batch',
		z.strictObject({
			subscriptionHandle: z.string(),
			'associate-key': z.boolean().optional(),
			overwrite: z.boolean().optional(),
			body: z.strictObject({
				domains: z
					.array(
						z.strictObject({
							domain: z.string(),
							downstreamAddress: z
								.array(inputInboundDownstreamAddress)
								.optional(),
							settings: inputInboundDomainSettings.optional(),
							aliases: z.array(z.string()).optional(),
							admins: z.array(z.string()).optional(),
						}),
					)
					.max(1000)
					.optional(),
			}),
		}),
		z.object({
			successes: z.array(outputInboundCommentedDomain),
			errors: z.array(outputInboundCommentedDomain),
		}),
		'Bulk provision domains',
		'destructive',
	),
	'inbound.createDomainAlias': operation(
		'inbound.createDomainAlias',
		'POST',
		'/inbound/v1/domains/{domain}/alias/{alias}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			alias: z
				.string()
				.max(255)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputInboundAlias,
		'Create domain alias',
		'destructive',
	),
	'inbound.deleteDomainListEntry': operation(
		'inbound.deleteDomainListEntry',
		'DELETE',
		'/inbound/v1/domains/{domain}/lists/{listname}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			listname: z
				.enum(['blocklist', 'safelist', 'blacklist', 'whitelist'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			item: z.string(),
		}),
		z.object({ status: z.literal(204) }),
		'Delete domain list entry',
		'destructive',
		204,
	),
	'inbound.deleteItemFromCustomerList': operation(
		'inbound.deleteItemFromCustomerList',
		'DELETE',
		'/inbound/v1/lists/{listname}',
		z.strictObject({
			listname: z
				.enum(['blocklist', 'safelist', 'blacklist', 'whitelist'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			item: z.string(),
		}),
		z.object({ status: z.literal(204) }),
		'Delete item from customer list',
		'destructive',
		204,
	),
	'inbound.deleteItemFromRecipientList': operation(
		'inbound.deleteItemFromRecipientList',
		'DELETE',
		'/inbound/v1/users/{email}/lists/{listname}',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			listname: z
				.enum(['blocklist', 'safelist', 'blacklist', 'whitelist'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			item: z.string(),
		}),
		z.object({ status: z.literal(204) }),
		'Delete item from recipient list',
		'destructive',
		204,
	),
	'inbound.fetchDownstreamAddresses': operation(
		'inbound.fetchDownstreamAddresses',
		'GET',
		'/inbound/v1/domains/{domain}/downstream-address',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({ records: z.array(outputInboundDownstreamAddress) }),
		'Fetch downstream addresses',
		'read',
	),
	'inbound.getCustomerListEntries': operation(
		'inbound.getCustomerListEntries',
		'GET',
		'/inbound/v1/lists/{listname}',
		z.strictObject({
			listname: z
				.enum(['blocklist', 'safelist', 'blacklist', 'whitelist'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputInboundListItem),
		'Get customer list entries',
		'read',
	),
	'inbound.getDomainListEntries': operation(
		'inbound.getDomainListEntries',
		'GET',
		'/inbound/v1/domains/{domain}/lists/{listname}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			listname: z
				.enum(['blocklist', 'safelist', 'blacklist', 'whitelist'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputInboundListItem),
		'Get domain list entries',
		'read',
	),
	'inbound.getRecipientListEntries': operation(
		'inbound.getRecipientListEntries',
		'GET',
		'/inbound/v1/users/{email}/lists/{listname}',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			listname: z
				.enum(['blocklist', 'safelist', 'blacklist', 'whitelist'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputInboundListItem),
		'Get recipient list entries',
		'read',
	),
	'inbound.listDomains': operation(
		'inbound.listDomains',
		'GET',
		'/inbound/v1/domains',
		z.strictObject({
			domains: z.array(z.string()).optional(),
			limit: z.int().max(5000).optional(),
			offset: z.int().optional(),
		}),
		outputInboundGetDomainsResponse,
		'List domains',
		'read',
	),
	'inbound.listSubscriptions': operation(
		'inbound.listSubscriptions',
		'GET',
		'/inbound/v1/subscriptions',
		z.strictObject({}),
		z.array(outputInboundSubscription),
		'Get a list of your subscriptions to MailChannels Inbound',
		'read',
	),
	'inbound.provisionDomain': operation(
		'inbound.provisionDomain',
		'POST',
		'/inbound/v1/domains',
		z.strictObject({
			'associate-key': z.boolean().optional(),
			overwrite: z.boolean().optional(),
			body: inputInboundDomain,
		}),
		outputInboundDomain,
		'Provision domain',
		'destructive',
	),
	'inbound.removeDomain': operation(
		'inbound.removeDomain',
		'DELETE',
		'/inbound/v1/domains/{domain}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Remove domain',
		'destructive',
		204,
	),
	'inbound.removeDomainAlias': operation(
		'inbound.removeDomainAlias',
		'DELETE',
		'/inbound/v1/domains/{domain}/alias/{alias}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			alias: z
				.string()
				.max(255)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Remove domain alias',
		'destructive',
		204,
	),
	'inbound.setDownstreamAddress': operation(
		'inbound.setDownstreamAddress',
		'PUT',
		'/inbound/v1/domains/{domain}/downstream-address',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				records: z.array(inputInboundDownstreamAddress).max(10).optional(),
			}),
		}),
		z.object({ records: z.array(outputInboundDownstreamAddress) }),
		'Set downstream address',
		'destructive',
	),
	'inbound.status': operation(
		'inbound.status',
		'GET',
		'/inbound/v1/status',
		z.strictObject({}),
		z.object({ status: z.literal(200) }),
		'Retrieve the condition of the service',
		'read',
		200,
	),
	'inbound.submitReport': operation(
		'inbound.submitReport',
		'POST',
		'/inbound/v1/report',
		z.strictObject({
			report_type: z.enum(['false_negative', 'false_positive']),
			body: inputInboundReport,
		}),
		z.object({ status: z.literal(204) }),
		'Submit a false negative or false positive report',
		'destructive',
		204,
	),
	'inbound.updateDomainSettings': operation(
		'inbound.updateDomainSettings',
		'PUT',
		'/inbound/v1/domains/{domain}/settings',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputInboundCompleteDomainSettings,
		}),
		z.object({ status: z.literal(200) }),
		'Update domain settings',
		'destructive',
		200,
	),
	'outbound.getAlertCounts': operation(
		'outbound.getAlertCounts',
		'POST',
		'/outbound/v1/alertcount',
		z.strictObject({
			body: z.strictObject({
				end_date: z.string(),
				interval: z.enum(['days', 'hours', 'weeks']).optional(),
				sender_id: z.string(),
				start_date: z.string(),
				sub_account_filter: z.enum(['parent', 'subaccount']).optional(),
			}),
		}),
		z.record(z.string(), z.number().refine(Number.isInteger)),
		'Get alert counts',
		'read',
	),
	'outbound.getAlerts': operation(
		'outbound.getAlerts',
		'POST',
		'/outbound/v1/alerts',
		z.strictObject({
			body: z.strictObject({
				condition_name: z
					.enum([
						'SENDING_SPAM',
						'INVALID_RECIPIENTS',
						'POOR_DELIVERABILITY',
						'SB01',
						'SB02',
						'STF',
						'ESA',
						'IP_VOLUME',
						'IP_NDR_VOLUME',
						'IP_ENV_SENDER',
						'FBL_BLOCK_550',
					])
					.optional(),
				end_date: z.string(),
				env_sender: z.string().optional(),
				env_sender_domain: z.string().optional(),
				ip_address: z.string().optional(),
				sender_id: z.string(),
				start_date: z.string(),
				sub_account_filter: z.enum(['parent', 'subaccount']).optional(),
			}),
		}),
		z.array(
			z
				.object({
					auth_id: z.string().optional(),
					condition: z
						.object({
							description: z.string().optional(),
							type: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
					condition_name: z.string().optional(),
					envelope_sender: z.string().optional(),
					ip_address: z.string().optional(),
					parent: z.string().nullable().optional(),
					sender_id: z.string().optional(),
					timestamp: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		),
		'Get alerts',
		'read',
	),
	'outbound.getSenderProfile': operation(
		'outbound.getSenderProfile',
		'POST',
		'/outbound/v1/senderprofile',
		z.strictObject({
			body: z.strictObject({
				end_date: z.string(),
				interval: z.enum(['days', 'hours', 'weeks']).optional(),
				senderid: z.string(),
				start_date: z.string(),
			}),
		}),
		z.object({
			counts: z.record(
				z.string(),
				z.object({
					blocked: z.number().refine(Number.isInteger),
					delivered: z.number().refine(Number.isInteger),
					queued: z.number().refine(Number.isInteger),
					rejected: z.number().refine(Number.isInteger),
					sent: z.number().refine(Number.isInteger),
				}),
			),
			policyDisposition: z.string(),
		}),
		'Get sender profile',
		'read',
	),
	'outbound.requestSenderDelisting': operation(
		'outbound.requestSenderDelisting',
		'POST',
		'/outbound/v1/remediation',
		z.strictObject({
			message_id: z.string().optional(),
			sender: z.string().optional(),
		}),
		z.object({ status: z.literal(200) }),
		'Request sender delisting',
		'destructive',
		200,
	),
	'outbound.searchTrafficLogs': operation(
		'outbound.searchTrafficLogs',
		'POST',
		'/outbound/v1/search',
		z.strictObject({
			start_at: z.int().optional(),
			count: z.int().max(100).optional(),
			body: inputOutboundSearchRequest,
		}),
		outputOutboundSearchResults,
		'Search traffic logs',
		'read',
	),
};
export const mailchannelsEndpoints = {
	email: {
		activateSubAccount: operations['email.activateSubAccount'].endpoint,
		checkDomain: operations['email.checkDomain'].endpoint,
		createDKIMKeyPair: operations['email.createDKIMKeyPair'].endpoint,
		createSubAccount: operations['email.createSubAccount'].endpoint,
		createSuppressionEntries:
			operations['email.createSuppressionEntries'].endpoint,
		deleteCustomTrackingDomain:
			operations['email.deleteCustomTrackingDomain'].endpoint,
		deleteCustomerWebhooks: operations['email.deleteCustomerWebhooks'].endpoint,
		deleteSubAccount: operations['email.deleteSubAccount'].endpoint,
		deleteSubAccountLimit: operations['email.deleteSubAccountLimit'].endpoint,
		deleteSuppressionEntry: operations['email.deleteSuppressionEntry'].endpoint,
		preview: operations['email.preview'].endpoint,
		registerCustomTrackingDomain:
			operations['email.registerCustomTrackingDomain'].endpoint,
		removeWebhookFailureThreshold:
			operations['email.removeWebhookFailureThreshold'].endpoint,
		resendEvents: operations['email.resendEvents'].endpoint,
		retrieveCustomTrackingDomains:
			operations['email.retrieveCustomTrackingDomains'].endpoint,
		retrieveCustomerWebhooks:
			operations['email.retrieveCustomerWebhooks'].endpoint,
		retrieveDKIMKeys: operations['email.retrieveDKIMKeys'].endpoint,
		retrieveEngagementMetrics:
			operations['email.retrieveEngagementMetrics'].endpoint,
		retrievePerformanceMetrics:
			operations['email.retrievePerformanceMetrics'].endpoint,
		retrieveRecipientBehaviourMetrics:
			operations['email.retrieveRecipientBehaviourMetrics'].endpoint,
		retrieveSenderMetrics: operations['email.retrieveSenderMetrics'].endpoint,
		retrieveSubAccountLimit:
			operations['email.retrieveSubAccountLimit'].endpoint,
		retrieveSubAccountUsageStats:
			operations['email.retrieveSubAccountUsageStats'].endpoint,
		retrieveSubAccounts: operations['email.retrieveSubAccounts'].endpoint,
		retrieveSuppressionList:
			operations['email.retrieveSuppressionList'].endpoint,
		retrieveVolumeMetrics: operations['email.retrieveVolumeMetrics'].endpoint,
		retrieveWebhookBatches: operations['email.retrieveWebhookBatches'].endpoint,
		rotateDKIMKeyPair: operations['email.rotateDKIMKeyPair'].endpoint,
		send: operations['email.send'].endpoint,
		sendAsync: operations['email.sendAsync'].endpoint,
		setSubAccountLimit: operations['email.setSubAccountLimit'].endpoint,
		suspendSubAccount: operations['email.suspendSubAccount'].endpoint,
		updateCustomTrackingDomain:
			operations['email.updateCustomTrackingDomain'].endpoint,
		updateDKIMKeyStatus: operations['email.updateDKIMKeyStatus'].endpoint,
		updateWebhookSettings: operations['email.updateWebhookSettings'].endpoint,
		usage: operations['email.usage'].endpoint,
		validateEnrolledWebhook:
			operations['email.validateEnrolledWebhook'].endpoint,
	},
	inbound: {
		addDomainListEntry: operations['inbound.addDomainListEntry'].endpoint,
		addItemToCustomerList: operations['inbound.addItemToCustomerList'].endpoint,
		addItemToRecipientList:
			operations['inbound.addItemToRecipientList'].endpoint,
		bulkProvisionDomains: operations['inbound.bulkProvisionDomains'].endpoint,
		createDomainAlias: operations['inbound.createDomainAlias'].endpoint,
		deleteDomainListEntry: operations['inbound.deleteDomainListEntry'].endpoint,
		deleteItemFromCustomerList:
			operations['inbound.deleteItemFromCustomerList'].endpoint,
		deleteItemFromRecipientList:
			operations['inbound.deleteItemFromRecipientList'].endpoint,
		fetchDownstreamAddresses:
			operations['inbound.fetchDownstreamAddresses'].endpoint,
		getCustomerListEntries:
			operations['inbound.getCustomerListEntries'].endpoint,
		getDomainListEntries: operations['inbound.getDomainListEntries'].endpoint,
		getRecipientListEntries:
			operations['inbound.getRecipientListEntries'].endpoint,
		listDomains: operations['inbound.listDomains'].endpoint,
		listSubscriptions: operations['inbound.listSubscriptions'].endpoint,
		provisionDomain: operations['inbound.provisionDomain'].endpoint,
		removeDomain: operations['inbound.removeDomain'].endpoint,
		removeDomainAlias: operations['inbound.removeDomainAlias'].endpoint,
		setDownstreamAddress: operations['inbound.setDownstreamAddress'].endpoint,
		status: operations['inbound.status'].endpoint,
		submitReport: operations['inbound.submitReport'].endpoint,
		updateDomainSettings: operations['inbound.updateDomainSettings'].endpoint,
	},
	outbound: {
		getAlertCounts: operations['outbound.getAlertCounts'].endpoint,
		getAlerts: operations['outbound.getAlerts'].endpoint,
		getSenderProfile: operations['outbound.getSenderProfile'].endpoint,
		requestSenderDelisting:
			operations['outbound.requestSenderDelisting'].endpoint,
		searchTrafficLogs: operations['outbound.searchTrafficLogs'].endpoint,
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
export const mailchannelsEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const mailchannelsEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const mailchannelsEndpointInputSchemas = project('input');
export const mailchannelsEndpointOutputSchemas = project('output');
