import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { GranolaContext } from '../context';

/**
 * Granola note events (docs.granola.ai/webhooks), signed with Standard
 * Webhooks: `webhook-id`, `webhook-timestamp` and `webhook-signature`
 * headers, an HMAC-SHA256 of `${id}.${timestamp}.${raw body}` keyed with the
 * endpoint's `whsec_...` signing secret. The body names the note only
 * (`{ event_id, event_type, note_id, occurred_at }`, plus `data.changed_fields`
 * on note.edited); fetch the note with notes.get. Retries reuse `event_id`,
 * so it is the dedupe key.
 */

export const GRANOLA_WEBHOOK_TOPICS = [
	'note.generated',
	'note.edited',
	'note.access_granted',
] as const;
export type GranolaWebhookTopic = (typeof GRANOLA_WEBHOOK_TOPICS)[number];

function eventSchema<T extends GranolaWebhookTopic>(topic: T) {
	return z
		.object({
			event_id: z
				.string()
				.describe('The event id; the same on every retry, so a dedupe key.'),
			event_type: z.literal(topic),
			note_id: z
				.string()
				.describe('The note the event is about. Fetch it with notes.get.'),
			occurred_at: z
				.string()
				.nullish()
				.describe('When the event occurred (ISO 8601).'),
			data: z
				.object({
					changed_fields: z
						.array(z.string())
						.nullish()
						.describe('The note fields that changed (note.edited only).'),
				})
				.loose()
				.nullish(),
		})
		.loose();
}

export const GranolaNoteGeneratedSchema = eventSchema('note.generated');
export const GranolaNoteEditedSchema = eventSchema('note.edited');
export const GranolaNoteAccessGrantedSchema = eventSchema(
	'note.access_granted',
);

const PAYLOADS = {
	'note.generated': GranolaNoteGeneratedSchema,
	'note.edited': GranolaNoteEditedSchema,
	'note.access_granted': GranolaNoteAccessGrantedSchema,
} as const satisfies Record<GranolaWebhookTopic, z.ZodType>;

export type GranolaWebhookPayload = z.infer<
	(typeof PAYLOADS)[GranolaWebhookTopic]
>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

// `unknown` because the body is the raw request body, a string or parsed JSON.
function bodyObject(body: unknown): Record<string, unknown> | undefined {
	let parsed = body;
	if (typeof body === 'string') {
		try {
			parsed = JSON.parse(body);
		} catch {
			return undefined;
		}
	}
	return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
		? // Narrowed to a plain object just above; its fields are still unchecked.
			(parsed as Record<string, unknown>)
		: undefined;
}

/**
 * The topic of a Standard-Webhooks-signed Granola delivery: a known
 * `event_type` with a `note_id`. Other Standard Webhooks senders use other
 * event names, so they don't match.
 */
export function granolaWebhookTopic(
	request: RawWebhookRequest,
): GranolaWebhookTopic | undefined {
	if (!header(request.headers, 'webhook-signature')) return undefined;
	const body = bodyObject(request.body);
	if (!body || typeof body.note_id !== 'string') return undefined;
	const type = body.event_type;
	return GRANOLA_WEBHOOK_TOPICS.find((topic) => topic === type);
}

export function matchGranolaWebhook(request: RawWebhookRequest): boolean {
	return granolaWebhookTopic(request) !== undefined;
}

/** Deliveries older or newer than this are refused, against replays. */
const TOLERANCE_MS = 5 * 60 * 1000;

/**
 * Standard Webhooks: HMAC-SHA256 of `${webhook-id}.${webhook-timestamp}.${raw
 * body}` keyed with the base64 secret after the `whsec_` prefix, compared in
 * constant time with every `v1,<base64>` entry of `webhook-signature`.
 * A timestamp more than five minutes off is refused.
 */
export function verifyGranolaSignature(
	// `unknown` payload: only the headers and raw bytes are read, before any parse.
	request: Pick<WebhookRequest<unknown>, 'headers' | 'rawBody'>,
	secret: string,
	now: number = Date.now(),
): boolean {
	const id = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	const signatures = header(request.headers, 'webhook-signature');
	if (!id || !timestamp || !signatures || request.rawBody === undefined) {
		return false;
	}
	if (!/^\d+$/.test(timestamp)) return false;
	if (Math.abs(now - Number(timestamp) * 1000) > TOLERANCE_MS) return false;
	const encoded = secret.startsWith('whsec_') ? secret.slice(6) : secret;
	if (!encoded || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return false;
	const key = Buffer.from(encoded, 'base64');
	if (key.length === 0) return false;
	const expected = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`, 'utf8')
		.digest();
	return signatures.split(/\s+/).some((entry) => {
		const [version, signature] = entry.split(',');
		if (version !== 'v1' || !signature) return false;
		const candidate = Buffer.from(signature, 'base64');
		return (
			candidate.length === expected.length &&
			timingSafeEqual(candidate, expected)
		);
	});
}

function webhookFor<T extends GranolaWebhookTopic>(
	topic: T,
): CorsairWebhook<
	GranolaContext,
	z.infer<(typeof PAYLOADS)[T]>,
	z.infer<(typeof PAYLOADS)[T]>
> {
	const schema = PAYLOADS[topic];
	return {
		match: (request) => granolaWebhookTopic(request) === topic,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyGranolaSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			}
			try {
				// Parse the verified bytes when there are any.
				const raw =
					request.rawBody !== undefined
						? JSON.parse(request.rawBody)
						: request.payload;
				return {
					success: true,
					data: schema.parse(raw) as z.infer<(typeof PAYLOADS)[T]>,
				};
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			}
		},
	};
}

export const granolaWebhooksNested = {
	notes: {
		generated: webhookFor('note.generated'),
		edited: webhookFor('note.edited'),
		accessGranted: webhookFor('note.access_granted'),
	},
} as const;

export const granolaWebhookSchemas = {
	'notes.generated': {
		description:
			"A note's first AI summary was generated (note.generated). Carries the note id; fetch the note with notes.get.",
		payload: GranolaNoteGeneratedSchema,
		response: GranolaNoteGeneratedSchema,
	},
	'notes.edited': {
		description:
			"A note's summary was edited or regenerated (note.edited); data.changed_fields says what changed.",
		payload: GranolaNoteEditedSchema,
		response: GranolaNoteEditedSchema,
	},
	'notes.accessGranted': {
		description:
			'A note was shared with the endpoint, directly or through a folder (note.access_granted).',
		payload: GranolaNoteAccessGrantedSchema,
		response: GranolaNoteAccessGrantedSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof granolaWebhooksNested>;
