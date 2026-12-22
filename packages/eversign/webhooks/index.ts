import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, WebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { EversignContext } from '../context';

/** The document events Xodo Sign posts to an account or app webhook URL. */
export const EVERSIGN_WEBHOOK_EVENTS = {
	'documents.created': 'document_created',
	'documents.viewed': 'document_viewed',
	'documents.sent': 'document_sent',
	'documents.signed': 'document_signed',
	'documents.declined': 'document_declined',
	'documents.forwarded': 'document_forwarded',
	'documents.completed': 'document_completed',
	'documents.expired': 'document_expired',
	'documents.revoked': 'document_revoked',
	'documents.cancelled': 'document_cancelled',
	'documents.emailValidationWaived': 'email_validation_waived',
	'signers.removed': 'signer_removed',
	'signers.bounced': 'signer_bounced',
} as const;

type WebhookPath = keyof typeof EVERSIGN_WEBHOOK_EVENTS;
type EventType = (typeof EVERSIGN_WEBHOOK_EVENTS)[WebhookPath];

const DESCRIPTIONS: Record<WebhookPath, string> = {
	'documents.created': 'A document was created.',
	'documents.viewed': 'A signer viewed a document.',
	'documents.sent': 'A document was sent to a signer.',
	'documents.signed': 'A signer signed a document.',
	'documents.declined': 'A signer declined a document.',
	'documents.forwarded': 'A signer forwarded a document.',
	'documents.completed': 'Every required signer has signed.',
	'documents.expired': 'A document expired before it was completed.',
	'documents.revoked': 'The owner cancelled a document.',
	'documents.cancelled':
		'A document was cancelled (after a revoke or a bounce).',
	'documents.emailValidationWaived':
		'Email validation was turned off for a document (embedded or in-person signing).',
	'signers.removed': 'A signer was removed from a document.',
	'signers.bounced': 'A document could not be delivered to a signer.',
};

export const EversignWebhookEventSchema = z
	.object({
		event_time: z.union([z.number(), z.string()]),
		event_type: z.string(),
		event_hash: z.string(),
		meta: z
			.object({
				related_document_hash: z.string().nullish(),
				related_user_id: z.union([z.string(), z.number()]).nullish(),
				related_business_id: z.union([z.string(), z.number()]).nullish(),
				related_app_id: z.union([z.string(), z.number()]).nullish(),
			})
			.passthrough()
			.nullish(),
		signer: z
			.object({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				role: z.string().nullish(),
				order: z.union([z.string(), z.number()]).nullish(),
			})
			.passthrough()
			.nullish(),
	})
	.passthrough();
export type EversignWebhookDelivery = z.infer<
	typeof EversignWebhookEventSchema
>;

/**
 * What a handler returns: the event without the signer's name and email
 * (call documents.get for the document and its signers).
 */
export const EversignWebhookResultSchema = z.object({
	event_time: z.union([z.number(), z.string()]),
	event_type: z.string(),
	event_hash: z.string(),
	document_hash: z.string().nullish(),
	business_id: z.string().nullish(),
	user_id: z.string().nullish(),
	app_id: z.string().nullish(),
	signer: z
		.object({
			id: z.string().nullish(),
			role: z.string().nullish(),
			order: z.string().nullish(),
		})
		.nullish(),
});
export type EversignWebhookEvent = z.infer<typeof EversignWebhookResultSchema>;

const idText = (v: unknown) =>
	typeof v === 'string' ? v || null : typeof v === 'number' ? String(v) : null;

function toResult(event: EversignWebhookDelivery): EversignWebhookEvent {
	return {
		event_time: event.event_time,
		event_type: event.event_type,
		event_hash: event.event_hash,
		document_hash: idText(event.meta?.related_document_hash),
		business_id: idText(event.meta?.related_business_id),
		user_id: idText(event.meta?.related_user_id),
		app_id: idText(event.meta?.related_app_id),
		signer: event.signer
			? {
					id: idText(event.signer.id),
					role: idText(event.signer.role),
					order: idText(event.signer.order),
				}
			: null,
	};
}

/**
 * The event hash covers only event_time and event_type, so a captured
 * delivery could be replayed with other content. Events older than the
 * provider's 24-hour retry window (plus a margin) or from the future are
 * refused, which bounds that. Confirm a document's state with documents.get
 * before acting on it.
 */
export const EVERSIGN_EVENT_MAX_AGE_SECONDS = 25 * 60 * 60;

export function isFreshEvent(eventTime: unknown, now = Date.now()): boolean {
	const t = Number(eventTime);
	if (!Number.isFinite(t)) return false;
	const age = now / 1000 - t;
	return age <= EVERSIGN_EVENT_MAX_AGE_SECONDS && age >= -300;
}

type AnyRequest = { body?: unknown; payload?: unknown; rawBody?: string };

function bodyOf(request: AnyRequest): Record<string, unknown> | null {
	const body = request.body ?? request.payload;
	if (body && typeof body === 'object' && !Array.isArray(body))
		return body as Record<string, unknown>;
	const text =
		typeof body === 'string'
			? body
			: typeof request.rawBody === 'string'
				? request.rawBody
				: undefined;
	if (!text) return null;
	try {
		const parsed: unknown = JSON.parse(text);
		return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
			? (parsed as Record<string, unknown>)
			: null;
	} catch {
		return null;
	}
}

function typeOf(request: AnyRequest): string | undefined {
	const body = bodyOf(request);
	if (!body || typeof body.event_hash !== 'string') return undefined;
	return typeof body.event_type === 'string' ? body.event_type : undefined;
}

export function matchEversignWebhook(request: AnyRequest): boolean {
	const type = typeOf(request);
	return (
		type !== undefined &&
		(Object.values(EVERSIGN_WEBHOOK_EVENTS) as string[]).includes(type)
	);
}

/** HMAC-SHA256 of event_time followed by event_type, keyed with the API key. */
export function eversignEventHash(
	eventTime: string | number,
	eventType: string,
	apiKey: string,
): string {
	return createHmac('sha256', apiKey)
		.update(`${eventTime}${eventType}`)
		.digest('hex');
}

export function verifyEversignEventHash(
	request: Pick<WebhookRequest<unknown>, 'payload' | 'rawBody'>,
	apiKey: string,
): boolean {
	const body = bodyOf(request);
	if (!apiKey || !body) return false;
	const { event_time, event_type, event_hash } = body;
	if (
		(typeof event_time !== 'number' && typeof event_time !== 'string') ||
		typeof event_type !== 'string' ||
		typeof event_hash !== 'string' ||
		!/^[0-9a-f]{64}$/i.test(event_hash)
	)
		return false;
	return timingSafeEqual(
		Buffer.from(eversignEventHash(event_time, event_type, apiKey), 'hex'),
		Buffer.from(event_hash.toLowerCase(), 'hex'),
	);
}

function webhookFor(
	type: EventType,
): CorsairWebhook<
	EversignContext,
	EversignWebhookDelivery,
	EversignWebhookEvent
> {
	return {
		match: (request) => typeOf(request) === type,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyEversignEventHash(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Xodo Sign event hash',
				};
			}
			const parsed = EversignWebhookEventSchema.safeParse(bodyOf(request));
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Xodo Sign webhook payload',
				};
			}
			if (
				request.hubVerified !== true &&
				!isFreshEvent(parsed.data.event_time)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Xodo Sign event is too old or from the future',
				};
			}
			return { success: true, data: toResult(parsed.data) };
		},
	};
}

export const eversignWebhooksNested = {
	documents: {
		created: webhookFor('document_created'),
		viewed: webhookFor('document_viewed'),
		sent: webhookFor('document_sent'),
		signed: webhookFor('document_signed'),
		declined: webhookFor('document_declined'),
		forwarded: webhookFor('document_forwarded'),
		completed: webhookFor('document_completed'),
		expired: webhookFor('document_expired'),
		revoked: webhookFor('document_revoked'),
		cancelled: webhookFor('document_cancelled'),
		emailValidationWaived: webhookFor('email_validation_waived'),
	},
	signers: {
		removed: webhookFor('signer_removed'),
		bounced: webhookFor('signer_bounced'),
	},
} as const;

export const eversignWebhookSchemas = Object.fromEntries(
	(Object.keys(EVERSIGN_WEBHOOK_EVENTS) as WebhookPath[]).map((path) => [
		path,
		{
			description: `${DESCRIPTIONS[path]} Event ${EVERSIGN_WEBHOOK_EVENTS[path]}.`,
			payload: EversignWebhookEventSchema,
			response: EversignWebhookResultSchema,
		},
	]),
) as Record<
	WebhookPath,
	{
		description: string;
		payload: typeof EversignWebhookEventSchema;
		response: typeof EversignWebhookResultSchema;
	}
>;
