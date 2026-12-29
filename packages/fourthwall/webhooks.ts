import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { Unchecked } from './client';
import type { FourthwallContext, FourthwallPluginOptions } from './index';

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

const events = {
	'orders.placed': 'ORDER_PLACED',
	'orders.updated': 'ORDER_UPDATED',
	'gifts.purchased': 'GIFT_PURCHASE',
	'donations.received': 'DONATION',
	'products.created': 'PRODUCT_CREATED',
	'products.updated': 'PRODUCT_UPDATED',
	'collections.updated': 'COLLECTION_UPDATED',
	'carts.abandoned1h': 'CART_ABANDONED_1H',
	'carts.abandoned24h': 'CART_ABANDONED_24H',
	'carts.abandoned72h': 'CART_ABANDONED_72H',
	'promotions.created': 'PROMOTION_CREATED',
	'promotions.updated': 'PROMOTION_UPDATED',
	'promotions.statusChanged': 'PROMOTION_STATUS_CHANGED',
	'memberships.purchased': 'SUBSCRIPTION_PURCHASED',
	'memberships.changed': 'SUBSCRIPTION_CHANGED',
	'memberships.expired': 'SUBSCRIPTION_EXPIRED',
	'gifts.drawStarted': 'GIFT_DRAW_STARTED',
	'gifts.drawEnded': 'GIFT_DRAW_ENDED',
	'thankYous.sent': 'THANK_YOU_SENT',
	'newsletter.subscribed': 'NEWSLETTER_SUBSCRIBED',
	'app.disconnected': 'PLATFORM_APP_DISCONNECTED',
	'posts.saved': 'MEMBERSHIP_POST_UPSERTED',
	'series.saved': 'MEMBERSHIP_SERIES_UPSERTED',
	'series.deleted': 'MEMBERSHIP_SERIES_DELETED',
	'postTags.created': 'MEMBERSHIP_TAG_CREATED',
	'postTags.updated': 'MEMBERSHIP_TAG_UPDATED',
	'postTags.deleted': 'MEMBERSHIP_TAG_DELETED',
	'tiers.saved': 'MEMBERSHIP_TIER_UPSERTED',
	'tiers.deleted': 'MEMBERSHIP_TIER_DELETED',
} as const;
const about: Record<Event, string> = {
	'orders.placed': 'An order was placed and paid.',
	'orders.updated': 'The status, address or email of an order changed.',
	'gifts.purchased': 'A supporter bought a gift, or a giveaway started.',
	'donations.received': 'A donation came in.',
	'products.created': 'A product was created.',
	'products.updated': 'A product changed.',
	'collections.updated': 'A collection was created or changed.',
	'carts.abandoned1h': 'A cart was left for 1 hour.',
	'carts.abandoned24h': 'A cart was left for 24 hours.',
	'carts.abandoned72h': 'A cart was left for 72 hours.',
	'promotions.created': 'A promotion was created.',
	'promotions.updated': 'A promotion changed.',
	'promotions.statusChanged': 'A promotion started, ended or expired.',
	'memberships.purchased': 'Someone bought a membership.',
	'memberships.changed': 'A membership changed, for example to another tier.',
	'memberships.expired': 'A membership ended.',
	'gifts.drawStarted': 'A gift draw started.',
	'gifts.drawEnded': 'A gift draw ended.',
	'thankYous.sent': 'A thank-you was sent to a supporter.',
	'newsletter.subscribed': 'Someone joined the mailing list.',
	'app.disconnected': 'The app was removed from a shop.',
	'posts.saved': 'A membership post was created or changed.',
	'series.saved': 'A series was created or changed.',
	'series.deleted': 'A series was deleted.',
	'postTags.created': 'A post tag was created.',
	'postTags.updated': 'A post tag changed.',
	'postTags.deleted': 'A post tag was deleted.',
	'tiers.saved': 'A membership tier was created or changed.',
	'tiers.deleted': 'A membership tier was deleted.',
};
const describe = (event: Event) =>
	about[event] + ' Read the record with its ID for the details.';
const id = z.union([z.number(), z.string()]);
// Fourthwall's event envelope. What `data` holds depends on the type.
const payload = z.looseObject({
	id: z.string(),
	webhookId: z.string().optional(),
	shopId: z.string(),
	type: z.string(),
	testMode: z.boolean().optional(),
	createdAt: z.string().optional(),
	data: z.looseObject({
		id: id.nullish(),
		order: z.looseObject({ id: id.nullish() }).nullish(),
		product: z
			.looseObject({
				id: id.nullish(),
				// The reference types the product of an update as a page of one.
				results: z.array(z.looseObject({ id: id.nullish() })).nullish(),
			})
			.nullish(),
		cartId: id.nullish(),
		appId: id.nullish(),
	}),
});
const response = z.object({
	id: z.string().describe('The same when an event is sent again.'),
	webhookId: z.string().optional(),
	shopId: z.string(),
	type: z.string(),
	testMode: z.boolean().optional(),
	createdAt: z.string().optional(),
	resourceId: id
		.optional()
		.describe('The ID of the order, product, donation or other record.'),
});
const typeOf = (_: Headers, body: Unchecked) =>
	payload.safeParse(body).data?.type;
const dataOf = (_: Headers, body: Unchecked) => {
	const event = payload.safeParse(body).data;
	if (!event) return;
	// Most events are the record itself. An update wraps it.
	const { id, order, product, cartId, appId } = event.data;
	return {
		...event,
		resourceId:
			id ??
			order?.id ??
			product?.id ??
			product?.results?.[0]?.id ??
			cartId ??
			appId ??
			undefined,
	};
};
// The first header is signed with the shop's key, the second with a platform app's key.
const HEADERS = ['x-fourthwall-hmac-sha256', 'x-fourthwall-hmac-apps-sha256'];
const fromVendor = (headers: Headers) =>
	HEADERS.some((name) => header(headers, name) !== undefined);

function verify({ headers, rawBody }: Delivery, secret: string) {
	if (!secret || !rawBody) return false;
	const expected = createHmac('sha256', secret).update(rawBody).digest();
	return HEADERS.some((name) => {
		const value = header(headers, name);
		if (!value || !/^[A-Za-z0-9+/]{43}=$/.test(value)) return false;
		return timingSafeEqual(Buffer.from(value, 'base64'), expected);
	});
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
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<FourthwallContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Fourthwall signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Fourthwall event',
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
	orders: { placed: hook('orders.placed'), updated: hook('orders.updated') },
	gifts: {
		purchased: hook('gifts.purchased'),
		drawStarted: hook('gifts.drawStarted'),
		drawEnded: hook('gifts.drawEnded'),
	},
	donations: { received: hook('donations.received') },
	products: {
		created: hook('products.created'),
		updated: hook('products.updated'),
	},
	collections: { updated: hook('collections.updated') },
	carts: {
		abandoned1h: hook('carts.abandoned1h'),
		abandoned24h: hook('carts.abandoned24h'),
		abandoned72h: hook('carts.abandoned72h'),
	},
	promotions: {
		created: hook('promotions.created'),
		updated: hook('promotions.updated'),
		statusChanged: hook('promotions.statusChanged'),
	},
	memberships: {
		purchased: hook('memberships.purchased'),
		changed: hook('memberships.changed'),
		expired: hook('memberships.expired'),
	},
	thankYous: { sent: hook('thankYous.sent') },
	newsletter: { subscribed: hook('newsletter.subscribed') },
	app: { disconnected: hook('app.disconnected') },
	posts: { saved: hook('posts.saved') },
	series: { saved: hook('series.saved'), deleted: hook('series.deleted') },
	postTags: {
		created: hook('postTags.created'),
		updated: hook('postTags.updated'),
		deleted: hook('postTags.deleted'),
	},
	tiers: { saved: hook('tiers.saved'), deleted: hook('tiers.deleted') },
};

type Hooks = FourthwallPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['orders']>['placed']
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
