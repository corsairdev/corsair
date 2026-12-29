import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { TomorrowIOContext } from '../index';

const envelope = z.object({
	data: z.object({
		alert: z.object({}),
		insight: z.object({ id: z.string().min(1) }),
		notification: z.object({ type: z.string().min(1) }),
	}),
});
const delivery = z.object({ type: z.literal('alert.received') });
type Event = z.infer<typeof delivery>;
// Adapters may supply raw text or unvalidated JSON. Check the shape before dispatch.
function parse(input: unknown) {
	try {
		const body = typeof input === 'string' ? JSON.parse(input) : input;
		return envelope.safeParse(body).success
			? delivery.parse({ type: 'alert.received' })
			: undefined;
	} catch {
		return undefined;
	}
}
export function matches({ body, headers }: RawWebhookRequest) {
	return (
		Object.keys(headers).some((name) => name.toLowerCase() === 'x-signature') &&
		!!parse(body)
	);
}

// https://docs.tomorrow.io/reference/api-webhooks
function verify(request: WebhookRequest, secret: string) {
	const headers = Object.entries(request.headers).filter(
		([name]) => name.toLowerCase() === 'x-signature',
	);
	const value = headers[0]?.[1];
	if (
		headers.length !== 1 ||
		typeof value !== 'string' ||
		!request.rawBody ||
		!secret.trim()
	)
		return false;
	const parts = /^t=(\d{10}|\d{13}),sig=([a-fA-F0-9]{64})$/.exec(value);
	if (!parts?.[1] || !parts[2]) return false;
	const timestamp = parts[1];
	// The vendor signs only time, so never return fields from the body.
	// Limit replay locally to five minutes.
	const seconds = Number(timestamp) / (timestamp.length === 13 ? 1000 : 1);
	if (Math.abs(Date.now() / 1000 - seconds) >= 300) return false;
	const expected = createHmac('sha256', secret).update(timestamp).digest();
	return timingSafeEqual(expected, Buffer.from(parts[2], 'hex'));
}

function event(
	type: Event['type'],
): CorsairWebhook<TomorrowIOContext, unknown, Event> {
	return {
		match: ({ body }) => parse(body)?.type === type,
		handler: async (ctx, request) => {
			const denied = {
				success: false,
				statusCode: 401,
				error: 'Webhook authentication failed',
			};
			try {
				const id = await ctx.keys?.get_webhook_id();
				if (!id) return denied;
				if (request.hubVerified !== true) {
					const secret = await ctx.keys?.get_webhook_secret();
					if (!secret || !verify(request, secret)) return denied;
				}
				const data = parse(request.rawBody ?? request.payload);
				if (
					!data ||
					data.type !== type ||
					JSON.stringify(data) !== JSON.stringify(parse(request.payload))
				)
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid webhook event',
					};
				if (request.query?.account !== id) return denied;
				return { success: true, data };
			} catch {
				return denied;
			}
		},
	};
}
export const webhooks = { alerts: { received: event('alert.received') } };
export const webhookSchemas = {
	'alerts.received': {
		payload: delivery,
		description: 'Receive alert.received notifications.',
	},
};
