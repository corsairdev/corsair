import type { MailerSendWebhookEvent } from './index';

/**
 * One delivery per event, from the payload examples in MailerSend's docs
 * ("Webhooks > Payload example", "Inbound routing > Webhook payload example",
 * "SMS webhooks > Payload example"). Used by the webhook tests only.
 */
export function mailersendDeliveryFor(type: MailerSendWebhookEvent) {
	const created_at = '2025-08-05T21:23:54.000000Z';
	if (type.startsWith('activity.')) {
		const kind = type.slice('activity.'.length);
		const meta =
			kind === 'soft_bounced' || kind === 'hard_bounced'
				? {
						bounce_reason: 'Mailbox full',
						bounce_code: 452,
						bounce_type: kind === 'soft_bounced' ? 'soft' : 'hard',
					}
				: kind.startsWith('opened') || kind.startsWith('clicked')
					? {
							ip: '104.28.42.26',
							country: 'US',
							...(kind.startsWith('clicked')
								? { url: 'https://www.mailersend.com' }
								: {}),
						}
					: kind === 'unsubscribed'
						? { unsubscribe_reason: null }
						: kind === 'suppressed'
							? { suppression_reason: 'hard_bounced' }
							: kind === 'survey_submitted'
								? {
										surveys: [
											{
												survey_id: 4,
												question_id: 5,
												question_type: 'rating',
												answers: [{ answer: 'Very satisfied', answer_id: '5' }],
											},
										],
									}
								: [];
		return {
			type,
			created_at,
			data: {
				id: '6892766a5b66e2daf3dc9155',
				domain_id: 'yv69oxl5kl785kw2',
				message_id: '6892766ae78995a317577aa1',
				email_id: '6892766a8d52ba62543d5e71',
				type: kind,
				subject: 'Test email',
				recipient: 'test@mailersend.com',
				tags: ['test', 'test2'],
				meta,
			},
		};
	}
	if (type.startsWith('sms.')) {
		const status = type.slice('sms.'.length);
		return {
			type,
			sms_number_id: '7z3m5jgrogdpyo6n',
			created_at,
			sms_webhook_id: '7z3m5jgrogdpyo6n',
			url: 'https://www.mailersend.com/webhook',
			data: {
				from: '+12025550124',
				to: '+12025550125',
				created_at,
				status,
				sms_message_id: '6244233a7e194137e70e3bd2',
				sms: {
					id: '6244233a7e194137e70e3bd2',
					text: 'Lorem Ipsum is simply dummy text',
					status,
					segment_count: 1,
					error_type: null,
					error_description: null,
				},
			},
		};
	}
	const data: Partial<Record<MailerSendWebhookEvent, unknown>> = {
		'sender_identity.verified': {
			object: 'sender_identity',
			id: 'w942pzo81qnvm651',
			email: 'sender@example.net',
			name: 'Sender',
			is_verified: true,
		},
		'maintenance.start': { domain_id: '7nxe3yjmeq28vp0k' },
		'maintenance.end': { domain_id: '7nxe3yjmeq28vp0k' },
		'inbound_forward.failed': {
			domain_id: '7nxe3yjmeq28vp0k',
			inbound_id: '7nxe3yjmeq28vp0k',
			inbound_message_id: '68929bf482496e1365e9bd71',
		},
		'inbound_message.rejected': {
			domain_id: '7nxe3yjmeq28vp0k',
			inbound_id: '7nxe3yjmeq28vp0k',
			inbound_message_id: '68929bf482496e1365e9bd71',
			reason: 'unsupported_attachment_type',
			unsupported_attachment_types: ['text/html'],
		},
		'email_single.verified': {
			id: '68928a46a23f15a8bcbbafb6',
			address: 'someone@example.net',
			status: 'completed',
			result: 'valid',
			error: null,
		},
		'email_list.created': {
			object: 'email_list_verification',
			id: 'lx1p78jk1o53rzn4',
			name: 'verify-test - Sheet1.csv',
			total: 1,
			status: { name: 'created', count: 0 },
			statistics: { valid: 0, not_verified: 1 },
		},
		'email_list.verified': {
			id: 'lx1p78jk1o53rzn4',
			name: 'verify-test - Sheet1.csv',
			total: 1,
			status: { name: 'verified', count: 0 },
			statistics: { valid: 0, unknown: 1 },
		},
		'bulk_email.completed': {
			id: '689286b1cf375b31ffa45498',
			state: 'completed',
			total_recipients_count: 11,
			suppressed_recipients_count: 0,
			suppressed_recipients: null,
			validation_errors_count: 0,
			validation_errors: null,
			messages_id: null,
		},
		'recipient.on_hold_added': {
			domain_id: '8jy7zpl90l5vx6kq',
			object: 'on_hold_recipient',
			email: 'test@example.com',
			added_at: '2026-03-18T16:38:48.000000Z',
			on_hold_until: '2026-03-21T16:38:48.000000Z',
		},
		'recipient.on_hold_removed': {
			domain_id: '8jy7zpl90l5vx6kq',
			object: 'on_hold_recipient',
			email: 'test@example.com',
			added_at: '2026-03-18T16:38:48.000000Z',
			on_hold_until: '2026-03-21T16:38:48.000000Z',
		},
		'domain.reputation_changed': {
			domain_id: '8jy7zpl90l5vx6kq',
			reputation: 'under_review',
		},
		'account.reputation_changed': { reputation: 'under_review' },
	};
	if (type === 'inbound.message') {
		return {
			type,
			inbound_id: 'your-inbound-id',
			url: 'https://your-webhook-url',
			created_at,
			data: {
				object: 'message',
				id: '6719d6e014059a29f74b16bf',
				from: {
					raw: 'Test User <sender@example.com>',
					name: 'Test User',
					email: 'sender@example.com',
				},
				subject: 'Test Inbound Routing',
				text: 'Hi,\r\nTesting inbound routing payload sample.\r\n',
				attachments: [],
				dkim_check: false,
			},
		};
	}
	if (type === 'webhook.test') {
		return {
			type,
			message: 'This is a ping test message',
			created_at: '2026-03-27T07:24:20.577080Z',
		};
	}
	return { type, created_at, data: data[type] };
}
