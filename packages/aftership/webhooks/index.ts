import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { AfterShipContext } from '../index';

const event = z.object({
	event_id: z.uuid(),
	event: z.enum(['tracking_update', 'edd_revise', 'tracking_pending_time']),
	ts: z.int(),
	msg: z.object({
		id: z.string().min(1),
		tracking_number: z.string().min(1),
		slug: z.string().nullish(),
		tag: z.string().nullish(),
		subtag: z.string().nullish(),
	}),
});
export function match(req: RawWebhookRequest) {
	return (
		Object.keys(req.headers).some(
			(k) => k.toLowerCase() === 'aftership-hmac-sha256',
		) && event.safeParse(readBodyRecord(req)).success
	);
}
const receive: CorsairWebhook<
	AfterShipContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const secret = ctx.key;
		const signature = Object.entries(req.headers).find(
			([name]) => name.toLowerCase() === 'aftership-hmac-sha256',
		)?.[1];
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid AfterShip signature',
		};
		if (
			!secret ||
			!req.rawBody ||
			typeof signature !== 'string' ||
			!/^[a-zA-Z0-9+/]{43}=$/.test(signature)
		)
			return invalid;
		const mac = createHmac('sha256', secret)
			.update(req.rawBody)
			.digest('base64');
		if (!timingSafeEqual(Buffer.from(mac), Buffer.from(signature)))
			return invalid;
		try {
			const data = event.safeParse(JSON.parse(req.rawBody));
			if (!data.success) return invalid;
			return { success: true, data: data.data };
		} catch {
			return invalid;
		}
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
