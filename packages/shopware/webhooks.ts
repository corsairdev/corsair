import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { ShopwareContext } from './index';

const event = z.object({
	data: z.object({ event: z.string().regex(/^[a-zA-Z0-9._-]{1,120}$/) }),
	source: z.object({ eventId: z.string().regex(/^[a-f0-9-]{32,36}$/i) }),
	timestamp: z.int(),
});
const envelope = event.extend({
	source: event.shape.source.extend({ url: z.string() }),
});
const header = 'shopware-shop-signature';
export function match(req: RawWebhookRequest) {
	return Object.keys(req.headers).some((k) => k.toLowerCase() === header);
}
const receive: CorsairWebhook<
	ShopwareContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Shopware delivery',
		};
		const signatures = Object.entries(req.headers).filter(
			([k]) => k.toLowerCase() === header,
		);
		const signature = signatures[0]?.[1];
		const [shop, secret] = ctx.key.split('\n');
		if (
			!shop ||
			!secret ||
			!req.rawBody ||
			signatures.length !== 1 ||
			typeof signature !== 'string' ||
			!/^[a-f0-9]{64}$/.test(signature)
		)
			return invalid;
		const digest = createHmac('sha256', secret).update(req.rawBody).digest();
		if (!timingSafeEqual(digest, Buffer.from(signature, 'hex'))) return invalid;
		try {
			const body = envelope.safeParse(JSON.parse(req.rawBody));
			if (!body.success || body.data.source.url !== shop) return invalid;
			return { success: true, data: event.parse(body.data) };
		} catch {
			return invalid;
		}
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
