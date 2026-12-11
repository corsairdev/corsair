import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { LokaliseContext } from '..';

const pingSchema = z.tuple([z.literal('ping')]);
const eventSchema = z.looseObject({
	event: z.string().regex(/^(?:project|team)\./),
});

function json(body: unknown): unknown {
	try {
		return typeof body === 'string' ? JSON.parse(body) : body;
	} catch {
		return undefined;
	}
}

function matchesSecret(received: string, expected: string) {
	const a = Buffer.from(received);
	const b = Buffer.from(expected);
	return a.length === b.length && timingSafeEqual(a, b);
}

function vendorSecret(headers: RawWebhookRequest['headers']) {
	return getHeader(headers, 'X-Secret') ?? getHeader(headers, 'X-Api-Key');
}

export function matchLokaliseTenantWebhook(request: RawWebhookRequest) {
	const webhookId = getHeader(request.headers, 'Webhook-Id');
	return webhookId ? { linkType: 'webhook_id', externalId: webhookId } : null;
}

const ping: CorsairWebhook<
	LokaliseContext,
	unknown,
	z.output<typeof pingSchema>
> = {
	match: ({ body }) => pingSchema.safeParse(json(body)).success,
	handler: async (_, request) => {
		const payload = pingSchema.safeParse(json(request.payload));
		return payload.success
			? { success: true, statusCode: 200, data: payload.data }
			: { success: false, statusCode: 400, error: 'Invalid Lokalise ping' };
	},
};

const received: CorsairWebhook<
	LokaliseContext,
	unknown,
	z.output<typeof eventSchema>
> = {
	match: ({ body }) => eventSchema.safeParse(json(body)).success,
	handler: async (ctx, request) => {
		const secret = vendorSecret(request.headers);
		if (
			!request.hubVerified &&
			(!secret || !ctx.key || !matchesSecret(secret, ctx.key))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Lokalise webhook secret',
			};
		}
		const payload = eventSchema.safeParse(json(request.payload));
		return payload.success
			? { success: true, data: payload.data }
			: { success: false, statusCode: 400, error: 'Invalid Lokalise event' };
	},
};

export const lokaliseWebhooks = {
	setup: { ping },
	events: { received },
} as const;

export const lokaliseWebhookSchemas = {
	'setup.ping': {
		payload: pingSchema,
		response: pingSchema,
		description: 'Lokalise webhook enrollment ping.',
	},
	'events.received': {
		payload: eventSchema,
		response: eventSchema,
		description: 'Lokalise project or team event.',
	},
};

export function matchLokaliseWebhook(request: RawWebhookRequest) {
	return (
		ping.match(request) ||
		Boolean(
			matchLokaliseTenantWebhook(request) &&
				vendorSecret(request.headers) &&
				received.match(request),
		)
	);
}
