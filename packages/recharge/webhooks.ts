import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { RechargeContext } from './index';

const resources = z.enum([
	'store',
	'subscription',
	'charge',
	'customer',
	'address',
	'order',
	'payment_method',
	'discount',
	'onetime',
	'product',
	'plan',
	'bundle_selection',
	'metafield',
	'checkout',
	'credit_account',
	'credit_adjustment',
	'reward_credit',
	'gift_purchase',
	'async_batch',
]);
const event = z.strictObject({ resource: resources, id: z.int().positive() });
const header = 'x-recharge-hmac-sha256';
export function match(req: RawWebhookRequest) {
	return Object.keys(req.headers).some((k) => k.toLowerCase() === header);
}
const receive: CorsairWebhook<
	RechargeContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Recharge delivery',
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
			!/^([0-9a-f]{64})$/i.test(signature)
		)
			return invalid;
		// Recharge documents SHA256(secret || raw body), despite the header name.
		const digest = createHash('sha256')
			.update(ctx.key)
			.update(req.rawBody)
			.digest();
		if (!timingSafeEqual(digest, Buffer.from(signature, 'hex'))) return invalid;
		try {
			const body: unknown = JSON.parse(req.rawBody);
			if (!body || typeof body !== 'object') return invalid;
			const names = resources.options.filter((k) => Object.hasOwn(body, k));
			const resource = names[0];
			if (names.length !== 1 || !resource) return invalid;
			const value = z
				.object({ id: z.int().positive() })
				.safeParse((body as Record<string, unknown>)[resource]);
			if (!value.success) return invalid;
			return { success: true, data: { resource, id: value.data.id } };
		} catch {
			return invalid;
		}
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
