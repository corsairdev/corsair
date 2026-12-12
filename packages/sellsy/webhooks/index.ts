import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { SellsyContext } from '../index';

const identifier = z.union([
	z.string().regex(/^\d+$/),
	z.number().int().positive(),
]);
const eventSchema = z.object({
	eventType: z.string().min(1),
	event: z.string().min(1),
	relatedid: identifier,
	relatedtype: z.string().min(1),
	corpid: identifier,
	timestamp: identifier.optional(),
});

type SellsyEvent = z.infer<typeof eventSchema>;
const settingsSchema = z.object({
	secret: z.string().min(1),
	companyId: z.string().min(1),
});

function eventFrom(payload: unknown) {
	if (typeof payload === 'object' && payload !== null && 'notif' in payload) {
		if (typeof payload.notif === 'string') {
			try {
				return eventSchema.safeParse(JSON.parse(payload.notif));
			} catch {
				return eventSchema.safeParse(undefined);
			}
		}
		return eventSchema.safeParse(payload.notif);
	}
	return eventSchema.safeParse(payload);
}

export function matchSellsy(request: RawWebhookRequest) {
	return eventFrom(request.body).success;
}

export function matchSellsyTenant(request: RawWebhookRequest) {
	const event = eventFrom(request.body);
	return event.success
		? { linkType: 'webhook_company_id', externalId: String(event.data.corpid) }
		: null;
}

const received: CorsairWebhook<SellsyContext, unknown, SellsyEvent> = {
	match: matchSellsy,
	handler: async (ctx, request) => {
		const parsed = eventFrom(request.payload);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Malformed Sellsy event',
			};
		if (!request.hubVerified) {
			const signature = request.headers['x-webhook-signature'];
			const settings = settingsSchema.safeParse(
				ctx.key ? JSON.parse(ctx.key) : {},
			);
			if (
				!settings.success ||
				settings.data.companyId !== String(parsed.data.corpid) ||
				typeof signature !== 'string' ||
				!/^[a-f\d]{40}$/i.test(signature) ||
				typeof request.rawBody !== 'string'
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Sellsy signature or company',
				};
			}
			const digest = createHash('sha1')
				.update(settings.data.secret)
				.update(request.rawBody)
				.digest();
			if (!timingSafeEqual(digest, Buffer.from(signature, 'hex'))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Sellsy signature or company',
				};
			}
		}
		return { success: true, statusCode: 200, data: parsed.data };
	},
};
export const sellsyWebhooks = { events: { received } };
export const sellsyWebhookSchemas = {
	'events.received': { response: eventSchema },
};
