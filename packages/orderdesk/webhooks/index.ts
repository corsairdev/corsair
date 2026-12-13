import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { OrderDeskContext } from '../index';

const form = z.object({ order: z.string().min(1) });
const order = z.object({ id: z.string().regex(/^[1-9]\d*$/) });
const storeHeader = 'x-order-desk-store-id';
const hashHeader = 'x-order-desk-hash';

function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (!entries.length) return undefined;
	const value = entries[0]?.[1];
	return entries.length === 1 && typeof value === 'string' ? value : null;
}
export function match(req: RawWebhookRequest) {
	return typeof header(req.headers, hashHeader) === 'string';
}
export function route(req: RawWebhookRequest) {
	const store = header(req.headers, storeHeader);
	return store && /^[1-9]\d*$/.test(store)
		? { linkType: 'store_id', externalId: store }
		: null;
}

// The request payload is untrusted. Only the validated event has a known shape.
const posted: CorsairWebhook<
	OrderDeskContext,
	unknown,
	z.output<typeof order>
> = {
	match: (req) => form.safeParse(readBodyRecord(req)).success,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Order Desk delivery',
		};
		const [store, key] = (ctx.key ?? '').split('\n');
		const incoming = header(req.headers, storeHeader);
		const parsed = form.safeParse(req.payload);
		if (!store || !parsed.success) return invalid;
		if (
			incoming !== store &&
			!(
				incoming === undefined &&
				req.hubVerified === true &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === true
			)
		)
			return invalid;
		const raw = parsed.data.order;
		if (req.hubVerified !== true) {
			const signature = header(req.headers, hashHeader);
			if (!key || !signature || !/^[0-9a-f]{64}$/.test(signature))
				return invalid;
			// Order Desk signs the decoded form field, including its JSON whitespace.
			const expected = createHmac('sha256', key).update(raw).digest();
			if (!timingSafeEqual(expected, Buffer.from(signature, 'hex')))
				return invalid;
		}
		try {
			const result = order.safeParse(JSON.parse(raw));
			if (result.success) return { success: true, data: result.data };
		} catch {
			// Never include the submitted order in errors.
		}
		return {
			success: false,
			statusCode: 400,
			error: 'Invalid Order Desk order',
		};
	},
};
export const webhooks = { orders: { posted } };
export const webhookSchemas = { 'orders.posted': { response: order } };
