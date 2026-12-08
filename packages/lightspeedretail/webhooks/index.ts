import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type {
	InternalLightspeedRetailPlugin,
	LightspeedRetailContext,
} from '../index';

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
		// Lightspeed posts form data; a JSON envelope arrives when the delivery
		// was reshaped on the way (Hub, tunnel), so read both.
		const form: unknown =
			typeof body !== 'string'
				? body
				: body.trimStart().startsWith('{')
					? JSON.parse(body)
					: Object.fromEntries(new URLSearchParams(body));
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

// No signature check here: Hub retries and replays drop the signature header,
// and the linked tenant must still resolve. The handler authenticates every
// delivery (signature, or Hub's verification) before acting on it.
export function matchLightspeedRetailTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = parse(request.body);
	return body
		? { linkType: 'retailer_id', externalId: body.retailer_id }
		: null;
}

// Core screens direct deliveries (no plugin hint) with this; those come
// straight from Lightspeed and always carry the signature.
export function matchLightspeedRetailWebhook(request: RawWebhookRequest) {
	return (
		Boolean(signature(request.headers)) &&
		matchLightspeedRetailTenantWebhook(request) !== null
	);
}

async function authenticate(
	ctx: LightspeedRetailContext,
	request: import('corsair/core').WebhookRequest<Delivery>,
) {
	if (request.hubVerified !== true) {
		const supplied = signature(request.headers);
		if (!ctx.key || !request.rawBody || supplied?.length !== 32) {
			return {
				error: 'Invalid Lightspeed Retail signature',
				statusCode: 401,
			} as const;
		}
		const expected = createHmac('sha256', ctx.key)
			.update(request.rawBody)
			.digest();
		if (!timingSafeEqual(expected, supplied)) {
			return {
				error: 'Invalid Lightspeed Retail signature',
				statusCode: 401,
			} as const;
		}
	}
	const body = parse(request.rawBody ?? request.payload);
	if (!body)
		return {
			error: 'Invalid Lightspeed Retail notification',
			statusCode: 400,
		} as const;
	const retailer =
		(await tryGetStoredKey(
			() => ctx.keys?.get_retailer_id?.() ?? Promise.resolve(undefined),
		)) ??
		(!ctx.tenantId || ctx.tenantId === 'default'
			? ctx.options.retailerId
			: undefined);
	if (!retailer || body.retailer_id !== retailer) {
		return {
			error: 'Lightspeed Retail notification belongs to another retailer',
			statusCode: 403,
		} as const;
	}
	return { body };
}

function endpoint(
	topic: Topic,
): CorsairWebhook<LightspeedRetailContext, Delivery, Delivery> {
	return {
		// Routes on the body: Hub retries and replays drop signature headers.
		match: (request) => parse(request.body)?.type === topic,
		handler: async (ctx, request) => {
			const result = await authenticate(ctx, request);
			if ('error' in result) return { success: false, ...result };
			return result.body.type === topic
				? { success: true, data: result.body }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Lightspeed Retail notification',
					};
		},
	};
}

type Hooks = InternalLightspeedRetailPlugin['webhookHooks'];

export function protectLightspeedRetailWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return undefined;
	return Object.fromEntries(
		Object.entries(hooks).map(([resource, actions]) => [
			resource,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(
								ctx: LightspeedRetailContext,
								request: import('corsair/core').WebhookRequest<Delivery>,
							) {
								const result = await authenticate(ctx, request);
								return 'error' in result
									? { ctx, args: request, continue: true }
									: before(ctx, request);
							},
						},
					];
				}),
			),
		]),
	);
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
