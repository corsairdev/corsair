import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { EasyPostContext } from './index';

const event = z.object({
	id: z.string().regex(/^evt_[a-zA-Z0-9]+$/),
	description: z.string().regex(/^[a-zA-Z0-9._-]{1,100}$/),
	mode: z.enum(['test', 'production']),
});
const header = 'x-hmac-signature';
export function match(req: RawWebhookRequest) {
	return Object.keys(req.headers).some((k) => k.toLowerCase() === header);
}
const receive: CorsairWebhook<
	EasyPostContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid EasyPost delivery',
		};
		const signatures = Object.entries(req.headers).filter(
			([k]) => k.toLowerCase() === header,
		);
		const signature = signatures[0]?.[1];
		if (
			!ctx.key ||
			!req.rawBody ||
			signatures.length !== 1 ||
			typeof signature !== 'string' ||
			!/^hmac-sha256-hex=[a-f0-9]{64}$/.test(signature)
		)
			return invalid;
		const digest = createHmac('sha256', ctx.key.normalize('NFKD'))
			.update(req.rawBody)
			.digest();
		if (!timingSafeEqual(digest, Buffer.from(signature.slice(16), 'hex')))
			return invalid;
		try {
			const body = event.safeParse(JSON.parse(req.rawBody));
			if (!body.success) return invalid;
			return { success: true, data: body.data };
		} catch {
			return invalid;
		}
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
