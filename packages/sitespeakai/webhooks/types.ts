import type {
	CorsairWebhookMatcher,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import crypto from 'crypto';
import { z } from 'zod';

/**
 * SiteSpeakAI agency webhooks (https://sitespeak.ai/docs/agency/webhooks).
 * Every delivery is a POST with the same envelope; `event` names the type and
 * `data` holds the event-specific fields. The body is signed with HMAC SHA-256
 * of the raw body, keyed with the endpoint's secret, sent as
 * `X-Signature-256: sha256=<hex>`.
 */
const VisitorSchema = z
	.object({
		id: z.string().nullish(),
		visitor_id: z.string().nullish(),
		email: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		phone: z.string().nullish(),
		custom_data: z.record(z.string(), z.unknown()).nullish(),
	})
	.loose();

const EnvelopeFields = {
	/** Delivery id; unchanged across retries, so use it to deduplicate. */
	id: z.string(),
	timestamp: z.string().nullish(),
	/** The client workspace the event happened in. */
	team_id: z.string().nullish(),
	/** The billing reference set on the client workspace. */
	external_reference: z.string().nullish(),
	/** Null for team-level events such as `client.credits_exhausted`. */
	chatbot_id: z.string().nullish(),
};

export const SiteSpeakAIWebhookEnvelopeSchema = z
	.object({
		...EnvelopeFields,
		event: z.string(),
		data: z.record(z.string(), z.unknown()).nullish(),
	})
	.loose();

export const LeadCapturedEventSchema = z
	.object({
		...EnvelopeFields,
		event: z.literal('lead.captured'),
		data: z
			.object({
				visitor: VisitorSchema.nullish(),
				chatbot_name: z.string().nullish(),
			})
			.loose(),
	})
	.loose();
export type LeadCapturedEvent = z.infer<typeof LeadCapturedEventSchema>;

export const EscalationCreatedEventSchema = z
	.object({
		...EnvelopeFields,
		event: z.literal('escalation.created'),
		data: z
			.object({
				visitor: VisitorSchema.nullish(),
				chatbot_name: z.string().nullish(),
				last_message: z.string().nullish(),
				inbox_url: z.string().nullish(),
			})
			.loose(),
	})
	.loose();
export type EscalationCreatedEvent = z.infer<
	typeof EscalationCreatedEventSchema
>;

export const CreditsExhaustedEventSchema = z
	.object({
		...EnvelopeFields,
		event: z.literal('client.credits_exhausted'),
		data: z
			.object({
				message_limit: z.number().nullish(),
				messages_used: z.number().nullish(),
				topup_credits_remaining: z.number().nullish(),
			})
			.loose(),
	})
	.loose();
export type CreditsExhaustedEvent = z.infer<typeof CreditsExhaustedEventSchema>;

export const PingEventSchema = z
	.object({
		...EnvelopeFields,
		event: z.literal('ping'),
		data: z.record(z.string(), z.unknown()).nullish(),
	})
	.loose();
export type PingEvent = z.infer<typeof PingEventSchema>;

export type SiteSpeakAIWebhookOutputs = {
	leadCaptured: LeadCapturedEvent;
	escalationCreated: EscalationCreatedEvent;
	creditsExhausted: CreditsExhaustedEvent;
	ping: PingEvent;
};

export const HANDLED_EVENT_TYPES = [
	'lead.captured',
	'escalation.created',
	'client.credits_exhausted',
	'ping',
] as const;
export type SiteSpeakAIEventType = (typeof HANDLED_EVENT_TYPES)[number];

// The transport may hand over a raw JSON string or a parsed object.
export function parseBody(body: unknown): Record<string, unknown> | null {
	let value = body;
	if (typeof value === 'string') {
		try {
			value = JSON.parse(value);
		} catch {
			return null;
		}
	}
	if (value === null || typeof value !== 'object' || Array.isArray(value)) {
		return null;
	}
	return value as Record<string, unknown>;
}

function getHeader(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const lower = name.toLowerCase();
	for (const [key, value] of Object.entries(headers ?? {})) {
		if (key.toLowerCase() !== lower) continue;
		return Array.isArray(value) ? value[0] : (value ?? undefined);
	}
	return undefined;
}

/** Event type of a delivery: the `X-Webhook-Event` header, else the body's `event`. */
function eventTypeOf(request: RawWebhookRequest): string | undefined {
	const payload = parseBody(request.body);
	if (payload && typeof payload.event === 'string') return payload.event;
	return getHeader(request.headers, 'x-webhook-event');
}

export function createSiteSpeakAIMatch(
	eventType: SiteSpeakAIEventType,
): CorsairWebhookMatcher {
	return (request: RawWebhookRequest) => eventTypeOf(request) === eventType;
}

/**
 * Plugin-level matcher: a SiteSpeakAI delivery (it carries SiteSpeak's
 * `X-Signature-256` or `X-Webhook-Event` header) of a handled event.
 */
export function matchSiteSpeakAIPluginWebhook(
	request: RawWebhookRequest,
): boolean {
	if (
		!getHeader(request.headers, 'x-signature-256') &&
		!getHeader(request.headers, 'x-webhook-event')
	) {
		return false;
	}
	const type = eventTypeOf(request);
	return HANDLED_EVENT_TYPES.some((handled) => handled === type);
}

export function verifySiteSpeakAIWebhookSignature(
	request: WebhookRequest<unknown>,
	secret?: string,
): { valid: boolean; error?: string } {
	if (request.hubVerified === true) return { valid: true };
	if (!secret) {
		return { valid: false, error: 'Missing webhook secret' };
	}
	const header = getHeader(request.headers, 'x-signature-256');
	if (!header) {
		return { valid: false, error: 'Missing X-Signature-256 header' };
	}
	const rawBody = request.rawBody;
	if (!rawBody) {
		return {
			valid: false,
			error: 'Missing raw body for signature verification',
		};
	}
	const expected = `sha256=${crypto
		.createHmac('sha256', secret)
		.update(rawBody)
		.digest('hex')}`;
	const received = Buffer.from(header.trim(), 'utf8');
	const expectedBuffer = Buffer.from(expected, 'utf8');
	// timingSafeEqual throws on a length mismatch, so compare lengths first.
	if (
		received.length === expectedBuffer.length &&
		crypto.timingSafeEqual(received, expectedBuffer)
	) {
		return { valid: true };
	}
	return { valid: false, error: 'Invalid signature' };
}

/** Verify the signature, then validate the payload against the event schema. */
export function verifyAndParseEvent<S extends z.ZodType>(
	request: WebhookRequest<unknown>,
	secret: string | undefined,
	schema: S,
	eventName: string,
):
	| { ok: true; event: z.output<S> }
	| { ok: false; statusCode: number; error: string } {
	const verification = verifySiteSpeakAIWebhookSignature(request, secret);
	if (!verification.valid) {
		return {
			ok: false,
			statusCode: 401,
			error: verification.error ?? 'Signature verification failed',
		};
	}
	const parsed = schema.safeParse(
		parseBody(request.payload) ?? request.payload,
	);
	if (!parsed.success) {
		return {
			ok: false,
			statusCode: 400,
			error: `Invalid ${eventName} payload`,
		};
	}
	return { ok: true, event: parsed.data };
}
