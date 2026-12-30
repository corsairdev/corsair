import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { HostingerContext } from '../index';
export const events = {
	'order.placed': 'order.placed',
	'order.paid': 'order.paid',
	'order.cancelled': 'order.cancelled',
	'order.refunded': 'order.refunded',
	'order.fulfilled': 'order.fulfilled',
	'fulfillment.created': 'fulfillment.created',
	'fulfillment.updated': 'fulfillment.updated',
	'fulfillment.cancelled': 'fulfillment.cancelled',
	'product.created': 'product.created',
	'product.updated': 'product.updated',
	'product.deleted': 'product.deleted',
} as const;
type Event = keyof typeof events;
// Delivery and resource identifiers may be numbers or opaque strings.
// Ignore an unusable identifier without discarding the signed event.
const identifier = z
	.union([z.string().min(1), z.number()])
	.optional()
	.catch(undefined);
const eventSchema = z.object({
	type: z.enum(Object.keys(events) as Event[]),
	id: z.string().min(1),
	store_id: identifier,
	schema_version: z.string().min(1),
	occurred_at: z.string().nullish(),
	sales_channel_id: identifier,
	ordering_key: z.string().optional(),
	version: z.string().optional(),
	truncated: z.boolean().optional(),
	data: z
		.object({
			order: z
				.object({
					id: identifier,
					customer_id: identifier,
					sales_channel_id: identifier,
					items: z
						.array(
							z.object({
								id: identifier,
								product_id: identifier,
								variant_id: identifier,
							}),
						)
						.nullish()
						.catch(undefined),
				})
				.nullish(),
			order_id: identifier,
			product_id: identifier,
			fulfillment_id: identifier,
			customer_id: identifier,
			fulfillment: z.object({ id: identifier, order_id: identifier }).nullish(),
			product: z
				.object({
					id: identifier,
					variants: z
						.array(z.object({ id: identifier }))
						.nullish()
						.catch(undefined),
				})
				.nullish(),
		})
		.optional(),
});
// Webhook bodies are untrusted until the event parser has checked their shape.
function parse(body: unknown) {
	try {
		const parsed = eventSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return parsed.success ? parsed.data : undefined;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const val = matches[0]?.[1];
	return matches.length === 1 && typeof val === 'string' ? val : undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'webhook-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'webhook-signature');
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
	const stamp = header(headers, 'webhook-timestamp'),
		id = header(headers, 'webhook-id');
	if (
		parse(rawBody)?.id !== id ||
		!stamp ||
		!/^\d{10}$/.test(stamp) ||
		Math.abs(Date.now() / 1000 - Number(stamp)) > 300 ||
		!id ||
		!/^whsec_[a-zA-Z0-9+/]+={0,2}$/.test(secret) ||
		supplied.length > 4096
	)
		return false;
	const key = Buffer.from(secret.slice(6), 'base64');
	if (!key.length) return false;
	const mac = createHmac('sha256', key)
		.update(id + '.' + stamp + '.' + rawBody)
		.digest('base64');
	return supplied
		.split(' ')
		.some(
			(s) =>
				/^v1,[a-zA-Z0-9+/]{43}=$/.test(s) &&
				timingSafeEqual(Buffer.from(s.slice(3)), Buffer.from(mac)),
		);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.type] : null;
	},
};
function receive(
	event: Event,
): CorsairWebhook<HostingerContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Hostinger signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Hostinger event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	order: {
		placed: receive('order.placed'),
		paid: receive('order.paid'),
		cancelled: receive('order.cancelled'),
		refunded: receive('order.refunded'),
		fulfilled: receive('order.fulfilled'),
	},
	fulfillment: {
		created: receive('fulfillment.created'),
		updated: receive('fulfillment.updated'),
		cancelled: receive('fulfillment.cancelled'),
	},
	product: {
		created: receive('product.created'),
		updated: receive('product.updated'),
		deleted: receive('product.deleted'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'Hostinger ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);

import type { WebhookRequest, WebhookResponse } from 'corsair/core';
import type { HostingerPlugin, HostingerPluginOptions } from '../index';

type Decision = void | { continue?: boolean; passToAfter?: string };
type Delivery = z.output<typeof eventSchema>;
export type DeliveryHooks = {
	[G in keyof typeof webhooks]?: {
		[A in keyof (typeof webhooks)[G]]?: {
			before?: (
				ctx: HostingerContext,
				request: WebhookRequest<Delivery>,
			) => Decision | Promise<Decision>;
			after?: (
				ctx: HostingerContext,
				response: WebhookResponse<Delivery>,
				passToAfter?: string,
			) => void | Promise<void>;
		};
	};
};
type Hooks = HostingerPlugin<HostingerPluginOptions>['webhookHooks'];
export function protectHooks(hooks: DeliveryHooks | undefined): Hooks {
	if (!hooks) return;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => [
					action,
					{
						async before(ctx: HostingerContext, request: WebhookRequest) {
							if (request.hubVerified === true || verify(request, ctx.key)) {
								const payload = parse(request.rawBody ?? request.payload);
								if (payload && events[payload.type] === group + '.' + action) {
									const result = await hook?.before?.(ctx, {
										headers: { ...request.headers },
										query: request.query,
										payload,
									});
									return {
										ctx,
										args: { ...request, hubVerified: true },
										continue: result?.continue !== false,
										passToAfter: result?.passToAfter,
									};
								}
							}
							return { ctx, args: request, continue: true };
						},
						async after(
							ctx: HostingerContext,
							response: WebhookResponse<Delivery>,
							passToAfter?: string,
						) {
							if (response.success)
								await hook?.after?.(ctx, response, passToAfter);
						},
					},
				]),
			),
		]),
	) as Hooks;
}
