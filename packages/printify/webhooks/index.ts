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
		'product:publish:started',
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
			action: z.string().min(1).optional(),
			publish_details: z
				.object({
					title: z.boolean().optional(),
					description: z.boolean().optional(),
					images: z.boolean().optional(),
					variants: z.boolean().optional(),
					tags: z.boolean().optional(),
					key_features: z.boolean().optional(),
					shipping_template: z.boolean().optional(),
				})
				.optional(),
			status: z.string().optional(),
		}),
	}),
});
export function match(req: RawWebhookRequest) {
	return Object.keys(req.headers).some(
		(k) => k.toLowerCase() === 'x-pfy-signature',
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
// The request payload is untrusted. Only the validated event has a known shape.
const receive: CorsairWebhook<
	PrintifyContext,
	unknown,
	z.output<typeof event>
> = {
	match: (req) => event.safeParse(readBodyRecord(req)).success,
	handler: async (ctx, req) => {
		const [shop, secret] = (ctx.key ?? '').split('\n');
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Printify signature or shop',
		};
		let payload = req.payload;
		if (req.hubVerified !== true) {
			const signatures = Object.entries(req.headers).filter(
				([name]) => name.toLowerCase() === 'x-pfy-signature',
			);
			const signature =
				signatures.length === 1 ? signatures[0]?.[1] : undefined;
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
				payload = JSON.parse(req.rawBody);
			} catch {
				return invalid;
			}
		}
		const data = event.safeParse(payload);
		if (!data.success || String(data.data.resource.data.shop_id) !== shop)
			return invalid;
		return { success: true, data: data.data };
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
