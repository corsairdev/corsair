import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { LightspeedRetailContext } from '../index';

const topics = [
	'product.update',
	'inventory.update',
	'consignment.send',
	'consignment.receive',
	'sale.update',
	'customer.update',
	'register_closure.create',
] as const;

const envelope = z.looseObject({
	type: z.enum(topics),
	retailer_id: z.string().min(1),
	payload: z.looseObject({}),
	domain_prefix: z.string().optional(),
	environment: z.string().optional(),
});
type Delivery = z.infer<typeof envelope>;
type Topic = Delivery['type'];

function signature(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-signature',
	)?.[1];
	if (typeof value !== 'string') return undefined;
	const match =
		/^signature=([a-zA-Z0-9+/]+={0,2}),\s*algorithm=HMAC-SHA256$/i.exec(value);
	const digest = match?.[1];
	if (!digest) return undefined;
	if (/^[a-f0-9]{64}$/i.test(digest)) return Buffer.from(digest, 'hex');
	return /^[a-zA-Z0-9+/]{43}=?$/.test(digest)
		? Buffer.from(digest, 'base64')
		: undefined;
}

function parse(body: unknown) {
	try {
		const form: unknown =
			typeof body === 'string'
				? Object.fromEntries(new URLSearchParams(body))
				: body;
		if (!form || typeof form !== 'object' || !('payload' in form))
			return undefined;
		const result = envelope.safeParse({
			...form,
			payload:
				typeof form.payload === 'string'
					? JSON.parse(form.payload)
					: form.payload,
		});
		return result.data;
	} catch {
		return undefined;
	}
}

export function matchLightspeedRetailTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!signature(request.headers)) return null;
	const body = parse(request.body);
	return body
		? { linkType: 'retailer_id', externalId: body.retailer_id }
		: null;
}

export function matchLightspeedRetailWebhook(request: RawWebhookRequest) {
	return matchLightspeedRetailTenantWebhook(request) !== null;
}

function endpoint(
	topic: Topic,
): CorsairWebhook<LightspeedRetailContext, Delivery, Delivery> {
	return {
		match: (request) =>
			Boolean(signature(request.headers)) &&
			parse(request.body)?.type === topic,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const supplied = signature(request.headers);
				if (!ctx.key || !request.rawBody || supplied?.length !== 32) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Lightspeed Retail signature',
					};
				}
				const expected = createHmac('sha256', ctx.key)
					.update(request.rawBody)
					.digest();
				if (!timingSafeEqual(expected, supplied)) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Lightspeed Retail signature',
					};
				}
			}
			const body = parse(request.rawBody ?? request.payload);
			return body?.type === topic
				? { success: true, data: body }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Lightspeed Retail notification',
					};
		},
	};
}

export const lightspeedretailWebhooks = {
	product: { update: endpoint('product.update') },
	inventory: { update: endpoint('inventory.update') },
	consignment: {
		send: endpoint('consignment.send'),
		receive: endpoint('consignment.receive'),
	},
	sale: { update: endpoint('sale.update') },
	customer: { update: endpoint('customer.update') },
	registerClosure: { create: endpoint('register_closure.create') },
};

export const lightspeedretailWebhookSchemas = Object.fromEntries(
	topics.map((topic) => [
		topic.replace('register_closure.', 'registerClosure.'),
		{
			description: `Lightspeed Retail ${topic} notification.`,
			payload: envelope,
			response: envelope,
		},
	]),
);
