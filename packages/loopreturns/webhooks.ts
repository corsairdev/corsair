import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { LoopReturnsContext } from './index';

const event = z.object({
	topic: z.enum([
		'return',
		'return.processing',
		'label',
		'restock',
		'label.request',
		'giftcard',
		'happy.returns.shipment',
		'ship-by-loop.shipment',
	]),
	trigger: z.enum([
		'return.created',
		'return.updated',
		'return.closed',
		'return.processing.failed',
		'label.created',
		'label.updated',
		'restock.requested',
		'label.request.issued',
		'label.request.cancelled',
		'giftcard.requested',
		'shipment.processed',
		'ship-by-loop.services.requested',
		'ship-by-loop.purchase.requested',
		'ship-by-loop.cancellation.requested',
	]),
});
const header = 'x-loop-signature';
export function match(req: RawWebhookRequest) {
	return Object.keys(req.headers).some((k) => k.toLowerCase() === header);
}
const receive: CorsairWebhook<
	LoopReturnsContext,
	unknown,
	z.output<typeof event>
> = {
	match,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Loop delivery',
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
			!/[A-Za-z0-9+/]{43}=$/.test(signature) ||
			signature.length !== 44
		)
			return invalid;
		const digest = createHmac('sha256', ctx.key).update(req.rawBody).digest();
		if (!timingSafeEqual(digest, Buffer.from(signature, 'base64')))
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
