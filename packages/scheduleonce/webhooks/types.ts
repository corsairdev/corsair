import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhookMatcher,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { BookingSchema } from '../endpoints/types';

// ── Verification ──────────────────────────────────────────────────────────
//
// OnceHub signs v2 webhook deliveries in the Oncehub-Signature header:
// `t=<unix seconds>,s=<hex hmac>` where the HMAC-SHA256 key is the
// endpoint's signing secret and the message is `${t}.${rawBody}`
// (https://help.oncehub.com/developers/webhooks/webhook-signatures). The
// body must be the exact bytes received; any re-serialization breaks the
// signature. The timestamp check rejects deliveries replayed more than
// TIMESTAMP_TOLERANCE_SECONDS after signing.

/** Header that carries the signature on each delivery (any case). */
export const ONCEHUB_SIGNATURE_HEADER = 'oncehub-signature';

/** A signed delivery older than this is treated as a replay. */
const TIMESTAMP_TOLERANCE_SECONDS = 300;

function headerValue(
	// Header values are string | string[] | undefined depending on the
	// HTTP adapter.
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [key, value] of Object.entries(headers)) {
		if (key.toLowerCase() !== name) continue;
		return Array.isArray(value) ? value[0] : value;
	}
	return undefined;
}

export function verifyScheduleonceWebhook(
	request: WebhookRequest<unknown>, // unknown: only the event schema parses the payload; this reads headers and rawBody.
	secret: string | undefined,
): { valid: boolean; error?: string } {
	if (request.hubVerified) return { valid: true };
	const expected = secret?.trim();
	if (!expected) {
		return {
			valid: false,
			error:
				'No ScheduleOnce webhook signing secret is set (plugin option webhookSecret or keys.set_webhook_signature)',
		};
	}

	const header = headerValue(request.headers, ONCEHUB_SIGNATURE_HEADER);
	if (header === undefined) {
		return {
			valid: false,
			error: `Missing ${ONCEHUB_SIGNATURE_HEADER} header`,
		};
	}

	// Format is `t=<unix seconds>,s=<hex hmac>`; parse by splitting on ','
	// then on the first '='. OnceHub may send several s= values (key
	// rotation), so any one matching is accepted.
	let timestamp: string | undefined;
	const signatures: string[] = [];
	for (const part of header.split(',')) {
		const separator = part.indexOf('=');
		if (separator <= 0) continue;
		const name = part.slice(0, separator).trim();
		const value = part.slice(separator + 1).trim();
		if (name === 't' && timestamp === undefined) timestamp = value;
		else if (name === 's' && value.length > 0) signatures.push(value);
	}
	if (
		timestamp === undefined ||
		!/^\d+$/.test(timestamp) ||
		signatures.length === 0
	) {
		return {
			valid: false,
			error: `Malformed ${ONCEHUB_SIGNATURE_HEADER} header (expected t=<unix seconds>,s=<hex hmac>)`,
		};
	}

	const rawBody = request.rawBody ?? JSON.stringify(request.payload);
	const expectedSignature = createHmac('sha256', expected)
		.update(`${timestamp}.${rawBody}`)
		.digest('hex');
	const expectedBytes = Buffer.from(expectedSignature);
	const matches = signatures.some((signature) => {
		// Compare bytes: timingSafeEqual throws on unequal lengths.
		const provided = Buffer.from(signature);
		return (
			provided.length === expectedBytes.length &&
			timingSafeEqual(provided, expectedBytes)
		);
	});
	if (!matches) {
		return {
			valid: false,
			error: 'Oncehub-Signature does not match the delivery body',
		};
	}

	// A matching signature over an old timestamp is the same delivery
	// replayed later.
	const ageSeconds = Date.now() / 1000 - Number(timestamp);
	if (ageSeconds > TIMESTAMP_TOLERANCE_SECONDS) {
		return {
			valid: false,
			error: `Oncehub-Signature timestamp is more than ${TIMESTAMP_TOLERANCE_SECONDS}s old (possible replay)`,
		};
	}

	return { valid: true };
}

// ── Payloads ──────────────────────────────────────────────────────────────
//
// Envelope: https://help.oncehub.com/developers/webhooks/webhook-signatures
// (event example). Fields are nullish so a field OnceHub adds or omits
// cannot drop a real delivery, mirroring the endpoint schemas.

export const ScheduleonceWebhookEnvelopeSchema = z
	.object({
		id: z.string().nullish(),
		object: z.literal('event').nullish(),
		creation_time: z.string().nullish(),
		type: z.string(),
		api_version: z.string().nullish(),
		data: z.record(z.string(), z.unknown()), // unknown: typed per event below (BookingSchema, ConversationDataSchema)
	})
	.loose();

export type ScheduleonceWebhookEnvelope = z.infer<
	typeof ScheduleonceWebhookEnvelopeSchema
>;

// Booking data reuses BookingSchema from ../endpoints/types (data.object is
// 'booking' for every booking.* type), so webhook and REST payloads stay one
// shape. Conversation data is typed below.
const ConversationDataSchema = z
	.object({
		id: z.string().nullish(),
		object: z.string().nullish(),
	})
	.loose(); // unknown: conversation.* payloads are not documented in the OnceHub API v2 reference, so only id and object are typed and the rest stays loose.

function bookingEventSchema<const T extends string>(type: T) {
	return ScheduleonceWebhookEnvelopeSchema.extend({
		type: z.literal(type),
		data: BookingSchema,
	});
}

/**
 * The catch-all events. OnceHub's `booking` / `conversation` triggers subscribe
 * to every lifecycle event, but each delivery still carries its specific type
 * (`booking.scheduled`, ...). These schemas accept any type in the family, and
 * their matchers (createScheduleonceFamilyMatch) only take types no specific
 * handler covers, such as an event OnceHub adds later.
 */
function bookingFamilySchema() {
	return ScheduleonceWebhookEnvelopeSchema.extend({
		type: z.string().regex(/^booking(\.|$)/),
		data: BookingSchema,
	});
}

function conversationFamilySchema() {
	return ScheduleonceWebhookEnvelopeSchema.extend({
		type: z.string().regex(/^conversation(\.|$)/),
		data: ConversationDataSchema,
	});
}

function conversationEventSchema<const T extends string>(type: T) {
	return ScheduleonceWebhookEnvelopeSchema.extend({
		type: z.literal(type),
		data: ConversationDataSchema,
	});
}

/**
 * Corsair webhook event → the OnceHub `type` values it handles. The bare
 * `booking` and `conversation` types are the "all lifecycle events"
 * triggers (https://oncehub.readme.io/docs/webhook-event-triggers).
 */
export const SCHEDULEONCE_WEBHOOK_TYPES = {
	booking: ['booking'],
	bookingScheduled: ['booking.scheduled'],
	bookingRescheduled: ['booking.rescheduled'],
	bookingCanceledThenRescheduled: ['booking.canceled_then_rescheduled'],
	bookingCanceledRescheduleRequested: ['booking.canceled_reschedule_requested'],
	bookingCanceled: ['booking.canceled'],
	bookingCompleted: ['booking.completed'],
	bookingNoShow: ['booking.no_show'],
	bookingReassigned: ['booking.reassigned'],
	conversation: ['conversation'],
	conversationStarted: ['conversation.started'],
	conversationClosed: ['conversation.closed'],
	conversationAbandoned: ['conversation.abandoned'],
} as const satisfies Record<string, readonly [string, ...string[]]>;

export type ScheduleonceWebhookEvent = keyof typeof SCHEDULEONCE_WEBHOOK_TYPES;

export const ScheduleonceWebhookEventSchemas = {
	booking: bookingFamilySchema(),
	bookingScheduled: bookingEventSchema('booking.scheduled'),
	bookingRescheduled: bookingEventSchema('booking.rescheduled'),
	bookingCanceledThenRescheduled: bookingEventSchema(
		'booking.canceled_then_rescheduled',
	),
	bookingCanceledRescheduleRequested: bookingEventSchema(
		'booking.canceled_reschedule_requested',
	),
	bookingCanceled: bookingEventSchema('booking.canceled'),
	bookingCompleted: bookingEventSchema('booking.completed'),
	bookingNoShow: bookingEventSchema('booking.no_show'),
	bookingReassigned: bookingEventSchema('booking.reassigned'),
	conversation: conversationFamilySchema(),
	conversationStarted: conversationEventSchema('conversation.started'),
	conversationClosed: conversationEventSchema('conversation.closed'),
	conversationAbandoned: conversationEventSchema('conversation.abandoned'),
} as const;

export type ScheduleonceWebhookOutputs = {
	[K in ScheduleonceWebhookEvent]: z.infer<
		(typeof ScheduleonceWebhookEventSchemas)[K]
	>;
};

// ── Matching ──────────────────────────────────────────────────────────────

// processWebhook parses string bodies before any matcher runs, so the body
// is an object here (readBodyRecord returns null otherwise).

/**
 * Plugin-level matcher: a signed OnceHub delivery carries the real
 * Oncehub-Signature header. Only the header is checked, so a delivery
 * without it still reaches a handler and gets rejected there with a clear
 * error instead of falling through every plugin.
 */
export function matchScheduleonceWebhook(request: RawWebhookRequest): boolean {
	return headerValue(request.headers, ONCEHUB_SIGNATURE_HEADER) !== undefined;
}

function eventTypeOf(request: RawWebhookRequest): string | undefined {
	const body = request.body;
	if (body === null || typeof body !== 'object' || Array.isArray(body)) {
		return undefined;
	}
	const type = (body as Record<string, unknown>).type; // unknown: the matcher reads only `type`, before the event schema parses
	return typeof type === 'string' ? type : undefined;
}

/**
 * Matches a `<family>` or `<family>.*` delivery whose type has no specific
 * handler in SCHEDULEONCE_WEBHOOK_TYPES.
 */
export function createScheduleonceFamilyMatch(
	family: 'booking' | 'conversation',
): CorsairWebhookMatcher {
	const specific = new Set<string>(
		Object.values(SCHEDULEONCE_WEBHOOK_TYPES)
			.flat()
			.filter((type) => type.startsWith(`${family}.`)),
	);
	return (request: RawWebhookRequest) => {
		const eventType = eventTypeOf(request);
		return (
			eventType !== undefined &&
			(eventType === family || eventType.startsWith(`${family}.`)) &&
			!specific.has(eventType)
		);
	};
}

/** Matches a delivery whose `type` is one of the given OnceHub types. */
export function createScheduleonceMatch(
	eventTypes: readonly string[],
): CorsairWebhookMatcher {
	return (request: RawWebhookRequest) => {
		const eventType = eventTypeOf(request);
		return eventType !== undefined && eventTypes.includes(eventType);
	};
}
