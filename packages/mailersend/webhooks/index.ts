import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { InternalMailerSendPlugin, MailerSendContext } from '../index';

/**
 * MailerSend webhooks (developers.mailersend.com, "Webhooks", "Inbound
 * routing" and "SMS webhooks"). Each is a JSON POST of `{ type, created_at,
 * data }`; an inbound route forwarding to a URL sends `inbound.message`, and
 * an SMS webhook adds `sms_number_id`. Every delivery carries a `Signature`
 * header: the hex HMAC-SHA256 of the raw body keyed with the signing secret
 * MailerSend generated for that webhook (or inbound forward, or SMS webhook).
 * There is no signed timestamp, so a delivery can't be dated; MailerSend
 * retries a failing endpoint "with exponential backoff for up to about 3
 * days", so the same event can arrive more than once.
 *
 * Webhooks belong to an account's domains, not to an app, so each tenant adds
 * its own with its tenant in the URL (`?tenantId=<tenant>`). Payloads name a
 * domain, an inbound route or an SMS number, never the account.
 */

/**
 * The fixed secret MailerSend signs its URL check with: "When creating or
 * updating a webhook, MailerSend will send a test request to the provided URL
 * ... The endpoint must return a `2xx` response for the webhook to be saved",
 * and "This test request is signed with a fixed test secret". It is public, so
 * it is accepted for `webhook.test` only, a ping that carries no data;
 * without it no MailerSend webhook could point at Corsair.
 */
export const MAILERSEND_TEST_SIGNING_SECRET =
	'test_Am3L1GuOIc4blLUuHqAPxxwkZaJyEk8G';

/** Event name in MailerSend's payload -> webhook name in this plugin. */
export const MAILERSEND_WEBHOOK_EVENTS = {
	'activity.sent': 'activitySent',
	'activity.delivered': 'activityDelivered',
	'activity.soft_bounced': 'activitySoftBounced',
	'activity.hard_bounced': 'activityHardBounced',
	'activity.deferred': 'activityDeferred',
	'activity.opened': 'activityOpened',
	'activity.opened_unique': 'activityOpenedUnique',
	'activity.clicked': 'activityClicked',
	'activity.clicked_unique': 'activityClickedUnique',
	'activity.unsubscribed': 'activityUnsubscribed',
	'activity.spam_complaint': 'activitySpamComplaint',
	'activity.suppressed': 'activitySuppressed',
	'activity.survey_opened': 'activitySurveyOpened',
	'activity.survey_submitted': 'activitySurveySubmitted',
	'sender_identity.verified': 'senderIdentityVerified',
	'maintenance.start': 'maintenanceStart',
	'maintenance.end': 'maintenanceEnd',
	'inbound_forward.failed': 'inboundForwardFailed',
	'inbound_message.rejected': 'inboundMessageRejected',
	'email_single.verified': 'emailSingleVerified',
	'email_list.created': 'emailListCreated',
	'email_list.verified': 'emailListVerified',
	'bulk_email.completed': 'bulkEmailCompleted',
	'recipient.on_hold_added': 'recipientOnHoldAdded',
	'recipient.on_hold_removed': 'recipientOnHoldRemoved',
	'domain.reputation_changed': 'domainReputationChanged',
	'account.reputation_changed': 'accountReputationChanged',
	'inbound.message': 'inboundMessage',
	'sms.sent': 'smsSent',
	'sms.delivered': 'smsDelivered',
	'sms.failed': 'smsFailed',
	'webhook.test': 'webhookTest',
} as const;

export type MailerSendWebhookEvent = keyof typeof MAILERSEND_WEBHOOK_EVENTS;
export type MailerSendWebhookName =
	(typeof MAILERSEND_WEBHOOK_EVENTS)[MailerSendWebhookEvent];

const EVENTS = Object.keys(
	MAILERSEND_WEBHOOK_EVENTS,
) as MailerSendWebhookEvent[];

/**
 * The email in an `activity.*` event. `meta` is `[]` for sent, delivered,
 * deferred, spam complaints and survey opens, and an object of the event's
 * detail (bounce reason, open or click IP and country, survey answers)
 * otherwise; "any key may be absent", so its keys pass through unchecked.
 */
const activity = z.looseObject({
	id: z.string().min(1),
	type: z.string().min(1),
	domain_id: z.string().optional(),
	message_id: z.string().optional(),
	email_id: z.string().optional(),
	subject: z.string().nullable().optional(),
	recipient: z.string().optional(),
	tags: z.array(z.string()).nullable().optional(),
	meta: z.union([z.array(z.unknown()), z.looseObject({})]).optional(),
});

const senderIdentity = z.looseObject({
	id: z.string().min(1),
	email: z.string().optional(),
	is_verified: z.boolean().optional(),
});
const maintenance = z.looseObject({ domain_id: z.string().min(1) });
const inboundForward = z.looseObject({
	inbound_id: z.string().min(1),
	inbound_message_id: z.string().min(1),
	domain_id: z.string().optional(),
});
const inboundRejected = inboundForward.extend({
	reason: z.string().min(1),
	unsupported_attachment_types: z.array(z.string()).optional(),
});
const singleVerification = z.looseObject({
	id: z.string().min(1),
	address: z.string().optional(),
	status: z.string().optional(),
	result: z.string().nullable().optional(),
});
const listVerification = z.looseObject({
	id: z.string().min(1),
	name: z.string().optional(),
	total: z.number().optional(),
	status: z.looseObject({ name: z.string() }).optional(),
});
const bulkEmail = z.looseObject({
	id: z.string().min(1),
	state: z.string().min(1),
});
const onHoldRecipient = z.looseObject({
	email: z.string().min(1),
	domain_id: z.string().optional(),
	on_hold_until: z.string().nullable().optional(),
});
const domainReputation = z.looseObject({
	domain_id: z.string().min(1),
	reputation: z.string().min(1),
});
const accountReputation = z.looseObject({ reputation: z.string().min(1) });
/** The forwarded email: sender, recipients, headers, text, HTML and attachments. */
const inboundEmail = z.looseObject({
	id: z.string().min(1),
	object: z.string().optional(),
	subject: z.string().nullable().optional(),
	from: z.looseObject({}).optional(),
});
/** The SMS and its recipient, as sms.messages.get returns them. */
const smsEvent = z.looseObject({
	status: z.string().min(1),
	sms_message_id: z.string().optional(),
	from: z.string().optional(),
	to: z.string().optional(),
});

function event<E extends MailerSendWebhookEvent, D extends z.ZodType>(
	type: E,
	data: D,
) {
	return z.looseObject({ type: z.literal(type), created_at: z.string(), data });
}

function smsDelivery<E extends 'sms.sent' | 'sms.delivered' | 'sms.failed'>(
	type: E,
) {
	return z.looseObject({
		type: z.literal(type),
		created_at: z.string(),
		sms_number_id: z.string().min(1),
		sms_webhook_id: z.string().optional(),
		data: smsEvent,
	});
}

const schemas = {
	'activity.sent': event('activity.sent', activity),
	'activity.delivered': event('activity.delivered', activity),
	'activity.soft_bounced': event('activity.soft_bounced', activity),
	'activity.hard_bounced': event('activity.hard_bounced', activity),
	'activity.deferred': event('activity.deferred', activity),
	'activity.opened': event('activity.opened', activity),
	'activity.opened_unique': event('activity.opened_unique', activity),
	'activity.clicked': event('activity.clicked', activity),
	'activity.clicked_unique': event('activity.clicked_unique', activity),
	'activity.unsubscribed': event('activity.unsubscribed', activity),
	'activity.spam_complaint': event('activity.spam_complaint', activity),
	'activity.suppressed': event('activity.suppressed', activity),
	'activity.survey_opened': event('activity.survey_opened', activity),
	'activity.survey_submitted': event('activity.survey_submitted', activity),
	'sender_identity.verified': event('sender_identity.verified', senderIdentity),
	'maintenance.start': event('maintenance.start', maintenance),
	'maintenance.end': event('maintenance.end', maintenance),
	'inbound_forward.failed': event('inbound_forward.failed', inboundForward),
	'inbound_message.rejected': event(
		'inbound_message.rejected',
		inboundRejected,
	),
	'email_single.verified': event('email_single.verified', singleVerification),
	'email_list.created': event('email_list.created', listVerification),
	'email_list.verified': event('email_list.verified', listVerification),
	'bulk_email.completed': event('bulk_email.completed', bulkEmail),
	'recipient.on_hold_added': event('recipient.on_hold_added', onHoldRecipient),
	'recipient.on_hold_removed': event(
		'recipient.on_hold_removed',
		onHoldRecipient,
	),
	'domain.reputation_changed': event(
		'domain.reputation_changed',
		domainReputation,
	),
	'account.reputation_changed': event(
		'account.reputation_changed',
		accountReputation,
	),
	'inbound.message': z.looseObject({
		type: z.literal('inbound.message'),
		created_at: z.string(),
		inbound_id: z.string().min(1),
		url: z.string().optional(),
		data: inboundEmail,
	}),
	'sms.sent': smsDelivery('sms.sent'),
	'sms.delivered': smsDelivery('sms.delivered'),
	'sms.failed': smsDelivery('sms.failed'),
	'webhook.test': z.looseObject({
		type: z.literal('webhook.test'),
		message: z.string(),
		created_at: z.string().optional(),
	}),
} satisfies Record<MailerSendWebhookEvent, z.ZodType>;

export type MailerSendWebhookPayloads = {
	[E in MailerSendWebhookEvent]: z.infer<(typeof schemas)[E]>;
};

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

// `unknown` because the body is untrusted JSON until a schema parses it.
function bodyObject(body: unknown): Record<string, unknown> | undefined {
	let value = body;
	if (typeof value === 'string') {
		try {
			value = JSON.parse(value);
		} catch {
			return undefined;
		}
	}
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/**
 * The event name, read from the body alone: a Hub retry arrives without the
 * signature header. Every event but the `webhook.test` ping carries `data`.
 */
export function mailersendWebhookEvent(
	body: unknown,
): MailerSendWebhookEvent | undefined {
	const parsed = bodyObject(body);
	const type = EVENTS.find((candidate) => candidate === parsed?.type);
	if (!type) return undefined;
	if (type === 'webhook.test') {
		return typeof parsed?.message === 'string' ? type : undefined;
	}
	const data = parsed?.data;
	return typeof data === 'object' && data !== null && !Array.isArray(data)
		? type
		: undefined;
}

export function matchMailerSendWebhook(request: RawWebhookRequest): boolean {
	return mailersendWebhookEvent(request.body) !== undefined;
}

/**
 * The signing secrets stored for an account: one per webhook, inbound route
 * forward and SMS webhook, separated by spaces, commas or new lines.
 */
export function mailersendSigningSecrets(stored: string): string[] {
	return stored.split(/[\s,]+/).filter((secret) => secret.length > 0);
}

/**
 * Checks the `Signature` header against any of the account's signing secrets:
 * the hex HMAC-SHA256 of the raw body keyed with the secret ("hash_hmac('sha256',
 * $requestContent, $signingSecret)"), compared in constant time.
 */
export function verifyMailerSendSignature(
	// `unknown` payload: only the headers and raw bytes are read, before any parse.
	request: Pick<WebhookRequest<unknown>, 'headers' | 'rawBody'>,
	secrets: string,
): boolean {
	const signature = header(request.headers, 'signature')?.trim();
	if (!signature || request.rawBody === undefined) return false;
	if (!/^[0-9a-f]{64}$/i.test(signature)) return false;
	const received = Buffer.from(signature, 'hex');
	return mailersendSigningSecrets(secrets).some((secret) => {
		const expected = createHmac('sha256', secret)
			.update(request.rawBody ?? '', 'utf8')
			.digest();
		return (
			received.length === expected.length && timingSafeEqual(received, expected)
		);
	});
}

/**
 * Whether a delivery may run: Hub verified it, or it is signed with one of the
 * account's secrets, or it is the `webhook.test` ping signed with MailerSend's
 * fixed test secret.
 */
function trusted(
	type: MailerSendWebhookEvent | undefined,
	// `unknown` payload: only the headers and raw bytes are read, before any parse.
	request: WebhookRequest<unknown>,
	secrets: string,
): boolean {
	if (request.hubVerified === true) return true;
	if (verifyMailerSendSignature(request, secrets)) return true;
	return (
		type === 'webhook.test' &&
		verifyMailerSendSignature(request, MAILERSEND_TEST_SIGNING_SECRET)
	);
}

function eventWebhook<E extends MailerSendWebhookEvent>(
	type: E,
): CorsairWebhook<
	MailerSendContext,
	MailerSendWebhookPayloads[E],
	MailerSendWebhookPayloads[E]
> {
	const schema = schemas[type];
	return {
		match: (request) => mailersendWebhookEvent(request.body) === type,
		handler: async (ctx, request) => {
			if (!trusted(type, request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid MailerSend webhook signature',
				};
			}
			const parsed = schema.safeParse(
				bodyObject(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid MailerSend ${type} event`,
				};
			}
			return {
				success: true,
				data: parsed.data as MailerSendWebhookPayloads[E],
			};
		},
	};
}

export const mailersendWebhooks = {
	activitySent: eventWebhook('activity.sent'),
	activityDelivered: eventWebhook('activity.delivered'),
	activitySoftBounced: eventWebhook('activity.soft_bounced'),
	activityHardBounced: eventWebhook('activity.hard_bounced'),
	activityDeferred: eventWebhook('activity.deferred'),
	activityOpened: eventWebhook('activity.opened'),
	activityOpenedUnique: eventWebhook('activity.opened_unique'),
	activityClicked: eventWebhook('activity.clicked'),
	activityClickedUnique: eventWebhook('activity.clicked_unique'),
	activityUnsubscribed: eventWebhook('activity.unsubscribed'),
	activitySpamComplaint: eventWebhook('activity.spam_complaint'),
	activitySuppressed: eventWebhook('activity.suppressed'),
	activitySurveyOpened: eventWebhook('activity.survey_opened'),
	activitySurveySubmitted: eventWebhook('activity.survey_submitted'),
	senderIdentityVerified: eventWebhook('sender_identity.verified'),
	maintenanceStart: eventWebhook('maintenance.start'),
	maintenanceEnd: eventWebhook('maintenance.end'),
	inboundForwardFailed: eventWebhook('inbound_forward.failed'),
	inboundMessageRejected: eventWebhook('inbound_message.rejected'),
	emailSingleVerified: eventWebhook('email_single.verified'),
	emailListCreated: eventWebhook('email_list.created'),
	emailListVerified: eventWebhook('email_list.verified'),
	bulkEmailCompleted: eventWebhook('bulk_email.completed'),
	recipientOnHoldAdded: eventWebhook('recipient.on_hold_added'),
	recipientOnHoldRemoved: eventWebhook('recipient.on_hold_removed'),
	domainReputationChanged: eventWebhook('domain.reputation_changed'),
	accountReputationChanged: eventWebhook('account.reputation_changed'),
	inboundMessage: eventWebhook('inbound.message'),
	smsSent: eventWebhook('sms.sent'),
	smsDelivered: eventWebhook('sms.delivered'),
	smsFailed: eventWebhook('sms.failed'),
	webhookTest: eventWebhook('webhook.test'),
} satisfies Record<MailerSendWebhookName, unknown>;

const DESCRIPTIONS: Record<MailerSendWebhookEvent, string> = {
	'activity.sent':
		"An email left MailerSend's sending servers; MailerSend now waits for the receiving server. `data` is the email (id, message id, recipient, subject, tags).",
	'activity.delivered':
		'An email was delivered with no errors. `data` is the email; `meta` is empty.',
	'activity.soft_bounced':
		'An email soft bounced and was not delivered. `data.meta` has the bounce reason, code and type.',
	'activity.hard_bounced':
		'An email hard bounced and was not delivered. `data.meta` has the bounce reason, code and type.',
	'activity.deferred':
		'An email was temporarily delayed by the receiving server (paid plans only). `data` is the email.',
	'activity.opened':
		'A recipient opened an email. `data.meta` has the IP and country, and may have the user agent, device and browser.',
	'activity.opened_unique':
		'A recipient opened an email for the first time. `data.meta` matches activity.opened.',
	'activity.clicked':
		'A recipient clicked a link in an email. `data.meta` has the clicked URL, IP and country.',
	'activity.clicked_unique':
		'A recipient clicked a link in an email for the first time. `data.meta` matches activity.clicked.',
	'activity.unsubscribed':
		'A recipient unsubscribed. `data.meta.unsubscribe_reason` is their reason, or null when they gave none.',
	'activity.spam_complaint':
		'A recipient marked an email as spam or junk. `data` is the email.',
	'activity.suppressed':
		'An email was not sent because the recipient is on a suppression list (paid plans only). `data.meta.suppression_reason` says which.',
	'activity.survey_opened':
		'A recipient opened an email containing a survey for the first time. `data` is the email.',
	'activity.survey_submitted':
		'A recipient answered every survey question, or stopped for 30 minutes. `data.meta.surveys` has one entry per answered question.',
	'sender_identity.verified':
		'A sender identity was verified. `data` is the sender identity as senderIdentities.get returns it.',
	'maintenance.start':
		'A MailerSend maintenance period began for a domain. `data.domain_id` names the domain.',
	'maintenance.end':
		'A MailerSend maintenance period ended for a domain. `data.domain_id` names the domain.',
	'inbound_forward.failed':
		'An inbound route failed to forward a received message. `data` names the inbound route and message.',
	'inbound_message.rejected':
		'An inbound message was rejected: an unsupported attachment type or attachments over the size limit. `data.reason` says which.',
	'email_single.verified':
		'A single email address finished verifying. `data.result` is the verdict (valid, catch_all, typo and so on).',
	'email_list.created':
		'An email verification list was created. `data` is the list with its status and statistics.',
	'email_list.verified':
		'An email verification list finished verifying. `data.statistics` counts each result.',
	'bulk_email.completed':
		'A bulk email request finished sending. `data` has its state, recipient counts, suppressions and validation errors.',
	'recipient.on_hold_added':
		'A recipient was put on the on-hold suppression list. `data` has the address and when the hold ends.',
	'recipient.on_hold_removed':
		'A recipient was taken off the on-hold suppression list. `data` has the address and domain.',
	'domain.reputation_changed':
		"A domain's reputation status changed (Starter plans and above). `data.reputation` is healthy, rebuilding, under_review or sending_paused.",
	'account.reputation_changed':
		"The account's reputation status changed; sent to every domain's webhooks subscribed to it. `data.reputation` is the new status.",
	'inbound.message':
		'An inbound route forwarded a received email to this URL. `data` is the message: sender, recipients, subject, headers, text, HTML and attachments.',
	'sms.sent':
		'An SMS left MailerSend; MailerSend now waits for the carrier. `data` has the SMS, its recipient and status.',
	'sms.delivered':
		'An SMS was delivered with no errors. `data` has the SMS, its recipient and status.',
	'sms.failed':
		'An SMS failed to deliver. `data.sms` has the error type and description.',
	'webhook.test':
		"MailerSend's URL check, sent when a webhook or an inbound route forward is created or updated; it must answer 2xx for MailerSend to save it. Signed with MailerSend's fixed test secret.",
};

type WebhookSchemaEntry = {
	description: string;
	payload: z.ZodType;
	response: z.ZodType;
};

function schemaEntry(type: MailerSendWebhookEvent): WebhookSchemaEntry {
	return {
		description: DESCRIPTIONS[type],
		payload: schemas[type],
		response: schemas[type],
	};
}

export const mailersendWebhookSchemas = Object.fromEntries(
	EVENTS.map((type) => [MAILERSEND_WEBHOOK_EVENTS[type], schemaEntry(type)]),
) as Record<MailerSendWebhookName, WebhookSchemaEntry>;

type Hooks = InternalMailerSendPlugin['webhookHooks'];

/**
 * Core runs a webhook's `before` hook ahead of its handler, so a delivery the
 * handler refuses (unsigned, or signed but not a valid event) would reach a
 * caller's hook first. Each `before` runs only for a delivery the handler
 * would accept: trusted, and parsed by the same event schema.
 */
export function protectMailerSendWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([name, hook]) => {
			const before = hook?.before;
			if (!before) return [name, hook];
			const type = EVENTS.find(
				(candidate) => MAILERSEND_WEBHOOK_EVENTS[candidate] === name,
			);
			return [
				name,
				{
					...hook,
					before(ctx: MailerSendContext, request: WebhookRequest<never>) {
						const accepted =
							type !== undefined &&
							trusted(type, request, ctx.key) &&
							schemas[type].safeParse(
								bodyObject(request.rawBody ?? request.payload),
							).success;
						return accepted
							? before(ctx, request)
							: { ctx, args: request, continue: true };
					},
				},
			];
		}),
	) as Hooks;
}
