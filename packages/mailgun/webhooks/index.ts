import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { MailgunContext } from '../index';

const signature = z
	.object({
		timestamp: z.union([z.string().regex(/^\d{10}$/), z.number().int()]),
		token: z.string().min(1).max(200),
		signature: z.string().regex(/^[0-9a-f]{64}$/i),
	})
	.passthrough();
const eventData = z
	.object({
		event: z.enum([
			'accepted',
			'delivered',
			'failed',
			'rejected',
			'opened',
			'clicked',
			'unsubscribed',
			'complained',
			'stored',
		]),
	})
	.passthrough();
const event = z.object({ signature, 'event-data': eventData }).passthrough();
const inbound = signature
	.extend({
		sender: z.string().optional(),
		recipient: z.string().optional(),
		'message-url': z.string().optional(),
	})
	.refine((payload) =>
		Boolean(payload.sender || payload.recipient || payload['message-url']),
	);

// Allow for Mailgun's message size and the surrounding HTTP encoding.
const MAX_WEBHOOK_BODY_BYTES = 40 * 1024 * 1024;

export class MailgunWebhookBodyTooLargeError extends Error {
	constructor() {
		super('Mailgun webhook body exceeds 40 MiB');
		this.name = 'MailgunWebhookBodyTooLargeError';
	}
}

/** Decode a bounded Mailgun webhook body before Corsair matches it. */
export async function parseMailgunWebhookBody(
	request: Request,
): Promise<string | Record<string, string | Blob | Array<string | Blob>>> {
	if (Number(request.headers.get('content-length')) > MAX_WEBHOOK_BODY_BYTES) {
		throw new MailgunWebhookBodyTooLargeError();
	}
	let bytes = 0;
	const stream = request.body?.pipeThrough(
		new TransformStream<Uint8Array, Uint8Array>({
			transform(chunk, controller) {
				bytes += chunk.byteLength;
				if (bytes > MAX_WEBHOOK_BODY_BYTES) {
					controller.error(new MailgunWebhookBodyTooLargeError());
					return;
				}
				controller.enqueue(chunk);
			},
		}),
	);
	const contentType = request.headers.get('content-type') ?? '';
	const input = new Response(stream, {
		headers: { 'content-type': contentType },
	});
	const mediaType = contentType.split(';', 1)[0]?.trim().toLowerCase();
	if (
		mediaType !== 'multipart/form-data' &&
		mediaType !== 'application/x-www-form-urlencoded'
	) {
		return input.text();
	}
	const fields = new Map<string, string | Blob | Array<string | Blob>>();
	for (const [name, value] of await input.formData()) {
		const previous = fields.get(name);
		if (Array.isArray(previous)) previous.push(value);
		else fields.set(name, previous === undefined ? value : [previous, value]);
	}
	return Object.fromEntries(fields);
}

function decode(payload: unknown): unknown {
	if (typeof payload !== 'string') return payload;
	try {
		return JSON.parse(payload) as unknown;
	} catch {
		return undefined;
	}
}

const eventMatches = (request: RawWebhookRequest) =>
	event.safeParse(decode(request.body)).success;
const inboundMatches = (request: RawWebhookRequest) =>
	inbound.safeParse(decode(request.body)).success;

export function matchMailgunWebhook(request: RawWebhookRequest) {
	return eventMatches(request) || inboundMatches(request);
}

export function matchMailgunTenant(request: RawWebhookRequest) {
	const id = request.query?.mailgunAccount;
	return typeof id === 'string' &&
		/^[a-zA-Z0-9_-]{32,128}$/.test(id) &&
		matchMailgunWebhook(request)
		? { linkType: 'mailgun_callback_id', externalId: id }
		: null;
}

function verified(secret: string, value: z.infer<typeof signature>) {
	if (!secret) return false;
	const age = Date.now() - Number(value.timestamp) * 1000;
	const clockSkew = 5 * 60 * 1000;
	// Mailgun retries most webhook deliveries for up to eight hours.
	// https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/webhook-retries
	if (age < -clockSkew || age > 8 * 60 * 60 * 1000 + clockSkew) return false;
	const received = Buffer.from(value.signature, 'hex');
	const expected = createHmac('sha256', secret)
		.update(String(value.timestamp))
		.update(value.token)
		.digest();
	return timingSafeEqual(received, expected);
}

const delivery: CorsairWebhook<
	MailgunContext,
	unknown,
	z.infer<typeof event>
> = {
	match: eventMatches,
	handler: async (ctx, request) => {
		const parsed = event.safeParse(decode(request.payload ?? request.rawBody));
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Mailgun event payload',
			};
		if (
			request.hubVerified !== true &&
			!verified(ctx.key, parsed.data.signature)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Mailgun webhook signature',
			};
		}
		return { success: true, statusCode: 200, data: parsed.data };
	},
};

const forward: CorsairWebhook<
	MailgunContext,
	unknown,
	z.infer<typeof inbound>
> = {
	match: inboundMatches,
	handler: async (ctx, request) => {
		const parsed = inbound.safeParse(
			decode(request.payload ?? request.rawBody),
		);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Mailgun route payload',
			};
		if (request.hubVerified !== true && !verified(ctx.key, parsed.data)) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Mailgun route signature',
			};
		}
		return { success: true, statusCode: 200, data: parsed.data };
	},
};

export const mailgunWebhooks = { events: { delivery }, routes: { forward } };
export const mailgunWebhookSchemas = {
	'events.delivery': {
		description: 'Verified Mailgun delivery and tracking events.',
		payload: event,
	},
	'routes.forward': {
		description: 'Verified inbound Mailgun route payload.',
		payload: inbound,
	},
};
