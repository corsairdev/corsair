import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { HoneycombContext } from '..';

const tokenHeader = 'X-Honeycomb-Webhook-Token';
const deliveryHeader = 'X-Honeycomb-Webhook-Delivery-ID';
const payloadSchema = z.looseObject({});

function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function hash(value: string) {
	return createHash('sha256').update(value).digest();
}

export function matchHoneycombWebhook(request: RawWebhookRequest): boolean {
	return Boolean(
		getHeader(request.headers, deliveryHeader) &&
			getHeader(request.headers, tokenHeader) &&
			payloadSchema.safeParse(parseBody(request.body)).success,
	);
}

const received: CorsairWebhook<
	HoneycombContext,
	unknown,
	z.output<typeof payloadSchema>
> = {
	match: matchHoneycombWebhook,
	handler: async (ctx, request) => {
		const token = getHeader(request.headers, tokenHeader);
		if (
			!request.hubVerified &&
			(!token || !ctx.key || !timingSafeEqual(hash(token), hash(ctx.key)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Honeycomb webhook token',
			};
		}
		const parsed = payloadSchema.safeParse(parseBody(request.payload));
		return parsed.success
			? { success: true, data: parsed.data }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Honeycomb alert payload',
				};
	},
};

export const honeycombWebhooks = { alerts: { received } } as const;
export const honeycombWebhookSchemas = {
	'alerts.received': {
		payload: payloadSchema,
		response: payloadSchema,
		description:
			'Honeycomb alert notification for triggers, SLO burns, or anomaly detection.',
	},
};
