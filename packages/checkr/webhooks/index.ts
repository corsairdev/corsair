import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { toExternalId } from 'corsair/core';
import { z } from 'zod';
import type { CheckrContext } from '../index';

// Checkr signs every delivery (docs.checkr.com/apis/webhooks#securing-webhooks):
// `X-Checkr-Signature` is the hex HMAC-SHA256 of the raw body keyed by the account's oldest
// secret API key; Checkr issues no separate webhook secret. Each event names its `account_id`,
// which routes it to the tenant that stored that id.

const SIGNATURE = 'x-checkr-signature';

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
	return undefined;
}

/** A matcher gets the raw request (`body`); a handler gets `rawBody` and `payload`. */
type BodySource = { body?: unknown; rawBody?: string; payload?: unknown };

// `unknown` because a delivery body is untrusted JSON (or its text) until parsed.
function bodyOf(request: BodySource): unknown {
	const value = request.rawBody ?? request.body ?? request.payload;
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

// `unknown` because the body is untrusted JSON; one field is read.
function fieldOf(body: unknown, name: string): unknown {
	return typeof body === 'object' && body !== null && !Array.isArray(body)
		? (body as Record<string, unknown>)[name]
		: undefined;
}

/** The signing keys a tenant keeps (one per line, for a key rotation). */
export function checkrWebhookKeys(secret: string): string[] {
	return secret
		.split(/[\r\n]+/)
		.map((value) => value.trim())
		.filter(Boolean);
}

/**
 * Checks `X-Checkr-Signature` against the hex HMAC-SHA256 of the raw body
 * for each signing key, in constant time.
 */
export function verifyCheckrSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE)?.trim().toLowerCase();
	const keys = checkrWebhookKeys(secret ?? '');
	if (!signature || !/^[0-9a-f]{64}$/.test(signature) || !keys.length)
		return false;
	if (request.rawBody === undefined) return false;
	const given = Buffer.from(signature, 'hex');
	let matched = false;
	for (const key of keys) {
		const digest = createHmac('sha256', key).update(request.rawBody).digest();
		// Every key is tried, so the time taken doesn't say which one matched.
		if (timingSafeEqual(given, digest)) matched = true;
	}
	return matched;
}

/**
 * A Checkr event (`candidate.created`, `invitation.completed`,
 * `report.completed`, `report.engaged`, ...): the event's id, type and time,
 * the account it belongs to and `data.object` (the full object when the
 * webhook has `include_object`). The full payload is kept.
 */
export const CheckrWebhookEventSchema = z.looseObject({
	id: z.string(),
	object: z.literal('event'),
	type: z.string(),
	created_at: z.string().optional(),
	webhook_url: z.string().optional(),
	account_id: z.string().optional(),
	data: z.looseObject({ object: z.record(z.string(), z.unknown()) }),
});

export type CheckrWebhookEvent = z.output<typeof CheckrWebhookEventSchema>;

function isCheckrEvent(request: BodySource): boolean {
	const body = bodyOf(request);
	return (
		fieldOf(body, 'object') === 'event' &&
		typeof fieldOf(body, 'type') === 'string' &&
		typeof fieldOf(body, 'id') === 'string'
	);
}

const received: CorsairWebhook<CheckrContext, unknown, CheckrWebhookEvent> = {
	match: (request) => isCheckrEvent(request),
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyCheckrSignature(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Checkr signature',
			};
		}
		const parsed = CheckrWebhookEventSchema.safeParse(bodyOf(request));
		if (!parsed.success) {
			return { success: false, statusCode: 400, error: 'Invalid Checkr event' };
		}
		return { success: true, data: parsed.data };
	},
};

export const checkrWebhooksNested = {
	events: { received },
};

export const checkrWebhookSchemas = {
	'events.received': {
		description:
			'A Checkr event such as `candidate.created`, `invitation.completed`, `report.completed` or `report.engaged`: the event type, its `account_id` and `data.object` (the full object when the webhook has `include_object`).',
		payload: CheckrWebhookEventSchema,
	},
} as const;

/**
 * Claims a Checkr event for unrouted deliveries. Other providers send the same
 * `object: 'event'` envelope (Stripe), so the body alone is not enough: a
 * delivery also needs Checkr's signature header or the `account_id` every
 * Checkr event carries. Hub retries carry no signature header, but Hub names
 * the plugin, which skips this matcher.
 */
export function matchCheckrWebhook(request: RawWebhookRequest): boolean {
	if (!isCheckrEvent(request)) return false;
	return (
		header(request.headers, SIGNATURE) !== undefined ||
		typeof fieldOf(bodyOf(request), 'account_id') === 'string'
	);
}

/** The account an event belongs to: its `account_id`. */
export function matchCheckrTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const account = toExternalId(fieldOf(bodyOf(request), 'account_id'));
	if (!account || account.length > 64) return null;
	return { linkType: 'account_id', externalId: account };
}
