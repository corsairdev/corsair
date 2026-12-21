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
const eventSchema = z.object({
	type: z.enum(Object.keys(events) as Event[]),
	id: z.string().min(1),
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
