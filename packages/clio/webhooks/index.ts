import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { ClioContext } from '../index';

// Clio webhooks (the reference's Webhooks section, docs.developers.clio.com):
// - a handshake right after a webhook is created (or its URL changes): a POST with the
//   webhook's shared secret in `X-Hook-Secret`. Answering 200 with the same secret in an
//   `X-Hook-Secret` response header enables the webhook (or the app calls
//   `PUT /webhooks/{id}/activate` with it).
// - every delivery after that carries `X-Hook-Signature`, the HMAC-SHA256 of the raw body
//   keyed by the shared secret.
// Each webhook has its own secret, so a tenant keeps one per line; webhooks.create adds them.

const SIGNATURE = 'x-hook-signature';
const SECRET = 'x-hook-secret';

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

/** The shared secrets a tenant keeps, one per webhook (one per line). */
export function clioWebhookSecrets(secret: string): string[] {
	return secret
		.split(/[\r\n]+/)
		.map((value) => value.trim())
		.filter(Boolean);
}

/** Constant-time compare of two strings (the length may short-circuit; it isn't secret). */
function sameText(a: string, b: string): boolean {
	const left = Buffer.from(a);
	const right = Buffer.from(b);
	return left.length === right.length && timingSafeEqual(left, right);
}

/**
 * Checks `X-Hook-Signature` against the HMAC-SHA256 of the raw body for each
 * stored shared secret, in constant time. Clio's reference doesn't name the
 * encoding, so hex and base64 are both accepted.
 */
export function verifyClioSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE)?.trim();
	const keys = clioWebhookSecrets(secret ?? '');
	if (!signature || !keys.length || request.rawBody === undefined) return false;
	let matched = false;
	for (const key of keys) {
		const digest = createHmac('sha256', key).update(request.rawBody).digest();
		// Every key and both encodings are tried, so the time taken doesn't say which matched.
		if (sameText(signature.toLowerCase(), digest.toString('hex')))
			matched = true;
		if (sameText(signature, digest.toString('base64'))) matched = true;
	}
	return matched;
}

/**
 * A Clio delivery: the record's fields the webhook asked for (`data`, at least
 * `id` and `etag`) and `meta` with the event (`created`, `updated`, `deleted`,
 * `matter_opened`, ...) and the webhook id. The full payload is kept.
 */
export const ClioWebhookEventSchema = z.looseObject({
	data: z.looseObject({
		id: z.union([z.number(), z.string()]).optional(),
		etag: z.string().optional(),
	}),
	meta: z.looseObject({
		event: z.string(),
		webhook_id: z.union([z.number(), z.string()]),
	}),
});

export type ClioWebhookEvent = z.output<typeof ClioWebhookEventSchema>;

/** The handshake answer: the confirmed webhook's id when Clio sent one. */
export const ClioWebhookHandshakeSchema = z.object({
	confirmed: z.literal(true),
});

function isClioEvent(request: BodySource): boolean {
	const meta = fieldOf(bodyOf(request), 'meta');
	const id = fieldOf(meta, 'webhook_id');
	return (
		typeof fieldOf(meta, 'event') === 'string' &&
		(typeof id === 'number' || typeof id === 'string')
	);
}

const received: CorsairWebhook<ClioContext, unknown, ClioWebhookEvent> = {
	match: (request) => !header(request.headers, SECRET) && isClioEvent(request),
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyClioSignature(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Clio signature',
			};
		}
		const parsed = ClioWebhookEventSchema.safeParse(bodyOf(request));
		if (!parsed.success) {
			return { success: false, statusCode: 400, error: 'Invalid Clio event' };
		}
		return { success: true, data: parsed.data };
	},
};

/**
 * The handshake: the secret is echoed back only when the account already
 * keeps it (webhooks.create stores it). A secret the account doesn't know is
 * never stored from here, since anyone can post this header; it gets a 503 so
 * Clio tries again once webhooks.create has stored it, and webhooks.create
 * also confirms the secret itself through `PUT /webhooks/{id}/activate`.
 */
const confirm: CorsairWebhook<
	ClioContext,
	unknown,
	z.output<typeof ClioWebhookHandshakeSchema>
> = {
	match: (request) => Boolean(header(request.headers, SECRET)),
	handler: async (ctx, request) => {
		const sent = header(request.headers, SECRET)?.trim() ?? '';
		const known = clioWebhookSecrets(ctx.key ?? '');
		let match: string | undefined;
		for (const secret of known) {
			if (sent && sameText(secret, sent)) match = secret;
		}
		if (!match) {
			return {
				success: false,
				statusCode: 503,
				error: 'Unknown Clio webhook secret; not confirmed',
			};
		}
		return {
			success: true,
			responseHeaders: { 'X-Hook-Secret': match },
			data: { confirmed: true },
		};
	},
};

export const clioWebhooksNested = {
	events: { received },
	handshake: { confirm },
};

export const clioWebhookSchemas = {
	'events.received': {
		description:
			"A Clio webhook delivery: the record's requested fields in `data` (at least `id` and `etag`) and `meta.event` (`created`, `updated`, `deleted`, `matter_opened`, `matter_pended`, `matter_closed`) with `meta.webhook_id`.",
		payload: ClioWebhookEventSchema,
	},
	'handshake.confirm': {
		description:
			"Clio's handshake after a webhook is created or its URL changes: the shared secret in `X-Hook-Secret`, echoed back when the account keeps it.",
		payload: ClioWebhookHandshakeSchema,
	},
} as const;

/** Claims a Clio delivery by its body or the handshake header (Hub retries carry no signature). */
export function matchClioWebhook(request: RawWebhookRequest): boolean {
	return Boolean(header(request.headers, SECRET)) || isClioEvent(request);
}
