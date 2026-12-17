import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { SendcloudContext } from './index';

const event = z.union([
	z.object({ action: z.literal('test_webhook') }),
	z.object({
		action: z.enum([
			'integration_connected',
			'integration_updated',
			'integration_deleted',
			'parcel_status_changed',
			'return_created',
		]),
		timestamp: z.number(),
	}),
]);
const header = 'sendcloud-signature';
export function match(req: RawWebhookRequest) {
	return Object.keys(req.headers).some((k) => k.toLowerCase() === header);
}
const receive: CorsairWebhook<
	SendcloudContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Sendcloud delivery',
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
			!/^[a-f0-9]{64}$/.test(signature)
		)
			return invalid;
		const digest = createHmac('sha256', ctx.key).update(req.rawBody).digest();
		if (!timingSafeEqual(digest, Buffer.from(signature, 'hex'))) return invalid;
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
