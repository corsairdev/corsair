import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { Unchecked } from './client';
import { events } from './events';
import type { SallaContext, SallaPluginOptions } from './index';
import { subscribe, unsubscribe } from './subscribe';

type Headers = RawWebhookRequest['headers'];
type Delivery = { headers: Headers; rawBody?: string; url?: string };

// A header given twice is ambiguous, so it counts as missing.
function header(headers: Headers, name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}
// The body is untrusted until the signature is checked.
function json(body: Unchecked): Unchecked {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

type Name = keyof typeof events;
const describe = (event: Name) =>
	'Salla sent ' +
	events[event] +
	'. Read the record with its ID for the details.';
const id = z.union([z.number(), z.string()]);
// Salla's envelope. What `data` holds depends on the event.
const payload = z.looseObject({
	event: z.string(),
	merchant: id,
	created_at: z.string().optional(),
	data: z
		.looseObject({
			id: id.nullish(),
			order_id: id.nullish(),
			cart: z.looseObject({ id: id.nullish() }).nullish(),
		})
		.nullish(),
});
const response = z.object({
	event: z.string(),
	merchantId: id,
	createdAt: z.string().optional(),
	resourceId: id
		.optional()
		.describe('The ID of the order, product, customer or other record.'),
	orderId: id.optional(),
});
const typeOf = (_: Headers, body: Unchecked) =>
	payload.safeParse(body).data?.event;
const dataOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	return (
		found && {
			event: found.event,
			merchantId: found.merchant,
			createdAt: found.created_at,
			resourceId: found.data?.id ?? found.data?.cart?.id ?? undefined,
			orderId: found.data?.order_id ?? undefined,
		}
	);
};
const SIGNATURE = 'x-salla-signature';
const fromVendor = (headers: Headers) =>
	header(headers, SIGNATURE) !== undefined;

function verify({ headers, rawBody }: Delivery, secret: string) {
	const value = header(headers, SIGNATURE);
	if (!secret || !rawBody || !value || !/^[0-9a-f]{64}$/i.test(value))
		return false;
	return timingSafeEqual(
		Buffer.from(value, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: Unchecked): Event | undefined {
	const type = typeOf(headers, json(body));
	// Object.keys widens the names of our own constant to string.
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
	subscribe,
	unsubscribe,
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<SallaContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Salla signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Salla event',
				};
			return { success: true, data: data.data };
		},
	};
}

// Built from the names in events, so each one is there. fromEntries only knows strings.
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{ payload, response, description: describe(event) },
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;

export const webhooks = {
	carts: {
		abandoned: hook('carts.abandoned'),
		abandonedPurchased: hook('carts.abandonedPurchased'),
		abandonedStatusChanged: hook('carts.abandonedStatusChanged'),
	},
	brands: {
		created: hook('brands.created'),
		deleted: hook('brands.deleted'),
		updated: hook('brands.updated'),
	},
	categories: {
		created: hook('categories.created'),
		updated: hook('categories.updated'),
	},
	coupons: { applied: hook('coupons.applied') },
	customers: {
		created: hook('customers.created'),
		login: hook('customers.login'),
		updated: hook('customers.updated'),
	},
	invoices: { created: hook('invoices.created') },
	orders: {
		cancelled: hook('orders.cancelled'),
		couponUpdated: hook('orders.couponUpdated'),
		created: hook('orders.created'),
		deleted: hook('orders.deleted'),
		paymentUpdated: hook('orders.paymentUpdated'),
		productsUpdated: hook('orders.productsUpdated'),
		refunded: hook('orders.refunded'),
		shipmentCancelled: hook('orders.shipmentCancelled'),
		shipmentCreated: hook('orders.shipmentCreated'),
		shipmentCreating: hook('orders.shipmentCreating'),
		shipmentReturnCancelled: hook('orders.shipmentReturnCancelled'),
		shipmentReturnCreated: hook('orders.shipmentReturnCreated'),
		shipmentReturnCreating: hook('orders.shipmentReturnCreating'),
		shippingAddressUpdated: hook('orders.shippingAddressUpdated'),
		statusUpdated: hook('orders.statusUpdated'),
		totalPriceUpdated: hook('orders.totalPriceUpdated'),
		updated: hook('orders.updated'),
	},
	products: {
		brandUpdated: hook('products.brandUpdated'),
		categoryUpdated: hook('products.categoryUpdated'),
		channelsChanged: hook('products.channelsChanged'),
		created: hook('products.created'),
		deleted: hook('products.deleted'),
		imageUpdated: hook('products.imageUpdated'),
		priceUpdated: hook('products.priceUpdated'),
		quantityLow: hook('products.quantityLow'),
		statusUpdated: hook('products.statusUpdated'),
		tagsUpdated: hook('products.tagsUpdated'),
	},
	reviews: { added: hook('reviews.added') },
	shipments: {
		cancelled: hook('shipments.cancelled'),
		created: hook('shipments.created'),
		creating: hook('shipments.creating'),
		updated: hook('shipments.updated'),
	},
	shipping: {
		companyCreated: hook('shipping.companyCreated'),
		companyDeleted: hook('shipping.companyDeleted'),
		companyUpdated: hook('shipping.companyUpdated'),
		zoneCreated: hook('shipping.zoneCreated'),
		zoneUpdated: hook('shipping.zoneUpdated'),
	},
	specialOffers: {
		created: hook('specialOffers.created'),
		updated: hook('specialOffers.updated'),
	},
	store: {
		branchActivated: hook('store.branchActivated'),
		branchCreated: hook('store.branchCreated'),
		branchDeleted: hook('store.branchDeleted'),
		branchSetDefault: hook('store.branchSetDefault'),
		branchUpdated: hook('store.branchUpdated'),
		ownerChanged: hook('store.ownerChanged'),
	},
	taxes: { created: hook('taxes.created') },
	subscriptions: {
		cancelled: hook('subscriptions.cancelled'),
		chargeFailed: hook('subscriptions.chargeFailed'),
		chargeSucceeded: hook('subscriptions.chargeSucceeded'),
		created: hook('subscriptions.created'),
		updated: hook('subscriptions.updated'),
	},
	wallets: { action: hook('wallets.action') },
};

type Hooks = SallaPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['carts']>['abandoned']
>;

// A `before` hook would otherwise run on a delivery nobody has checked yet.
function guard(hook: EventHook): EventHook {
	const { before } = hook;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, request) =>
			request.hubVerified || verify(request, ctx.key)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const tree: Tree = {};
	for (const [group, entries] of Object.entries(hooks)) {
		tree[group] = {};
		// Every event shares one hook type. Object.entries loses which one it was.
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
