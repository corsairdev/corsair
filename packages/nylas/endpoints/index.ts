import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { NylasContext } from '../index';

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
		NylasContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid Nylas ' +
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
		if (!result.success) throw new Error('Invalid Nylas ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputAutodetectObject = z.object({
	provider: z.string().optional(),
	type: z.string().optional(),
	email_address: z.string(),
	imap_host_suggestions: z.array(z.string()).optional(),
	imap_port_suggestions: z
		.array(z.number().refine(Number.isInteger))
		.optional(),
	smtp_host_suggestions: z.array(z.string()).optional(),
	smtp_port_suggestions: z
		.array(z.number().refine(Number.isInteger))
		.optional(),
	detected: z.boolean(),
});
const outputGrantObject = z.object({
	account_id: z.string().optional(),
	blocked: z.boolean().optional(),
	created_at: z.number().refine(Number.isInteger),
	email: z.string().optional(),
	grant_status: z.enum(['invalid', 'valid']).optional(),
	id: z.string(),
	ip: z.string().optional(),
	name: z.string().optional(),
	provider: z.enum([
		'ews',
		'google',
		'icloud',
		'imap',
		'microsoft',
		'virtual-calendar',
		'yahoo',
		'zoom',
		'nylas',
	]),
	provider_user_id: z.string().optional(),
	scope: z.array(z.string()).optional(),
	settings: z.record(z.string(), z.json()).optional(),
	email_aliases: z.array(z.string()).optional(),
	state: z.string().optional(),
	updated_at: z.number().refine(Number.isInteger).optional(),
	user_agent: z.string().optional(),
	workspace_id: z.string().optional(),
	credential_id: z.string().optional(),
});
const outputGrantSettingsObject = z
	.object({ 'synced-calendars': z.array(z.string()).nullable().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWorkspaceObject = z
	.object({
		application_id: z.string().optional(),
		auto_group: z.boolean().optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		default: z.boolean().optional(),
		domain: z.string().optional(),
		name: z.string().optional(),
		policy_id: z.string().optional(),
		rule_ids: z.array(z.string()).optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
		workspace_id: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputDomainObject = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		branded: z.boolean().optional(),
		domain_address: z.string().optional(),
		organization_id: z.string().optional(),
		region: z.enum(['us', 'eu']).optional(),
		verified_ownership: z.boolean().optional(),
		verified_dkim: z.boolean().optional(),
		verified_spf: z.boolean().optional(),
		verified_mx: z.boolean().optional(),
		verified_feedback: z.boolean().optional(),
		verified_dmarc: z.boolean().optional(),
		verified_arc: z.boolean().optional(),
		disabled: z.boolean().optional(),
		dkim_public_key: z.string().optional(),
		dkim_submitted_at: z.number().optional(),
		created_at: z.number().optional(),
		updated_at: z.number().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputDomainVerificationRequest = z.strictObject({
	type: z.enum(['ownership', 'mx', 'spf', 'dkim', 'feedback', 'dmarc', 'arc']),
	options: z
		.strictObject({ use_2048_bit_key: z.boolean().optional() })
		.optional(),
});
const outputDomainVerificationResponse = z
	.object({
		domain_id: z.string().optional(),
		attempt: z
			.object({
				type: z
					.enum(['ownership', 'mx', 'spf', 'dkim', 'feedback', 'dmarc', 'arc'])
					.optional(),
				options: z
					.object({
						host: z.string().optional(),
						type: z.string().optional(),
						value: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		status: z.enum(['done', 'failed', 'pending']).optional(),
		created_at: z.number().optional(),
		expires_at: z.number().optional(),
		message: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPolicyObject = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		application_id: z.string().optional(),
		organization_id: z.string().optional(),
		limits: z
			.object({
				limit_attachment_size_limit: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				limit_attachment_count_limit: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				limit_attachment_allowed_types: z.array(z.string()).optional(),
				limit_size_total_mime: z.number().refine(Number.isInteger).optional(),
				limit_storage_total: z.number().refine(Number.isInteger).optional(),
				limit_count_daily_message_received: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				limit_count_daily_email_sent: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				limit_inbox_retention_period: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				limit_spam_retention_period: z
					.number()
					.refine(Number.isInteger)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		rules: z.array(z.string()).optional(),
		spam_detection: z
			.object({
				use_list_dnsbl: z.boolean().optional(),
				use_header_anomaly_detection: z.boolean().optional(),
				spam_sensitivity: z.number().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputRuleObject = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().optional(),
		priority: z.number().refine(Number.isInteger).optional(),
		enabled: z.boolean().optional(),
		trigger: z.enum(['inbound', 'outbound']).optional(),
		match: z
			.object({
				operator: z.enum(['any', 'all']).optional(),
				conditions: z
					.array(
						z
							.object({
								field: z
									.enum([
										'from.address',
										'from.domain',
										'from.tld',
										'recipient.address',
										'recipient.domain',
										'recipient.tld',
										'outbound.type',
									])
									.optional(),
								operator: z
									.enum(['is', 'is_not', 'contains', 'in_list'])
									.optional(),
								value: z
									.union([z.string(), z.array(z.string()).min(1)])
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.min(1)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		actions: z
			.array(
				z
					.object({
						type: z
							.enum([
								'block',
								'mark_as_spam',
								'assign_to_folder',
								'mark_as_read',
								'mark_as_starred',
								'archive',
								'trash',
							])
							.optional(),
						value: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.min(1)
			.optional(),
		application_id: z.string().optional(),
		organization_id: z.string().optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputGrantRuleEvaluationObject = z
	.object({
		id: z.string().optional(),
		grant_id: z.string().optional(),
		message_id: z.string().optional(),
		evaluated_at: z.number().refine(Number.isInteger).optional(),
		evaluation_stage: z
			.enum(['smtp_rcpt', 'inbox_processing', 'outbound_send'])
			.optional(),
		evaluation_input: z
			.object({
				from_address: z.string().optional(),
				from_domain: z.string().optional(),
				from_tld: z.string().optional(),
				recipient_addresses: z.array(z.string()).optional(),
				recipient_domains: z.array(z.string()).optional(),
				recipient_tlds: z.array(z.string()).optional(),
				outbound_type: z.enum(['compose', 'reply']).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		applied_actions: z
			.object({
				blocked: z.boolean().optional(),
				blocked_by_evaluation_error: z.boolean().optional(),
				marked_as_spam: z.boolean().optional(),
				marked_as_read: z.boolean().optional(),
				marked_starred: z.boolean().optional(),
				archived: z.boolean().optional(),
				trashed: z.boolean().optional(),
				folder_ids: z.array(z.string()).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		matched_rule_ids: z.array(z.string()).optional(),
		application_id: z.string().optional(),
		organization_id: z.string().optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputListObject = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().optional(),
		type: z.enum(['domain', 'tld', 'address']).optional(),
		items_count: z.number().refine(Number.isInteger).optional(),
		application_id: z.string().optional(),
		organization_id: z.string().optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputListItemObject = z
	.object({
		id: z.string().optional(),
		list_id: z.string().optional(),
		value: z.string().optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputgrantid = z.string();
const outputattachment = z.object({
	id: z.string(),
	content_type: z.string().optional(),
	filename: z.string().optional(),
	grant_id: outputgrantid.optional(),
	content_id: z.string().optional(),
	content_disposition: z.string().optional(),
	is_inline: z.boolean().optional(),
	size: z.number().refine(Number.isInteger).optional(),
});
const outputmessageparticipant = z.object({
	name: z.string().optional(),
	email: z.string(),
});
const outputmessageparticipantresponse = z
	.object({ name: z.string().optional(), email: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmessageheader = z.object({ name: z.string(), value: z.string() });
const outputid = z.string();
const outputmetadata = z.record(z.string(), z.string());
const outputmessage = z
	.object({
		attachments: z.array(outputattachment).optional(),
		bcc: z.array(outputmessageparticipant).optional(),
		body: z.string().optional(),
		cc: z.array(outputmessageparticipant).optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		date: z.number().refine(Number.isInteger).optional(),
		folders: z.array(z.string()).optional(),
		from: z.array(outputmessageparticipantresponse).optional(),
		grant_id: outputgrantid.optional(),
		headers: z.array(outputmessageheader).optional(),
		id: outputid.optional(),
		in_reply_to: z.string().optional(),
		junk_reason: z
			.object({
				source: z.enum(['rule', 'spamd']).optional(),
				matched_rule_ids: z.array(z.string()).optional(),
				spam_detection: z
					.object({
						is_spam: z.boolean().optional(),
						score: z.number().optional(),
						threshold: z.number().optional(),
						symbols: z
							.array(
								z
									.object({
										name: z.string().optional(),
										score: z.number().optional(),
										description: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									),
							)
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		metadata: outputmetadata.optional(),
		object: z.string().optional(),
		raw_mime: z.string().optional(),
		reply_to: z.array(outputmessageparticipant).optional(),
		snippet: z.string().optional(),
		starred: z.boolean().optional(),
		subject: z.string().optional(),
		thread_id: z.string().optional(),
		to: z.array(outputmessageparticipant).optional(),
		tracking_options: z
			.object({
				opens: z.boolean().optional(),
				thread_replies: z.boolean().optional(),
				links: z.boolean().optional(),
				label: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		unread: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputmetadata = z.record(z.string(), z.string().max(500));
const inputtrackingdomainname = z.string().min(1).max(253);
const outputusedraft = z.boolean();
const outputmessagesendresponse = z
	.object({
		attachments: z.array(outputattachment).optional(),
		bcc: z.array(outputmessageparticipant).optional(),
		body: z.string().optional(),
		cc: z.array(outputmessageparticipant).optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		date: z.number().refine(Number.isInteger).optional(),
		folders: z.array(z.string()).optional(),
		from: z.array(outputmessageparticipantresponse).optional(),
		grant_id: outputgrantid.optional(),
		headers: z.array(outputmessageheader).optional(),
		id: outputid.optional(),
		object: z.string().optional(),
		reply_to: z.array(outputmessageparticipant).optional(),
		reply_to_message_id: z.string().optional(),
		send_at: z.number().refine(Number.isInteger).optional(),
		schedule_id: z.string().optional(),
		snippet: z.string().optional(),
		starred: z.boolean().optional(),
		subject: z.string().optional(),
		thread_id: z.string().optional(),
		tracking_options: z
			.object({
				opens: z.boolean().optional(),
				thread_replies: z.boolean().optional(),
				links: z.boolean().optional(),
				label: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		to: z.array(outputmessageparticipant).optional(),
		unread: z.boolean().optional(),
		use_draft: outputusedraft.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSchedules = z.object({
	schedule_id: z.string(),
	status: z
		.object({
			code: z
				.enum([
					'pending',
					'success',
					'failed',
					'canceled',
					'cancellation_requested',
				])
				.optional(),
			description: z.string().optional(),
			reason: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
	close_time: z.number().refine(Number.isInteger).optional(),
});
const outputsmartcomposesuggestion = z.object({ suggestion: z.string() });
const outputattachmenttransactionalsend = z
	.object({
		id: z.string().optional(),
		content_type: z.string().optional(),
		filename: z.string().optional(),
		content_id: z.string().optional(),
		content_disposition: z.string().optional(),
		is_inline: z.boolean().optional(),
		size: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtransactionalsendmessage = z
	.object({
		id: z.string().optional(),
		date: z.number().refine(Number.isInteger).optional(),
		request_id: z.string().optional(),
		attachments: z.array(outputattachmenttransactionalsend).optional(),
		bcc: z.array(outputmessageparticipant).optional(),
		body: z.string().optional(),
		cc: z.array(outputmessageparticipant).optional(),
		custom_headers: z
			.array(
				z
					.object({ name: z.string().optional(), value: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		from: z.array(outputmessageparticipantresponse).optional(),
		is_plaintext: z.boolean().optional(),
		metadata: outputmetadata.optional(),
		object: z.string().optional(),
		reply_to: z.array(outputmessageparticipant).optional(),
		reply_to_message_id: z.string().optional(),
		schedule_id: z.string().optional(),
		send_at: z.number().refine(Number.isInteger).optional(),
		snippet: z.string().optional(),
		subject: z.string().optional(),
		template: z
			.object({
				id: z.string().optional(),
				strict: z.boolean().optional(),
				variables: z.record(z.string(), z.json()).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		tracking_options: z
			.object({
				opens: z.boolean().optional(),
				links: z.boolean().optional(),
				label: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		to: z.array(outputmessageparticipant).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputdetail = z
	.object({
		smtp_response: z.string().optional(),
		processing_time_ms: z.number().refine(Number.isInteger).optional(),
		reporting_mta: z.string().optional(),
		remote_mta_ip: z.string().optional(),
		bounce_type: z.string().optional(),
		bounce_subtype: z.string().optional(),
		status: z.string().optional(),
		action: z.string().optional(),
		diagnostic_code: z.string().optional(),
		feedback_type: z.string().optional(),
		complaint_subtype: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsendevent = z
	.object({
		id: z.string().optional(),
		event_type: z
			.enum(['accepted', 'delivered', 'bounced', 'complaint', 'rejected'])
			.optional(),
		bounce_class: z.enum(['hard', 'soft', 'undetermined']).optional(),
		timestamp: z.number().refine(Number.isInteger).optional(),
		application_id: z.string().optional(),
		grant_id: z.string().optional(),
		message_id: z.string().optional(),
		thread_id: z.string().optional(),
		from: z.string().optional(),
		sending_domain: z.string().optional(),
		recipient: z.string().optional(),
		recipient_domain: z.string().optional(),
		subject: z.string().optional(),
		reason: z.string().optional(),
		detail: outputdetail.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsendmessage = z
	.object({
		message: z
			.object({
				message_id: z.string().optional(),
				thread_id: z.string().optional(),
				grant_id: z.string().optional(),
				application_id: z.string().optional(),
				from: z.string().optional(),
				sending_domain: z.string().optional(),
				subject: z.string().optional(),
				sent_at: z.number().refine(Number.isInteger).optional(),
				last_event_at: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		recipients: z
			.array(
				z
					.object({
						recipient: z.string().optional(),
						recipient_domain: z.string().optional(),
						current_status: z
							.enum([
								'accepted',
								'delivered',
								'bounced',
								'complaint',
								'rejected',
							])
							.optional(),
						bounce_class: z.enum(['hard', 'soft', 'undetermined']).optional(),
						events: z
							.array(
								z
									.object({
										id: z.string().optional(),
										event_type: z
											.enum([
												'accepted',
												'delivered',
												'bounced',
												'complaint',
												'rejected',
											])
											.optional(),
										timestamp: z.number().refine(Number.isInteger).optional(),
										bounce_class: z
											.enum(['hard', 'soft', 'undetermined'])
											.optional(),
										reason: z.string().optional(),
										detail: outputdetail.optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									),
							)
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputwindow = z
	.object({ start: z.string().optional(), end: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcounts = z.object({
	sent: z.number().refine(Number.isInteger),
	delivered: z.number().refine(Number.isInteger),
	bounced_hard: z.number().refine(Number.isInteger),
	bounced_soft: z.number().refine(Number.isInteger),
	bounced_undetermined: z.number().refine(Number.isInteger),
	rejected: z.number().refine(Number.isInteger),
	complaints: z.number().refine(Number.isInteger),
	complaint_eligible: z.number().refine(Number.isInteger),
});
const outputsendfinding = z
	.object({
		rule: z.enum(['concentration', 'spike', 'overall']).optional(),
		severity: z.enum(['high', 'watch']).optional(),
		title: z.string().optional(),
		evidence: z
			.object({
				metric: z
					.enum(['delivery_rate', 'bounce_rate', 'complaint_rate'])
					.optional(),
				value: z.number().optional(),
				threshold: z.number().optional(),
				dimension: z
					.enum(['sending_domain', 'agent_account', 'recipient_domain', ''])
					.optional(),
				dimension_value: z.string().optional(),
				share_of_excess: z.number().optional(),
				day: z.string().optional(),
				baseline_value: z.number().optional(),
				totals: outputcounts.optional(),
				window: outputwindow.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		recommendation: z.string().optional(),
		logs_filter: z.record(z.string(), z.json()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsendsummary = z
	.object({
		health: z
			.object({
				state: z
					.enum(['healthy', 'at_risk', 'critical', 'insufficient_data'])
					.optional(),
				window: outputwindow.optional(),
				min_assess_volume: z.number().refine(Number.isInteger).optional(),
				findings: z.array(outputsendfinding).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		totals: outputcounts.optional(),
		metrics: z
			.object({
				delivery_rate: z
					.object({
						value: z.number().nullable().optional(),
						delta_pp: z.number().nullable().optional(),
						prior_value: z.number().nullable().optional(),
						status: z.string().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				bounce_rate: z
					.object({
						value: z.number().nullable().optional(),
						delta_pp: z.number().nullable().optional(),
						prior_value: z.number().nullable().optional(),
						status: z.string().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				complaint_rate: z
					.object({
						value: z.number().nullable().optional(),
						delta_pp: z.number().nullable().optional(),
						prior_value: z.number().nullable().optional(),
						status: z.string().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		prior_period: z.union([outputwindow, z.null()]).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsendtimeseries = z
	.object({
		granularity: z.enum(['day', 'week', 'month']).optional(),
		buckets: z
			.array(
				z.object({
					start: z.string().optional(),
					end: z.string().optional(),
					sent: z.number().refine(Number.isInteger),
					delivered: z.number().refine(Number.isInteger),
					bounced_hard: z.number().refine(Number.isInteger),
					bounced_soft: z.number().refine(Number.isInteger),
					bounced_undetermined: z.number().refine(Number.isInteger),
					rejected: z.number().refine(Number.isInteger),
					complaints: z.number().refine(Number.isInteger),
					complaint_eligible: z.number().refine(Number.isInteger),
					bounce_rate: z.number().nullable().optional(),
					complaint_rate: z.number().nullable().optional(),
				}),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsendbreakdown = z
	.object({
		group_by: z
			.enum(['sending_domain', 'agent_account', 'recipient_domain'])
			.optional(),
		window: z.union([outputwindow, z.null()]).optional(),
		rows: z
			.array(
				z
					.object({
						key: z.string().optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						bounced_hard: z.number().refine(Number.isInteger).optional(),
						complaints: z.number().refine(Number.isInteger).optional(),
						complaint_eligible: z.number().refine(Number.isInteger).optional(),
						delivery_rate: z.number().nullable().optional(),
						bounce_rate: z.number().nullable().optional(),
						complaint_rate: z.number().nullable().optional(),
						is_others: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtrackingevent = z
	.object({
		id: z.string().optional(),
		event_type: z.enum(['opened', 'link_clicked']).optional(),
		timestamp: z.number().refine(Number.isInteger).optional(),
		application_id: z.string().optional(),
		grant_id: z.string().optional(),
		message_id: z.string().optional(),
		thread_id: z.string().optional(),
		from: z.string().optional(),
		sending_domain: z.string().optional(),
		label: z.string().optional(),
		is_first: z.boolean().optional(),
		url: z.string().optional(),
		link_index: z.number().refine(Number.isInteger).optional(),
		ip: z.string().optional(),
		user_agent: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtrackingmessage = z
	.object({
		message_id: z.string().optional(),
		thread_id: z.string().optional(),
		grant_id: z.string().optional(),
		from: z.string().optional(),
		sending_domain: z.string().optional(),
		label: z.string().optional(),
		tracking: z
			.object({ opens: z.boolean().optional(), links: z.boolean().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		opens: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				first_at: z.number().refine(Number.isInteger).nullable().optional(),
				last_at: z.number().refine(Number.isInteger).nullable().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		clicks: z
			.object({
				total: z.number().refine(Number.isInteger).optional(),
				first_at: z.number().refine(Number.isInteger).nullable().optional(),
				last_at: z.number().refine(Number.isInteger).nullable().optional(),
				links: z
					.array(
						z
							.object({
								link_index: z.number().refine(Number.isInteger).optional(),
								url: z.string().optional(),
								clicks: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		events: z
			.array(
				z
					.object({
						id: z.string().optional(),
						event_type: z.enum(['opened', 'link_clicked']).optional(),
						timestamp: z.number().refine(Number.isInteger).optional(),
						is_first: z.boolean().optional(),
						url: z.string().optional(),
						link_index: z.number().refine(Number.isInteger).optional(),
						ip: z.string().optional(),
						user_agent: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputengagementcounts = z
	.object({
		tracked_opens: z.number().refine(Number.isInteger).optional(),
		tracked_links: z.number().refine(Number.isInteger).optional(),
		opened: z.number().refine(Number.isInteger).optional(),
		clicked: z.number().refine(Number.isInteger).optional(),
		opens_total: z.number().refine(Number.isInteger).optional(),
		clicks_total: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputratetile = z
	.object({
		value: z.number().nullable().optional(),
		delta_pp: z.number().nullable().optional(),
		prior_value: z.number().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtrackingsummary = z
	.object({
		totals: outputengagementcounts.optional(),
		metrics: z
			.object({
				open_rate: outputratetile.optional(),
				click_rate: outputratetile.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		prior_period: z.union([outputwindow, z.null()]).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtrackingtimeseries = z
	.object({
		granularity: z.enum(['day', 'week', 'month']).optional(),
		buckets: z
			.array(
				z
					.object({
						start: z.string().optional(),
						end: z.string().optional(),
						tracked_opens: z.number().refine(Number.isInteger).optional(),
						tracked_links: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						clicked: z.number().refine(Number.isInteger).optional(),
						opens_total: z.number().refine(Number.isInteger).optional(),
						clicks_total: z.number().refine(Number.isInteger).optional(),
						open_rate: z.number().nullable().optional(),
						click_rate: z.number().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtrackingbreakdown = z
	.object({
		group_by: z.enum(['sending_domain', 'agent_account']).optional(),
		window: outputwindow.optional(),
		rows: z
			.array(
				z
					.object({
						key: z.string().optional(),
						tracked_opens: z.number().refine(Number.isInteger).optional(),
						tracked_links: z.number().refine(Number.isInteger).optional(),
						opened: z.number().refine(Number.isInteger).optional(),
						clicked: z.number().refine(Number.isInteger).optional(),
						opens_total: z.number().refine(Number.isInteger).optional(),
						clicks_total: z.number().refine(Number.isInteger).optional(),
						open_rate: z.number().nullable().optional(),
						click_rate: z.number().nullable().optional(),
						is_others: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputalertrule = z
	.object({
		id: z.string().optional(),
		application_id: z.string().optional(),
		metric: z
			.enum(['bounce_rate', 'complaint_rate', 'delivery_rate'])
			.optional(),
		direction: z.enum(['above', 'below']).optional(),
		threshold: z.number().optional(),
		window_hours: z.number().refine(Number.isInteger).optional(),
		min_volume: z.number().refine(Number.isInteger).optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsignature = z.object({
	id: z.string(),
	name: z.string(),
	body: z.string(),
	created_at: z.number().refine(Number.isInteger),
	updated_at: z.number().refine(Number.isInteger),
});
const outputdraft = z
	.object({
		bcc: z.array(outputmessageparticipant).optional(),
		body: z.string().optional(),
		cc: z.array(outputmessageparticipant).optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		date: z.number().refine(Number.isInteger).optional(),
		attachments: z.array(outputattachment).optional(),
		folders: z.array(z.string()).optional(),
		from: z.array(outputmessageparticipantresponse).optional(),
		grant_id: outputgrantid.optional(),
		id: outputid.optional(),
		metadata: outputmetadata.optional(),
		object: z.string().optional(),
		reply_to_message_id: z.string().optional(),
		reply_to: z.array(outputmessageparticipant).optional(),
		snippet: z.string().optional(),
		starred: z.boolean().optional(),
		subject: z.string().optional(),
		thread_id: z.string().optional(),
		to: z.array(outputmessageparticipant).optional(),
		tracking_options: z
			.object({
				opens: z.boolean().optional(),
				links: z.boolean().optional(),
				thread_replies: z.boolean().optional(),
				label: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		unread: z.boolean().optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputmessageparticipant = z.strictObject({
	name: z.string().optional(),
	email: z.email(),
});
const outputthread = z
	.object({
		grant_id: outputgrantid.optional(),
		id: outputid.optional(),
		object: z.string().optional(),
		latest_draft_or_message: outputmessage.optional(),
		has_attachments: z.boolean().optional(),
		has_drafts: z.boolean().optional(),
		earliest_message_date: z.number().refine(Number.isInteger).optional(),
		latest_message_date: z.number().refine(Number.isInteger).optional(),
		latest_message_received_date: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		latest_message_sent_date: z.number().refine(Number.isInteger).optional(),
		participants: z
			.array(
				z
					.object({ email: z.string().optional(), name: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		snippet: z.string().optional(),
		starred: z.boolean().optional(),
		subject: z.string().optional(),
		unread: z.boolean().optional(),
		message_ids: z.array(z.string()).optional(),
		draft_ids: z.array(z.string()).nullable().optional(),
		folders: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputobject = z.string();
const outputfolder = z
	.object({
		background_color: z.string().optional(),
		child_count: z.number().refine(Number.isInteger).optional(),
		grant_id: outputgrantid.optional(),
		id: outputid.optional(),
		name: z.string().optional(),
		object: outputobject.optional(),
		parent_id: z.string().optional(),
		system_folder: z.boolean().optional(),
		text_color: z.string().optional(),
		total_count: z.number().refine(Number.isInteger).optional(),
		unread_count: z.number().refine(Number.isInteger).optional(),
		attributes: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcreatefolder = z.strictObject({
	name: z.string().min(1).max(1024),
	parent_id: z.string().optional(),
	text_color: z.string().optional(),
	background_color: z.string().optional(),
});
const inputupdatefolder = z.strictObject({
	name: z.string().optional(),
	parent_id: z.string().optional(),
	text_color: z.string().optional(),
	background_color: z.string().optional(),
});
const outputattachmentmetadata = z
	.object({
		id: outputid.optional(),
		content_type: z.string().optional(),
		filename: z.string().optional(),
		grant_id: outputgrantid.optional(),
		content_id: z.string().optional(),
		content_disposition: z.string().optional(),
		is_inline: z.boolean().optional(),
		size: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcalendardescription = z.string();
const outputcalendarhexcolor = z.string();
const outputcalendarhexforegroundcolor = z.string();
const outputisownedbyuser = z.boolean();
const outputcalendarlocation = z.string();
const outputcalendarname = z.string();
const outputcalendarowneremail = z.string();
const outputcalendarreadonly = z.boolean();
const outputcalendartimezone = z.string();
const outputcalendarcommon = z
	.object({
		description: outputcalendardescription.optional(),
		grant_id: outputgrantid.optional(),
		hex_color: outputcalendarhexcolor.optional(),
		hex_foreground_color: outputcalendarhexforegroundcolor.optional(),
		id: outputid.optional(),
		is_owned_by_user: outputisownedbyuser.optional(),
		is_primary: z.boolean().optional(),
		location: outputcalendarlocation.optional(),
		metadata: outputmetadata.optional(),
		name: outputcalendarname.optional(),
		object: outputobject.optional(),
		owner_email: outputcalendarowneremail.optional(),
		read_only: outputcalendarreadonly.optional(),
		timezone: outputcalendartimezone.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcalendardescription = z.string().max(200);
const inputcalendarlocation = z.string().max(200);
const inputcalendarname = z.string().max(254);
const inputonjoinmessage = z.strictObject({
	type: z.enum(['text']),
	content: z.string().min(1).max(1000),
	send_after_ms: z.int().min(1).max(600000),
});
const inputonparticipantjoinmessage = z.strictObject({
	type: z.enum(['text']),
	content: z.string().min(1).max(1000),
	debounce_ms: z.int().min(1).max(600000),
});
const inputmessages = z.strictObject({
	on_join: z.array(inputonjoinmessage).max(10).nullable().optional(),
	on_participant_join: z
		.array(inputonparticipantjoinmessage)
		.max(10)
		.nullable()
		.optional(),
});
const inputvideooutput = z.strictObject({
	file_key: z.string().optional(),
	media_type: z.enum(['image/png', 'image/jpeg', 'image/webp']).optional(),
	data: z.string().optional(),
});
const inputnotetakersettings = z.strictObject({
	name: z.string().optional(),
	recording_type: z.enum(['audio_video', 'audio']).optional(),
	transcription: z.boolean().optional(),
	transcription_settings: z
		.strictObject({
			expected_languages: z.array(z.string()).min(1).optional(),
			fallback_language: z.string().optional(),
			keywords: z.array(z.string().max(200)).max(200).optional(),
			use_speaker_names_as_keywords: z.boolean().optional(),
		})
		.nullable()
		.optional(),
	summary: z.boolean().optional(),
	summary_settings: z
		.strictObject({ custom_instructions: z.string().max(3000).optional() })
		.optional(),
	action_items: z.boolean().optional(),
	action_items_settings: z
		.strictObject({ custom_instructions: z.string().max(3000).optional() })
		.optional(),
	leave_after_silence_seconds: z.int().min(10).max(3600).optional(),
	leave_detection_delay_seconds: z.int().min(0).max(3600).optional(),
	messages: inputmessages.optional(),
	video_output: inputvideooutput.optional(),
	retention_time: z.int().min(300).max(2592000).optional(),
});
const inputmeetingsettings = z.strictObject({
	action_items: z.boolean().optional(),
	action_items_settings: z
		.strictObject({ custom_instructions: z.string().optional() })
		.optional(),
	audio_recording: z.boolean().optional(),
	leave_after_silence_seconds: z.int().min(10).max(3600).optional(),
	summary: z.boolean().optional(),
	summary_settings: z
		.strictObject({ custom_instructions: z.string().optional() })
		.optional(),
	transcription: z.boolean().optional(),
	video_recording: z.boolean().optional(),
	transcription_settings: z
		.strictObject({
			expected_languages: z.array(z.string()).min(1).optional(),
			fallback_language: z.string().optional(),
			keywords: z.array(z.string().max(200)).max(200).optional(),
			use_speaker_names_as_keywords: z.boolean().optional(),
		})
		.nullable()
		.optional(),
	messages: inputmessages.optional(),
});
const inputcalendarsync = z.strictObject({
	notetaker_settings: inputnotetakersettings.optional(),
	config_id: z.string().optional(),
	autocreate: z.boolean().optional(),
	deduplication_policy: z.enum(['inherit', 'disable']).optional(),
	meeting_settings: inputmeetingsettings.optional(),
	name: z.string().optional(),
	rules: z
		.strictObject({
			event_selection: z
				.array(
					z.union([
						z.enum([
							'all',
							'external',
							'internal',
							'own_events',
							'participant_only',
						]),
						z.array(
							z.enum([
								'all',
								'external',
								'internal',
								'own_events',
								'participant_only',
							]),
						),
					]),
				)
				.optional(),
			participant_filter: z
				.strictObject({
					participants_gte: z.int().optional(),
					participants_lte: z.int().optional(),
				})
				.optional(),
		})
		.optional(),
});
const inputcalendartimezone = z.string();
const outputonjoinmessage = z.object({
	type: z.enum(['text']),
	content: z.string(),
	send_after_ms: z.number().refine(Number.isInteger),
});
const outputonparticipantjoinmessage = z.object({
	type: z.enum(['text']),
	content: z.string(),
	debounce_ms: z.number().refine(Number.isInteger),
});
const outputmessages = z
	.object({
		on_join: z.array(outputonjoinmessage).nullable().optional(),
		on_participant_join: z
			.array(outputonparticipantjoinmessage)
			.nullable()
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputvideooutput = z
	.object({
		media_type: z.enum(['image/png', 'image/jpeg', 'image/webp']).optional(),
		size: z.number().refine(Number.isInteger).optional(),
		preview_url: z.string().optional(),
		preview_url_expires_at: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputnotetakersettings = z
	.object({
		name: z.string().optional(),
		recording_type: z.enum(['audio_video', 'audio']).optional(),
		transcription: z.boolean().optional(),
		transcription_settings: z
			.object({
				expected_languages: z.array(z.string()).min(1).optional(),
				fallback_language: z.string().optional(),
				keywords: z.array(z.string()).optional(),
				use_speaker_names_as_keywords: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		summary: z.boolean().optional(),
		summary_settings: z
			.object({ custom_instructions: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		action_items: z.boolean().optional(),
		action_items_settings: z
			.object({ custom_instructions: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		leave_after_silence_seconds: z.number().refine(Number.isInteger).optional(),
		leave_detection_delay_seconds: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		messages: outputmessages.optional(),
		video_output: outputvideooutput.optional(),
		retention_time: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeetingsettings = z
	.object({
		action_items: z.boolean().optional(),
		action_items_settings: z
			.object({ custom_instructions: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		audio_recording: z.boolean().optional(),
		leave_after_silence_seconds: z.number().refine(Number.isInteger).optional(),
		summary: z.boolean().optional(),
		summary_settings: z
			.object({ custom_instructions: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		transcription: z.boolean().optional(),
		video_recording: z.boolean().optional(),
		transcription_settings: z
			.object({
				expected_languages: z.array(z.string()).min(1).optional(),
				fallback_language: z.string().optional(),
				keywords: z.array(z.string()).optional(),
				use_speaker_names_as_keywords: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.nullable()
			.optional(),
		messages: outputmessages.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcalendarsync = z
	.object({
		notetaker_settings: outputnotetakersettings.optional(),
		config_id: z.string().optional(),
		autocreate: z.boolean().optional(),
		deduplication_policy: z.enum(['inherit', 'disable']).optional(),
		meeting_settings: outputmeetingsettings.optional(),
		name: z.string().optional(),
		rules: z
			.object({
				event_selection: z
					.array(
						z.union([
							z.enum([
								'all',
								'external',
								'internal',
								'own_events',
								'participant_only',
							]),
							z.array(
								z.enum([
									'all',
									'external',
									'internal',
									'own_events',
									'participant_only',
								]),
							),
						]),
					)
					.optional(),
				participant_filter: z
					.object({
						participants_gte: z.number().refine(Number.isInteger).optional(),
						participants_lte: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcalendar = z
	.object({
		description: outputcalendardescription.optional(),
		grant_id: outputgrantid.optional(),
		hex_color: outputcalendarhexcolor.optional(),
		hex_foreground_color: outputcalendarhexforegroundcolor.optional(),
		id: outputid.optional(),
		is_owned_by_user: outputisownedbyuser.optional(),
		is_primary: z.boolean().optional(),
		location: outputcalendarlocation.optional(),
		metadata: outputmetadata.optional(),
		name: outputcalendarname.optional(),
		object: outputobject.optional(),
		owner_email: outputcalendarowneremail.optional(),
		read_only: outputcalendarreadonly.optional(),
		timezone: outputcalendartimezone.optional(),
		notetaker: outputcalendarsync.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcalendarhexcolor = z.string();
const inputcalendarhexforegroundcolor = z.string();
const inputavailabilitybuffer = z.strictObject({
	before: z.int().min(0).max(120).optional(),
	after: z.int().min(0).max(120).optional(),
});
const inputavailabilityopenhours = z.strictObject({
	days: z.array(z.int()).min(1),
	timezone: z.string().min(1),
	start: z.string().min(1),
	end: z.string().min(1),
	exdates: z.array(z.string()).optional(),
});
const inputavailabilityrules = z.strictObject({
	availability_method: z
		.enum(['collective', 'max-fairness', 'max-availability'])
		.optional(),
	buffer: inputavailabilitybuffer.optional(),
	default_open_hours: z.array(inputavailabilityopenhours).optional(),
	round_robin_group_id: z.string().optional(),
	tentative_as_busy: z.boolean().optional(),
});
const inputavailabilityspecifictimeavailability = z.strictObject({
	date: z.string(),
	end: z.string(),
	start: z.string(),
	timezone: z.string(),
});
const inputfreebusyrequest = z.strictObject({
	start_time: z.int(),
	end_time: z.int(),
	emails: z.array(z.string()),
	tentative_as_busy: z.boolean().optional(),
});
const outputeventcalendarid = z.string().nullable();
const outputeventconferencingresponse = z
	.object({
		provider: z
			.enum([
				'Google Meet',
				'GoToMeeting',
				'Microsoft Teams',
				'Teams for Business',
				'Skype for Business',
				'Skype for Consumer',
				'WebEx',
				'Zoom Meeting',
				'unknown',
			])
			.optional(),
		details: z
			.object({
				url: z.string().optional(),
				meeting_code: z.string().optional(),
				pin: z.string().optional(),
				phone: z.array(z.string()).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		autocreate: z.record(z.string(), z.json()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputeventcreatedat = z.number().refine(Number.isInteger).nullable();
const outputeventhtmllink = z.string();
const outputeventicaluid = z.string().nullable();
const outputeventid = z.string();
const outputeventisowner = z.boolean();
const outputorganizer = z
	.object({ name: z.string().optional(), email: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputeventparticipants = z
	.array(
		z
			.object({
				comment: z.string().optional(),
				email: z.string().optional(),
				name: z.string().optional(),
				phone_number: z.string().optional(),
				status: z.enum(['yes', 'no', 'maybe', 'noreply']).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
	)
	.min(1);
const outputeventresources = z.object({
	email: z.string(),
	name: z.string().optional(),
});
const outputeventreadonly = z.boolean();
const outputeventreminders = z
	.object({
		use_default: z.boolean().nullable().optional(),
		overrides: z
			.array(
				z
					.object({
						reminder_minutes: z.number().refine(Number.isInteger).optional(),
						reminder_method: z
							.enum(['popup', 'email', 'display', 'sound'])
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.nullable()
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputeventrecurrence = z.array(z.string());
const outputeventstatus = z.enum(['confirmed', 'cancelled', 'maybe']);
const outputeventupdatedat = z.number().refine(Number.isInteger).nullable();
const outputeventvisibility = z
	.enum(['default', 'private', 'public'])
	.nullable();
const outputeventwhenresponse = z
	.union([
		z
			.object({
				start_time: z.number().refine(Number.isInteger).optional(),
				end_time: z.number().refine(Number.isInteger).optional(),
				start_timezone: z.string().nullable().optional(),
				end_timezone: z.string().nullable().optional(),
				object: z.enum(['timespan']).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		z
			.object({
				date: z.string().optional(),
				object: z.enum(['date']).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		z
			.object({
				start_date: z.string().optional(),
				end_date: z.string().optional(),
				object: z.enum(['datespan']).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
	])
	.nullable();
const outputeventsync = z
	.object({
		id: z.string().optional(),
		meeting_settings: outputmeetingsettings.optional(),
		name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputeventcommon = z
	.object({
		busy: z.boolean().optional(),
		calendar_id: outputeventcalendarid.optional(),
		conferencing: outputeventconferencingresponse.optional(),
		created_at: outputeventcreatedat.optional(),
		creator: z
			.object({ name: z.string().optional(), email: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		description: z.string().nullable().optional(),
		text_description: z.string().nullable().optional(),
		hide_participants: z.boolean().optional(),
		grant_id: outputgrantid.optional(),
		html_link: outputeventhtmllink.optional(),
		ical_uid: outputeventicaluid.optional(),
		id: outputeventid.optional(),
		is_owner: outputeventisowner.optional(),
		location: z.string().nullable().optional(),
		master_event_id: z.string().nullable().optional(),
		metadata: outputmetadata.optional(),
		object: outputobject.optional(),
		organizer: outputorganizer.optional(),
		participants: outputeventparticipants.optional(),
		resources: z.array(outputeventresources).optional(),
		read_only: outputeventreadonly.optional(),
		reminders: outputeventreminders.optional(),
		recurrence: outputeventrecurrence.optional(),
		sequence: z.number().refine(Number.isInteger).optional(),
		status: outputeventstatus.optional(),
		title: z.string().optional(),
		updated_at: outputeventupdatedat.optional(),
		visibility: outputeventvisibility.optional(),
		when: outputeventwhenresponse.optional(),
		original_start_time: z.number().refine(Number.isInteger).optional(),
		notetaker: outputeventsync.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputeventbusy = z.boolean().nullable();
const inputeventcapacity = z.int();
const inputeventconferencingrequest = z.union([
	z.strictObject({
		provider: z.enum([
			'Google Meet',
			'Zoom Meeting',
			'Microsoft Teams',
			'Teams for Business',
		]),
		autocreate: z.strictObject({
			conf_grant_id: z.string().optional(),
			conf_settings: z.record(z.string(), z.json()).optional(),
		}),
	}),
	z.strictObject({
		provider: z.enum(['Google Meet']).optional(),
		details: z.strictObject({
			url: z.string(),
			phone: z.array(z.string()).optional(),
			pin: z.string().optional(),
		}),
	}),
	z.strictObject({
		provider: z.enum(['Zoom Meeting']).optional(),
		details: z.strictObject({
			url: z.string(),
			meeting_code: z.string().nullable().optional(),
			password: z.string().nullable().optional(),
		}),
	}),
	z.strictObject({
		provider: z.enum(['Microsoft Teams']).optional(),
		details: z.strictObject({ url: z.string() }),
	}),
	z.strictObject({
		provider: z.enum(['Teams for Business']).optional(),
		details: z.strictObject({ url: z.string() }),
	}),
	z.strictObject({
		provider: z.enum(['Skype for Consumer']).optional(),
		details: z.strictObject({ url: z.string() }),
	}),
	z.strictObject({
		provider: z.enum(['Skype for Business']).optional(),
		details: z.strictObject({ url: z.string() }),
	}),
	z.strictObject({
		provider: z.enum(['WebEx']).optional(),
		details: z.strictObject({
			url: z.string(),
			password: z.string().optional(),
			pin: z.string().optional(),
			phone: z.array(z.string()).optional(),
		}),
	}),
	z.strictObject({
		provider: z.enum(['GoToMeeting']).optional(),
		details: z.strictObject({
			url: z.string(),
			meeting_code: z.string().optional(),
			password: z.string().optional(),
			phone: z.array(z.string()).optional(),
		}),
	}),
	z.record(z.string(), z.json()),
]);
const inputeventdescription = z.string();
const inputeventhideparticipants = z.boolean();
const inputeventlocation = z.string();
const inputeventsync = z.strictObject({
	meeting_settings: inputmeetingsettings.optional(),
	name: z.string().optional(),
});
const inputeventparticipantscreateupdate = z.strictObject({
	comment: z.string().optional(),
	email: z.string(),
	name: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputeventresources = z.strictObject({
	email: z.string(),
	name: z.string().optional(),
});
const inputeventrecurrence = z.array(z.string());
const inputeventreminderscreate = z.strictObject({
	use_default: z.boolean().optional(),
	overrides: z
		.array(
			z.strictObject({
				reminder_minutes: z.int().optional(),
				reminder_method: z
					.enum(['popup', 'email', 'display', 'sound'])
					.optional(),
			}),
		)
		.optional(),
});
const inputeventtitle = z.string();
const inputeventvisibility = z
	.enum(['default', 'private', 'public'])
	.nullable();
const inputeventtime = z.strictObject({
	time: z.int().optional(),
	timezone: z.string().optional(),
});
const inputeventtimespan = z.strictObject({
	start_time: z.int().optional(),
	end_time: z.int().optional(),
	start_timezone: z.string().min(1).nullable().optional(),
	end_timezone: z.string().min(1).nullable().optional(),
});
const inputeventdate = z.strictObject({ date: z.string().optional() });
const inputeventdatespan = z.strictObject({
	start_date: z.string().min(1).optional(),
	end_date: z.string().optional(),
});
const inputeventwhen = z.union([
	inputeventtime,
	inputeventtimespan,
	inputeventdate,
	inputeventdatespan,
]);
const inputeventcreate = z.strictObject({
	busy: inputeventbusy.optional(),
	capacity: inputeventcapacity.optional(),
	conferencing: inputeventconferencingrequest.optional(),
	description: inputeventdescription.optional(),
	hide_participants: inputeventhideparticipants.optional(),
	location: inputeventlocation.optional(),
	metadata: inputmetadata.optional(),
	notetaker: inputeventsync.optional(),
	participants: z.array(inputeventparticipantscreateupdate).optional(),
	resources: z.array(inputeventresources).optional(),
	recurrence: inputeventrecurrence.optional(),
	reminders: inputeventreminderscreate.optional(),
	title: inputeventtitle.optional(),
	visibility: inputeventvisibility.optional(),
	when: inputeventwhen,
});
const inputeventbatchrequest = z.strictObject({
	operations: z
		.array(
			z.strictObject({
				method: z.enum(['create', 'update', 'delete']),
				event_id: z.string().optional(),
				body: z.record(z.string(), z.json()).optional(),
			}),
		)
		.min(1)
		.max(50),
});
const outputeventbatchresult = z.object({
	status: z.number().refine(Number.isInteger),
	data: z
		.object({
			busy: z.boolean().optional(),
			calendar_id: outputeventcalendarid.optional(),
			conferencing: outputeventconferencingresponse.optional(),
			created_at: outputeventcreatedat.optional(),
			creator: z
				.object({ name: z.string().optional(), email: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			description: z.string().nullable().optional(),
			text_description: z.string().nullable().optional(),
			hide_participants: z.boolean().optional(),
			grant_id: outputgrantid.optional(),
			html_link: outputeventhtmllink.optional(),
			ical_uid: outputeventicaluid.optional(),
			id: outputeventid.optional(),
			is_owner: outputeventisowner.optional(),
			location: z.string().nullable().optional(),
			master_event_id: z.string().nullable().optional(),
			metadata: outputmetadata.optional(),
			object: outputobject.optional(),
			organizer: outputorganizer.optional(),
			participants: outputeventparticipants.optional(),
			resources: z.array(outputeventresources).optional(),
			read_only: outputeventreadonly.optional(),
			reminders: outputeventreminders.optional(),
			recurrence: outputeventrecurrence.optional(),
			sequence: z.number().refine(Number.isInteger).optional(),
			status: outputeventstatus.optional(),
			title: z.string().optional(),
			updated_at: outputeventupdatedat.optional(),
			visibility: outputeventvisibility.optional(),
			when: outputeventwhenresponse.optional(),
			original_start_time: z.number().refine(Number.isInteger).optional(),
			notetaker: outputeventsync.optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.optional(),
	error: z
		.object({
			type: z.string().optional(),
			message: z.string().optional(),
			provider_error: z.record(z.string(), z.json()).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.optional(),
	retry_after: z.number().optional(),
	provider_event_created: z.boolean().optional(),
});
const inputeventreminders = z.strictObject({
	use_default: z.boolean().nullable().optional(),
	overrides: z
		.array(
			z.strictObject({
				reminder_minutes: z.int().optional(),
				reminder_method: z
					.enum(['popup', 'email', 'display', 'sound'])
					.optional(),
			}),
		)
		.nullable()
		.optional(),
});
const inputeventupdate = z.strictObject({
	busy: z.boolean().optional(),
	capacity: z.int().optional(),
	conferencing: inputeventconferencingrequest.optional(),
	description: z.string().optional(),
	hide_participants: z.boolean().optional(),
	location: z.string().optional(),
	metadata: inputmetadata.optional(),
	participants: z.array(inputeventparticipantscreateupdate).optional(),
	resources: z.array(inputeventresources).optional(),
	recurrence: inputeventrecurrence.optional(),
	reminders: inputeventreminders.optional(),
	title: z.string().optional(),
	visibility: z.enum(['public', 'private']).optional(),
	when: inputeventwhen.optional(),
	notetaker: inputeventsync.optional(),
});
const inputeventsendrsvp = z.strictObject({
	status: z.enum(['yes', 'no', 'maybe']).optional(),
});
const outputresourcebuilding = z.string();
const outputresourcecapacity = z.number().refine(Number.isInteger);
const outputresourceemail = z.string();
const outputresourcefloorname = z.string();
const outputresourcefloornumber = z.number().refine(Number.isInteger);
const outputresourcefloorsection = z.string();
const outputresourcename = z.string();
const outputresource = z.object({
	building: outputresourcebuilding.optional(),
	capacity: outputresourcecapacity,
	email: outputresourceemail,
	floor_name: outputresourcefloorname.optional(),
	floor_number: outputresourcefloornumber.optional(),
	floor_section: outputresourcefloorsection.optional(),
	name: outputresourcename.optional(),
	object: z.string(),
});
const inputcontactbirthday = z.string();
const inputcontactcompanyname = z.string();
const inputcontactemail = z.strictObject({
	email: z.string().max(255),
	type: z.string().optional(),
});
const inputcontactgivenname = z.string();
const inputid = z.string().min(1);
const inputcontactgroupid = z.strictObject({ id: inputid });
const inputcontactimaddress = z.strictObject({
	im_address: z.string().max(255),
	type: z.string().optional(),
});
const inputcontactjobtitle = z.string();
const inputcontactmanagername = z.string();
const inputcontactmiddlename = z.string();
const inputcontactnickname = z.string();
const inputcontactnotes = z.string();
const inputcontactofficelocation = z.string();
const inputcontactphonenumber = z.strictObject({
	number: z.string(),
	type: z.enum(['work', 'home', 'mobile', 'other']).optional(),
});
const inputcontactphysicaladdress = z.strictObject({
	city: z.string().optional(),
	country: z.string().optional(),
	postal_code: z.string().optional(),
	state: z.string().optional(),
	street_address: z.string().optional(),
	type: z.enum(['work', 'home', 'other']),
});
const inputcontactsuffix = z.string();
const inputcontactsurname = z.string();
const inputcontactwebpage = z.strictObject({
	url: z.string(),
	type: z.enum(['work', 'home', 'other']).optional(),
});
const outputcontactbirthday = z.string();
const outputcontactcompanyname = z.string();
const outputcontactemail = z.object({
	email: z.string(),
	type: z.string().optional(),
});
const outputcontactgivenname = z.string();
const outputcontactgroupid = z.object({ id: outputid });
const outputcontactimaddress = z.object({
	im_address: z.string(),
	type: z.string().optional(),
});
const outputcontactjobtitle = z.string();
const outputcontactmanagername = z.string();
const outputcontactmiddlename = z.string();
const outputcontactnickname = z.string();
const outputcontactnotes = z.string();
const outputcontactofficelocation = z.string();
const outputcontactphonenumber = z.object({
	number: z.string(),
	type: z.enum(['work', 'home', 'mobile', 'other']).optional(),
});
const outputcontactphysicaladdress = z.object({
	city: z.string().optional(),
	country: z.string().optional(),
	postal_code: z.string().optional(),
	state: z.string().optional(),
	street_address: z.string().optional(),
	type: z.enum(['work', 'home', 'other']),
});
const outputcontactpictureurl = z.string();
const outputcontactsource = z.enum(['address_book', 'domain', 'inbox']);
const outputcontactsuffix = z.string();
const outputcontactsurname = z.string();
const outputcontactwebpage = z.object({
	url: z.string(),
	type: z.enum(['work', 'home', 'other']).optional(),
});
const outputcontact = z
	.object({
		birthday: outputcontactbirthday.optional(),
		company_name: outputcontactcompanyname.optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		emails: z.array(outputcontactemail).nullable().optional(),
		given_name: outputcontactgivenname.optional(),
		grant_id: outputgrantid.optional(),
		groups: z.array(outputcontactgroupid).nullable().optional(),
		id: outputid.optional(),
		im_addresses: z.array(outputcontactimaddress).nullable().optional(),
		job_title: outputcontactjobtitle.optional(),
		manager_name: outputcontactmanagername.optional(),
		metadata: outputmetadata.optional(),
		middle_name: outputcontactmiddlename.optional(),
		nickname: outputcontactnickname.optional(),
		notes: outputcontactnotes.optional(),
		object: z.string().optional(),
		office_location: outputcontactofficelocation.optional(),
		phone_numbers: z.array(outputcontactphonenumber).nullable().optional(),
		physical_addresses: z
			.array(outputcontactphysicaladdress)
			.nullable()
			.optional(),
		picture_url: outputcontactpictureurl.optional(),
		source: outputcontactsource.optional(),
		suffix: outputcontactsuffix.optional(),
		surname: outputcontactsurname.optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
		web_pages: z.array(outputcontactwebpage).nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcontactpicture = z.string();
const outputcontactwithpicture = z
	.object({
		birthday: outputcontactbirthday.optional(),
		company_name: outputcontactcompanyname.optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		emails: z.array(outputcontactemail).nullable().optional(),
		given_name: outputcontactgivenname.optional(),
		grant_id: outputgrantid.optional(),
		groups: z.array(outputcontactgroupid).nullable().optional(),
		id: outputid.optional(),
		im_addresses: z.array(outputcontactimaddress).nullable().optional(),
		job_title: outputcontactjobtitle.optional(),
		manager_name: outputcontactmanagername.optional(),
		metadata: outputmetadata.optional(),
		middle_name: outputcontactmiddlename.optional(),
		nickname: outputcontactnickname.optional(),
		notes: outputcontactnotes.optional(),
		object: z.string().optional(),
		office_location: outputcontactofficelocation.optional(),
		phone_numbers: z.array(outputcontactphonenumber).nullable().optional(),
		physical_addresses: z
			.array(outputcontactphysicaladdress)
			.nullable()
			.optional(),
		picture_url: outputcontactpictureurl.optional(),
		source: outputcontactsource.optional(),
		suffix: outputcontactsuffix.optional(),
		surname: outputcontactsurname.optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
		web_pages: z.array(outputcontactwebpage).nullable().optional(),
		picture: outputcontactpicture.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcontactgroup = z
	.object({
		grant_id: outputgrantid.optional(),
		group_type: z.enum(['system', 'user', 'other']).optional(),
		id: outputid.optional(),
		name: z.string().optional(),
		object: z.string().optional(),
		path: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputconfigresolution = z
	.object({
		fields: z
			.record(
				z.string(),
				z
					.object({
						source: z.string().optional(),
						normalization: z
							.object({
								configured_value: z.json().optional(),
								normalized_value: z.json().optional(),
								dependency: z
									.object({
										field: z.string().optional(),
										source: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		layers: z
			.array(
				z
					.object({
						config_id: z.string().optional(),
						scope: z.string().optional(),
						notetaker_settings: z.record(z.string(), z.json()).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputnotetaker = z
	.object({
		grant_id: z.string().optional(),
		id: z.string().optional(),
		join_time: z.number().refine(Number.isInteger).optional(),
		meeting_link: z.string().optional(),
		meeting_provider: z
			.enum(['Google Meet', 'Zoom Meeting', 'Microsoft Teams'])
			.optional(),
		calendar_id: z.string().optional(),
		event_id: z.string().optional(),
		master_event_id: z.string().optional(),
		notetaker_settings: outputnotetakersettings.optional(),
		meeting_settings: outputmeetingsettings.optional(),
		name: z.string().optional(),
		state: z
			.enum([
				'scheduled',
				'connecting',
				'waiting_for_entry',
				'attending',
				'disconnected',
				'worker_finished',
				'media_processing',
				'media_available',
				'no_media',
				'media_error',
				'media_deleted',
				'failed_entry',
			])
			.optional(),
		meeting_state: z
			.enum([
				'dispatched',
				'waiting_for_entry',
				'recording_active',
				'meeting_ended',
				'kicked',
				'no_activity',
				'no_participants',
				'api_request',
				'webinar_not_supported',
				'cancelled',
				'error',
				'internal_error',
				'bad_meeting_code',
				'bad_meeting_link',
				'invalid_token',
				'meeting_passcode_required',
				'meeting_email_required',
				'meeting_registration_required',
				'host_sign_in_required',
				'host_meeting_in_progress',
				'entry_denied',
				'no_response',
				'meeting_capacity_reached',
				'meeting_in_past',
			])
			.optional(),
		source: z.string().optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		config_resolution: outputconfigresolution.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputnotetakers = z.strictObject({
	join_time: z.int().optional(),
	meeting_link: z.string(),
	config_id: z.string().optional(),
	notetaker_settings: inputnotetakersettings.optional(),
	meeting_settings: inputmeetingsettings.optional(),
	name: z.string().optional(),
});
const outputnotetakerhistoryevent = z
	.object({
		created_at: z.number().refine(Number.isInteger).optional(),
		event_type: z
			.enum([
				'notetaker.created',
				'notetaker.updated',
				'notetaker.meeting_state',
				'notetaker.media',
				'notetaker.deleted',
			])
			.optional(),
		data: z
			.object({
				grant_id: z.string().optional(),
				id: z.string().optional(),
				join_time: z.number().refine(Number.isInteger).optional(),
				meeting_link: z.string().optional(),
				meeting_provider: z
					.enum(['Google Meet', 'Zoom Meeting', 'Microsoft Teams'])
					.optional(),
				meeting_settings: outputmeetingsettings.optional(),
				object: z.string().optional(),
				state: z
					.enum([
						'scheduled',
						'connecting',
						'waiting_for_entry',
						'attending',
						'disconnected',
						'worker_finished',
						'processing',
						'available',
						'none',
						'media_error',
						'media_deleted',
						'failed_entry',
					])
					.optional(),
				status: z.string().optional(),
				meeting_state: z
					.enum([
						'dispatched',
						'waiting_for_entry',
						'recording_active',
						'meeting_ended',
						'kicked',
						'no_activity',
						'no_participants',
						'api_request',
						'webinar_not_supported',
						'cancelled',
						'error',
						'internal_error',
						'bad_meeting_code',
						'bad_meeting_link',
						'invalid_token',
						'meeting_passcode_required',
						'meeting_email_required',
						'meeting_registration_required',
						'host_sign_in_required',
						'host_meeting_in_progress',
						'entry_denied',
						'no_response',
						'meeting_capacity_reached',
						'meeting_in_past',
					])
					.optional(),
				media: z
					.object({
						recording: z.string().optional(),
						recording_duration: z.string().optional(),
						transcript: z.string().optional(),
						thumbnail: z.string().optional(),
						summary: z.string().optional(),
						action_items: z.string().optional(),
						retained_until: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				event: z
					.object({
						event_id: z.string().optional(),
						ical_uid: z.string().optional(),
						master_event_id: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputnotetakermedia = z
	.object({
		action_items: z
			.object({
				created_at: z.number().optional(),
				expires_at: z.number().optional(),
				name: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				ttl: z.number().optional(),
				type: z.string().optional(),
				url: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		recording: z
			.object({
				created_at: z.number().optional(),
				duration: z.number().refine(Number.isInteger).optional(),
				expires_at: z.number().optional(),
				name: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				ttl: z.number().optional(),
				type: z.string().optional(),
				url: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		summary: z
			.object({
				created_at: z.number().optional(),
				expires_at: z.number().optional(),
				name: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				ttl: z.number().optional(),
				type: z.string().optional(),
				url: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		thumbnail: z
			.object({
				created_at: z.number().optional(),
				expires_at: z.number().optional(),
				name: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				ttl: z.number().optional(),
				type: z.string().optional(),
				url: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		transcript: z
			.object({
				created_at: z.number().optional(),
				expires_at: z.number().optional(),
				name: z.string().optional(),
				size: z.number().refine(Number.isInteger).optional(),
				ttl: z.number().optional(),
				type: z.string().optional(),
				url: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputstandalonenotetaker = z
	.object({
		id: z.string().optional(),
		join_time: z.number().refine(Number.isInteger).optional(),
		meeting_link: z.string().optional(),
		meeting_provider: z
			.enum(['Google Meet', 'Zoom Meeting', 'Microsoft Teams'])
			.optional(),
		notetaker_settings: outputnotetakersettings.optional(),
		meeting_settings: outputmeetingsettings.optional(),
		name: z.string().optional(),
		state: z
			.enum([
				'scheduled',
				'connecting',
				'waiting_for_entry',
				'attending',
				'disconnected',
				'worker_finished',
				'media_processing',
				'media_available',
				'no_media',
				'media_error',
				'media_deleted',
				'failed_entry',
			])
			.optional(),
		meeting_state: z
			.enum([
				'dispatched',
				'waiting_for_entry',
				'recording_active',
				'meeting_ended',
				'kicked',
				'no_activity',
				'no_participants',
				'api_request',
				'webinar_not_supported',
				'cancelled',
				'error',
				'internal_error',
				'bad_meeting_code',
				'bad_meeting_link',
				'invalid_token',
				'meeting_passcode_required',
				'meeting_email_required',
				'meeting_registration_required',
				'host_sign_in_required',
				'host_meeting_in_progress',
				'entry_denied',
				'no_response',
				'meeting_capacity_reached',
				'meeting_in_past',
			])
			.optional(),
		source: z.string().optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		config_resolution: outputconfigresolution.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputstandalonenotetakerhistoryevent = z
	.object({
		created_at: z.number().refine(Number.isInteger).optional(),
		event_type: z
			.enum([
				'notetaker.created',
				'notetaker.updated',
				'notetaker.meeting_state',
				'notetaker.media',
				'notetaker.deleted',
			])
			.optional(),
		data: z
			.object({
				id: z.string().optional(),
				join_time: z.number().refine(Number.isInteger).optional(),
				meeting_link: z.string().optional(),
				meeting_provider: z
					.enum(['Google Meet', 'Zoom Meeting', 'Microsoft Teams'])
					.optional(),
				meeting_settings: outputmeetingsettings.optional(),
				object: z.string().optional(),
				state: z
					.enum([
						'scheduled',
						'connecting',
						'waiting_for_entry',
						'attending',
						'disconnected',
						'worker_finished',
						'processing',
						'available',
						'none',
						'media_error',
						'media_deleted',
						'failed_entry',
					])
					.optional(),
				status: z.string().optional(),
				meeting_state: z
					.enum([
						'dispatched',
						'waiting_for_entry',
						'recording_active',
						'meeting_ended',
						'kicked',
						'no_activity',
						'no_participants',
						'api_request',
						'webinar_not_supported',
						'cancelled',
						'error',
						'internal_error',
						'bad_meeting_code',
						'bad_meeting_link',
						'invalid_token',
						'meeting_passcode_required',
						'meeting_email_required',
						'meeting_registration_required',
						'host_sign_in_required',
						'host_meeting_in_progress',
						'entry_denied',
						'no_response',
						'meeting_capacity_reached',
						'meeting_in_past',
					])
					.optional(),
				media: z
					.object({
						recording: z.string().optional(),
						recording_duration: z.string().optional(),
						transcript: z.string().optional(),
						thumbnail: z.string().optional(),
						summary: z.string().optional(),
						action_items: z.string().optional(),
						retained_until: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				event: z
					.object({
						event_id: z.string().optional(),
						ical_uid: z.string().optional(),
						master_event_id: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputconfiguration = z
	.object({
		config_id: z.string().optional(),
		application_id: z.string().optional(),
		scope: z
			.enum(['application', 'workspace', 'grant', 'custom_key'])
			.optional(),
		display_name: z.string().optional(),
		notetaker_settings: outputnotetakersettings.optional(),
		deduplication_policy: z
			.enum(['active', 'inactive', 'inherit', 'disable'])
			.optional(),
		dispatch_disabled_until: z.string().nullable().optional(),
		version: z.number().refine(Number.isInteger).optional(),
		created_at: z.number().refine(Number.isInteger).optional(),
		updated_at: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtemplate = z.object({
	app_id: z.string().nullable().optional(),
	body: z.string(),
	created_at: z.number().refine(Number.isInteger),
	engine: z.enum(['handlebars', 'mustache']),
	grant_id: z.string().nullable().optional(),
	id: z.string(),
	name: z.string(),
	object: z.string(),
	subject: z.string(),
	updated_at: z.number().refine(Number.isInteger),
});
const outputworkflow = z.object({
	app_id: z.string().nullable().optional(),
	date_created: z.number().refine(Number.isInteger),
	delay: z.number().refine(Number.isInteger),
	grant_id: z.string().nullable().optional(),
	id: z.string(),
	is_enabled: z.boolean(),
	name: z.string(),
	template_id: z.string(),
	trigger_event: z.enum([
		'booking.cancelled',
		'booking.created',
		'booking.pending',
		'booking.reminder',
		'booking.rescheduled',
		'calendar.created',
		'calendar.deleted',
		'calendar.updated',
		'contact.deleted',
		'contact.updated',
		'event.created',
		'event.deleted',
		'event.updated',
		'folder.created',
		'folder.deleted',
		'folder.updated',
		'grant.created',
		'grant.deleted',
		'grant.expired',
		'grant.imap_sync_completed',
		'grant.updated',
		'message.bounce_detected',
		'message.link_clicked',
		'message.opened',
		'message.send_failed',
		'message.send_success',
		'notetaker.created',
		'notetaker.deleted',
		'notetaker.media',
		'notetaker.meeting_state',
		'notetaker.speaker.revision',
		'notetaker.transcript.final',
		'notetaker.updated',
		'thread.replied',
	]),
	from: z
		.object({
			email: z.string().nullable().optional(),
			name: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable()
		.optional(),
});
const inputconfigurationappearance = z.strictObject({
	'your-key': z.string().max(550).optional(),
});
const inputconfigurationavailabilityopenhours = z.strictObject({
	days: z.array(z.int()).optional(),
	start: z.string().min(1).optional(),
	end: z.string().min(1).optional(),
	timezone: z.string().min(1).optional(),
	exdates: z.array(z.string()).optional(),
});
const inputconfigurationavailabilityrules = z.strictObject({
	availability_method: z
		.enum(['collective', 'max-fairness', 'max-availability'])
		.optional(),
	buffer: inputavailabilitybuffer.optional(),
	default_open_hours: z
		.array(inputconfigurationavailabilityopenhours)
		.optional(),
	default_specific_time_availability: z
		.array(
			z.strictObject({
				date: z.string(),
				start: z.string(),
				end: z.string(),
				timezone: z.string().optional(),
			}),
		)
		.optional(),
	only_specific_time_availability: z.boolean().optional(),
});
const inputconfigurationavailability = z.strictObject({
	duration_minutes: z.int(),
	interval_minutes: z.int().optional(),
	round_to: z.int().optional(),
	availability_rules: inputconfigurationavailabilityrules.optional(),
});
const inputconfigurationeventbooking = z.strictObject({
	booking_type: z.enum(['booking', 'organizer-confirmation']).optional(),
	conferencing: inputeventconferencingrequest.optional(),
	description: z.string().optional(),
	disable_emails: z.boolean().nullable().optional(),
	hide_participants: z.boolean().nullable().optional(),
	location: z.string().optional(),
	notify_participants: z.boolean().nullable().optional(),
	reminders: z
		.array(
			z.strictObject({
				email_subject: z.string().optional(),
				minutes_before_event: z.int().min(5),
				recipient: z.enum(['all', 'host', 'guest']).optional(),
				type: z.enum(['email', 'webhook']),
			}),
		)
		.optional(),
	timezone: z.string().min(1).optional(),
	title: z.string(),
});
const inputconfigurationparticipantsavailability = z.strictObject({
	calendar_ids: z.array(z.string()),
	open_hours: z.array(inputconfigurationavailabilityopenhours).optional(),
});
const inputconfigurationparticipantsbooking = z.strictObject({
	calendar_id: z.string(),
});
const inputconfigurationparticipantsspecifictimeavailability = z.array(
	z.strictObject({
		date: z.string(),
		start: z.string(),
		end: z.string(),
		timezone: z.string().optional(),
	}),
);
const inputconfigurationparticipants = z.strictObject({
	availability: inputconfigurationparticipantsavailability,
	booking: inputconfigurationparticipantsbooking,
	email: z.string(),
	grant_id: z.string().optional(),
	is_organizer: z.boolean().optional(),
	name: z.string().optional(),
	specific_time_availability:
		inputconfigurationparticipantsspecifictimeavailability.optional(),
	only_specific_time_availability: z.boolean().optional(),
	timezone: z.string().optional(),
});
const inputconfigurationscheduleradditionalfields = z.strictObject({
	label: z.string(),
	type: z.enum([
		'text',
		'multi_line_text',
		'email',
		'phone_number',
		'dropdown',
		'date',
		'checkbox',
		'radio_button',
		'metadata',
	]),
	required: z.boolean(),
	default: z.string().optional(),
	pattern: z.string().optional(),
	order: z.int().optional(),
	options: z.array(z.string()).optional(),
});
const inputconfigurationscheduleremailtemplatebookingconfirmed = z.strictObject(
	{ title: z.string().optional(), body: z.string().optional() },
);
const inputconfigurationscheduleremailtemplate = z.strictObject({
	booking_confirmed:
		inputconfigurationscheduleremailtemplatebookingconfirmed.optional(),
	logo: z.string().optional(),
	show_nylas_branding: z.boolean().optional(),
});
const inputconfigurationscheduler = z.strictObject({
	additional_fields: z
		.record(z.string(), inputconfigurationscheduleradditionalfields)
		.optional(),
	available_days_in_future: z.int().optional(),
	min_booking_notice: z.int().nullable().optional(),
	min_cancellation_notice: z.int().optional(),
	cancellation_policy: z.string().optional(),
	rescheduling_url: z.string().optional(),
	cancellation_url: z.string().optional(),
	organizer_confirmation_url: z.string().optional(),
	confirmation_redirect_url: z.string().optional(),
	hide_rescheduling_options: z.boolean().optional(),
	hide_cancellation_options: z.boolean().optional(),
	hide_additional_guests: z.boolean().optional(),
	notetaker_settings: z
		.strictObject({
			enabled: z.boolean().optional(),
			show_ui_consent_message: z.boolean().optional(),
			notetaker_name: z.string().optional(),
			meeting_settings: inputmeetingsettings.optional(),
		})
		.optional(),
	email_template: inputconfigurationscheduleremailtemplate.optional(),
});
const inputconfiguration2 = z.strictObject({
	appearance: z.union([inputconfigurationappearance, z.null()]).optional(),
	availability: inputconfigurationavailability,
	event_booking: inputconfigurationeventbooking,
	name: z.string().optional(),
	participants: z.array(inputconfigurationparticipants),
	requires_session_auth: z.boolean().nullable().optional(),
	scheduler: inputconfigurationscheduler.optional(),
	slug: z.string().nullable().optional(),
});
const inputgroupconfiguration = z.strictObject({
	appearance: inputconfigurationappearance.optional(),
	group_booking: z.strictObject({
		booking_type: z.string().optional(),
		calendar_id: z.string(),
		default_capacity: z.int().min(1).max(500).optional(),
		disable_emails: z.boolean().nullable().optional(),
		reminders: z
			.array(
				z.strictObject({
					email_subject: z.string().optional(),
					minutes_before_event: z.int().min(1),
					recipient: z.enum(['host', 'guest']).optional(),
					type: z.enum(['email', 'webhook']),
				}),
			)
			.optional(),
	}),
	name: z.string(),
	requires_session_auth: z.boolean().nullable().optional(),
	scheduler: inputconfigurationscheduler.optional(),
	slug: z.string().nullable().optional(),
	type: z.string(),
});
const outputeventconferencingrequest = z.union([
	z.object({
		provider: z.enum([
			'Google Meet',
			'Zoom Meeting',
			'Microsoft Teams',
			'Teams for Business',
		]),
		autocreate: z
			.object({
				conf_grant_id: z.string().optional(),
				conf_settings: z.record(z.string(), z.json()).optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
	}),
	z.object({
		provider: z.enum(['Google Meet']).optional(),
		details: z.object({
			url: z.string(),
			phone: z.array(z.string()).optional(),
			pin: z.string().optional(),
		}),
	}),
	z.object({
		provider: z.enum(['Zoom Meeting']).optional(),
		details: z.object({
			url: z.string(),
			meeting_code: z.string().nullable().optional(),
		}),
	}),
	z.object({
		provider: z.enum(['Microsoft Teams']).optional(),
		details: z.object({ url: z.string() }),
	}),
	z.object({
		provider: z.enum(['Teams for Business']).optional(),
		details: z.object({ url: z.string() }),
	}),
	z.object({
		provider: z.enum(['Skype for Consumer']).optional(),
		details: z.object({ url: z.string() }),
	}),
	z.object({
		provider: z.enum(['Skype for Business']).optional(),
		details: z.object({ url: z.string() }),
	}),
	z.object({
		provider: z.enum(['WebEx']).optional(),
		details: z.object({
			url: z.string(),
			pin: z.string().optional(),
			phone: z.array(z.string()).optional(),
		}),
	}),
	z.object({
		provider: z.enum(['GoToMeeting']).optional(),
		details: z.object({
			url: z.string(),
			meeting_code: z.string().optional(),
			phone: z.array(z.string()).optional(),
		}),
	}),
	z.record(z.string(), z.json()),
]);
const outputdescription = z.string();
const outputpropertiesgrantid = z.string();
const outputcancellationpolicy = z.string();
const outputreschedulingurl = z.string();
const outputcancellationurl = z.string();
const outputorganizerconfirmationurl = z.string();
const outputconfirmationredirecturl = z.string();
const outputhidereschedulingoptions = z.boolean();
const outputhidecancellationoptions = z.boolean();
const outputhideadditionalguests = z.boolean();
const outputpropertiesnotetakersettings = z
	.object({
		enabled: z.boolean().optional(),
		show_ui_consent_message: z.boolean().optional(),
		notetaker_name: z.string().optional(),
		meeting_settings: outputmeetingsettings.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputappearance = z.union([inputconfigurationappearance, z.null()]);
const inputname = z.string();
const inputparticipants = z.array(inputconfigurationparticipants);
const inputrequiressessionauth = z.boolean().nullable();
const inputslug = z.string().nullable();
const inputconfigurationupdate = z.strictObject({
	appearance: inputappearance.optional(),
	availability: inputconfigurationavailability.optional(),
	event_booking: inputconfigurationeventbooking.optional(),
	name: inputname.optional(),
	participants: inputparticipants.optional(),
	requires_session_auth: inputrequiressessionauth.optional(),
	scheduler: inputconfigurationscheduler.optional(),
	slug: inputslug.optional(),
});
const inputgroupbooking = z.strictObject({
	booking_type: z.string().optional(),
	calendar_id: z.string(),
	default_capacity: z.int().min(1).max(500).optional(),
	disable_emails: z.boolean().nullable().optional(),
	reminders: z
		.array(
			z.strictObject({
				email_subject: z.string().optional(),
				minutes_before_event: z.int().min(1),
				recipient: z.enum(['host', 'guest']).optional(),
				type: z.enum(['email', 'webhook']),
			}),
		)
		.optional(),
});
const inputpropertiesname = z.string();
const inputpropertiesrequiressessionauth = z.boolean().nullable();
const inputtype = z.string();
const inputgroupconfigurationupdate = z.strictObject({
	appearance: inputconfigurationappearance.optional(),
	group_booking: inputgroupbooking.optional(),
	name: inputpropertiesname.optional(),
	requires_session_auth: inputpropertiesrequiressessionauth.optional(),
	scheduler: inputconfigurationscheduler.optional(),
	slug: inputslug.optional(),
	type: inputtype.optional(),
});
const outputgroupeventinfo = z
	.object({
		event_id: z.string().optional(),
		calendar_id: z.string().optional(),
		master_id: z.string().nullable().optional(),
		config_id: z.string().optional(),
		capacity: z.number().refine(Number.isInteger).optional(),
		type: z
			.enum(['master_event', 'single_event', 'updated_event', 'removed_event'])
			.optional(),
		booked: z.boolean().optional(),
		finished: z.boolean().optional(),
		participants: z
			.array(
				z
					.object({
						email: z.string().optional(),
						is_organizer: z.boolean().optional(),
						name: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		snapshot: z.record(z.string(), z.json()).nullable().optional(),
		snapshot_expires_at: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		rrule: z.array(z.string()).nullable().optional(),
		exceptions: z.array(z.record(z.string(), z.json())).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputgroupeventrecurrence = z.array(z.string());
const outputimportgroupeventresponse = z
	.object({
		imported_events: z.array(z.string()).nullable().optional(),
		import_failed: z
			.array(
				z
					.object({
						event_id: z.string().optional(),
						reason: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputavailabilitytimeslot = z
	.object({
		emails: z.array(z.string()).nullable().optional(),
		start_time: z.number().refine(Number.isInteger).optional(),
		end_time: z.number().refine(Number.isInteger).optional(),
		event_id: z.string().optional(),
		master_id: z.string().optional(),
		calendar_id: z.string().optional(),
		capacity: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputavailabilityresponse = z
	.object({
		order: z.array(z.string()).optional(),
		time_slots: z.array(outputavailabilitytimeslot).nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputbookingcreate = z.strictObject({
	start_time: z.int(),
	end_time: z.int(),
	event_id: z.string().optional(),
	master_id: z.string().optional(),
	calendar_id: z.string().optional(),
	participants: z
		.array(z.strictObject({ email: z.string().optional() }))
		.optional(),
	guest: z.strictObject({
		email: z.string().optional(),
		name: z.string().optional(),
	}),
	timezone: z.string().optional(),
	email_language: z
		.enum(['en', 'fr', 'de', 'es', 'nl', 'sv', 'ja', 'zh', 'ko'])
		.optional(),
	additional_guests: z
		.array(
			z.strictObject({
				email: z.string().optional(),
				name: z.string().optional(),
			}),
		)
		.optional(),
	additional_fields: z.record(z.string(), z.string()).optional(),
});
const outputbooking = z.object({
	booking_id: z.string(),
	event_id: z.string(),
	calendar_id: z.string().optional(),
	title: z.string(),
	location: z.string().optional(),
	booking_ref: z.string().optional(),
	organizer: z
		.object({ email: z.string().optional(), name: z.string().optional() })
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
	status: z.enum(['booked', 'pending', 'cancelled']),
	description: z.string().optional(),
	notetaker_id: z.string().optional(),
	conferencing: outputeventconferencingresponse.optional(),
});
const inputbookingupdate = z.strictObject({
	start_time: z.int(),
	end_time: z.int(),
	guest: z
		.strictObject({ email: z.string().optional(), name: z.string().optional() })
		.optional(),
	timezone: z.string().optional(),
	email_language: z
		.enum(['en', 'fr', 'de', 'es', 'nl', 'sv', 'ja', 'zh', 'ko'])
		.optional(),
	additional_guests: z
		.array(
			z.strictObject({
				email: z.string().optional(),
				name: z.string().optional(),
			}),
		)
		.optional(),
	additional_fields: z.record(z.string(), z.string()).optional(),
});
const inputbookingupdategroup = z.strictObject({
	calendar_id: z.string(),
	end_time: z.int(),
	event_id: z.string(),
	master_id: z.string().optional(),
	start_time: z.int(),
});
const inputbookingconfirm = z.strictObject({
	salt: z.string(),
	status: z.enum(['confirmed', 'cancelled']),
	cancellation_reason: z.string().optional(),
});
const operations = {
	'activity.getMessageSendEvents': operation(
		'activity.getMessageSendEvents',
		'GET',
		'/v3/activity/send/messages/{message_id}',
		z.strictObject({
			message_id: z
				.string()
				.max(512)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputsendmessage }),
		"Return a message's delivery status",
		'read',
	),
	'activity.getMessageTrackingEvents': operation(
		'activity.getMessageTrackingEvents',
		'GET',
		'/v3/activity/tracking/messages/{message_id}',
		z.strictObject({
			message_id: z
				.string()
				.max(512)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputtrackingmessage,
		}),
		"Return a message's opens and clicks",
		'read',
	),
	'activity.getSendEvent': operation(
		'activity.getSendEvent',
		'GET',
		'/v3/activity/send/{event_id}',
		z.strictObject({
			event_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputsendevent }),
		'Return a send event',
		'read',
	),
	'activity.getTrackingEvent': operation(
		'activity.getTrackingEvent',
		'GET',
		'/v3/activity/tracking/{event_id}',
		z.strictObject({
			event_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputtrackingevent }),
		'Return a tracking event',
		'read',
	),
	'activity.listSendEvents': operation(
		'activity.listSendEvents',
		'GET',
		'/v3/activity/send',
		z.strictObject({
			event_type: z
				.array(
					z.enum(['accepted', 'delivered', 'bounced', 'complaint', 'rejected']),
				)
				.optional(),
			bounce_class: z.enum(['hard', 'soft', 'undetermined']).optional(),
			recipient: z.string().max(320).optional(),
			recipient_domain: z.string().max(255).optional(),
			sending_domain: z.string().max(255).optional(),
			from: z.string().max(320).optional(),
			grant_id: z.string().max(36).optional(),
			message_id: z.string().max(512).optional(),
			thread_id: z.string().max(64).optional(),
			start: z.number().refine(Number.isInteger).optional(),
			end: z.number().refine(Number.isInteger).optional(),
			order: z.enum(['desc', 'asc']).optional(),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputsendevent),
			next_cursor: z.string().optional(),
		}),
		'List send events',
		'read',
	),
	'activity.listTrackingEvents': operation(
		'activity.listTrackingEvents',
		'GET',
		'/v3/activity/tracking',
		z.strictObject({
			event_type: z.array(z.enum(['opened', 'link_clicked'])).optional(),
			label: z.string().max(2048).optional(),
			sending_domain: z.string().max(255).optional(),
			from: z.string().max(320).optional(),
			grant_id: z.string().max(36).optional(),
			message_id: z.string().max(512).optional(),
			thread_id: z.string().max(64).optional(),
			start: z.number().refine(Number.isInteger).optional(),
			end: z.number().refine(Number.isInteger).optional(),
			order: z.enum(['desc', 'asc']).optional(),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputtrackingevent),
			next_cursor: z.string().optional(),
		}),
		'List tracking events',
		'read',
	),
	'alerts.createSendAlertRule': operation(
		'alerts.createSendAlertRule',
		'POST',
		'/v3/alerts/send',
		z.strictObject({
			body: z.strictObject({
				metric: z.enum(['bounce_rate', 'complaint_rate', 'delivery_rate']),
				threshold: z.number(),
				window_hours: z.int().min(1).max(24),
				min_volume: z.int().min(0).max(1000000000).optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputalertrule }),
		'Create an alert rule',
		'destructive',
	),
	'alerts.deleteSendAlertRule': operation(
		'alerts.deleteSendAlertRule',
		'DELETE',
		'/v3/alerts/send/{rule_id}',
		z.strictObject({
			rule_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete an alert rule',
		'destructive',
	),
	'alerts.getSendAlertRule': operation(
		'alerts.getSendAlertRule',
		'GET',
		'/v3/alerts/send/{rule_id}',
		z.strictObject({
			rule_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputalertrule }),
		'Return an alert rule',
		'read',
	),
	'alerts.listSendAlertRules': operation(
		'alerts.listSendAlertRules',
		'GET',
		'/v3/alerts/send',
		z.strictObject({}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputalertrule),
		}),
		'List alert rules',
		'read',
	),
	'alerts.updateSendAlertRule': operation(
		'alerts.updateSendAlertRule',
		'PUT',
		'/v3/alerts/send/{rule_id}',
		z.strictObject({
			rule_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				metric: z
					.enum(['bounce_rate', 'complaint_rate', 'delivery_rate'])
					.optional(),
				threshold: z.number().optional(),
				window_hours: z.int().min(1).max(24).optional(),
				min_volume: z.int().min(0).max(1000000000).optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputalertrule }),
		'Update an alert rule',
		'destructive',
	),
	'appNotetakers.cancelStandaloneNotetaker': operation(
		'appNotetakers.cancelStandaloneNotetaker',
		'DELETE',
		'/v3/notetakers/{notetaker_id}/cancel',
		z.strictObject({
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ request_id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Cancel standalone Notetaker before it joins',
		'destructive',
	),
	'appNotetakers.createNotetakerConfig': operation(
		'appNotetakers.createNotetakerConfig',
		'POST',
		'/v3/notetakers/configs',
		z.strictObject({
			body: z.strictObject({
				application_id: z.string().optional(),
				workspace_id: z.string().optional(),
				grant_id: z.string().optional(),
				display_name: z.string().optional(),
				notetaker_settings: z
					.strictObject({
						name: z.string().optional(),
						recording_type: z.enum(['audio_video', 'audio']).optional(),
						transcription: z.boolean().optional(),
						transcription_settings: z
							.strictObject({
								expected_languages: z.array(z.string()).min(1).optional(),
								fallback_language: z.string().optional(),
								keywords: z.array(z.string().max(200)).max(200).optional(),
								use_speaker_names_as_keywords: z.boolean().optional(),
							})
							.nullable()
							.optional(),
						summary: z.boolean().optional(),
						summary_settings: z
							.strictObject({
								custom_instructions: z.string().max(3000).optional(),
							})
							.optional(),
						action_items: z.boolean().optional(),
						action_items_settings: z
							.strictObject({
								custom_instructions: z.string().max(3000).optional(),
							})
							.optional(),
						leave_after_silence_seconds: z.int().min(10).max(3600).optional(),
						leave_detection_delay_seconds: z.int().min(0).max(3600).optional(),
						messages: inputmessages.optional(),
						video_output: inputvideooutput.optional(),
						retention_time: z.int().min(300).max(2592000).optional(),
					})
					.optional(),
				deduplication_policy: z.enum(['active', 'inactive']).optional(),
				dispatch_disabled_until: z.string().nullable().optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputconfiguration }),
		'Create a Notetaker Configuration',
		'destructive',
	),
	'appNotetakers.deleteNotetakerConfig': operation(
		'appNotetakers.deleteNotetakerConfig',
		'DELETE',
		'/v3/notetakers/configs/{config_id}',
		z.strictObject({
			config_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({ message: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Delete a Notetaker Configuration',
		'destructive',
	),
	'appNotetakers.deleteStandaloneNotetaker': operation(
		'appNotetakers.deleteStandaloneNotetaker',
		'DELETE',
		'/v3/notetakers/{notetaker_id}',
		z.strictObject({
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ request_id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete a standalone Notetaker',
		'destructive',
	),
	'appNotetakers.getAllNotetakerConfigs': operation(
		'appNotetakers.getAllNotetakerConfigs',
		'GET',
		'/v3/notetakers/configs',
		z.strictObject({
			limit: z.int().min(1).max(200).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputconfiguration),
		}),
		'Return all Notetaker Configurations',
		'read',
	),
	'appNotetakers.getAllStandaloneNotetakers': operation(
		'appNotetakers.getAllStandaloneNotetakers',
		'GET',
		'/v3/notetakers',
		z.strictObject({
			join_time_end: z.number().refine(Number.isInteger).optional(),
			join_time_start: z.number().refine(Number.isInteger).optional(),
			limit: z.int().max(200).optional(),
			order_by: z.enum(['name', 'join_time', 'created_at']).optional(),
			order_direction: z.enum(['asc', 'desc']).optional(),
			state: z
				.enum([
					'scheduled',
					'connecting',
					'waiting_for_entry',
					'failed_entry',
					'attending',
					'disconnected',
					'worker_finished',
					'media_processing',
					'media_available',
					'no_media',
					'media_error',
					'media_deleted',
				])
				.optional(),
			page_token: z.string().optional(),
			prev_page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputstandalonenotetaker),
			next_cursor: z.string().nullable().optional(),
			prev_cursor: z.string().nullable().optional(),
		}),
		'Return all standalone Notetakers',
		'read',
	),
	'appNotetakers.getNotetakerConfig': operation(
		'appNotetakers.getNotetakerConfig',
		'GET',
		'/v3/notetakers/configs/{config_id}',
		z.strictObject({
			config_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			include: z.enum(['history']).optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					config_id: z.string().optional(),
					application_id: z.string().optional(),
					scope: z
						.enum(['application', 'workspace', 'grant', 'custom_key'])
						.optional(),
					display_name: z.string().optional(),
					notetaker_settings: outputnotetakersettings.optional(),
					deduplication_policy: z
						.enum(['active', 'inactive', 'inherit', 'disable'])
						.optional(),
					dispatch_disabled_until: z.string().nullable().optional(),
					version: z.number().refine(Number.isInteger).optional(),
					created_at: z.number().refine(Number.isInteger).optional(),
					updated_at: z.number().refine(Number.isInteger).optional(),
					history: z
						.array(
							z
								.object({
									version: z.number().refine(Number.isInteger).optional(),
									notetaker_settings: z.record(z.string(), z.json()).optional(),
									deduplication_policy: z.string().optional(),
									display_name: z.string().optional(),
									dispatch_disabled_until: z.string().nullable().optional(),
									created_at: z.number().refine(Number.isInteger).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Return a Notetaker Configuration',
		'read',
	),
	'appNotetakers.getStandaloneNotetaker': operation(
		'appNotetakers.getStandaloneNotetaker',
		'GET',
		'/v3/notetakers/{notetaker_id}',
		z.strictObject({
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			config_details: z.boolean().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputstandalonenotetaker,
		}),
		'Return a standalone Notetaker',
		'read',
	),
	'appNotetakers.getStandaloneNotetakerHistory': operation(
		'appNotetakers.getStandaloneNotetakerHistory',
		'GET',
		'/v3/notetakers/{notetaker_id}/history',
		z.strictObject({
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					events: z.array(outputstandalonenotetakerhistoryevent).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Return standalone Notetaker history',
		'read',
	),
	'appNotetakers.getStandaloneNotetakerMedia': operation(
		'appNotetakers.getStandaloneNotetakerMedia',
		'GET',
		'/v3/notetakers/{notetaker_id}/media',
		z.strictObject({
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputnotetakermedia }),
		'Return standalone Notetaker media links',
		'read',
	),
	'appNotetakers.inviteStandaloneNotetaker': operation(
		'appNotetakers.inviteStandaloneNotetaker',
		'POST',
		'/v3/notetakers',
		z.strictObject({ body: inputnotetakers }),
		z.object({
			request_id: z.string().optional(),
			data: outputstandalonenotetaker,
		}),
		'Invite standalone Notetaker to meeting',
		'destructive',
	),
	'appNotetakers.postStandaloneNotetakerLeave': operation(
		'appNotetakers.postStandaloneNotetakerLeave',
		'POST',
		'/v3/notetakers/{notetaker_id}/leave',
		z.strictObject({
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({ id: z.string().optional(), message: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Remove standalone Notetaker from meeting',
		'destructive',
	),
	'appNotetakers.updateNotetakerConfig': operation(
		'appNotetakers.updateNotetakerConfig',
		'PATCH',
		'/v3/notetakers/configs/{config_id}',
		z.strictObject({
			config_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				display_name: z.string().optional(),
				notetaker_settings: z
					.union([inputnotetakersettings, z.null()])
					.optional(),
				deduplication_policy: z.enum(['active', 'inactive']).optional(),
				dispatch_disabled_until: z.string().nullable().optional(),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					config_id: z.string().optional(),
					application_id: z.string().optional(),
					scope: z
						.enum(['application', 'workspace', 'grant', 'custom_key'])
						.optional(),
					display_name: z.string().optional(),
					notetaker_settings: outputnotetakersettings.optional(),
					deduplication_policy: z
						.enum(['active', 'inactive', 'inherit', 'disable'])
						.optional(),
					dispatch_disabled_until: z.string().nullable().optional(),
					version: z.number().refine(Number.isInteger).optional(),
					created_at: z.number().refine(Number.isInteger).optional(),
					updated_at: z.number().refine(Number.isInteger).optional(),
					history: z
						.array(
							z
								.object({
									version: z.number().refine(Number.isInteger).optional(),
									notetaker_settings: z.record(z.string(), z.json()).optional(),
									deduplication_policy: z.string().optional(),
									display_name: z.string().optional(),
									dispatch_disabled_until: z.string().nullable().optional(),
									created_at: z.number().refine(Number.isInteger).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Update a Notetaker Configuration',
		'destructive',
	),
	'appNotetakers.updateStandaloneNotetaker': operation(
		'appNotetakers.updateStandaloneNotetaker',
		'PATCH',
		'/v3/notetakers/{notetaker_id}',
		z.strictObject({
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				join_time: z.int().optional(),
				meeting_link: z.string().optional(),
				notetaker_settings: inputnotetakersettings.optional(),
				meeting_settings: inputmeetingsettings.optional(),
				name: z.string().optional(),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputstandalonenotetaker,
		}),
		'Update standalone Notetaker',
		'destructive',
	),
	'appTemplates.createAppLevelTemplate': operation(
		'appTemplates.createAppLevelTemplate',
		'POST',
		'/v3/templates',
		z.strictObject({
			body: z.strictObject({
				body: z.string(),
				engine: z.enum(['handlebars', 'mustache']).optional(),
				name: z.string(),
				subject: z.string(),
			}),
		}),
		z.object({ request_id: z.string(), data: outputtemplate }),
		'Create a template',
		'write',
	),
	'appTemplates.deleteAppLevelTemplate': operation(
		'appTemplates.deleteAppLevelTemplate',
		'DELETE',
		'/v3/templates/{template_id}',
		z.strictObject({
			template_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a template',
		'destructive',
	),
	'appTemplates.getAppLevelTemplate': operation(
		'appTemplates.getAppLevelTemplate',
		'GET',
		'/v3/templates/{template_id}',
		z.strictObject({
			template_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string(), data: outputtemplate }),
		'Return a template',
		'read',
	),
	'appTemplates.listAppLevelTemplates': operation(
		'appTemplates.listAppLevelTemplates',
		'GET',
		'/v3/templates',
		z.strictObject({
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string(),
			data: z.array(outputtemplate),
			next_cursor: z.string(),
		}),
		'Return all templates',
		'read',
	),
	'appTemplates.renderAppLevelTemplate': operation(
		'appTemplates.renderAppLevelTemplate',
		'POST',
		'/v3/templates/{template_id}/render',
		z.strictObject({
			template_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				strict: z.boolean().optional(),
				variables: z.record(z.string(), z.json()),
			}),
		}),
		z.object({
			request_id: z.string(),
			data: z.object({ body: z.string(), subject: z.string() }),
		}),
		'Render a template',
		'read',
	),
	'appTemplates.renderTemplateHtml': operation(
		'appTemplates.renderTemplateHtml',
		'POST',
		'/v3/templates/render',
		z.strictObject({
			body: z.strictObject({
				body: z.string(),
				engine: z.enum(['handlebars', 'mustache']).optional(),
				strict: z.boolean().optional(),
				variables: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.object({ request_id: z.string(), data: z.object({ body: z.string() }) }),
		'Render template as HTML',
		'read',
	),
	'appTemplates.updateAppLevelTemplate': operation(
		'appTemplates.updateAppLevelTemplate',
		'PUT',
		'/v3/templates/{template_id}',
		z.strictObject({
			template_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				body: z.string().optional(),
				engine: z.enum(['handlebars', 'mustache']).optional(),
				name: z.string().optional(),
				subject: z.string().optional(),
			}),
		}),
		z.object({ request_id: z.string(), data: outputtemplate }),
		'Update a template',
		'write',
	),
	'appWorkflows.createWorkflow': operation(
		'appWorkflows.createWorkflow',
		'POST',
		'/v3/workflows',
		z.strictObject({
			body: z.strictObject({
				delay: z.int().min(0).optional(),
				is_enabled: z.boolean().optional(),
				name: z.string(),
				template_id: z.string(),
				trigger_event: z.enum([
					'booking.cancelled',
					'booking.created',
					'booking.pending',
					'booking.reminder',
					'booking.rescheduled',
					'calendar.created',
					'calendar.deleted',
					'calendar.updated',
					'contact.deleted',
					'contact.updated',
					'event.created',
					'event.deleted',
					'event.updated',
					'folder.created',
					'folder.deleted',
					'folder.updated',
					'grant.created',
					'grant.deleted',
					'grant.expired',
					'grant.imap_sync_completed',
					'grant.updated',
					'message.bounce_detected',
					'message.link_clicked',
					'message.opened',
					'message.send_failed',
					'message.send_success',
					'notetaker.created',
					'notetaker.deleted',
					'notetaker.media',
					'notetaker.meeting_state',
					'notetaker.speaker.revision',
					'notetaker.transcript.final',
					'notetaker.updated',
					'thread.replied',
				]),
				from: z
					.strictObject({
						email: z.string().optional(),
						name: z.string().optional(),
					})
					.nullable()
					.optional(),
			}),
		}),
		z.object({ request_id: z.string(), data: outputworkflow }),
		'Create a workflow',
		'destructive',
	),
	'appWorkflows.deleteWorkflow': operation(
		'appWorkflows.deleteWorkflow',
		'DELETE',
		'/v3/workflows/{workflow_id}',
		z.strictObject({
			workflow_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a workflow',
		'destructive',
	),
	'appWorkflows.getWorkflow': operation(
		'appWorkflows.getWorkflow',
		'GET',
		'/v3/workflows/{workflow_id}',
		z.strictObject({
			workflow_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string(), data: outputworkflow }),
		'Return a workflow',
		'read',
	),
	'appWorkflows.listWorkflows': operation(
		'appWorkflows.listWorkflows',
		'GET',
		'/v3/workflows',
		z.strictObject({
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string(),
			data: z.array(outputworkflow),
			next_cursor: z.string(),
		}),
		'Return all workflows',
		'read',
	),
	'appWorkflows.updateWorkflow': operation(
		'appWorkflows.updateWorkflow',
		'PUT',
		'/v3/workflows/{workflow_id}',
		z.strictObject({
			workflow_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				delay: z.int().min(0).optional(),
				is_enabled: z.boolean().optional(),
				name: z.string().optional(),
				template_id: z.string().optional(),
				trigger_event: z
					.enum([
						'booking.cancelled',
						'booking.created',
						'booking.pending',
						'booking.reminder',
						'booking.rescheduled',
						'calendar.created',
						'calendar.deleted',
						'calendar.updated',
						'contact.deleted',
						'contact.updated',
						'event.created',
						'event.deleted',
						'event.updated',
						'folder.created',
						'folder.deleted',
						'folder.updated',
						'grant.created',
						'grant.deleted',
						'grant.expired',
						'grant.imap_sync_completed',
						'grant.updated',
						'message.bounce_detected',
						'message.link_clicked',
						'message.opened',
						'message.send_failed',
						'message.send_success',
						'notetaker.created',
						'notetaker.deleted',
						'notetaker.media',
						'notetaker.meeting_state',
						'notetaker.speaker.revision',
						'notetaker.transcript.final',
						'notetaker.updated',
						'thread.replied',
					])
					.optional(),
				from: z
					.strictObject({
						email: z.string().optional(),
						name: z.string().optional(),
					})
					.nullable()
					.optional(),
			}),
		}),
		z.object({ request_id: z.string(), data: outputworkflow }),
		'Update a workflow',
		'destructive',
	),
	'attachments.getAttachmentsId': operation(
		'attachments.getAttachmentsId',
		'GET',
		'/v3/grants/{grant_id}/attachments/{attachment_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attachment_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			message_id: z.string(),
			select: z.string().optional(),
			query_imap: z.boolean().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputattachmentmetadata,
		}),
		'Return Attachment metadata',
		'read',
	),
	'calendars.create': operation(
		'calendars.create',
		'POST',
		'/v3/grants/{grant_id}/calendars',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			body: z.strictObject({
				description: inputcalendardescription.optional(),
				location: inputcalendarlocation.optional(),
				metadata: inputmetadata.optional(),
				name: inputcalendarname,
				notetaker: inputcalendarsync.optional(),
				timezone: inputcalendartimezone.optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputcalendar }),
		'Create a calendar',
		'write',
	),
	'calendars.deleteCalendarsId': operation(
		'calendars.deleteCalendarsId',
		'DELETE',
		'/v3/grants/{grant_id}/calendars/{calendar_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a calendar',
		'destructive',
	),
	'calendars.getCalendarsId': operation(
		'calendars.getCalendarsId',
		'GET',
		'/v3/grants/{grant_id}/calendars/{calendar_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputcalendar }),
		'Return a calendar',
		'read',
	),
	'calendars.list': operation(
		'calendars.list',
		'GET',
		'/v3/grants/{grant_id}/calendars',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			limit: z.int().max(200).optional(),
			metadata_pair: z.string().optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputcalendarcommon),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all calendars',
		'read',
	),
	'calendars.postAvailability': operation(
		'calendars.postAvailability',
		'POST',
		'/v3/calendars/availability',
		z.strictObject({
			body: z.strictObject({
				availability_rules: inputavailabilityrules.optional(),
				duration_minutes: z.int(),
				end_time: z.int(),
				interval_minutes: z.int().optional(),
				participants: z
					.array(
						z.strictObject({
							calendar_ids: z.array(z.string()).optional(),
							email: z.string().optional(),
							grant_id: z.string().optional(),
							open_hours: z.array(inputavailabilityopenhours).optional(),
							only_specific_time_availability: z.boolean().optional(),
							specific_time_availability: z
								.array(inputavailabilityspecifictimeavailability)
								.optional(),
							timezone: z.string().optional(),
						}),
					)
					.max(100),
				round_to: z.int().min(5).max(60).optional(),
				start_time: z.int(),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					order: z.array(z.string()).optional(),
					time_slots: z
						.array(
							z
								.object({
									emails: z.array(z.string()).nullable().optional(),
									start_time: z.number().refine(Number.isInteger).optional(),
									end_time: z.number().refine(Number.isInteger).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.nullable()
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Get availability',
		'read',
	),
	'calendars.postCalendarsFreeBusy': operation(
		'calendars.postCalendarsFreeBusy',
		'POST',
		'/v3/grants/{grant_id}/calendars/free-busy',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputfreebusyrequest,
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(
				z
					.object({
						email: z.string().optional(),
						time_slots: z
							.array(
								z
									.object({
										start_time: z.number().refine(Number.isInteger).optional(),
										end_time: z.number().refine(Number.isInteger).optional(),
										status: z.string().optional(),
										object: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									),
							)
							.nullable()
							.optional(),
						error: z.string().optional(),
						object: z.enum(['free_busy', 'error']).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'Get free/busy schedule',
		'read',
	),
	'calendars.putCalendarsId': operation(
		'calendars.putCalendarsId',
		'PUT',
		'/v3/grants/{grant_id}/calendars/{calendar_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			body: z.strictObject({
				description: inputcalendardescription.optional(),
				hex_color: inputcalendarhexcolor.optional(),
				hex_foreground_color: inputcalendarhexforegroundcolor.optional(),
				location: inputcalendarlocation.optional(),
				metadata: inputmetadata.optional(),
				name: z.string().max(254).optional(),
				timezone: inputcalendartimezone.optional(),
				notetaker: inputcalendarsync.optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputcalendar }),
		'Update a calendar',
		'write',
	),
	'contacts.create': operation(
		'contacts.create',
		'POST',
		'/v3/grants/{grant_id}/contacts',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			body: z.strictObject({
				birthday: inputcontactbirthday.optional(),
				company_name: inputcontactcompanyname.optional(),
				emails: z.array(inputcontactemail).optional(),
				given_name: inputcontactgivenname.optional(),
				groups: z.array(inputcontactgroupid).optional(),
				im_addresses: z.array(inputcontactimaddress).optional(),
				job_title: inputcontactjobtitle.optional(),
				manager_name: inputcontactmanagername.optional(),
				metadata: inputmetadata.optional(),
				middle_name: inputcontactmiddlename.optional(),
				nickname: inputcontactnickname.optional(),
				notes: inputcontactnotes.optional(),
				office_location: inputcontactofficelocation.optional(),
				phone_numbers: z.array(inputcontactphonenumber).optional(),
				physical_addresses: z.array(inputcontactphysicaladdress).optional(),
				suffix: inputcontactsuffix.optional(),
				source: z.enum(['address_book']).optional(),
				surname: inputcontactsurname.optional(),
				web_pages: z.array(inputcontactwebpage).optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputcontact }),
		'Create contact',
		'write',
	),
	'contacts.deleteContact': operation(
		'contacts.deleteContact',
		'DELETE',
		'/v3/grants/{grant_id}/contacts/{contact_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			contact_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a contact',
		'destructive',
	),
	'contacts.getContact': operation(
		'contacts.getContact',
		'GET',
		'/v3/grants/{grant_id}/contacts/{contact_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			contact_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			profile_picture: z.boolean().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputcontactwithpicture,
		}),
		'Return a contact',
		'read',
	),
	'contacts.list': operation(
		'contacts.list',
		'GET',
		'/v3/grants/{grant_id}/contacts',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
			metadata_pair: z.string().optional(),
			select: z.string().optional(),
			email: z.string().optional(),
			phone_number: z.string().optional(),
			source: z.enum(['address_book', 'domain', 'inbox']).optional(),
			group: z.string().optional(),
			recurse: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputcontact),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all contacts',
		'read',
	),
	'contacts.listContactGroups': operation(
		'contacts.listContactGroups',
		'GET',
		'/v3/grants/{grant_id}/contacts/groups',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
			select: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputcontactgroup),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all Contact Groups',
		'read',
	),
	'contacts.putContact': operation(
		'contacts.putContact',
		'PUT',
		'/v3/grants/{grant_id}/contacts/{contact_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			contact_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			body: z.strictObject({
				birthday: inputcontactbirthday.optional(),
				company_name: inputcontactcompanyname.optional(),
				emails: z.array(inputcontactemail).optional(),
				given_name: inputcontactgivenname.optional(),
				groups: z.array(inputcontactgroupid).optional(),
				im_addresses: z.array(inputcontactimaddress).optional(),
				job_title: inputcontactjobtitle.optional(),
				manager_name: inputcontactmanagername.optional(),
				metadata: inputmetadata.optional(),
				middle_name: inputcontactmiddlename.optional(),
				nickname: inputcontactnickname.optional(),
				notes: inputcontactnotes.optional(),
				office_location: inputcontactofficelocation.optional(),
				phone_numbers: z.array(inputcontactphonenumber).optional(),
				physical_addresses: z.array(inputcontactphysicaladdress).optional(),
				suffix: inputcontactsuffix.optional(),
				surname: inputcontactsurname.optional(),
				web_pages: z.array(inputcontactwebpage).optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputcontact }),
		'Update a contact',
		'write',
	),
	'domains.createDomain': operation(
		'domains.createDomain',
		'POST',
		'/v3/domains',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1).max(256),
				domain_address: z.string().min(3).max(512),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputDomainObject }),
		'Create domain',
		'destructive',
	),
	'domains.deleteDomain': operation(
		'domains.deleteDomain',
		'DELETE',
		'/v3/domains/{domain_id}',
		z.strictObject({
			domain_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ request_id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete domain',
		'destructive',
	),
	'domains.getDomain': operation(
		'domains.getDomain',
		'GET',
		'/v3/domains/{domain_id}',
		z.strictObject({
			domain_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputDomainObject }),
		'Get domain',
		'read',
	),
	'domains.getDomainInfo': operation(
		'domains.getDomainInfo',
		'POST',
		'/v3/domains/{domain_id}/info',
		z.strictObject({
			domain_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputDomainVerificationRequest,
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputDomainVerificationResponse,
		}),
		'Get domain info',
		'destructive',
	),
	'domains.listDomains': operation(
		'domains.listDomains',
		'GET',
		'/v3/domains',
		z.strictObject({
			limit: z.int().optional(),
			page_token: z.string().optional(),
			domain: z.string().optional(),
			region: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputDomainObject).nullable(),
			next_cursor: z.string().optional(),
		}),
		'List domains',
		'read',
	),
	'domains.sendTransactionalEmail': operation(
		'domains.sendTransactionalEmail',
		'POST',
		'/v3/domains/{domain_name}/messages/send',
		z.strictObject({
			domain_name: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			'Idempotency-Key': z.string().max(256).optional(),
			body: z.strictObject({
				attachments: z
					.array(
						z.strictObject({
							content: z.string().optional(),
							content_disposition: z.string().optional(),
							content_id: z.string().optional(),
							content_type: z.string().min(1).optional(),
							filename: z.string().min(1).optional(),
						}),
					)
					.optional(),
				bcc: z
					.array(
						z.strictObject({
							email: z.string().optional(),
							name: z.string().optional(),
						}),
					)
					.optional(),
				body: z.string().optional(),
				cc: z
					.array(
						z.strictObject({
							email: z.string().optional(),
							name: z.string().optional(),
						}),
					)
					.optional(),
				custom_headers: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				from: z.strictObject({
					email: z.string().optional(),
					name: z.string().optional(),
				}),
				is_plaintext: z.boolean().optional(),
				metadata: inputmetadata.optional(),
				reply_to: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							email: z.string().optional(),
						}),
					)
					.optional(),
				reply_to_message_id: z.string().optional(),
				send_at: z.int().optional(),
				subject: z.string().optional(),
				template: z
					.strictObject({
						id: z.string().optional(),
						strict: z.boolean().optional(),
						variables: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				to: z
					.array(
						z.strictObject({
							email: z.string().optional(),
							name: z.string().optional(),
						}),
					)
					.optional(),
				tracking_options: z
					.strictObject({
						opens: z.boolean().optional(),
						links: z.boolean().optional(),
						label: z.string().max(2048).optional(),
						domain_name: inputtrackingdomainname.optional(),
					})
					.optional(),
			}),
		}),
		z.object({
			data: outputtransactionalsendmessage,
			request_id: z.string().optional(),
		}),
		'Send a transactional email',
		'destructive',
	),
	'domains.updateDomain': operation(
		'domains.updateDomain',
		'PUT',
		'/v3/domains/{domain_id}',
		z.strictObject({
			domain_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ name: z.string().min(1).max(256).optional() }),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					name: z.string().optional(),
					updated_at: z.number().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Update domain',
		'destructive',
	),
	'domains.verifyDomain': operation(
		'domains.verifyDomain',
		'POST',
		'/v3/domains/{domain_id}/verify',
		z.strictObject({
			domain_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputDomainVerificationRequest,
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputDomainVerificationResponse,
		}),
		'Verify domain',
		'destructive',
	),
	'drafts.create': operation(
		'drafts.create',
		'POST',
		'/v3/grants/{grant_id}/drafts',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				bcc: z.array(inputmessageparticipant).optional(),
				body: z.string().optional(),
				cc: z.array(inputmessageparticipant).optional(),
				tracking_options: z
					.strictObject({
						opens: z.boolean().optional(),
						thread_replies: z.boolean().optional(),
						links: z.boolean().optional(),
						label: z.string().max(2048).optional(),
						domain_name: inputtrackingdomainname.optional(),
					})
					.optional(),
				attachments: z
					.array(
						z.strictObject({
							filename: z.string().optional(),
							content: z.string().optional(),
							content_type: z.string().optional(),
							content_id: z.string().optional(),
							content_disposition: z.string().optional(),
						}),
					)
					.optional(),
				from: z.array(inputmessageparticipant).optional(),
				is_plaintext: z.boolean().optional(),
				reply_to: z.array(inputmessageparticipant).optional(),
				reply_to_message_id: z.string().optional(),
				starred: z.boolean().optional(),
				subject: z.string().optional(),
				to: z.array(inputmessageparticipant).optional(),
				custom_headers: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				metadata: inputmetadata.optional(),
				template: z
					.strictObject({
						id: z.string().optional(),
						strict: z.boolean().optional(),
						variables: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				signature_id: z.string().optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputdraft }),
		'Create a Draft',
		'write',
	),
	'drafts.deleteDraftsId': operation(
		'drafts.deleteDraftsId',
		'DELETE',
		'/v3/grants/{grant_id}/drafts/{draft_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			draft_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a Draft',
		'destructive',
	),
	'drafts.getDraftId': operation(
		'drafts.getDraftId',
		'GET',
		'/v3/grants/{grant_id}/drafts/{draft_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			draft_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			query_imap: z.boolean().optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputdraft }),
		'Return a Draft',
		'read',
	),
	'drafts.list': operation(
		'drafts.list',
		'GET',
		'/v3/grants/{grant_id}/drafts',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
			metadata_pair: z.string().optional(),
			select: z.string().optional(),
			subject: z.string().optional(),
			any_email: z.string().optional(),
			to: z.string().optional(),
			cc: z.string().optional(),
			bcc: z.string().optional(),
			starred: z.boolean().optional(),
			thread_id: z.string().optional(),
			has_attachment: z.boolean().optional(),
			query_imap: z.boolean().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputdraft),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all Drafts',
		'read',
	),
	'drafts.putDraftsId': operation(
		'drafts.putDraftsId',
		'PUT',
		'/v3/grants/{grant_id}/drafts/{draft_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			draft_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			body: z.strictObject({
				bcc: z.array(inputmessageparticipant).optional(),
				body: z.string().optional(),
				cc: z.array(inputmessageparticipant).optional(),
				tracking_options: z
					.strictObject({
						opens: z.boolean().optional(),
						thread_replies: z.boolean().optional(),
						links: z.boolean().optional(),
						label: z.string().max(2048).optional(),
						domain_name: inputtrackingdomainname.optional(),
					})
					.optional(),
				attachments: z
					.array(
						z.strictObject({
							filename: z.string().optional(),
							content: z.string().optional(),
							content_type: z.string().optional(),
							content_id: z.string().optional(),
							content_disposition: z.string().optional(),
						}),
					)
					.optional(),
				reply_to: z.array(inputmessageparticipant).optional(),
				starred: z.boolean().optional(),
				subject: z.string().optional(),
				to: z.array(inputmessageparticipant).optional(),
				metadata: inputmetadata.optional(),
				template: z
					.strictObject({
						id: z.string().optional(),
						strict: z.boolean().optional(),
						variables: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				signature_id: z.string().optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputdraft }),
		'Update a draft',
		'write',
	),
	'drafts.send': operation(
		'drafts.send',
		'POST',
		'/v3/grants/{grant_id}/drafts/{draft_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			draft_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputmessage }),
		'Send a Draft',
		'destructive',
	),
	'events.batchEvents': operation(
		'events.batchEvents',
		'POST',
		'/v3/grants/{grant_id}/events/batch',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z.string(),
			select: z.string().optional(),
			notify_participants: z.boolean().optional(),
			tentative_as_busy: z.boolean().optional(),
			body: inputeventbatchrequest,
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputeventbatchresult),
		}),
		'Create, update, and delete events in a batch',
		'destructive',
	),
	'events.create': operation(
		'events.create',
		'POST',
		'/v3/grants/{grant_id}/events',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z.string(),
			select: z.string().optional(),
			notify_participants: z.boolean().optional(),
			tentative_as_busy: z.boolean().optional(),
			body: inputeventcreate,
		}),
		z.object({ request_id: z.string().optional(), data: outputeventcommon }),
		'Create an event',
		'destructive',
	),
	'events.deleteEventsId': operation(
		'events.deleteEventsId',
		'DELETE',
		'/v3/grants/{grant_id}/events/{event_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			event_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z.string(),
			notify_participants: z.boolean().optional(),
		}),
		z.object({ request_id: z.string() }),
		'Delete an event',
		'destructive',
	),
	'events.getEventsId': operation(
		'events.getEventsId',
		'GET',
		'/v3/grants/{grant_id}/events/{event_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			event_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z.string(),
			select: z.string().optional(),
			tentative_as_busy: z.boolean().optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputeventcommon }),
		'Return an event',
		'read',
	),
	'events.importEvents': operation(
		'events.importEvents',
		'GET',
		'/v3/grants/{grant_id}/events/import',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().max(500).optional(),
			page_token: z.string().optional(),
			calendar_id: z.string(),
			start: z.int().optional(),
			end: z.int().optional(),
			select: z.string().optional(),
			recurrence_mode: z.enum(['expanded', 'series']).optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputeventcommon),
			next_cursor: z.string().nullable().optional(),
		}),
		'Import events',
		'read',
	),
	'events.list': operation(
		'events.list',
		'GET',
		'/v3/grants/{grant_id}/events',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			attendees: z.string().optional(),
			busy: z.boolean().optional(),
			calendar_id: z.string(),
			description: z.string().optional(),
			end: z.int().optional(),
			event_type: z
				.enum(['default', 'outOfOffice', 'focusTime', 'workingLocation'])
				.optional(),
			expand_recurring: z.boolean().optional(),
			ical_uid: z.string().optional(),
			limit: z.int().max(200).optional(),
			location: z.string().optional(),
			master_event_id: z.string().optional(),
			metadata_pair: z.string().optional(),
			page_token: z.string().optional(),
			select: z.string().optional(),
			show_cancelled: z.boolean().optional(),
			start: z.int().optional(),
			tentative_as_busy: z.boolean().optional(),
			title: z.string().optional(),
			updated_after: z.int().optional(),
			updated_before: z.int().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputeventcommon),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all events',
		'read',
	),
	'events.putEventsId': operation(
		'events.putEventsId',
		'PUT',
		'/v3/grants/{grant_id}/events/{event_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			event_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z.string(),
			select: z.string().optional(),
			notify_participants: z.boolean().optional(),
			tentative_as_busy: z.boolean().optional(),
			body: inputeventupdate,
		}),
		z.object({ request_id: z.string().optional(), data: outputeventcommon }),
		'Update an event',
		'destructive',
	),
	'events.sendRsvp': operation(
		'events.sendRsvp',
		'POST',
		'/v3/grants/{grant_id}/events/{event_id}/send-rsvp',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			event_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z.string(),
			skip_nylas_email: z.boolean().optional(),
			body: inputeventsendrsvp,
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.union([
				z
					.object({
						send_ics_error: z
							.object({
								type: z.string().optional(),
								message: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
				outputeventcommon,
			]),
		}),
		'Send RSVP',
		'destructive',
	),
	'folders.create': operation(
		'folders.create',
		'POST',
		'/v3/grants/{grant_id}/folders',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			shared_from: z.string().optional(),
			body: inputcreatefolder,
		}),
		z.object({ request_id: z.string().optional(), data: outputfolder }),
		'Create a Folder',
		'write',
	),
	'folders.deleteFoldersId': operation(
		'folders.deleteFoldersId',
		'DELETE',
		'/v3/grants/{grant_id}/folders/{folder_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			folder_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			shared_from: z.string().optional(),
		}),
		z.object({ request_id: z.string() }),
		'Delete a Folder',
		'destructive',
	),
	'folders.getFoldersId': operation(
		'folders.getFoldersId',
		'GET',
		'/v3/grants/{grant_id}/folders/{folder_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			folder_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			include_hidden_folders: z.boolean().optional(),
			shared_from: z.string().optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputfolder }),
		'Return a Folder',
		'read',
	),
	'folders.list': operation(
		'folders.list',
		'GET',
		'/v3/grants/{grant_id}/folders',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			include_hidden_folders: z.boolean().optional(),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
			parent_id: z.string().optional(),
			shared_from: z.string().optional(),
			single_level: z.boolean().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputfolder),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all folders',
		'read',
	),
	'folders.putFoldersId': operation(
		'folders.putFoldersId',
		'PUT',
		'/v3/grants/{grant_id}/folders/{folder_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			folder_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			include_hidden_folders: z.boolean().optional(),
			shared_from: z.string().optional(),
			body: inputupdatefolder,
		}),
		z.object({ request_id: z.string().optional(), data: outputfolder }),
		'Update a folder',
		'write',
	),
	'grants.deleteGrantById': operation(
		'grants.deleteGrantById',
		'DELETE',
		'/v3/grants/{grant_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a grant',
		'destructive',
	),
	'grants.getGrantById': operation(
		'grants.getGrantById',
		'GET',
		'/v3/grants/{grant_id}',
		z.strictObject({
			expose_aliases: z.boolean().optional(),
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputGrantObject }),
		'Get a grant',
		'read',
	),
	'grants.list': operation(
		'grants.list',
		'GET',
		'/v3/grants',
		z.strictObject({
			account_id: z.string().optional(),
			account_ids: z.string().optional(),
			before: z.int().optional(),
			email: z.string().optional(),
			grant_status: z.enum(['invalid', 'valid']).optional(),
			ip: z.string().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			order_by: z.enum(['asc', 'desc']).optional(),
			provider: z.string().optional(),
			since: z.int().optional(),
			sort_by: z.enum(['created_at', 'updated_at']).optional(),
			workspace_id: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputGrantObject),
		}),
		'Return all grants',
		'read',
	),
	'grants.patchGrantById': operation(
		'grants.patchGrantById',
		'PATCH',
		'/v3/grants/{grant_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().min(1).max(256).optional(),
				settings: z.record(z.string(), z.json()).optional(),
				scope: z.array(z.string()).optional(),
				workspace_id: z.string().optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputGrantObject }),
		'Update a grant',
		'destructive',
	),
	'lists.addListItems': operation(
		'lists.addListItems',
		'POST',
		'/v3/lists/{list_id}/items',
		z.strictObject({
			list_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ items: z.array(z.string().max(500)).max(1000) }),
		}),
		z.object({ request_id: z.string().optional(), data: outputListObject }),
		'Add items to a list',
		'write',
	),
	'lists.createList': operation(
		'lists.createList',
		'POST',
		'/v3/lists',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1).max(256),
				description: z.string().optional(),
				type: z.enum(['domain', 'tld', 'address']),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputListObject }),
		'Create a list',
		'write',
	),
	'lists.deleteList': operation(
		'lists.deleteList',
		'DELETE',
		'/v3/lists/{list_id}',
		z.strictObject({
			list_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ request_id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete a list',
		'destructive',
	),
	'lists.getList': operation(
		'lists.getList',
		'GET',
		'/v3/lists/{list_id}',
		z.strictObject({
			list_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputListObject }),
		'Get a list',
		'read',
	),
	'lists.listListItems': operation(
		'lists.listListItems',
		'GET',
		'/v3/lists/{list_id}/items',
		z.strictObject({
			list_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputListItemObject),
			next_cursor: z.string().optional(),
		}),
		'List items in a list',
		'read',
	),
	'lists.listLists': operation(
		'lists.listLists',
		'GET',
		'/v3/lists',
		z.strictObject({
			limit: z.int().min(1).max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputListObject),
			next_cursor: z.string().optional(),
		}),
		'List lists',
		'read',
	),
	'lists.removeListItems': operation(
		'lists.removeListItems',
		'DELETE',
		'/v3/lists/{list_id}/items',
		z.strictObject({
			list_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ items: z.array(z.string()).max(1000) }),
		}),
		z.object({ request_id: z.string().optional(), data: outputListObject }),
		'Remove items from a list',
		'destructive',
	),
	'lists.updateList': operation(
		'lists.updateList',
		'PUT',
		'/v3/lists/{list_id}',
		z.strictObject({
			list_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().min(1).max(256).optional(),
				description: z.string().optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputListObject }),
		'Update a list',
		'write',
	),
	'messages.cleanMessages': operation(
		'messages.cleanMessages',
		'PUT',
		'/v3/grants/{grant_id}/messages/clean',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			shared_from: z.string().optional(),
			body: z.strictObject({
				message_id: z.array(z.string()).min(1).max(20),
				ignore_links: z.boolean().optional(),
				ignore_images: z.boolean().optional(),
				images_as_markdown: z.boolean().optional(),
				ignore_tables: z.boolean().optional(),
				remove_conclusion_phrases: z.boolean().optional(),
				html_as_markdown: z.boolean().optional(),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(
				z
					.object({
						attachments: z.array(outputattachment).optional(),
						bcc: z.array(outputmessageparticipant).optional(),
						body: z.string().optional(),
						cc: z.array(outputmessageparticipant).optional(),
						created_at: z.number().refine(Number.isInteger).optional(),
						date: z.number().refine(Number.isInteger).optional(),
						folders: z.array(z.string()).optional(),
						from: z.array(outputmessageparticipantresponse).optional(),
						grant_id: outputgrantid.optional(),
						headers: z.array(outputmessageheader).optional(),
						id: outputid.optional(),
						in_reply_to: z.string().optional(),
						junk_reason: z
							.object({
								source: z.enum(['rule', 'spamd']).optional(),
								matched_rule_ids: z.array(z.string()).optional(),
								spam_detection: z
									.object({
										is_spam: z.boolean().optional(),
										score: z.number().optional(),
										threshold: z.number().optional(),
										symbols: z
											.array(
												z
													.object({
														name: z.string().optional(),
														score: z.number().optional(),
														description: z.string().optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											)
											.optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
						metadata: outputmetadata.optional(),
						object: z.string().optional(),
						raw_mime: z.string().optional(),
						reply_to: z.array(outputmessageparticipant).optional(),
						snippet: z.string().optional(),
						starred: z.boolean().optional(),
						subject: z.string().optional(),
						thread_id: z.string().optional(),
						to: z.array(outputmessageparticipant).optional(),
						tracking_options: z
							.object({
								opens: z.boolean().optional(),
								thread_replies: z.boolean().optional(),
								links: z.boolean().optional(),
								label: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
						unread: z.boolean().optional(),
						conversation: z.string().optional(),
						email_as_markdown: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'Clean messages',
		'read',
	),
	'messages.deleteAScheduledMessage': operation(
		'messages.deleteAScheduledMessage',
		'DELETE',
		'/v3/grants/{grant_id}/messages/schedules/{scheduleId}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			scheduleId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string(),
			data: z
				.object({ message: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Cancel a scheduled message',
		'destructive',
	),
	'messages.deleteMessage': operation(
		'messages.deleteMessage',
		'DELETE',
		'/v3/grants/{grant_id}/messages/{message_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			message_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			hard_delete: z.boolean().optional(),
			shared_from: z.string().optional(),
		}),
		z.object({ request_id: z.string() }),
		'Delete a message',
		'destructive',
	),
	'messages.getMessagesId': operation(
		'messages.getMessagesId',
		'GET',
		'/v3/grants/{grant_id}/messages/{message_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			message_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			fields: z
				.enum([
					'standard',
					'include_headers',
					'include_basic_headers',
					'include_tracking_options',
					'include_junk_reason',
					'raw_mime',
				])
				.optional(),
			select: z.string().optional(),
			query_imap: z.boolean().optional(),
			shared_from: z.string().optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputmessage }),
		'Return a Message',
		'read',
	),
	'messages.getScheduleById': operation(
		'messages.getScheduleById',
		'GET',
		'/v3/grants/{grant_id}/messages/schedules/{scheduleId}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			scheduleId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string(), data: outputSchedules }),
		'Return a scheduled message',
		'read',
	),
	'messages.getSchedules': operation(
		'messages.getSchedules',
		'GET',
		'/v3/grants/{grant_id}/messages/schedules',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string(), data: z.array(outputSchedules) }),
		'Return scheduled messages',
		'read',
	),
	'messages.list': operation(
		'messages.list',
		'GET',
		'/v3/grants/{grant_id}/messages',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			any_email: z.string().optional(),
			bcc: z.string().optional(),
			cc: z.string().optional(),
			fields: z
				.enum([
					'standard',
					'include_headers',
					'include_basic_headers',
					'include_tracking_options',
					'include_junk_reason',
					'raw_mime',
				])
				.optional(),
			from: z.string().optional(),
			has_attachment: z.boolean().optional(),
			in: z.string().optional(),
			limit: z.int().max(200).optional(),
			metadata_pair: z.string().optional(),
			modified_after: z.int().optional(),
			modified_before: z.int().optional(),
			order_direction: z.enum(['asc', 'desc']).optional(),
			page_token: z.string().optional(),
			query_imap: z.boolean().optional(),
			received_after: z.int().optional(),
			received_before: z.int().optional(),
			search_query_native: z.string().optional(),
			select: z.string().optional(),
			shared_from: z.string().optional(),
			starred: z.boolean().optional(),
			subject: z.string().optional(),
			thread_id: z.string().optional(),
			to: z.string().optional(),
			unread: z.boolean().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputmessage),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all Messages',
		'read',
	),
	'messages.postSmartCompose': operation(
		'messages.postSmartCompose',
		'POST',
		'/v3/grants/{grant_id}/messages/smart-compose',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ prompt: z.string().min(1).max(1000) }),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputsmartcomposesuggestion,
		}),
		'Compose a message',
		'destructive',
	),
	'messages.postSmartComposeReply': operation(
		'messages.postSmartComposeReply',
		'POST',
		'/v3/grants/{grant_id}/messages/{message_id}/smart-compose',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			message_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ prompt: z.string().min(1).max(1000) }),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputsmartcomposesuggestion,
		}),
		'Compose a reply',
		'destructive',
	),
	'messages.putMessagesId': operation(
		'messages.putMessagesId',
		'PUT',
		'/v3/grants/{grant_id}/messages/{message_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			message_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			query_imap: z.boolean().optional(),
			shared_from: z.string().optional(),
			body: z.strictObject({
				starred: z.boolean().optional(),
				unread: z.boolean().optional(),
				folders: z.array(z.string()).optional(),
				metadata: inputmetadata.optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputmessage }),
		'Update message attributes',
		'write',
	),
	'messages.send': operation(
		'messages.send',
		'POST',
		'/v3/grants/{grant_id}/messages/send',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			'Idempotency-Key': z.string().max(256).optional(),
			fields: z.enum(['include_headers', 'include_basic_headers']).optional(),
			body: z.strictObject({
				attachments: z
					.array(
						z.strictObject({
							content: z.string().optional(),
							content_disposition: z.string().optional(),
							content_id: z.string().optional(),
							content_type: z.string().min(1).optional(),
							filename: z.string().min(1).optional(),
						}),
					)
					.optional(),
				bcc: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							email: z.string().optional(),
						}),
					)
					.optional(),
				body: z.string().optional(),
				cc: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							email: z.string().optional(),
						}),
					)
					.optional(),
				custom_headers: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				from: z
					.array(
						z.strictObject({ name: z.string().optional(), email: z.string() }),
					)
					.optional(),
				is_plaintext: z.boolean().optional(),
				metadata: inputmetadata.optional(),
				reply_to: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							email: z.string().optional(),
						}),
					)
					.optional(),
				reply_to_message_id: z.string().optional(),
				send_at: z.int().optional(),
				subject: z.string().optional(),
				template: z
					.strictObject({
						id: z.string().optional(),
						strict: z.boolean().optional(),
						variables: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				to: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							email: z.string().optional(),
						}),
					)
					.optional(),
				tracking_options: z
					.strictObject({
						opens: z.boolean().optional(),
						thread_replies: z.boolean().optional(),
						links: z.boolean().optional(),
						label: z.string().max(2048).optional(),
						domain_name: inputtrackingdomainname.optional(),
					})
					.optional(),
				use_draft: z.boolean().optional(),
				signature_id: z.string().optional(),
			}),
		}),
		z.object({ request_id: z.string(), data: outputmessagesendresponse }),
		'Send a Message',
		'destructive',
	),
	'metrics.getSendBreakdown': operation(
		'metrics.getSendBreakdown',
		'GET',
		'/v3/metrics/send',
		z.strictObject({
			group_by: z
				.enum(['sending_domain', 'agent_account', 'recipient_domain'])
				.optional(),
			sort: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			start: z.string().optional(),
			end: z.string().optional(),
			sending_domain: z.string().max(255).optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputsendbreakdown }),
		'Return send metrics by domain or sender',
		'read',
	),
	'metrics.getSendSummary': operation(
		'metrics.getSendSummary',
		'GET',
		'/v3/metrics/send/summary',
		z.strictObject({
			start: z.string().optional(),
			end: z.string().optional(),
			sending_domain: z.string().max(255).optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputsendsummary }),
		'Return a sending health summary',
		'read',
	),
	'metrics.getSendTimeseries': operation(
		'metrics.getSendTimeseries',
		'GET',
		'/v3/metrics/send/timeseries',
		z.strictObject({
			start: z.string().optional(),
			end: z.string().optional(),
			sending_domain: z.string().max(255).optional(),
			granularity: z.enum(['auto', 'day', 'week', 'month']).optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputsendtimeseries }),
		'Return send metrics over time',
		'read',
	),
	'metrics.getTrackingBreakdown': operation(
		'metrics.getTrackingBreakdown',
		'GET',
		'/v3/metrics/tracking',
		z.strictObject({
			group_by: z.enum(['sending_domain', 'agent_account']).optional(),
			sort: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			start: z.string().optional(),
			end: z.string().optional(),
			sending_domain: z.string().max(255).optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputtrackingbreakdown,
		}),
		'Return engagement by domain or sender',
		'read',
	),
	'metrics.getTrackingSummary': operation(
		'metrics.getTrackingSummary',
		'GET',
		'/v3/metrics/tracking/summary',
		z.strictObject({
			start: z.string().optional(),
			end: z.string().optional(),
			sending_domain: z.string().max(255).optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputtrackingsummary,
		}),
		'Return an engagement summary',
		'read',
	),
	'metrics.getTrackingTimeseries': operation(
		'metrics.getTrackingTimeseries',
		'GET',
		'/v3/metrics/tracking/timeseries',
		z.strictObject({
			start: z.string().optional(),
			end: z.string().optional(),
			sending_domain: z.string().max(255).optional(),
			granularity: z.enum(['auto', 'day', 'week', 'month']).optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputtrackingtimeseries,
		}),
		'Return engagement over time',
		'read',
	),
	'notetakers.cancelNotetaker': operation(
		'notetakers.cancelNotetaker',
		'DELETE',
		'/v3/grants/{grant_id}/notetakers/{notetaker_id}/cancel',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ request_id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Cancel Notetaker before it joins',
		'destructive',
	),
	'notetakers.deleteNotetaker': operation(
		'notetakers.deleteNotetaker',
		'DELETE',
		'/v3/grants/{grant_id}/notetakers/{notetaker_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ request_id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete a Notetaker',
		'destructive',
	),
	'notetakers.getAllNotetakers': operation(
		'notetakers.getAllNotetakers',
		'GET',
		'/v3/grants/{grant_id}/notetakers',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			join_time_start: z.number().refine(Number.isInteger).optional(),
			join_time_end: z.number().refine(Number.isInteger).optional(),
			limit: z.int().max(200).optional(),
			order_by: z.enum(['name', 'join_time', 'created_at']).optional(),
			order_direction: z.enum(['asc', 'desc']).optional(),
			state: z
				.enum([
					'scheduled',
					'connecting',
					'waiting_for_entry',
					'failed_entry',
					'attending',
					'disconnected',
					'worker_finished',
					'media_processing',
					'media_available',
					'no_media',
					'media_error',
					'media_deleted',
				])
				.optional(),
			page_token: z.string().optional(),
			prev_page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputnotetaker),
			next_cursor: z.string().nullable().optional(),
			prev_cursor: z.string().nullable().optional(),
		}),
		'Return all Notetakers',
		'read',
	),
	'notetakers.getNotetaker': operation(
		'notetakers.getNotetaker',
		'GET',
		'/v3/grants/{grant_id}/notetakers/{notetaker_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			config_details: z.boolean().optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputnotetaker }),
		'Return a Notetaker',
		'read',
	),
	'notetakers.getNotetakerHistory': operation(
		'notetakers.getNotetakerHistory',
		'GET',
		'/v3/grants/{grant_id}/notetakers/{notetaker_id}/history',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({ events: z.array(outputnotetakerhistoryevent).optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Return Notetaker history',
		'read',
	),
	'notetakers.getNotetakerMedia': operation(
		'notetakers.getNotetakerMedia',
		'GET',
		'/v3/grants/{grant_id}/notetakers/{notetaker_id}/media',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputnotetakermedia }),
		'Return Notetaker media links',
		'read',
	),
	'notetakers.inviteNotetaker': operation(
		'notetakers.inviteNotetaker',
		'POST',
		'/v3/grants/{grant_id}/notetakers',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputnotetakers,
		}),
		z.object({ request_id: z.string().optional(), data: outputnotetaker }),
		'Invite Notetaker to meeting',
		'destructive',
	),
	'notetakers.postNotetakerLeave': operation(
		'notetakers.postNotetakerLeave',
		'POST',
		'/v3/grants/{grant_id}/notetakers/{notetaker_id}/leave',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({ id: z.string().optional(), message: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Remove Notetaker from meeting',
		'destructive',
	),
	'notetakers.updateNotetaker': operation(
		'notetakers.updateNotetaker',
		'PATCH',
		'/v3/grants/{grant_id}/notetakers/{notetaker_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			notetaker_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				join_time: z.int().optional(),
				meeting_link: z.string().optional(),
				notetaker_settings: inputnotetakersettings.optional(),
				meeting_settings: inputmeetingsettings.optional(),
				name: z.string().optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputnotetaker }),
		'Update scheduled Notetaker',
		'destructive',
	),
	'policies.createPolicy': operation(
		'policies.createPolicy',
		'POST',
		'/v3/policies',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1).max(256),
				limits: z
					.strictObject({
						limit_attachment_size_limit: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						limit_attachment_count_limit: z.int().min(0).optional(),
						limit_attachment_allowed_types: z.array(z.string()).optional(),
						limit_size_total_mime: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						limit_storage_total: z.number().refine(Number.isInteger).optional(),
						limit_count_daily_message_received: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						limit_count_daily_email_sent: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						limit_inbox_retention_period: z.int().min(-1).optional(),
						limit_spam_retention_period: z.int().min(-1).optional(),
					})
					.optional(),
				rules: z.array(z.string()).optional(),
				spam_detection: z
					.strictObject({
						use_list_dnsbl: z.boolean().optional(),
						use_header_anomaly_detection: z.boolean().optional(),
						spam_sensitivity: z.number().min(0.1).max(5).optional(),
					})
					.optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputPolicyObject }),
		'Create a policy',
		'destructive',
	),
	'policies.deletePolicy': operation(
		'policies.deletePolicy',
		'DELETE',
		'/v3/policies/{policy_id}',
		z.strictObject({
			policy_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ request_id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete a policy',
		'destructive',
	),
	'policies.getPolicy': operation(
		'policies.getPolicy',
		'GET',
		'/v3/policies/{policy_id}',
		z.strictObject({
			policy_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputPolicyObject }),
		'Get a policy',
		'read',
	),
	'policies.listPolicies': operation(
		'policies.listPolicies',
		'GET',
		'/v3/policies',
		z.strictObject({
			limit: z.int().optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputPolicyObject),
			next_cursor: z.string().optional(),
		}),
		'List policies',
		'read',
	),
	'policies.updatePolicy': operation(
		'policies.updatePolicy',
		'PUT',
		'/v3/policies/{policy_id}',
		z.strictObject({
			policy_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().min(1).max(256).optional(),
				limits: z
					.strictObject({
						limit_attachment_size_limit: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						limit_attachment_count_limit: z.int().min(0).optional(),
						limit_attachment_allowed_types: z.array(z.string()).optional(),
						limit_size_total_mime: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						limit_storage_total: z.number().refine(Number.isInteger).optional(),
						limit_count_daily_message_received: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						limit_count_daily_email_sent: z
							.number()
							.refine(Number.isInteger)
							.optional(),
						limit_inbox_retention_period: z.int().min(-1).optional(),
						limit_spam_retention_period: z.int().min(-1).optional(),
					})
					.optional(),
				rules: z.array(z.string()).optional(),
				spam_detection: z
					.strictObject({
						use_list_dnsbl: z.boolean().optional(),
						use_header_anomaly_detection: z.boolean().optional(),
						spam_sensitivity: z.number().min(0.1).max(5).optional(),
					})
					.optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputPolicyObject }),
		'Update a policy',
		'destructive',
	),
	'providers.detectProviderByEmail': operation(
		'providers.detectProviderByEmail',
		'POST',
		'/v3/providers/detect',
		z.strictObject({
			email: z.string(),
			all_provider_types: z.boolean().optional(),
			client_id: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputAutodetectObject,
		}),
		'Detect provider',
		'write',
	),
	'resources.listRoomResources': operation(
		'resources.listRoomResources',
		'GET',
		'/v3/grants/{grant_id}/resources',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputresource),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return room resource information',
		'read',
	),
	'ruleEvaluations.listRuleEvaluations': operation(
		'ruleEvaluations.listRuleEvaluations',
		'GET',
		'/v3/grants/{grant_id}/rule-evaluations',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputGrantRuleEvaluationObject),
		}),
		'List rule evaluations',
		'read',
	),
	'rules.createRule': operation(
		'rules.createRule',
		'POST',
		'/v3/rules',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1).max(256),
				description: z.string().optional(),
				priority: z.int().min(0).max(1000).optional(),
				enabled: z.boolean().optional(),
				trigger: z.enum(['inbound', 'outbound']).optional(),
				match: z.strictObject({
					operator: z.enum(['any', 'all']).optional(),
					conditions: z
						.array(
							z.strictObject({
								field: z.enum([
									'from.address',
									'from.domain',
									'from.tld',
									'recipient.address',
									'recipient.domain',
									'recipient.tld',
									'outbound.type',
								]),
								operator: z.enum(['is', 'is_not', 'contains', 'in_list']),
								value: z.union([
									z.string().max(500),
									z.array(z.string()).min(1).max(10),
								]),
							}),
						)
						.min(1)
						.max(50),
				}),
				actions: z
					.array(
						z.strictObject({
							type: z.enum([
								'block',
								'mark_as_spam',
								'assign_to_folder',
								'mark_as_read',
								'mark_as_starred',
								'archive',
								'trash',
							]),
							value: z.string().optional(),
						}),
					)
					.min(1)
					.max(20),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputRuleObject }),
		'Create a rule',
		'destructive',
	),
	'rules.deleteRule': operation(
		'rules.deleteRule',
		'DELETE',
		'/v3/rules/{rule_id}',
		z.strictObject({
			rule_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ request_id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete a rule',
		'destructive',
	),
	'rules.getRule': operation(
		'rules.getRule',
		'GET',
		'/v3/rules/{rule_id}',
		z.strictObject({
			rule_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputRuleObject }),
		'Get a rule',
		'read',
	),
	'rules.listRules': operation(
		'rules.listRules',
		'GET',
		'/v3/rules',
		z.strictObject({
			limit: z.int().min(1).max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					items: z.array(outputRuleObject).optional(),
					next_cursor: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'List rules',
		'read',
	),
	'rules.updateRule': operation(
		'rules.updateRule',
		'PUT',
		'/v3/rules/{rule_id}',
		z.strictObject({
			rule_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().min(1).max(256).optional(),
				description: z.string().optional(),
				priority: z.int().min(0).max(1000).optional(),
				enabled: z.boolean().optional(),
				trigger: z.enum(['inbound', 'outbound']).optional(),
				match: z
					.strictObject({
						operator: z.enum(['any', 'all']).optional(),
						conditions: z
							.array(
								z.strictObject({
									field: z
										.enum([
											'from.address',
											'from.domain',
											'from.tld',
											'recipient.address',
											'recipient.domain',
											'recipient.tld',
											'outbound.type',
										])
										.optional(),
									operator: z
										.enum(['is', 'is_not', 'contains', 'in_list'])
										.optional(),
									value: z
										.union([
											z.string().max(500),
											z.array(z.string()).min(1).max(10),
										])
										.optional(),
								}),
							)
							.min(1)
							.max(50)
							.optional(),
					})
					.optional(),
				actions: z
					.array(
						z.strictObject({
							type: z
								.enum([
									'block',
									'mark_as_spam',
									'assign_to_folder',
									'mark_as_read',
									'mark_as_starred',
									'archive',
									'trash',
								])
								.optional(),
							value: z.string().optional(),
						}),
					)
					.min(1)
					.max(20)
					.optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputRuleObject }),
		'Update a rule',
		'destructive',
	),
	'scheduling.createGroupEvent': operation(
		'scheduling.createGroupEvent',
		'POST',
		'/v3/grants/{grant_id}/scheduling/configurations/{configuration_id}/group-events',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				calendar_id: z.string(),
				capacity: z.int().min(1).max(500).optional(),
				conferencing: z
					.union([
						inputeventconferencingrequest,
						z.record(z.string(), z.json()),
					])
					.optional(),
				description: z.string().optional(),
				location: z.string().max(255).optional(),
				hide_participants: z.boolean().optional(),
				notify_participants: z.boolean().optional(),
				participants: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							email: z.string(),
							is_organizer: z.boolean().optional(),
						}),
					)
					.min(1),
				recurrence: inputgroupeventrecurrence.optional(),
				title: z.string().max(1024),
				when: z.union([inputeventtimespan, z.record(z.string(), z.json())]),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					busy: z.boolean().optional(),
					calendar_id: outputeventcalendarid.optional(),
					conferencing: outputeventconferencingresponse.optional(),
					created_at: outputeventcreatedat.optional(),
					creator: z
						.object({
							name: z.string().optional(),
							email: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
					description: z.string().nullable().optional(),
					text_description: z.string().nullable().optional(),
					hide_participants: z.boolean().optional(),
					grant_id: outputgrantid.optional(),
					html_link: outputeventhtmllink.optional(),
					ical_uid: outputeventicaluid.optional(),
					id: outputeventid.optional(),
					is_owner: outputeventisowner.optional(),
					location: z.string().nullable().optional(),
					master_event_id: z.string().nullable().optional(),
					metadata: outputmetadata.optional(),
					object: outputobject.optional(),
					organizer: outputorganizer.optional(),
					participants: outputeventparticipants.optional(),
					resources: z.array(outputeventresources).optional(),
					read_only: outputeventreadonly.optional(),
					reminders: outputeventreminders.optional(),
					recurrence: outputeventrecurrence.optional(),
					sequence: z.number().refine(Number.isInteger).optional(),
					status: outputeventstatus.optional(),
					title: z.string().optional(),
					updated_at: outputeventupdatedat.optional(),
					visibility: outputeventvisibility.optional(),
					when: outputeventwhenresponse.optional(),
					original_start_time: z.number().refine(Number.isInteger).optional(),
					notetaker: outputeventsync.optional(),
					capacity: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Create group event',
		'destructive',
	),
	'scheduling.deleteBookingsId': operation(
		'scheduling.deleteBookingsId',
		'DELETE',
		'/v3/scheduling/bookings/{booking_id}',
		z.strictObject({
			booking_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z.string().optional(),
			slug: z.string().optional(),
			client_id: z.string().optional(),
			body: z.strictObject({ cancellation_reason: z.string().optional() }),
		}),
		z.object({ request_id: z.string() }),
		'Delete a booking',
		'destructive',
	),
	'scheduling.deleteConfigurationsId': operation(
		'scheduling.deleteConfigurationsId',
		'DELETE',
		'/v3/grants/{grant_id}/scheduling/configurations/{configuration_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a Configuration',
		'destructive',
	),
	'scheduling.deleteGroupEvent': operation(
		'scheduling.deleteGroupEvent',
		'DELETE',
		'/v3/grants/{grant_id}/scheduling/configurations/{configuration_id}/group-events/{event_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			event_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z.string(),
		}),
		z.object({ request_id: z.string() }),
		'Delete a group event',
		'destructive',
	),
	'scheduling.getAvailability': operation(
		'scheduling.getAvailability',
		'GET',
		'/v3/scheduling/availability',
		z.strictObject({
			start_time: z.number().refine(Number.isInteger),
			end_time: z.number().refine(Number.isInteger),
			configuration_id: z.string().optional(),
			slug: z.string().optional(),
			client_id: z.string().optional(),
			booking_id: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputavailabilityresponse,
		}),
		'Get availability',
		'read',
	),
	'scheduling.getBookingsId': operation(
		'scheduling.getBookingsId',
		'GET',
		'/v3/scheduling/bookings/{booking_id}',
		z.strictObject({
			booking_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z.string().optional(),
			slug: z.string().optional(),
			client_id: z.string().optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputbooking }),
		'Return a booking',
		'read',
	),
	'scheduling.getConfigurations': operation(
		'scheduling.getConfigurations',
		'GET',
		'/v3/grants/{grant_id}/scheduling/configurations',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
			order_direction: z.enum(['ASC', 'DESC']).optional(),
			created_at_from: z.number().refine(Number.isInteger).optional(),
			created_at_to: z.number().refine(Number.isInteger).optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(
				z.union([
					z.object({
						appearance: z.record(z.string(), z.json()).nullable().optional(),
						availability: z
							.object({
								availability_rules: z
									.object({
										availability_method: z.string().optional(),
										buffer: z
											.object({
												after: z.number().refine(Number.isInteger).optional(),
												before: z.number().refine(Number.isInteger).optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											)
											.optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								duration_minutes: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								interval_minutes: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								round_to: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						event_booking: z
							.object({
								booking_type: z.string().optional(),
								disable_emails: z.boolean().nullable().optional(),
								conferencing: outputeventconferencingrequest.optional(),
								description: outputdescription.optional(),
								hide_participants: z.boolean().nullable().optional(),
								location: z.string().optional(),
								notify_participants: z.boolean().nullable().optional(),
								reminders: z
									.array(
										z
											.object({
												minutes_before_event: z
													.number()
													.refine(Number.isInteger)
													.optional(),
												recipient: z.string().optional(),
												type: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
								timezone: z.string().optional(),
								title: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						booking_url: z.string().optional(),
						id: z.string().optional(),
						name: z.string().optional(),
						participants: z.array(
							z
								.object({
									availability: z
										.object({
											calendar_ids: z.array(z.string()).optional(),
											open_hours: z
												.array(
													z
														.object({
															days: z
																.array(z.number().refine(Number.isInteger))
																.optional(),
															end: z.string().optional(),
															exdates: z.array(z.string()).optional(),
															start: z.string().optional(),
															timezone: z.string().optional(),
														})
														.refine(
															(value) => Object.keys(value).length > 0,
															'Missing result fields',
														),
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									booking: z
										.object({ calendar_id: z.string().optional() })
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									grant_id: outputpropertiesgrantid.optional(),
									email: z.string().optional(),
									name: z.string().optional(),
									is_organizer: z.boolean().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						),
						requires_session_auth: z.boolean().nullable().optional(),
						scheduler: z
							.object({
								additional_fields: z
									.object({
										example_field: z
											.object({
												label: z.string().optional(),
												order: z.number().refine(Number.isInteger).optional(),
												required: z.boolean().optional(),
												type: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											)
											.optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								available_days_in_future: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								cancellation_policy: outputcancellationpolicy.optional(),
								rescheduling_url: outputreschedulingurl.optional(),
								cancellation_url: outputcancellationurl.optional(),
								organizer_confirmation_url:
									outputorganizerconfirmationurl.optional(),
								confirmation_redirect_url:
									outputconfirmationredirecturl.optional(),
								hide_rescheduling_options:
									outputhidereschedulingoptions.optional(),
								hide_cancellation_options:
									outputhidecancellationoptions.optional(),
								hide_additional_guests: outputhideadditionalguests.optional(),
								notetaker_settings:
									outputpropertiesnotetakersettings.optional(),
								email_template: z
									.object({
										booking_confirmed: z
											.object({
												body: z.string().optional(),
												title: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											)
											.optional(),
										organizer_locale: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								min_booking_notice: z
									.number()
									.refine(Number.isInteger)
									.nullable()
									.optional(),
								min_cancellation_notice: z
									.number()
									.refine(Number.isInteger)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
						slug: z.string().nullable().optional(),
					}),
					z.object({
						appearance: z.record(z.string(), z.json()).nullable().optional(),
						group_booking: z
							.object({
								booking_type: z.string().optional(),
								calendar_id: z.string().optional(),
								default_capacity: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								disable_emails: z.boolean().nullable().optional(),
								reminders: z
									.array(
										z
											.object({
												minutes_before_event: z
													.number()
													.refine(Number.isInteger)
													.optional(),
												recipient: z.string().optional(),
												type: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						booking_url: z.string().optional(),
						id: z.string().optional(),
						name: z.string().optional(),
						requires_session_auth: z.boolean().nullable().optional(),
						scheduler: z
							.object({
								available_days_in_future: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								cancellation_policy: outputcancellationpolicy.optional(),
								rescheduling_url: outputreschedulingurl.optional(),
								cancellation_url: outputcancellationurl.optional(),
								organizer_confirmation_url:
									outputorganizerconfirmationurl.optional(),
								confirmation_redirect_url:
									outputconfirmationredirecturl.optional(),
								hide_rescheduling_options:
									outputhidereschedulingoptions.optional(),
								hide_cancellation_options:
									outputhidecancellationoptions.optional(),
								hide_additional_guests: outputhideadditionalguests.optional(),
								notetaker_settings:
									outputpropertiesnotetakersettings.optional(),
								email_template: z
									.object({
										booking_confirmed: z
											.object({
												body: z.string().optional(),
												title: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											)
											.optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								min_booking_notice: z
									.number()
									.refine(Number.isInteger)
									.nullable()
									.optional(),
								min_cancellation_notice: z
									.number()
									.refine(Number.isInteger)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
						slug: z.string().nullable().optional(),
						type: z.enum(['group']),
					}),
				]),
			),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all Configuration objects',
		'read',
	),
	'scheduling.getConfigurationsId': operation(
		'scheduling.getConfigurationsId',
		'GET',
		'/v3/grants/{grant_id}/scheduling/configurations/{configuration_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.union([
			z
				.object({
					request_id: z.string().optional(),
					data: z
						.object({
							appearance: z.record(z.string(), z.json()).nullable().optional(),
							availability: z
								.object({
									availability_rules: z
										.object({
											availability_method: z.string().optional(),
											buffer: z
												.object({
													after: z.number().refine(Number.isInteger).optional(),
													before: z
														.number()
														.refine(Number.isInteger)
														.optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									duration_minutes: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									interval_minutes: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									round_to: z.number().refine(Number.isInteger).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							event_booking: z
								.object({
									booking_type: z.string().optional(),
									disable_emails: z.boolean().nullable().optional(),
									conferencing: outputeventconferencingrequest.optional(),
									description: outputdescription.optional(),
									hide_participants: z.boolean().nullable().optional(),
									location: z.string().optional(),
									notify_participants: z.boolean().nullable().optional(),
									reminders: z
										.array(
											z
												.object({
													minutes_before_event: z
														.number()
														.refine(Number.isInteger)
														.optional(),
													recipient: z.string().optional(),
													type: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												),
										)
										.optional(),
									timezone: z.string().optional(),
									title: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							booking_url: z.string().optional(),
							id: z.string().optional(),
							name: z.string().optional(),
							participants: z
								.array(
									z
										.object({
											availability: z
												.object({
													calendar_ids: z.array(z.string()).optional(),
													open_hours: z
														.array(
															z
																.object({
																	days: z
																		.array(z.number().refine(Number.isInteger))
																		.optional(),
																	end: z.string().optional(),
																	exdates: z.array(z.string()).optional(),
																	start: z.string().optional(),
																	timezone: z.string().optional(),
																})
																.refine(
																	(value) => Object.keys(value).length > 0,
																	'Missing result fields',
																),
														)
														.optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
											booking: z
												.object({ calendar_id: z.string().optional() })
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
											grant_id: outputpropertiesgrantid.optional(),
											email: z.string().optional(),
											name: z.string().optional(),
											is_organizer: z.boolean().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								)
								.optional(),
							requires_session_auth: z.boolean().nullable().optional(),
							scheduler: z
								.object({
									additional_fields: z
										.object({
											example_field: z
												.object({
													label: z.string().optional(),
													order: z.number().refine(Number.isInteger).optional(),
													required: z.boolean().optional(),
													type: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									available_days_in_future: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									cancellation_policy: outputcancellationpolicy.optional(),
									rescheduling_url: outputreschedulingurl.optional(),
									cancellation_url: outputcancellationurl.optional(),
									organizer_confirmation_url:
										outputorganizerconfirmationurl.optional(),
									confirmation_redirect_url:
										outputconfirmationredirecturl.optional(),
									hide_rescheduling_options:
										outputhidereschedulingoptions.optional(),
									hide_cancellation_options:
										outputhidecancellationoptions.optional(),
									hide_additional_guests: outputhideadditionalguests.optional(),
									notetaker_settings:
										outputpropertiesnotetakersettings.optional(),
									email_template: z
										.object({
											booking_confirmed: z
												.object({
													body: z.string().optional(),
													title: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
											organizer_locale: z.string().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									min_booking_notice: z
										.number()
										.refine(Number.isInteger)
										.nullable()
										.optional(),
									min_cancellation_notice: z
										.number()
										.refine(Number.isInteger)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							slug: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
			z
				.object({
					request_id: z.string().optional(),
					data: z
						.object({
							appearance: z.record(z.string(), z.json()).nullable().optional(),
							group_booking: z
								.object({
									booking_type: z.string().optional(),
									calendar_id: z.string().optional(),
									default_capacity: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									disable_emails: z.boolean().nullable().optional(),
									reminders: z
										.array(
											z
												.object({
													minutes_before_event: z
														.number()
														.refine(Number.isInteger)
														.optional(),
													recipient: z.string().optional(),
													type: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												),
										)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							booking_url: z.string().optional(),
							id: z.string().optional(),
							name: z.string().optional(),
							requires_session_auth: z.boolean().nullable().optional(),
							scheduler: z
								.object({
									available_days_in_future: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									cancellation_policy: outputcancellationpolicy.optional(),
									rescheduling_url: outputreschedulingurl.optional(),
									cancellation_url: outputcancellationurl.optional(),
									organizer_confirmation_url:
										outputorganizerconfirmationurl.optional(),
									confirmation_redirect_url:
										outputconfirmationredirecturl.optional(),
									hide_rescheduling_options:
										outputhidereschedulingoptions.optional(),
									hide_cancellation_options:
										outputhidecancellationoptions.optional(),
									hide_additional_guests: outputhideadditionalguests.optional(),
									notetaker_settings:
										outputpropertiesnotetakersettings.optional(),
									email_template: z
										.object({
											booking_confirmed: z
												.object({
													body: z.string().optional(),
													title: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									min_booking_notice: z
										.number()
										.refine(Number.isInteger)
										.nullable()
										.optional(),
									min_cancellation_notice: z
										.number()
										.refine(Number.isInteger)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							slug: z.string().nullable().optional(),
							type: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		]),
		'Return a Configuration',
		'read',
	),
	'scheduling.getGroupEvents': operation(
		'scheduling.getGroupEvents',
		'GET',
		'/v3/grants/{grant_id}/scheduling/configurations/{configuration_id}/group-events',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			calendar_id: z.string(),
			start_time: z.int(),
			end_time: z.int(),
			show_all: z.boolean().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(
				z
					.object({
						event: z
							.object({
								busy: z.boolean().optional(),
								calendar_id: outputeventcalendarid.optional(),
								conferencing: outputeventconferencingresponse.optional(),
								created_at: outputeventcreatedat.optional(),
								creator: z
									.object({
										name: z.string().optional(),
										email: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								description: z.string().nullable().optional(),
								text_description: z.string().nullable().optional(),
								hide_participants: z.boolean().optional(),
								grant_id: outputgrantid.optional(),
								html_link: outputeventhtmllink.optional(),
								ical_uid: outputeventicaluid.optional(),
								id: outputeventid.optional(),
								is_owner: outputeventisowner.optional(),
								location: z.string().nullable().optional(),
								master_event_id: z.string().nullable().optional(),
								metadata: outputmetadata.optional(),
								object: outputobject.optional(),
								organizer: outputorganizer.optional(),
								participants: outputeventparticipants.optional(),
								resources: z.array(outputeventresources).optional(),
								read_only: outputeventreadonly.optional(),
								reminders: outputeventreminders.optional(),
								recurrence: outputeventrecurrence.optional(),
								sequence: z.number().refine(Number.isInteger).optional(),
								status: outputeventstatus.optional(),
								title: z.string().optional(),
								updated_at: outputeventupdatedat.optional(),
								visibility: outputeventvisibility.optional(),
								when: outputeventwhenresponse.optional(),
								original_start_time: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								notetaker: outputeventsync.optional(),
								capacity: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
						group_event_info: outputgroupeventinfo.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'Get all group events',
		'read',
	),
	'scheduling.importGroupEvents': operation(
		'scheduling.importGroupEvents',
		'POST',
		'/v3/grants/{grant_id}/scheduling/configurations/{configuration_id}/import-group-events',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.array(
				z.strictObject({
					calendar_id: z.string(),
					capacity: z.int().min(5).max(500),
					event_id: z.string(),
					exceptions: z
						.array(
							z.strictObject({
								capacity: z.int(),
								event_id: z.string(),
								participants: z
									.array(
										z.strictObject({
											name: z.string().optional(),
											email: z.string().optional(),
										}),
									)
									.optional(),
							}),
						)
						.optional(),
					participants: z
						.array(
							z.strictObject({
								name: z.string().optional(),
								email: z.string().optional(),
							}),
						)
						.optional(),
				}),
			),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputimportgroupeventresponse,
		}),
		'Import group events',
		'destructive',
	),
	'scheduling.patchBookingsId': operation(
		'scheduling.patchBookingsId',
		'PATCH',
		'/v3/scheduling/bookings/{booking_id}',
		z.strictObject({
			booking_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z.string().optional(),
			slug: z.string().optional(),
			client_id: z.string().optional(),
			body: z.union([inputbookingupdate, inputbookingupdategroup]),
		}),
		z.object({ request_id: z.string().optional(), data: outputbooking }),
		'Reschedule a booking',
		'destructive',
	),
	'scheduling.postBookings': operation(
		'scheduling.postBookings',
		'POST',
		'/v3/scheduling/bookings',
		z.strictObject({
			timezone: z.string().optional(),
			configuration_id: z.string().optional(),
			slug: z.string().optional(),
			client_id: z.string().optional(),
			body: inputbookingcreate,
		}),
		z.object({ request_id: z.string().optional(), data: outputbooking }),
		'Book an event',
		'destructive',
	),
	'scheduling.postConfigurations': operation(
		'scheduling.postConfigurations',
		'POST',
		'/v3/grants/{grant_id}/scheduling/configurations',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.union([inputconfiguration2, inputgroupconfiguration]),
		}),
		z.union([
			z
				.object({
					request_id: z.string().optional(),
					data: z
						.object({
							appearance: z.record(z.string(), z.json()).nullable().optional(),
							availability: z
								.object({
									availability_rules: z
										.object({
											availability_method: z.string().optional(),
											buffer: z
												.object({
													after: z.number().refine(Number.isInteger).optional(),
													before: z
														.number()
														.refine(Number.isInteger)
														.optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									duration_minutes: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									interval_minutes: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									round_to: z.number().refine(Number.isInteger).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							event_booking: z
								.object({
									booking_type: z.string().optional(),
									disable_emails: z.boolean().nullable().optional(),
									conferencing: outputeventconferencingrequest.optional(),
									description: outputdescription.optional(),
									hide_participants: z.boolean().nullable().optional(),
									location: z.string().optional(),
									notify_participants: z.boolean().nullable().optional(),
									reminders: z
										.array(
											z
												.object({
													minutes_before_event: z
														.number()
														.refine(Number.isInteger)
														.optional(),
													recipient: z.string().optional(),
													type: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												),
										)
										.optional(),
									timezone: z.string().optional(),
									title: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							booking_url: z.string().optional(),
							id: z.string().optional(),
							name: z.string().optional(),
							participants: z
								.array(
									z
										.object({
											availability: z
												.object({
													calendar_ids: z.array(z.string()).optional(),
													open_hours: z
														.array(
															z
																.object({
																	days: z
																		.array(z.number().refine(Number.isInteger))
																		.optional(),
																	end: z.string().optional(),
																	exdates: z.array(z.string()).optional(),
																	start: z.string().optional(),
																	timezone: z.string().optional(),
																})
																.refine(
																	(value) => Object.keys(value).length > 0,
																	'Missing result fields',
																),
														)
														.optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
											booking: z
												.object({ calendar_id: z.string().optional() })
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
											grant_id: outputpropertiesgrantid.optional(),
											email: z.string().optional(),
											name: z.string().optional(),
											is_organizer: z.boolean().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								)
								.optional(),
							requires_session_auth: z.boolean().nullable().optional(),
							scheduler: z
								.object({
									additional_fields: z
										.object({
											example_field: z
												.object({
													label: z.string().optional(),
													order: z.number().refine(Number.isInteger).optional(),
													required: z.boolean().optional(),
													type: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									available_days_in_future: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									cancellation_policy: outputcancellationpolicy.optional(),
									rescheduling_url: outputreschedulingurl.optional(),
									cancellation_url: outputcancellationurl.optional(),
									organizer_confirmation_url:
										outputorganizerconfirmationurl.optional(),
									confirmation_redirect_url:
										outputconfirmationredirecturl.optional(),
									hide_rescheduling_options:
										outputhidereschedulingoptions.optional(),
									hide_cancellation_options:
										outputhidecancellationoptions.optional(),
									hide_additional_guests: outputhideadditionalguests.optional(),
									notetaker_settings:
										outputpropertiesnotetakersettings.optional(),
									email_template: z
										.object({
											booking_confirmed: z
												.object({
													body: z.string().optional(),
													title: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
											organizer_locale: z.string().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									min_booking_notice: z
										.number()
										.refine(Number.isInteger)
										.nullable()
										.optional(),
									min_cancellation_notice: z
										.number()
										.refine(Number.isInteger)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							slug: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
			z
				.object({
					request_id: z.string().optional(),
					data: z
						.object({
							appearance: z.record(z.string(), z.json()).nullable().optional(),
							group_booking: z
								.object({
									booking_type: z.string().optional(),
									calendar_id: z.string().optional(),
									default_capacity: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									disable_emails: z.boolean().nullable().optional(),
									reminders: z
										.array(
											z
												.object({
													minutes_before_event: z
														.number()
														.refine(Number.isInteger)
														.optional(),
													recipient: z.string().optional(),
													type: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												),
										)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							booking_url: z.string().optional(),
							id: z.string().optional(),
							name: z.string().optional(),
							requires_session_auth: z.boolean().nullable().optional(),
							scheduler: z
								.object({
									available_days_in_future: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									cancellation_policy: outputcancellationpolicy.optional(),
									rescheduling_url: outputreschedulingurl.optional(),
									cancellation_url: outputcancellationurl.optional(),
									organizer_confirmation_url:
										outputorganizerconfirmationurl.optional(),
									confirmation_redirect_url:
										outputconfirmationredirecturl.optional(),
									hide_rescheduling_options:
										outputhidereschedulingoptions.optional(),
									hide_cancellation_options:
										outputhidecancellationoptions.optional(),
									hide_additional_guests: outputhideadditionalguests.optional(),
									notetaker_settings:
										outputpropertiesnotetakersettings.optional(),
									email_template: z
										.object({
											booking_confirmed: z
												.object({
													body: z.string().optional(),
													title: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									min_booking_notice: z
										.number()
										.refine(Number.isInteger)
										.nullable()
										.optional(),
									min_cancellation_notice: z
										.number()
										.refine(Number.isInteger)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							slug: z.string().nullable().optional(),
							type: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		]),
		'Create Configuration',
		'write',
	),
	'scheduling.putBookingsId': operation(
		'scheduling.putBookingsId',
		'PUT',
		'/v3/scheduling/bookings/{booking_id}',
		z.strictObject({
			booking_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z.string().optional(),
			slug: z.string().optional(),
			client_id: z.string().optional(),
			body: inputbookingconfirm,
		}),
		z.union([
			z.object({
				request_id: z.string(),
				data: z
					.object({
						booking_id: z.string().optional(),
						booking_ref: z.string().optional(),
						calendar_id: z.string().optional(),
						conferencing: outputeventconferencingresponse.optional(),
						description: z.string().optional(),
						event_id: z.string().optional(),
						location: z.string().optional(),
						notetaker_id: z.string().optional(),
						organizer: z
							.object({
								email: z.string().optional(),
								name: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
						status: z.enum(['booked', 'cancelled', 'pending']).optional(),
						title: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			}),
			z.object({ request_id: z.string() }),
		]),
		'Confirm a booking',
		'destructive',
	),
	'scheduling.putConfigurationsId': operation(
		'scheduling.putConfigurationsId',
		'PUT',
		'/v3/grants/{grant_id}/scheduling/configurations/{configuration_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.union([inputconfigurationupdate, inputgroupconfigurationupdate]),
		}),
		z.union([
			z
				.object({
					request_id: z.string().optional(),
					data: z
						.object({
							appearance: z.record(z.string(), z.json()).nullable().optional(),
							availability: z
								.object({
									availability_rules: z
										.object({
											availability_method: z.string().optional(),
											buffer: z
												.object({
													after: z.number().refine(Number.isInteger).optional(),
													before: z
														.number()
														.refine(Number.isInteger)
														.optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									duration_minutes: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									interval_minutes: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									round_to: z.number().refine(Number.isInteger).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							event_booking: z
								.object({
									booking_type: z.string().optional(),
									disable_emails: z.boolean().nullable().optional(),
									conferencing: outputeventconferencingrequest.optional(),
									description: outputdescription.optional(),
									hide_participants: z.boolean().nullable().optional(),
									location: z.string().optional(),
									notify_participants: z.boolean().nullable().optional(),
									reminders: z
										.array(
											z
												.object({
													minutes_before_event: z
														.number()
														.refine(Number.isInteger)
														.optional(),
													recipient: z.string().optional(),
													type: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												),
										)
										.optional(),
									timezone: z.string().optional(),
									title: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							booking_url: z.string().optional(),
							id: z.string().optional(),
							name: z.string().optional(),
							participants: z
								.array(
									z
										.object({
											availability: z
												.object({
													calendar_ids: z.array(z.string()).optional(),
													open_hours: z
														.array(
															z
																.object({
																	days: z
																		.array(z.number().refine(Number.isInteger))
																		.optional(),
																	end: z.string().optional(),
																	exdates: z.array(z.string()).optional(),
																	start: z.string().optional(),
																	timezone: z.string().optional(),
																})
																.refine(
																	(value) => Object.keys(value).length > 0,
																	'Missing result fields',
																),
														)
														.optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
											booking: z
												.object({ calendar_id: z.string().optional() })
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
											grant_id: outputpropertiesgrantid.optional(),
											email: z.string().optional(),
											name: z.string().optional(),
											is_organizer: z.boolean().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								)
								.optional(),
							requires_session_auth: z.boolean().nullable().optional(),
							scheduler: z
								.object({
									additional_fields: z
										.object({
											example_field: z
												.object({
													label: z.string().optional(),
													order: z.number().refine(Number.isInteger).optional(),
													required: z.boolean().optional(),
													type: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									available_days_in_future: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									cancellation_policy: outputcancellationpolicy.optional(),
									rescheduling_url: outputreschedulingurl.optional(),
									cancellation_url: outputcancellationurl.optional(),
									organizer_confirmation_url:
										outputorganizerconfirmationurl.optional(),
									confirmation_redirect_url:
										outputconfirmationredirecturl.optional(),
									hide_rescheduling_options:
										outputhidereschedulingoptions.optional(),
									hide_cancellation_options:
										outputhidecancellationoptions.optional(),
									hide_additional_guests: outputhideadditionalguests.optional(),
									notetaker_settings:
										outputpropertiesnotetakersettings.optional(),
									email_template: z
										.object({
											booking_confirmed: z
												.object({
													body: z.string().optional(),
													title: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
											organizer_locale: z.string().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									min_booking_notice: z
										.number()
										.refine(Number.isInteger)
										.nullable()
										.optional(),
									min_cancellation_notice: z
										.number()
										.refine(Number.isInteger)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							slug: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
			z
				.object({
					request_id: z.string().optional(),
					data: z
						.object({
							appearance: z.record(z.string(), z.json()).nullable().optional(),
							group_booking: z
								.object({
									booking_type: z.string().optional(),
									calendar_id: z.string().optional(),
									default_capacity: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									disable_emails: z.boolean().nullable().optional(),
									reminders: z
										.array(
											z
												.object({
													minutes_before_event: z
														.number()
														.refine(Number.isInteger)
														.optional(),
													recipient: z.string().optional(),
													type: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												),
										)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							booking_url: z.string().optional(),
							id: z.string().optional(),
							name: z.string().optional(),
							requires_session_auth: z.boolean().nullable().optional(),
							scheduler: z
								.object({
									available_days_in_future: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									cancellation_policy: outputcancellationpolicy.optional(),
									rescheduling_url: outputreschedulingurl.optional(),
									cancellation_url: outputcancellationurl.optional(),
									organizer_confirmation_url:
										outputorganizerconfirmationurl.optional(),
									confirmation_redirect_url:
										outputconfirmationredirecturl.optional(),
									hide_rescheduling_options:
										outputhidereschedulingoptions.optional(),
									hide_cancellation_options:
										outputhidecancellationoptions.optional(),
									hide_additional_guests: outputhideadditionalguests.optional(),
									notetaker_settings:
										outputpropertiesnotetakersettings.optional(),
									email_template: z
										.object({
											booking_confirmed: z
												.object({
													body: z.string().optional(),
													title: z.string().optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									min_booking_notice: z
										.number()
										.refine(Number.isInteger)
										.nullable()
										.optional(),
									min_cancellation_notice: z
										.number()
										.refine(Number.isInteger)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							slug: z.string().nullable().optional(),
							type: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		]),
		'Update Configuration',
		'write',
	),
	'scheduling.putGroupEvent': operation(
		'scheduling.putGroupEvent',
		'PUT',
		'/v3/grants/{grant_id}/scheduling/configurations/{configuration_id}/group-events/{event_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			configuration_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			event_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				calendar_id: z.string(),
				capacity: z.int().min(1).max(500).optional(),
				conferencing: z
					.union([
						inputeventconferencingrequest,
						z.record(z.string(), z.json()),
					])
					.optional(),
				description: z.string().optional(),
				location: z.string().max(255).optional(),
				hide_participants: z.boolean().optional(),
				notify_participants: z.boolean().optional(),
				participants: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							email: z.string(),
							is_organizer: z.boolean().optional(),
						}),
					)
					.optional(),
				recurrence: inputgroupeventrecurrence.optional(),
				title: z.string().max(1024).optional(),
				when: z
					.union([inputeventtimespan, z.record(z.string(), z.json())])
					.optional(),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					busy: z.boolean().optional(),
					calendar_id: outputeventcalendarid.optional(),
					conferencing: outputeventconferencingresponse.optional(),
					created_at: outputeventcreatedat.optional(),
					creator: z
						.object({
							name: z.string().optional(),
							email: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
					description: z.string().nullable().optional(),
					text_description: z.string().nullable().optional(),
					hide_participants: z.boolean().optional(),
					grant_id: outputgrantid.optional(),
					html_link: outputeventhtmllink.optional(),
					ical_uid: outputeventicaluid.optional(),
					id: outputeventid.optional(),
					is_owner: outputeventisowner.optional(),
					location: z.string().nullable().optional(),
					master_event_id: z.string().nullable().optional(),
					metadata: outputmetadata.optional(),
					object: outputobject.optional(),
					organizer: outputorganizer.optional(),
					participants: outputeventparticipants.optional(),
					resources: z.array(outputeventresources).optional(),
					read_only: outputeventreadonly.optional(),
					reminders: outputeventreminders.optional(),
					recurrence: outputeventrecurrence.optional(),
					sequence: z.number().refine(Number.isInteger).optional(),
					status: outputeventstatus.optional(),
					title: z.string().optional(),
					updated_at: outputeventupdatedat.optional(),
					visibility: outputeventvisibility.optional(),
					when: outputeventwhenresponse.optional(),
					original_start_time: z.number().refine(Number.isInteger).optional(),
					notetaker: outputeventsync.optional(),
					capacity: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Update a group event',
		'destructive',
	),
	'scheduling.validateTimeSlot': operation(
		'scheduling.validateTimeSlot',
		'POST',
		'/v3/scheduling/configurations/{configuration_id}/group-events/validate-timeslot',
		z.strictObject({
			configuration_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				calendar_id: z.string(),
				end_time: z.number().refine(Number.isInteger),
				event_id: z.string(),
				master_id: z.string().optional(),
				start_time: z.number().refine(Number.isInteger),
			}),
		}),
		z
			.object({ request_id: z.string().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Validate time slot',
		'read',
	),
	'settings.deleteGrantSetting': operation(
		'settings.deleteGrantSetting',
		'DELETE',
		'/v3/grants/{grant_id}/settings/{setting_name}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			setting_name: z
				.enum(['synced-calendars'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a grant setting',
		'destructive',
	),
	'settings.getGrantSetting': operation(
		'settings.getGrantSetting',
		'GET',
		'/v3/grants/{grant_id}/settings/{setting_name}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			setting_name: z
				.enum(['synced-calendars'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputGrantSettingsObject,
		}),
		'Get a grant setting',
		'read',
	),
	'settings.getGrantSettings': operation(
		'settings.getGrantSettings',
		'GET',
		'/v3/grants/{grant_id}/settings',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputGrantSettingsObject,
		}),
		'Get grant settings',
		'read',
	),
	'settings.putGrantSetting': operation(
		'settings.putGrantSetting',
		'PUT',
		'/v3/grants/{grant_id}/settings/{setting_name}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			setting_name: z
				.enum(['synced-calendars'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				'synced-calendars': z.array(z.string()).min(1).max(50),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputGrantSettingsObject,
		}),
		'Create or replace a grant setting',
		'destructive',
	),
	'signatures.deleteSignature': operation(
		'signatures.deleteSignature',
		'DELETE',
		'/v3/grants/{grant_id}/signatures/{signature_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			signature_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string(),
			data: z
				.object({ id: z.string().optional(), deleted: z.boolean().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Delete a signature',
		'destructive',
	),
	'signatures.getSignature': operation(
		'signatures.getSignature',
		'GET',
		'/v3/grants/{grant_id}/signatures/{signature_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			signature_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string().optional(), data: outputsignature }),
		'Return a signature',
		'read',
	),
	'signatures.listSignatures': operation(
		'signatures.listSignatures',
		'GET',
		'/v3/grants/{grant_id}/signatures',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputsignature),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all signatures',
		'read',
	),
	'signatures.postSignature': operation(
		'signatures.postSignature',
		'POST',
		'/v3/grants/{grant_id}/signatures',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().min(1),
				body: z.string().min(1),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputsignature }),
		'Create a signature',
		'write',
	),
	'signatures.putSignature': operation(
		'signatures.putSignature',
		'PUT',
		'/v3/grants/{grant_id}/signatures/{signature_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			signature_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.json(),
		}),
		z.object({ request_id: z.string().optional(), data: outputsignature }),
		'Update a signature',
		'write',
	),
	'templates.createGrantLevelTemplate': operation(
		'templates.createGrantLevelTemplate',
		'POST',
		'/v3/grants/{grant_id}/templates',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				body: z.string(),
				engine: z.enum(['handlebars', 'mustache']).optional(),
				name: z.string(),
				subject: z.string(),
			}),
		}),
		z.object({ request_id: z.string(), data: outputtemplate }),
		'Create a template',
		'destructive',
	),
	'templates.deleteGrantLevelTemplate': operation(
		'templates.deleteGrantLevelTemplate',
		'DELETE',
		'/v3/grants/{grant_id}/templates/{template_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			template_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a template',
		'destructive',
	),
	'templates.getGrantLevelTemplate': operation(
		'templates.getGrantLevelTemplate',
		'GET',
		'/v3/grants/{grant_id}/templates/{template_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			template_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string(), data: outputtemplate }),
		'Return a template',
		'read',
	),
	'templates.getGrantLevelTemplates': operation(
		'templates.getGrantLevelTemplates',
		'GET',
		'/v3/grants/{grant_id}/templates',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string(),
			data: z.array(outputtemplate),
			next_cursor: z.string(),
		}),
		'Return all templates',
		'read',
	),
	'templates.renderGrantLevelTemplate': operation(
		'templates.renderGrantLevelTemplate',
		'POST',
		'/v3/grants/{grant_id}/templates/{template_id}/render',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			template_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				strict: z.boolean().optional(),
				variables: z.record(z.string(), z.json()),
			}),
		}),
		z.object({
			request_id: z.string(),
			data: z.object({ body: z.string(), subject: z.string() }),
		}),
		'Render a template',
		'read',
	),
	'templates.renderGrantLevelTemplateHtml': operation(
		'templates.renderGrantLevelTemplateHtml',
		'POST',
		'/v3/grants/{grant_id}/templates/render',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				body: z.string(),
				engine: z.enum(['handlebars', 'mustache']).optional(),
				strict: z.boolean().optional(),
				variables: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.object({ request_id: z.string(), data: z.object({ body: z.string() }) }),
		'Render template as HTML',
		'read',
	),
	'templates.updateGrantLevelTemplate': operation(
		'templates.updateGrantLevelTemplate',
		'PUT',
		'/v3/grants/{grant_id}/templates/{template_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			template_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				body: z.string().optional(),
				engine: z.enum(['handlebars', 'mustache']).optional(),
				name: z.string().optional(),
				subject: z.string().optional(),
			}),
		}),
		z.object({ request_id: z.string(), data: outputtemplate }),
		'Update a template',
		'destructive',
	),
	'threads.deleteThreadsId': operation(
		'threads.deleteThreadsId',
		'DELETE',
		'/v3/grants/{grant_id}/threads/{thread_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			thread_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			shared_folder_id: z.string().optional(),
			shared_from: z.string().optional(),
		}),
		z.object({ request_id: z.string() }),
		'Delete a thread',
		'destructive',
	),
	'threads.getThreadsId': operation(
		'threads.getThreadsId',
		'GET',
		'/v3/grants/{grant_id}/threads/{thread_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			thread_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			shared_folder_id: z.string().optional(),
			shared_from: z.string().optional(),
		}),
		z.object({ request_id: z.string().optional(), data: outputthread }),
		'Return a thread',
		'read',
	),
	'threads.list': operation(
		'threads.list',
		'GET',
		'/v3/grants/{grant_id}/threads',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			any_email: z.string().optional(),
			bcc: z.string().optional(),
			cc: z.string().optional(),
			from: z.string().optional(),
			has_attachment: z.boolean().optional(),
			in: z.string().optional(),
			earliest_message_date: z.int().optional(),
			latest_message_after: z.int().optional(),
			latest_message_before: z.int().optional(),
			limit: z.int().max(50).optional(),
			page_token: z.string().optional(),
			search_query_native: z.string().optional(),
			select: z.string().optional(),
			shared_from: z.string().optional(),
			starred: z.boolean().optional(),
			subject: z.string().optional(),
			to: z.string().optional(),
			unread: z.boolean().optional(),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputthread),
			next_cursor: z.string().nullable().optional(),
		}),
		'Return all threads',
		'read',
	),
	'threads.putThreadsId': operation(
		'threads.putThreadsId',
		'PUT',
		'/v3/grants/{grant_id}/threads/{thread_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			thread_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			select: z.string().optional(),
			shared_folder_id: z.string().optional(),
			shared_from: z.string().optional(),
			body: z.strictObject({
				starred: z.boolean().optional(),
				unread: z.boolean().optional(),
				folders: z.array(z.string()).optional(),
			}),
		}),
		z.object({ request_id: z.string().optional(), data: outputthread }),
		'Update a thread',
		'write',
	),
	'workflows.createGrantWorkflow': operation(
		'workflows.createGrantWorkflow',
		'POST',
		'/v3/grants/{grant_id}/workflows',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				delay: z.int().min(0).optional(),
				is_enabled: z.boolean().optional(),
				name: z.string(),
				template_id: z.string(),
				trigger_event: z.enum([
					'booking.cancelled',
					'booking.created',
					'booking.pending',
					'booking.reminder',
					'booking.rescheduled',
					'calendar.created',
					'calendar.deleted',
					'calendar.updated',
					'contact.deleted',
					'contact.updated',
					'event.created',
					'event.deleted',
					'event.updated',
					'folder.created',
					'folder.deleted',
					'folder.updated',
					'grant.created',
					'grant.deleted',
					'grant.expired',
					'grant.imap_sync_completed',
					'grant.updated',
					'message.bounce_detected',
					'message.link_clicked',
					'message.opened',
					'message.send_failed',
					'message.send_success',
					'notetaker.created',
					'notetaker.deleted',
					'notetaker.media',
					'notetaker.meeting_state',
					'notetaker.speaker.revision',
					'notetaker.transcript.final',
					'notetaker.updated',
					'thread.replied',
				]),
				from: z
					.strictObject({
						email: z.string().optional(),
						name: z.string().optional(),
					})
					.nullable()
					.optional(),
			}),
		}),
		z.object({ request_id: z.string(), data: outputworkflow }),
		'Create a workflow',
		'destructive',
	),
	'workflows.deleteGrantWorkflow': operation(
		'workflows.deleteGrantWorkflow',
		'DELETE',
		'/v3/grants/{grant_id}/workflows/{workflow_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			workflow_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a workflow',
		'destructive',
	),
	'workflows.getGrantWorkflow': operation(
		'workflows.getGrantWorkflow',
		'GET',
		'/v3/grants/{grant_id}/workflows/{workflow_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			workflow_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string(), data: outputworkflow }),
		'Get a workflow',
		'read',
	),
	'workflows.listGrantWorkflows': operation(
		'workflows.listGrantWorkflows',
		'GET',
		'/v3/grants/{grant_id}/workflows',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().max(200).optional(),
			page_token: z.string().optional(),
		}),
		z.object({
			request_id: z.string(),
			data: z.array(outputworkflow),
			next_cursor: z.string(),
		}),
		'Return all workflows',
		'read',
	),
	'workflows.updateGrantWorkflow': operation(
		'workflows.updateGrantWorkflow',
		'PUT',
		'/v3/grants/{grant_id}/workflows/{workflow_id}',
		z.strictObject({
			grant_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			workflow_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				delay: z.int().min(0).optional(),
				is_enabled: z.boolean().optional(),
				name: z.string().optional(),
				template_id: z.string().optional(),
				trigger_event: z
					.enum([
						'booking.cancelled',
						'booking.created',
						'booking.pending',
						'booking.reminder',
						'booking.rescheduled',
						'calendar.created',
						'calendar.deleted',
						'calendar.updated',
						'contact.deleted',
						'contact.updated',
						'event.created',
						'event.deleted',
						'event.updated',
						'folder.created',
						'folder.deleted',
						'folder.updated',
						'grant.created',
						'grant.deleted',
						'grant.expired',
						'grant.imap_sync_completed',
						'grant.updated',
						'message.bounce_detected',
						'message.link_clicked',
						'message.opened',
						'message.send_failed',
						'message.send_success',
						'notetaker.created',
						'notetaker.deleted',
						'notetaker.media',
						'notetaker.meeting_state',
						'notetaker.speaker.revision',
						'notetaker.transcript.final',
						'notetaker.updated',
						'thread.replied',
					])
					.optional(),
				from: z
					.strictObject({
						email: z.string().optional(),
						name: z.string().optional(),
					})
					.nullable()
					.optional(),
			}),
		}),
		z.object({ request_id: z.string(), data: outputworkflow }),
		'Update a workflow',
		'destructive',
	),
	'workspaces.autogroupWorkspace': operation(
		'workspaces.autogroupWorkspace',
		'POST',
		'/v3/workspaces/auto-group',
		z.strictObject({
			body: z.strictObject({
				after_created_at: z.number().optional(),
				invalid_also: z.boolean().optional(),
				specific_domain: z.string().optional(),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					job_id: z.string().optional(),
					message: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Auto-group grants',
		'destructive',
	),
	'workspaces.createWorkspace': operation(
		'workspaces.createWorkspace',
		'POST',
		'/v3/workspaces',
		z.strictObject({
			body: z.strictObject({
				auto_group: z.boolean().optional(),
				domain: z.string().optional(),
				name: z.string(),
				policy_id: z.string().optional(),
				rule_ids: z.array(z.string()).optional(),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputWorkspaceObject,
		}),
		'Create a workspace',
		'write',
	),
	'workspaces.deleteWorkspace': operation(
		'workspaces.deleteWorkspace',
		'DELETE',
		'/v3/workspaces/{workspace_id}',
		z.strictObject({
			workspace_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ request_id: z.string() }),
		'Delete a workspace',
		'destructive',
	),
	'workspaces.getAllWorkspaces': operation(
		'workspaces.getAllWorkspaces',
		'GET',
		'/v3/workspaces',
		z.strictObject({}),
		z.object({
			request_id: z.string().optional(),
			data: z.array(outputWorkspaceObject),
		}),
		'Return all workspaces',
		'read',
	),
	'workspaces.getWorkspace': operation(
		'workspaces.getWorkspace',
		'GET',
		'/v3/workspaces/{workspace_id}',
		z.strictObject({
			workspace_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputWorkspaceObject,
		}),
		'Return a workspace',
		'read',
	),
	'workspaces.manuallyAssignWorkspace': operation(
		'workspaces.manuallyAssignWorkspace',
		'POST',
		'/v3/workspaces/{workspace_id}/manual-assign',
		z.strictObject({
			workspace_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				assign_grants: z.array(z.string()).optional(),
				remove_grants: z.array(z.string()).optional(),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: z
				.object({
					application_id: z.string().optional(),
					domain: z.string().optional(),
					grants_assigned: z.array(z.string()).nullable().optional(),
					grants_removed: z.array(z.string()).nullable().optional(),
					workspace_id: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Update workspace assignments',
		'destructive',
	),
	'workspaces.updateWorkspace': operation(
		'workspaces.updateWorkspace',
		'PATCH',
		'/v3/workspaces/{workspace_id}',
		z.strictObject({
			workspace_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				auto_group: z.boolean().optional(),
				name: z.string().optional(),
				policy_id: z.string().nullable().optional(),
				rule_ids: z.array(z.string()).nullable().optional(),
			}),
		}),
		z.object({
			request_id: z.string().optional(),
			data: outputWorkspaceObject,
		}),
		'Update a workspace',
		'write',
	),
};
export const nylasEndpoints = {
	activity: {
		getMessageSendEvents: operations['activity.getMessageSendEvents'].endpoint,
		getMessageTrackingEvents:
			operations['activity.getMessageTrackingEvents'].endpoint,
		getSendEvent: operations['activity.getSendEvent'].endpoint,
		getTrackingEvent: operations['activity.getTrackingEvent'].endpoint,
		listSendEvents: operations['activity.listSendEvents'].endpoint,
		listTrackingEvents: operations['activity.listTrackingEvents'].endpoint,
	},
	alerts: {
		createSendAlertRule: operations['alerts.createSendAlertRule'].endpoint,
		deleteSendAlertRule: operations['alerts.deleteSendAlertRule'].endpoint,
		getSendAlertRule: operations['alerts.getSendAlertRule'].endpoint,
		listSendAlertRules: operations['alerts.listSendAlertRules'].endpoint,
		updateSendAlertRule: operations['alerts.updateSendAlertRule'].endpoint,
	},
	appNotetakers: {
		cancelStandaloneNotetaker:
			operations['appNotetakers.cancelStandaloneNotetaker'].endpoint,
		createNotetakerConfig:
			operations['appNotetakers.createNotetakerConfig'].endpoint,
		deleteNotetakerConfig:
			operations['appNotetakers.deleteNotetakerConfig'].endpoint,
		deleteStandaloneNotetaker:
			operations['appNotetakers.deleteStandaloneNotetaker'].endpoint,
		getAllNotetakerConfigs:
			operations['appNotetakers.getAllNotetakerConfigs'].endpoint,
		getAllStandaloneNotetakers:
			operations['appNotetakers.getAllStandaloneNotetakers'].endpoint,
		getNotetakerConfig: operations['appNotetakers.getNotetakerConfig'].endpoint,
		getStandaloneNotetaker:
			operations['appNotetakers.getStandaloneNotetaker'].endpoint,
		getStandaloneNotetakerHistory:
			operations['appNotetakers.getStandaloneNotetakerHistory'].endpoint,
		getStandaloneNotetakerMedia:
			operations['appNotetakers.getStandaloneNotetakerMedia'].endpoint,
		inviteStandaloneNotetaker:
			operations['appNotetakers.inviteStandaloneNotetaker'].endpoint,
		postStandaloneNotetakerLeave:
			operations['appNotetakers.postStandaloneNotetakerLeave'].endpoint,
		updateNotetakerConfig:
			operations['appNotetakers.updateNotetakerConfig'].endpoint,
		updateStandaloneNotetaker:
			operations['appNotetakers.updateStandaloneNotetaker'].endpoint,
	},
	appTemplates: {
		createAppLevelTemplate:
			operations['appTemplates.createAppLevelTemplate'].endpoint,
		deleteAppLevelTemplate:
			operations['appTemplates.deleteAppLevelTemplate'].endpoint,
		getAppLevelTemplate:
			operations['appTemplates.getAppLevelTemplate'].endpoint,
		listAppLevelTemplates:
			operations['appTemplates.listAppLevelTemplates'].endpoint,
		renderAppLevelTemplate:
			operations['appTemplates.renderAppLevelTemplate'].endpoint,
		renderTemplateHtml: operations['appTemplates.renderTemplateHtml'].endpoint,
		updateAppLevelTemplate:
			operations['appTemplates.updateAppLevelTemplate'].endpoint,
	},
	appWorkflows: {
		createWorkflow: operations['appWorkflows.createWorkflow'].endpoint,
		deleteWorkflow: operations['appWorkflows.deleteWorkflow'].endpoint,
		getWorkflow: operations['appWorkflows.getWorkflow'].endpoint,
		listWorkflows: operations['appWorkflows.listWorkflows'].endpoint,
		updateWorkflow: operations['appWorkflows.updateWorkflow'].endpoint,
	},
	attachments: {
		getAttachmentsId: operations['attachments.getAttachmentsId'].endpoint,
	},
	calendars: {
		create: operations['calendars.create'].endpoint,
		deleteCalendarsId: operations['calendars.deleteCalendarsId'].endpoint,
		getCalendarsId: operations['calendars.getCalendarsId'].endpoint,
		list: operations['calendars.list'].endpoint,
		postAvailability: operations['calendars.postAvailability'].endpoint,
		postCalendarsFreeBusy:
			operations['calendars.postCalendarsFreeBusy'].endpoint,
		putCalendarsId: operations['calendars.putCalendarsId'].endpoint,
	},
	contacts: {
		create: operations['contacts.create'].endpoint,
		deleteContact: operations['contacts.deleteContact'].endpoint,
		getContact: operations['contacts.getContact'].endpoint,
		list: operations['contacts.list'].endpoint,
		listContactGroups: operations['contacts.listContactGroups'].endpoint,
		putContact: operations['contacts.putContact'].endpoint,
	},
	domains: {
		createDomain: operations['domains.createDomain'].endpoint,
		deleteDomain: operations['domains.deleteDomain'].endpoint,
		getDomain: operations['domains.getDomain'].endpoint,
		getDomainInfo: operations['domains.getDomainInfo'].endpoint,
		listDomains: operations['domains.listDomains'].endpoint,
		sendTransactionalEmail:
			operations['domains.sendTransactionalEmail'].endpoint,
		updateDomain: operations['domains.updateDomain'].endpoint,
		verifyDomain: operations['domains.verifyDomain'].endpoint,
	},
	drafts: {
		create: operations['drafts.create'].endpoint,
		deleteDraftsId: operations['drafts.deleteDraftsId'].endpoint,
		getDraftId: operations['drafts.getDraftId'].endpoint,
		list: operations['drafts.list'].endpoint,
		putDraftsId: operations['drafts.putDraftsId'].endpoint,
		send: operations['drafts.send'].endpoint,
	},
	events: {
		batchEvents: operations['events.batchEvents'].endpoint,
		create: operations['events.create'].endpoint,
		deleteEventsId: operations['events.deleteEventsId'].endpoint,
		getEventsId: operations['events.getEventsId'].endpoint,
		importEvents: operations['events.importEvents'].endpoint,
		list: operations['events.list'].endpoint,
		putEventsId: operations['events.putEventsId'].endpoint,
		sendRsvp: operations['events.sendRsvp'].endpoint,
	},
	folders: {
		create: operations['folders.create'].endpoint,
		deleteFoldersId: operations['folders.deleteFoldersId'].endpoint,
		getFoldersId: operations['folders.getFoldersId'].endpoint,
		list: operations['folders.list'].endpoint,
		putFoldersId: operations['folders.putFoldersId'].endpoint,
	},
	grants: {
		deleteGrantById: operations['grants.deleteGrantById'].endpoint,
		getGrantById: operations['grants.getGrantById'].endpoint,
		list: operations['grants.list'].endpoint,
		patchGrantById: operations['grants.patchGrantById'].endpoint,
	},
	lists: {
		addListItems: operations['lists.addListItems'].endpoint,
		createList: operations['lists.createList'].endpoint,
		deleteList: operations['lists.deleteList'].endpoint,
		getList: operations['lists.getList'].endpoint,
		listListItems: operations['lists.listListItems'].endpoint,
		listLists: operations['lists.listLists'].endpoint,
		removeListItems: operations['lists.removeListItems'].endpoint,
		updateList: operations['lists.updateList'].endpoint,
	},
	messages: {
		cleanMessages: operations['messages.cleanMessages'].endpoint,
		deleteAScheduledMessage:
			operations['messages.deleteAScheduledMessage'].endpoint,
		deleteMessage: operations['messages.deleteMessage'].endpoint,
		getMessagesId: operations['messages.getMessagesId'].endpoint,
		getScheduleById: operations['messages.getScheduleById'].endpoint,
		getSchedules: operations['messages.getSchedules'].endpoint,
		list: operations['messages.list'].endpoint,
		postSmartCompose: operations['messages.postSmartCompose'].endpoint,
		postSmartComposeReply:
			operations['messages.postSmartComposeReply'].endpoint,
		putMessagesId: operations['messages.putMessagesId'].endpoint,
		send: operations['messages.send'].endpoint,
	},
	metrics: {
		getSendBreakdown: operations['metrics.getSendBreakdown'].endpoint,
		getSendSummary: operations['metrics.getSendSummary'].endpoint,
		getSendTimeseries: operations['metrics.getSendTimeseries'].endpoint,
		getTrackingBreakdown: operations['metrics.getTrackingBreakdown'].endpoint,
		getTrackingSummary: operations['metrics.getTrackingSummary'].endpoint,
		getTrackingTimeseries: operations['metrics.getTrackingTimeseries'].endpoint,
	},
	notetakers: {
		cancelNotetaker: operations['notetakers.cancelNotetaker'].endpoint,
		deleteNotetaker: operations['notetakers.deleteNotetaker'].endpoint,
		getAllNotetakers: operations['notetakers.getAllNotetakers'].endpoint,
		getNotetaker: operations['notetakers.getNotetaker'].endpoint,
		getNotetakerHistory: operations['notetakers.getNotetakerHistory'].endpoint,
		getNotetakerMedia: operations['notetakers.getNotetakerMedia'].endpoint,
		inviteNotetaker: operations['notetakers.inviteNotetaker'].endpoint,
		postNotetakerLeave: operations['notetakers.postNotetakerLeave'].endpoint,
		updateNotetaker: operations['notetakers.updateNotetaker'].endpoint,
	},
	policies: {
		createPolicy: operations['policies.createPolicy'].endpoint,
		deletePolicy: operations['policies.deletePolicy'].endpoint,
		getPolicy: operations['policies.getPolicy'].endpoint,
		listPolicies: operations['policies.listPolicies'].endpoint,
		updatePolicy: operations['policies.updatePolicy'].endpoint,
	},
	providers: {
		detectProviderByEmail:
			operations['providers.detectProviderByEmail'].endpoint,
	},
	resources: {
		listRoomResources: operations['resources.listRoomResources'].endpoint,
	},
	ruleEvaluations: {
		listRuleEvaluations:
			operations['ruleEvaluations.listRuleEvaluations'].endpoint,
	},
	rules: {
		createRule: operations['rules.createRule'].endpoint,
		deleteRule: operations['rules.deleteRule'].endpoint,
		getRule: operations['rules.getRule'].endpoint,
		listRules: operations['rules.listRules'].endpoint,
		updateRule: operations['rules.updateRule'].endpoint,
	},
	scheduling: {
		createGroupEvent: operations['scheduling.createGroupEvent'].endpoint,
		deleteBookingsId: operations['scheduling.deleteBookingsId'].endpoint,
		deleteConfigurationsId:
			operations['scheduling.deleteConfigurationsId'].endpoint,
		deleteGroupEvent: operations['scheduling.deleteGroupEvent'].endpoint,
		getAvailability: operations['scheduling.getAvailability'].endpoint,
		getBookingsId: operations['scheduling.getBookingsId'].endpoint,
		getConfigurations: operations['scheduling.getConfigurations'].endpoint,
		getConfigurationsId: operations['scheduling.getConfigurationsId'].endpoint,
		getGroupEvents: operations['scheduling.getGroupEvents'].endpoint,
		importGroupEvents: operations['scheduling.importGroupEvents'].endpoint,
		patchBookingsId: operations['scheduling.patchBookingsId'].endpoint,
		postBookings: operations['scheduling.postBookings'].endpoint,
		postConfigurations: operations['scheduling.postConfigurations'].endpoint,
		putBookingsId: operations['scheduling.putBookingsId'].endpoint,
		putConfigurationsId: operations['scheduling.putConfigurationsId'].endpoint,
		putGroupEvent: operations['scheduling.putGroupEvent'].endpoint,
		validateTimeSlot: operations['scheduling.validateTimeSlot'].endpoint,
	},
	settings: {
		deleteGrantSetting: operations['settings.deleteGrantSetting'].endpoint,
		getGrantSetting: operations['settings.getGrantSetting'].endpoint,
		getGrantSettings: operations['settings.getGrantSettings'].endpoint,
		putGrantSetting: operations['settings.putGrantSetting'].endpoint,
	},
	signatures: {
		deleteSignature: operations['signatures.deleteSignature'].endpoint,
		getSignature: operations['signatures.getSignature'].endpoint,
		listSignatures: operations['signatures.listSignatures'].endpoint,
		postSignature: operations['signatures.postSignature'].endpoint,
		putSignature: operations['signatures.putSignature'].endpoint,
	},
	templates: {
		createGrantLevelTemplate:
			operations['templates.createGrantLevelTemplate'].endpoint,
		deleteGrantLevelTemplate:
			operations['templates.deleteGrantLevelTemplate'].endpoint,
		getGrantLevelTemplate:
			operations['templates.getGrantLevelTemplate'].endpoint,
		getGrantLevelTemplates:
			operations['templates.getGrantLevelTemplates'].endpoint,
		renderGrantLevelTemplate:
			operations['templates.renderGrantLevelTemplate'].endpoint,
		renderGrantLevelTemplateHtml:
			operations['templates.renderGrantLevelTemplateHtml'].endpoint,
		updateGrantLevelTemplate:
			operations['templates.updateGrantLevelTemplate'].endpoint,
	},
	threads: {
		deleteThreadsId: operations['threads.deleteThreadsId'].endpoint,
		getThreadsId: operations['threads.getThreadsId'].endpoint,
		list: operations['threads.list'].endpoint,
		putThreadsId: operations['threads.putThreadsId'].endpoint,
	},
	workflows: {
		createGrantWorkflow: operations['workflows.createGrantWorkflow'].endpoint,
		deleteGrantWorkflow: operations['workflows.deleteGrantWorkflow'].endpoint,
		getGrantWorkflow: operations['workflows.getGrantWorkflow'].endpoint,
		listGrantWorkflows: operations['workflows.listGrantWorkflows'].endpoint,
		updateGrantWorkflow: operations['workflows.updateGrantWorkflow'].endpoint,
	},
	workspaces: {
		autogroupWorkspace: operations['workspaces.autogroupWorkspace'].endpoint,
		createWorkspace: operations['workspaces.createWorkspace'].endpoint,
		deleteWorkspace: operations['workspaces.deleteWorkspace'].endpoint,
		getAllWorkspaces: operations['workspaces.getAllWorkspaces'].endpoint,
		getWorkspace: operations['workspaces.getWorkspace'].endpoint,
		manuallyAssignWorkspace:
			operations['workspaces.manuallyAssignWorkspace'].endpoint,
		updateWorkspace: operations['workspaces.updateWorkspace'].endpoint,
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
export const nylasEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const nylasEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const nylasEndpointInputSchemas = project('input');
export const nylasEndpointOutputSchemas = project('output');
