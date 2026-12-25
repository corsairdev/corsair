import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { BigcartelContext, BigcartelPluginOptions } from '../index';

const events = {
	'account.deauthorized': 'account.deauthorized',
	'account.updated': 'account.updated',
	'account.plan.upgraded': 'account.planUpgraded',
	'account.plan.downgraded': 'account.planDowngraded',
	'cart.abandoned': 'carts.abandoned',
	'cart.updated': 'carts.updated',
	'order.created': 'orders.created',
	'order.updated': 'orders.updated',
	'product.created': 'products.created',
	'product.updated': 'products.updated',
	'product.deleted': 'products.deleted',
	'shipment.created': 'shipments.created',
	'shipment.updated': 'shipments.updated',
	'shipment.deleted': 'shipments.deleted',
} as const;
const id = z.union([z.string().min(1), z.number().int()]);
const resource = z.object({
	id: id.optional(),
	order_id: id.optional(),
	attributes: z
		.object({ order_id: id.optional(), updated_at: z.string().nullish() })
		.nullish(),
	relationships: z
		.object({ order: z.object({ data: z.object({ id }) }).nullish() })
		.nullish(),
});
const delivery = z.object({
	account_id: id,
	type: z.enum(Object.keys(events) as (keyof typeof events)[]),
	payload: z.union([id, z.object({ data: resource }), resource]).nullish(),
});
const reference = delivery.omit({ payload: true }).extend({
	resourceId: id,
	orderId: id.optional(),
	updatedAt: z.string().nullish(),
});
const eventSchema = delivery.transform(({ account_id, type, payload }) => {
	const item =
		payload && typeof payload === 'object'
			? 'data' in payload
				? payload.data
				: payload
			: null;
	const resourceId =
		item?.id ??
		(typeof payload === 'number' || typeof payload === 'string'
			? payload
			: undefined) ??
		(type.startsWith('account.') ? account_id : undefined);
	return {
		account_id,
		type,
		resourceId,
		orderId:
			item?.relationships?.order?.data?.id ??
			item?.order_id ??
			item?.attributes?.order_id,
		updatedAt: item?.attributes?.updated_at,
	};
});
// The binder supplies either raw text or an untrusted decoded event.
function parse(body: unknown) {
	try {
		const parsed = reference.safeParse(
			eventSchema.parse(typeof body === 'string' ? JSON.parse(body) : body),
		);
		if (parsed.success)
			return { action: events[parsed.data.type], data: parsed.data };
	} catch {
		return;
	}
}
export function matchTenant(request: RawWebhookRequest) {
	const event = parse(request.body);
	return event
		? { linkType: 'shop_id', externalId: String(event.data.account_id) }
		: null;
}
async function belongs(ctx: BigcartelContext, account: string | number) {
	return (await ctx.keys?.get_shop_id()) === String(account);
}
function signature(headers: RawWebhookRequest['headers']) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-webhook-signature',
	);
	const raw = matches[0]?.[1];
	return matches.length === 1 &&
		typeof raw === 'string' &&
		/^[a-f0-9]{64}$/.test(raw)
		? raw
		: undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(signature(request.headers) && parse(request.body));
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	key: string,
) {
	const signed = signature(request.headers);
	if (!key || !request.rawBody || !signed || !parse(request.rawBody))
		return false;
	const expected = createHmac('sha256', key).update(request.rawBody).digest();
	return timingSafeEqual(expected, Buffer.from(signed, 'hex'));
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) => parse(req.rawBody)?.action ?? null,
};
function receive(
	event: keyof typeof events,
	// The handler validates each incoming payload before accessing its resource references.
): CorsairWebhook<BigcartelContext, unknown, z.output<typeof reference>> {
	return {
		match: (req) => parse(req.body)?.action === events[event],
		handler: async (ctx, req) => {
			if (req.hubVerified !== true && !verify(req, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Big Cartel signature',
				};
			const payload = parse(req.rawBody ?? req.payload);
			if (!payload || payload.action !== events[event])
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Big Cartel event',
				};
			if (!(await belongs(ctx, payload.data.account_id)))
				return {
					success: false,
					statusCode: 200,
					error: 'Shop is not connected to this tenant',
				};
			return { success: true, data: payload.data };
		},
	};
}
export const webhooks = {
	account: {
		deauthorized: receive('account.deauthorized'),
		updated: receive('account.updated'),
		planUpgraded: receive('account.plan.upgraded'),
		planDowngraded: receive('account.plan.downgraded'),
	},
	carts: {
		abandoned: receive('cart.abandoned'),
		updated: receive('cart.updated'),
	},
	orders: {
		created: receive('order.created'),
		updated: receive('order.updated'),
	},
	products: {
		created: receive('product.created'),
		updated: receive('product.updated'),
		deleted: receive('product.deleted'),
	},
	shipments: {
		created: receive('shipment.created'),
		updated: receive('shipment.updated'),
		deleted: receive('shipment.deleted'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, name]) => [
		name,
		{
			payload: delivery,
			response: reference,
			description: 'Big Cartel ' + event + ' with shop and resource IDs.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = BigcartelPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(ctx: BigcartelContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										payload.action === group + '.' + action &&
										(await belongs(ctx, payload.data.account_id))
									)
										return before(ctx, { ...request, payload: payload.data });
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
