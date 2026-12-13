import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { PrintifyContext } from '../index';

const event = z.object({
	id: z.string().min(1),
	type: z.enum([
		'product:created',
		'product:updated',
		'product:deleted',
		'order:created',
		'order:updated',
		'order:line-item:canceled',
		'order:sent-to-production',
		'order:shipment:created',
		'order:shipment:delivered',
	]),
	created_at: z.string().min(1),
	resource: z.object({
		id: z.string().min(1),
		type: z.string().min(1),
		data: z.object({
			shop_id: z.int().positive(),
			status: z.string().optional(),
		}),
	}),
});
export function match(req: RawWebhookRequest) {
	return (
		Object.keys(req.headers).some(
			(k) => k.toLowerCase() === 'x-pfy-signature',
		) && event.safeParse(readBodyRecord(req)).success
	);
}
export function route(req: RawWebhookRequest) {
	const parsed = event.safeParse(readBodyRecord(req));
	return parsed.success
		? {
				linkType: 'webhook_shop_id',
				externalId: String(parsed.data.resource.data.shop_id),
			}
		: null;
}
const receive: CorsairWebhook<
	PrintifyContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const [shop, secret] = ctx.key.split('\n');
		const signature = Object.entries(req.headers).find(
			([name]) => name.toLowerCase() === 'x-pfy-signature',
		)?.[1];
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Printify signature or shop',
		};
		if (
			!secret ||
			!req.rawBody ||
			typeof signature !== 'string' ||
			!/^sha256=[a-f0-9]{64}$/.test(signature)
		)
			return invalid;
		const mac = createHmac('sha256', secret).update(req.rawBody).digest();
		if (!timingSafeEqual(mac, Buffer.from(signature.slice(7), 'hex')))
			return invalid;
		try {
			const data = event.safeParse(JSON.parse(req.rawBody));
			if (!data.success || String(data.data.resource.data.shop_id) !== shop)
				return invalid;
			return { success: true, data: data.data };
		} catch {
			return invalid;
		}
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
