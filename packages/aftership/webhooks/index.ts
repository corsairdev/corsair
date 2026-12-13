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
	return Object.keys(req.headers).some(
		(k) => k.toLowerCase() === 'aftership-hmac-sha256',
	);
}
// The request payload is untrusted. Only the validated event has a known shape.
const receive: CorsairWebhook<
	AfterShipContext,
	unknown,
	z.output<typeof event>
> = {
	match: (req) => event.safeParse(readBodyRecord(req)).success,
	handler: async (ctx, req) => {
		const secret = ctx.key;
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid AfterShip signature',
		};
		let payload = req.payload;
		if (req.hubVerified !== true) {
			const signatures = Object.entries(req.headers).filter(
				([name]) => name.toLowerCase() === 'aftership-hmac-sha256',
			);
			const signature =
				signatures.length === 1 ? signatures[0]?.[1] : undefined;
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
				payload = JSON.parse(req.rawBody);
			} catch {
				return invalid;
			}
		}
		const data = event.safeParse(payload);
		if (!data.success) return invalid;
		return { success: true, data: data.data };
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
