import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';

import { z } from 'zod';
import type {
	HotmartContext,
	HotmartPlugin,
	HotmartPluginOptions,
} from '../index';

/** Vendor event name to its place in this plugin's webhook tree. */
const events = {
	PURCHASE_APPROVED: 'purchase.approved',
	PURCHASE_COMPLETE: 'purchase.completed',
	PURCHASE_CANCELED: 'purchase.canceled',
	PURCHASE_REFUNDED: 'purchase.refunded',
	PURCHASE_CHARGEBACK: 'purchase.chargeback',
	PURCHASE_PROTEST: 'purchase.refundRequested',
	PURCHASE_DELAYED: 'purchase.delayed',
	PURCHASE_EXPIRED: 'purchase.expired',
	PURCHASE_BILLET_PRINTED: 'purchase.bankSlipCreated',
	PURCHASE_OUT_OF_SHOPPING_CART: 'purchase.cartAbandoned',
	SUBSCRIPTION_CANCELLATION: 'subscription.canceled',
	SWITCH_PLAN: 'subscription.planSwitched',
	UPDATE_SUBSCRIPTION_CHARGE_DATE: 'subscription.chargeDateChanged',
	CLUB_FIRST_ACCESS: 'club.firstAccess',
	CLUB_MODULE_COMPLETED: 'club.moduleCompleted',
	ORDER_FULFILLMENT: 'order.fulfillmentRequested',
} as const;
type Event = keyof typeof events;
const descriptions: Record<Event, string> = {
	PURCHASE_APPROVED: 'A payment was approved.',
	PURCHASE_COMPLETE:
		"A purchase passed its guarantee period and can't be refunded any more.",
	PURCHASE_CANCELED:
		'A purchase was canceled, for example because the card was refused.',
	PURCHASE_REFUNDED: 'A purchase was refunded.',
	PURCHASE_CHARGEBACK: 'The buyer disputed the charge with their bank.',
	PURCHASE_PROTEST: 'The buyer asked for a refund.',
	PURCHASE_DELAYED: 'A payment is overdue.',
	PURCHASE_EXPIRED: 'A bank slip or Pix expired unpaid.',
	PURCHASE_BILLET_PRINTED:
		'A bank slip, Pix or similar is waiting for payment.',
	PURCHASE_OUT_OF_SHOPPING_CART: 'A visitor left the checkout without buying.',
	SUBSCRIPTION_CANCELLATION: 'A subscription was canceled.',
	SWITCH_PLAN: 'A subscriber moved to another plan.',
	UPDATE_SUBSCRIPTION_CHARGE_DATE: "A subscription's billing day changed.",
	CLUB_FIRST_ACCESS: 'A student opened the members area for the first time.',
	CLUB_MODULE_COMPLETED: 'A student finished a module.',
	ORDER_FULFILLMENT:
		'An order with physical products is ready to be prepared and shipped.',
};

const id = z.union([z.string(), z.number()]);
const numeric = z.union([z.number(), z.string()]);
const record = z.object({ id: id.nullish() });

// The hottok never changes, so it stays out of what a before hook could log.
const withoutToken = (headers: RawWebhookRequest['headers']) =>
	Object.fromEntries(
		Object.entries(headers).filter(
			([name]) => name.toLowerCase() !== 'x-hotmart-hottok',
		),
	);
// What the vendor sends, as far as this plugin reads it.
const incoming = z.object({
	id,
	event: z.string(),
	version: z.string().nullish(),
	creation_date: numeric.nullish(),
	data: z.object({
		product: record.nullish(),
		purchase: z
			.object({
				transaction: z.string().nullish(),
				status: z.string().nullish(),
				offer: z.object({ code: z.string().nullish() }).nullish(),
				recurrence_number: numeric.nullish(),
			})
			.nullish(),
		offer: z.object({ code: z.string().nullish() }).nullish(),
		subscriber: z.object({ code: z.string().nullish() }).nullish(),
		subscription: z
			.object({
				id: id.nullish(),
				status: z.string().nullish(),
				subscriber_code: z.string().nullish(),
				subscriber: z.object({ code: z.string().nullish() }).nullish(),
				product: record.nullish(),
				plan: record.nullish(),
			})
			.nullish(),
		plan: record.nullish(),
		plans: z.array(record.extend({ current: z.boolean().nullish() })).nullish(),
		module: record.nullish(),
		line_items: z.array(z.object({ product: record.nullish() })).nullish(),
	}),
});
// What a hook receives: IDs to look the record up with, and no personal data.
const delivery = z.object({
	event: z.enum(Object.keys(events) as Event[]),
	eventId: id,
	createdAt: numeric.nullish(),
	transaction: z.string().nullish(),
	status: z.string().nullish(),
	productId: id.nullish(),
	productIds: z.array(id).optional(),
	offerCode: z.string().nullish(),
	subscriberCode: z.string().nullish(),
	subscriptionId: id.nullish(),
	planId: id.nullish(),
	moduleId: id.nullish(),
	recurrenceNumber: numeric.nullish(),
});
type Incoming = z.input<typeof incoming>;
type Delivery = z.output<typeof delivery>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}

// A direct delivery supplies the raw text, while Hub can supply a parsed body.
// The body is whatever was sent. The schemas read it field by field.
function parse(body: unknown, headers: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.event)) return undefined;
		const { purchase, subscription, line_items: items } = v.data;
		return delivery.parse({
			event: v.event,
			eventId: v.id,
			createdAt: v.creation_date,
			transaction: purchase?.transaction,
			status: purchase?.status ?? subscription?.status,
			productId: v.data.product?.id ?? subscription?.product?.id,
			productIds: items?.flatMap((item) => item.product?.id ?? []),
			offerCode: purchase?.offer?.code ?? v.data.offer?.code,
			subscriberCode:
				v.data.subscriber?.code ??
				subscription?.subscriber?.code ??
				subscription?.subscriber_code,
			subscriptionId: subscription?.id,
			planId:
				subscription?.plan?.id ??
				v.data.plan?.id ??
				v.data.plans?.find((plan) => plan.current)?.id,
			moduleId: v.data.module?.id,
			recurrenceNumber: purchase?.recurrence_number,
		});
	} catch {
		return undefined;
	}
}

function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const sent = header(request.headers, 'x-hotmart-hottok');
	if (!secret?.trim() || !sent) return false;
	// Hashing first gives both sides one length, which timingSafeEqual needs.
	const digest = (value: string) => createHash('sha256').update(value).digest();
	return timingSafeEqual(digest(sent), digest(secret.trim()));
}

export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-hotmart-hottok') &&
			parse(request.body, request.headers),
	);
}

// Remembers what a before hook changed, so the handler doesn't parse the original again.
const changed = new WeakMap<WebhookRequest, Delivery>();

function receive(
	event: (typeof events)[Event],
): CorsairWebhook<HotmartContext, Incoming, Delivery> {
	return {
		match: (request) => {
			const kind =
				match(request) && parse(request.body, request.headers)?.event;
			return Boolean(kind) && events[kind as Event] === event;
		},
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'The Hotmart hottok is missing or wrong',
				};
			const data = changed.has(request)
				? delivery.safeParse(changed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || events[data.event] !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'The body is not this Hotmart event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	purchase: {
		approved: receive('purchase.approved'),
		completed: receive('purchase.completed'),
		canceled: receive('purchase.canceled'),
		refunded: receive('purchase.refunded'),
		chargeback: receive('purchase.chargeback'),
		refundRequested: receive('purchase.refundRequested'),
		delayed: receive('purchase.delayed'),
		expired: receive('purchase.expired'),
		bankSlipCreated: receive('purchase.bankSlipCreated'),
		cartAbandoned: receive('purchase.cartAbandoned'),
	},
	subscription: {
		canceled: receive('subscription.canceled'),
		planSwitched: receive('subscription.planSwitched'),
		chargeDateChanged: receive('subscription.chargeDateChanged'),
	},
	club: {
		firstAccess: receive('club.firstAccess'),
		moduleCompleted: receive('club.moduleCompleted'),
	},
	order: { fulfillmentRequested: receive('order.fulfillmentRequested') },
};

export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, path]) => [
		path,
		{
			// What the hooks receive. The vendor's own shape is `incoming`.
			payload: delivery.extend({ event: z.literal(name) }),
			response: delivery.extend({ event: z.literal(name) }),
			description: descriptions[name as Event],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody, request.headers);
		return data ? events[data.event] : null;
	},
};

type Before = BeforeHookResult<HotmartContext, WebhookRequest<Delivery>>;
type SafeHook = {
	before?: (
		ctx: HotmartContext,
		request: WebhookRequest<Delivery>,
	) => Before | Promise<Before>;
	after?: (
		ctx: HotmartContext,
		response: WebhookResponse<Delivery>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};

/** Runs a before hook only after the delivery has proved where it came from. */
export function protectHooks(
	hooks: SafeHooks | undefined,
): HotmartPlugin<HotmartPluginOptions>['webhookHooks'] {
	if (!hooks) return hooks;
	const guard = (path: string, hook: SafeHook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: HotmartContext, request: WebhookRequest<Incoming>) {
				const proven = request.hubVerified === true || verify(request, ctx.key);
				const payload = proven
					? parse(request.rawBody ?? request.payload, request.headers)
					: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: withoutToken(request.headers),
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, next.args.payload);
				return { ...next, args };
			},
		};
	};
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => [
					action,
					guard(`${group}.${action}`, hook),
				]),
			),
		]),
		// The guarded hooks keep the shape the caller passed in.
	) as HotmartPlugin<HotmartPluginOptions>['webhookHooks'];
}
