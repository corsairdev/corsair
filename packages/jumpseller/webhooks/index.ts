import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { JumpsellerContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name Jumpseller sends. */
const events = {
	order_updated: 'order.updated',
	order_pending_payment: 'order.pending',
	order_paid: 'order.paid',
	order_shipped: 'order.shipped',
	order_canceled: 'order.canceled',
	order_abandoned: 'order.abandoned',
	order_pickup_available: 'order.readyForPickup',
	order_in_preparation: 'order.inPreparation',
	product_created: 'product.created',
	product_updated: 'product.updated',
	product_deleted: 'product.deleted',
	product_stock_updated: 'product.stockUpdated',
	customer_created: 'customer.created',
	customer_updated: 'customer.updated',
	customer_deleted: 'customer.deleted',
	subscription_created: 'subscription.created',
	subscription_updated: 'subscription.updated',
	subscription_canceled: 'subscription.canceled',
	contact: 'contact.received',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'order.updated':
		'An order changed. It also comes with each of the other order events.',
	'order.pending': 'An order was placed and waits for its payment.',
	'order.paid':
		'The payment of an order was confirmed. Read the order before you act on it, because Jumpseller does not sign the name of an event.',
	'order.shipped': 'An order was shipped.',
	'order.canceled': 'An order was canceled.',
	'order.abandoned': 'A customer left the checkout without an order.',
	'order.readyForPickup': 'An order is ready for pickup.',
	'order.inPreparation': 'An order is being prepared.',
	'product.created': 'A product was added.',
	'product.updated': 'A product, its options or its variants changed.',
	'product.deleted': 'A product was deleted.',
	'product.stockUpdated': 'The stock of a product changed.',
	'customer.created': 'A customer was added.',
	'customer.updated': 'The details of a customer changed.',
	'customer.deleted': 'A customer was deleted.',
	'subscription.created': 'A customer started a product subscription.',
	'subscription.updated':
		'A product subscription changed, such as its next order date.',
	'subscription.canceled': 'A product subscription was canceled.',
	'contact.received':
		'Someone sent a message with the contact form of the store. contact holds it, because the API has no way to read it later.',
};

const id = z.union([z.string().min(1), z.number()]).transform(String);
// A part of the record that is missing or odd is left out. It never drops the event.
const maybe = id.optional().catch(undefined);
const words = z.string().optional().catch(undefined);
const record = z.looseObject({
	id: maybe,
	status: words,
	customer: z.looseObject({ id: maybe }).optional().catch(undefined),
	product: z.looseObject({ id: maybe }).optional().catch(undefined),
});
// Orders, products and customers come under their own name. The fields of a contact message are not documented.
const incoming = z.record(z.string(), z.json());
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** Differs on each attempt, so it does not tell a repeat from a new change. */
	deliveryId: z.string(),
	/** The code of the store. */
	store: z.string().optional(),
	/** The order, product, customer or subscription the event is about. */
	id: z.string().optional(),
	/** The status of the record, as Jumpseller names it. */
	status: z.string().optional(),
	customerId: z.string().optional(),
	/** Of a subscription: the product. */
	productId: z.string().optional(),
	/** A contact message, as Jumpseller sent it. */
	// Jumpseller does not document its fields.
	contact: z.record(z.string(), z.json()).optional(),
});

function read(
	value: z.output<typeof incoming>,
	headers: RawWebhookRequest['headers'],
): Payload | undefined {
	const event = header(headers, 'jumpseller-event');
	const deliveryId = header(headers, 'jumpseller-delivery-id');
	if (!event || !deliveryId || !Object.hasOwn(events, event)) return undefined;
	const kind = event.split('_')[0]!;
	const inner = value[kind];
	const loose = kind === 'subscription' || kind === 'contact';
	// The name of the event is outside the signature, so the body has to fit it.
	const fits =
		kind === 'subscription'
			? inner || 'recurring_period' in value || 'next_order_date' in value
			: loose
				? !value.order && !value.product && !value.customer
				: inner;
	const found = record.safeParse(loose ? (inner ?? value) : inner);
	if (!fits || !found.success) return undefined;
	const about = found.data;
	// Nobody should ship on a name that anyone can write, so a payment has to stand in the signed body.
	if (event === 'order_paid' && !/^paid$/i.test(about.status ?? ''))
		return undefined;
	return normalized.parse({
		event,
		deliveryId,
		store: header(headers, 'jumpseller-store-code'),
		id: about.id,
		status: about.status,
		customerId: about.customer?.id,
		productId: about.product?.id,
		...(kind === 'contact' && { contact: value }),
	});
}
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	// A header sent twice could show one value to the check and another to the reader.
	const value = found.length === 1 ? found[0]![1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted until its signature and shape have been checked.
function parse(
	headers: RawWebhookRequest['headers'],
	body: unknown,
): Payload | undefined {
	try {
		const value = incoming.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? read(value.data, headers) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const marked = (headers: RawWebhookRequest['headers']) =>
	Boolean(
		header(headers, 'jumpseller-signature') &&
			header(headers, 'jumpseller-event'),
	);

/** Jumpseller signs the time, the delivery id and the raw body: https://jumpseller.com/support/api/. An old delivery is refused, so nobody can send it again. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const signature = header(headers, 'jumpseller-signature') ?? '';
	const time = header(headers, 'jumpseller-timestamp') ?? '';
	const delivery = header(headers, 'jumpseller-delivery-id');
	if (
		!rawBody ||
		!secret.trim() ||
		!delivery ||
		!/^\d+$/.test(time) ||
		Math.abs(Date.now() / 1000 - Number(time)) > 300
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`${time}.${delivery}.${rawBody}`)
		.digest();
	const given = Buffer.from(signature, 'base64');
	return given.length === expected.length && timingSafeEqual(given, expected);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.headers, request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<JumpsellerContext, Incoming, Payload> {
	return {
		match: (request) =>
			match(request) && parse(request.headers, request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Jumpseller signature',
				};
			const data =
				changed.get(request) ??
				parse(request.headers, request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Jumpseller event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	order: {
		updated: receive('order_updated'),
		pending: receive('order_pending_payment'),
		paid: receive('order_paid'),
		shipped: receive('order_shipped'),
		canceled: receive('order_canceled'),
		abandoned: receive('order_abandoned'),
		readyForPickup: receive('order_pickup_available'),
		inPreparation: receive('order_in_preparation'),
	},
	product: {
		created: receive('product_created'),
		updated: receive('product_updated'),
		deleted: receive('product_deleted'),
		stockUpdated: receive('product_stock_updated'),
	},
	customer: {
		created: receive('customer_created'),
		updated: receive('customer_updated'),
		deleted: receive('customer_deleted'),
	},
	subscription: {
		created: receive('subscription_created'),
		updated: receive('subscription_updated'),
		canceled: receive('subscription_canceled'),
	},
	contact: { received: receive('contact') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Jumpseller sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.headers, request.rawBody);
		return data ? events[data.event] : null;
	},
	...subscriber(Object.keys(events)),
};

type Result = BeforeHookResult<JumpsellerContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: JumpsellerContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: JumpsellerContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: Hook;
	};
};
type HookMap = Record<string, Record<string, Hook | undefined> | undefined>;

/** Runs a caller's `before` hook only on a delivery whose signature holds, and only with its normalized fields. */
export function protectHooks(hooks: SafeHooks | undefined) {
	const guard = (path: string, hook: Hook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: JumpsellerContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.headers, request.rawBody ?? request.payload)
						: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, normalized.parse(next.args.payload));
				return { ...next, args };
			},
		};
	};
	return (
		hooks &&
		Object.fromEntries(
			Object.entries(hooks as HookMap).map(([group, actions]) => [
				group,
				Object.fromEntries(
					Object.entries(actions ?? {}).map(([name, hook]) => [
						name,
						guard(`${group}.${name}`, hook),
					]),
				),
			]),
		)
	);
}
