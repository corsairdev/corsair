import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { asRecord } from 'corsair/core';
import { z } from 'zod';
import type { ZeroBounceContext } from '../index';

// Warmup API webhooks (ZeroBounce ONE), signed per Standard Webhooks:
// HMAC-SHA256 over `${webhook-id}.${webhook-timestamp}.${rawBody}` with the
// base64 secret after its `whsec_` prefix, sent as space-separated `v1,<b64>`
// entries (two while a rotated secret is still live). A message more than five
// minutes from our clock is refused. Retries can repeat a message; dedupe on
// the body's `id`. Bulk-job `return_url` calls and the inbox test webhook are
// unsigned, so they are not handled here.
// Reference: https://www.zerobounce.net/docs/warmup-api/webhooks

export const ZeroBounceWebhookEventTypeSchema = z.enum([
	'seeds.updated',
	'webhook.test',
]);

export type ZeroBounceWebhookEventType = z.infer<
	typeof ZeroBounceWebhookEventTypeSchema
>;

const TOLERANCE_MS = 5 * 60 * 1000;

function eventSchema<
	Event extends ZeroBounceWebhookEventType,
	Data extends z.ZodType,
>(event: Event, data: Data) {
	return z.looseObject({
		id: z.string().describe('`evt_…`; the same for every retry.'),
		type: z.literal(event),
		api_version: z.string().nullish(),
		occurred_at: z.string().nullish().describe('UTC, ISO 8601.'),
		data,
	});
}

const seed = z.looseObject({
	seed: z.string(),
	provider: z.string().nullish(),
});

const events = {
	'seeds.updated': eventSchema(
		'seeds.updated',
		z.looseObject({
			new_seeds: z.array(seed).default([]),
			replaced_seeds: z.array(seed).default([]),
		}),
	),
	'webhook.test': eventSchema(
		'webhook.test',
		z.looseObject({
			message: z.string().nullish(),
			requested_by: z.string().nullish(),
			webhook_id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
} as const;

export type ZeroBounceWebhookEvent = z.infer<
	(typeof events)[ZeroBounceWebhookEventType]
>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

// unknown: the body arrives as a string or as parsed JSON.
function bodyType(body: unknown): string | undefined {
	let parsed = body;
	if (typeof body === 'string') {
		try {
			parsed = JSON.parse(body);
		} catch {
			return undefined;
		}
	}
	const type = asRecord(parsed)?.type;
	return typeof type === 'string' ? type : undefined;
}

/**
 * The event a request carries, when it looks like a ZeroBounce Warmup
 * delivery: the three Standard Webhooks headers, ZeroBounce's User-Agent and
 * a known `type`. Other Standard Webhooks senders use the same headers, so
 * the User-Agent tells them apart.
 */
function eventName(
	request: RawWebhookRequest,
): ZeroBounceWebhookEventType | undefined {
	if (
		!header(request.headers, 'webhook-id') ||
		!header(request.headers, 'webhook-timestamp') ||
		!header(request.headers, 'webhook-signature') ||
		!/^ZeroBounce-Webhooks\//i.test(header(request.headers, 'user-agent') ?? '')
	)
		return undefined;
	const parsed = ZeroBounceWebhookEventTypeSchema.safeParse(
		bodyType(request.body),
	);
	return parsed.success ? parsed.data : undefined;
}

export function matchZeroBounceWebhook(request: RawWebhookRequest): boolean {
	return eventName(request) !== undefined;
}

/** True when one of the `v1` signatures matches the secret. */
export function verifyZeroBounceSignature(
	request: WebhookRequest<unknown>,
	secret: string,
	now = Date.now(),
): boolean {
	const id = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	const signatures = header(request.headers, 'webhook-signature');
	if (
		!secret ||
		!request.rawBody ||
		!id ||
		!timestamp ||
		!signatures ||
		!/^\d{1,12}$/.test(timestamp)
	)
		return false;
	if (Math.abs(now - Number(timestamp) * 1000) > TOLERANCE_MS) return false;
	const key = Buffer.from(secret.trim().replace(/^whsec_/, ''), 'base64');
	if (key.length === 0) return false;
	const expected = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return signatures.split(' ').some((entry) => {
		const [version, value] = entry.split(',');
		if (version !== 'v1' || !value) return false;
		const received = Buffer.from(value, 'base64');
		return (
			received.length === expected.length && timingSafeEqual(received, expected)
		);
	});
}

function webhookFor<Event extends ZeroBounceWebhookEventType>(
	event: Event,
): CorsairWebhook<
	ZeroBounceContext,
	z.infer<(typeof events)[Event]>,
	z.infer<(typeof events)[Event]>
> {
	return {
		match: (request) => eventName(request) === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyZeroBounceSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid ZeroBounce webhook signature',
				};
			}
			try {
				if (!request.rawBody) throw new Error('Missing raw body');
				const data = events[event].parse(JSON.parse(request.rawBody));
				return { success: true, data: data as z.infer<(typeof events)[Event]> };
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid ZeroBounce webhook payload',
				};
			}
		},
	};
}

export const zeroBounceWebhooksNested = {
	warmup: {
		seedsUpdated: webhookFor('seeds.updated'),
		test: webhookFor('webhook.test'),
	},
} as const;

function metadata<Event extends ZeroBounceWebhookEventType>(
	event: Event,
	description: string,
) {
	return { description, payload: events[event], response: events[event] };
}

export const zeroBounceWebhookSchemas = {
	'warmup.seedsUpdated': metadata(
		'seeds.updated',
		'The Warmup seed list changed: new_seeds and replaced_seeds, each a seed address and its provider. Paced by the endpoint’s interval_minutes.',
	),
	'warmup.test': metadata(
		'webhook.test',
		'A test delivery: sent once after registering (any 2xx activates the endpoint) and on warmupWebhooks.sendTest.',
	),
} as const;
