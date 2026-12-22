import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { LeadmagicContext } from '../index';

const nullableInt = z.number().int().nullish();
const payload = z.looseObject({
	event: z.enum(['batch.completed', 'batch.failed']),
	client_id: z.string().min(1),
	batch_id: z.string().nullish(),
	status: z.string().nullish(),
	total_items: nullableInt,
	succeeded_items: nullableInt,
	failed_items: nullableInt,
	credits_consumed: z.string().nullish(),
	timestamp: z.string().nullish(),
});

export type LeadmagicWebhookPayload = z.infer<typeof payload>;

function header(headers: RawWebhookRequest['headers']): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-leadmagic-signature',
	)?.[1];
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function decode(body: unknown): LeadmagicWebhookPayload | undefined {
	try {
		return payload.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

export function matchLeadmagicWebhook(request: RawWebhookRequest): boolean {
	return Boolean(header(request.headers) && decode(request.body));
}

export function matchLeadmagicTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!header(request.headers)) return null;
	const event = decode(request.body);
	return event ? { linkType: 'client_id', externalId: event.client_id } : null;
}

function webhook(
	event: LeadmagicWebhookPayload['event'],
): CorsairWebhook<
	LeadmagicContext,
	LeadmagicWebhookPayload,
	LeadmagicWebhookPayload
> {
	return {
		match: (request) => decode(request.body)?.event === event,
		handler: async (ctx, request) => {
			const signature = header(request.headers);
			const body = request.rawBody;
			if (request.hubVerified !== true) {
				if (
					!body ||
					!ctx.key ||
					!signature ||
					!/^[0-9a-f]{64}$/i.test(signature)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid LeadMagic signature',
					};
				}
				const digest = createHmac('sha256', ctx.key).update(body).digest();
				if (!timingSafeEqual(digest, Buffer.from(signature, 'hex'))) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid LeadMagic signature',
					};
				}
			}
			const parsed = decode(body ?? request.payload);
			if (!parsed || parsed.event !== event) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid LeadMagic event',
				};
			}
			return { success: true, data: parsed };
		},
	};
}

export const leadmagicWebhooksNested = {
	batch: {
		completed: webhook('batch.completed'),
		failed: webhook('batch.failed'),
	},
};

export const leadmagicWebhookSchemas = {
	'batch.completed': {
		description: 'A client batch completed',
		payload,
		response: payload,
	},
	'batch.failed': {
		description: 'A client batch failed',
		payload,
		response: payload,
	},
};
