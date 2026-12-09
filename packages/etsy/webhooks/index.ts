import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { EtsyContext, InternalEtsyPlugin } from '../index';
import { etsyTokenUser, parseEtsyShopLink } from '../shop-link';

/**
 * Etsy webhooks (developers.etsy.com/documentation/essentials/webhooks).
 * Endpoints are added in the app's Webhook Portal, each with its own
 * `whsec_` signing secret. Every delivery is a JSON POST with
 * `{ event_type, resource_url, shop_id }`, plus `listing_id` for listing
 * events and `listing_id` and `product_id` for inventory events; the
 * `resource_url` is the API route that reads the changed order, listing or
 * product. Deliveries carry `webhook-id`, `webhook-timestamp` and
 * `webhook-signature` (Standard Webhooks) and are retried for about 28 hours
 * (immediately, then after 5 s, 5 min, 30 min, 2 h, 5 h, 10 h and 10 h), so the
 * same event can arrive more than once.
 */

/** The account field webhook deliveries route by: the shop the event names. */
export const ETSY_WEBHOOK_LINK_TYPE = 'shop_id';

/** Deliveries older or newer than this are refused, against replays ("abs(now - webhook-timestamp) > 300"). */
export const ETSY_SIGNATURE_TOLERANCE_SECONDS = 5 * 60;

/** Event name in Etsy's payload -> webhook name in this plugin. */
export const ETSY_WEBHOOK_EVENTS = {
	'order.paid': 'orderPaid',
	'order.canceled': 'orderCanceled',
	'order.shipped': 'orderShipped',
	'order.delivered': 'orderDelivered',
	'listing.created': 'listingCreated',
	'listing.updated': 'listingUpdated',
	'listing.deleted': 'listingDeleted',
	'inventory.created': 'inventoryCreated',
	'inventory.updated': 'inventoryUpdated',
	'inventory.deleted': 'inventoryDeleted',
	'inventory.out_of_stock': 'inventoryOutOfStock',
} as const;

export type EtsyWebhookEvent = keyof typeof ETSY_WEBHOOK_EVENTS;
export type EtsyWebhookName = (typeof ETSY_WEBHOOK_EVENTS)[EtsyWebhookEvent];

const EVENTS = Object.keys(ETSY_WEBHOOK_EVENTS) as EtsyWebhookEvent[];

// Etsy's examples quote the ids as strings; numbers are accepted too.
const id = z.union([z.string().min(1), z.number().int()]);

/** The fields each domain's events carry ("Payload Structure"). */
function eventSchema<E extends EtsyWebhookEvent>(event: E) {
	const common = {
		event_type: z.literal(event),
		resource_url: z.string().url(),
		shop_id: id,
	};
	if (event.startsWith('listing.')) {
		return z.looseObject({ ...common, listing_id: id });
	}
	if (event.startsWith('inventory.')) {
		return z.looseObject({ ...common, listing_id: id, product_id: id });
	}
	return z.looseObject(common);
}

const schemas = {
	'order.paid': eventSchema('order.paid'),
	'order.canceled': eventSchema('order.canceled'),
	'order.shipped': eventSchema('order.shipped'),
	'order.delivered': eventSchema('order.delivered'),
	'listing.created': eventSchema('listing.created'),
	'listing.updated': eventSchema('listing.updated'),
	'listing.deleted': eventSchema('listing.deleted'),
	'inventory.created': eventSchema('inventory.created'),
	'inventory.updated': eventSchema('inventory.updated'),
	'inventory.deleted': eventSchema('inventory.deleted'),
	'inventory.out_of_stock': eventSchema('inventory.out_of_stock'),
} satisfies Record<EtsyWebhookEvent, z.ZodType>;

export type EtsyWebhookPayloads = {
	[E in EtsyWebhookEvent]: z.infer<(typeof schemas)[E]>;
};

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

// `unknown` because the body is untrusted JSON until a schema parses it.
function bodyObject(body: unknown): Record<string, unknown> | undefined {
	let value = body;
	if (typeof value === 'string') {
		try {
			value = JSON.parse(value);
		} catch {
			return undefined;
		}
	}
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

function idText(value: unknown): string | undefined {
	if (typeof value === 'string' && value.length > 0) return value;
	if (typeof value === 'number' && Number.isInteger(value))
		return String(value);
	return undefined;
}

/**
 * The event name, read from the body alone: a Hub retry arrives without the
 * signature headers. Every Etsy event names the shop and the route to read.
 */
export function etsyWebhookEvent(body: unknown): EtsyWebhookEvent | undefined {
	const parsed = bodyObject(body);
	if (!parsed || !idText(parsed.shop_id)) return undefined;
	if (typeof parsed.resource_url !== 'string') return undefined;
	const type = parsed.event_type;
	return EVENTS.find((event) => event === type);
}

export function matchEtsyWebhook(request: RawWebhookRequest): boolean {
	return etsyWebhookEvent(request.body) !== undefined;
}

/**
 * Routes a delivery to the account connected to the shop it names
 * (`shop_id`), never by the callback URL, which one app shares across shops.
 */
export function matchEtsyTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!etsyWebhookEvent(request.body)) return null;
	const shopId = idText(bodyObject(request.body)?.shop_id);
	return shopId
		? { linkType: ETSY_WEBHOOK_LINK_TYPE, externalId: shopId }
		: null;
}

/**
 * The signing secrets stored for an account: one per Webhook Portal endpoint,
 * separated by spaces, commas or new lines.
 */
export function etsySigningSecrets(stored: string): string[] {
	return stored.split(/[\s,]+/).filter((secret) => secret.length > 0);
}

/** One secret's key: the base64 after `whsec_` ("Remove the `whsec_` prefix. Base64-decode the remaining part"). */
function keyOf(secret: string): Buffer | undefined {
	const encoded = secret.startsWith('whsec_') ? secret.slice(6) : secret;
	if (!encoded || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return undefined;
	const key = Buffer.from(encoded, 'base64');
	return key.length > 0 ? key : undefined;
}

/**
 * Checks `webhook-signature` against any of the account's signing secrets:
 * the base64 HMAC-SHA256 of `${webhook-id}.${webhook-timestamp}.${raw body}`,
 * compared in constant time with every `v1,<base64>` entry, and a timestamp
 * more than five minutes off is refused.
 */
export function verifyEtsySignature(
	// `unknown` payload: only the headers and raw bytes are read, before any parse.
	request: Pick<WebhookRequest<unknown>, 'headers' | 'rawBody'>,
	secrets: string,
	nowSeconds: number = Math.floor(Date.now() / 1000),
): boolean {
	const messageId = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	const signatures = header(request.headers, 'webhook-signature');
	if (
		!messageId ||
		!timestamp ||
		!signatures ||
		request.rawBody === undefined
	) {
		return false;
	}
	if (!/^\d+$/.test(timestamp)) return false;
	if (
		Math.abs(nowSeconds - Number(timestamp)) > ETSY_SIGNATURE_TOLERANCE_SECONDS
	) {
		return false;
	}
	const received = signatures
		.split(/\s+/)
		.map((entry) => entry.split(','))
		.filter(([version, value]) => version === 'v1' && value)
		.map(([, value]) => Buffer.from(value as string, 'base64'));
	return etsySigningSecrets(secrets).some((secret) => {
		const key = keyOf(secret);
		if (!key) return false;
		const expected = createHmac('sha256', key)
			.update(`${messageId}.${timestamp}.${request.rawBody}`, 'utf8')
			.digest();
		return received.some(
			(candidate) =>
				candidate.length === expected.length &&
				timingSafeEqual(candidate, expected),
		);
	});
}

/** Why a signed delivery is refused for this account (see `etsyForeignShop`). */
export const ETSY_FOREIGN_SHOP_ERROR =
	'This Etsy delivery names a shop that is not linked to this account. An oauth_2 account links its shop (shop_id) on its first API call after connecting.';

/**
 * An `oauth_2` account checks deliveries with the app's Webhook Portal
 * secrets, which every shop connected to the app shares, so a valid signature
 * doesn't show the delivery belongs to this account: a delivery for shop A
 * that reaches a callback URL naming tenant B would pass it. Returns the
 * refusal when the delivery's `shop_id` isn't the shop in the account's
 * stored link, or the link was made for an Etsy user other than the one whose
 * token the account holds now (a reconnect as another seller, before its
 * first call looks the new shop up). The user and shop come from one stored
 * value (`shop_link`), so a delivery can't pass on the shop of one link and
 * the user of another; the token is read separately, and only a token and a
 * link for the same user pass. Deliveries that arrive before the shop is
 * linked are refused too; Etsy retries them for about 28 hours. An `api_key`
 * account checks with its own secrets and is not refused here.
 */
export async function etsyForeignShop(
	ctx: EtsyContext,
	body: unknown,
): Promise<string | undefined> {
	if ((ctx.options?.authType ?? 'oauth_2') !== 'oauth_2') return undefined;
	const keys = ctx.keys;
	const named = idText(bodyObject(body)?.shop_id);
	const link = keys
		? parseEtsyShopLink(await tryGetStoredKey(() => keys.get_shop_link()))
		: undefined;
	if (!named || !link || link.shop !== named) return ETSY_FOREIGN_SHOP_ERROR;
	if (keys && 'get_access_token' in keys) {
		const user = etsyTokenUser(
			await tryGetStoredKey(() => keys.get_access_token()),
		);
		if (user !== undefined && link.user !== user)
			return ETSY_FOREIGN_SHOP_ERROR;
	}
	return undefined;
}

function eventWebhook<E extends EtsyWebhookEvent>(
	event: E,
): CorsairWebhook<EtsyContext, EtsyWebhookPayloads[E], EtsyWebhookPayloads[E]> {
	const schema = schemas[event];
	return {
		match: (request) => etsyWebhookEvent(request.body) === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyEtsySignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Etsy webhook signature',
				};
			}
			const body = bodyObject(request.rawBody ?? request.payload);
			const foreign = await etsyForeignShop(ctx, body);
			if (foreign) {
				return { success: false, statusCode: 403, error: foreign };
			}
			const parsed = schema.safeParse(body);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Etsy ${event} event`,
				};
			}
			return { success: true, data: parsed.data as EtsyWebhookPayloads[E] };
		},
	};
}

export const etsyWebhooks = {
	orderPaid: eventWebhook('order.paid'),
	orderCanceled: eventWebhook('order.canceled'),
	orderShipped: eventWebhook('order.shipped'),
	orderDelivered: eventWebhook('order.delivered'),
	listingCreated: eventWebhook('listing.created'),
	listingUpdated: eventWebhook('listing.updated'),
	listingDeleted: eventWebhook('listing.deleted'),
	inventoryCreated: eventWebhook('inventory.created'),
	inventoryUpdated: eventWebhook('inventory.updated'),
	inventoryDeleted: eventWebhook('inventory.deleted'),
	inventoryOutOfStock: eventWebhook('inventory.out_of_stock'),
} satisfies Record<EtsyWebhookName, unknown>;

const DESCRIPTIONS: Record<EtsyWebhookEvent, string> = {
	'order.paid':
		'An order received payment. `resource_url` reads the receipt (receipts.get).',
	'order.canceled':
		'The seller canceled an order. `resource_url` reads the receipt (receipts.get).',
	'order.shipped':
		"Shipping information was created for a product of a shop's receipt. `resource_url` reads the receipt (receipts.get).",
	'order.delivered':
		'An order was marked as delivered. `resource_url` reads the receipt (receipts.get).',
	'listing.created':
		'A listing was created. `resource_url` reads it with its images and personalization (listings.get).',
	'listing.updated':
		'A listing changed: title, description, personalization, taxonomy, images, attributes or state. `resource_url` reads it with its images and personalization (listings.get).',
	'listing.deleted': 'A listing was deleted.',
	'inventory.created':
		'A product (one purchasable variant of a listing) was created. `resource_url` reads it (listingInventory.getProduct).',
	'inventory.updated':
		"A product's price, readiness state, SKU or state changed. `resource_url` reads it (listingInventory.getProduct).",
	'inventory.deleted': 'A product was deleted.',
	'inventory.out_of_stock':
		"A product's quantity reached 0. `resource_url` reads it (listingInventory.getProduct).",
};

type WebhookSchemaEntry = {
	description: string;
	payload: z.ZodType;
	response: z.ZodType;
};

function schemaEntry(event: EtsyWebhookEvent): WebhookSchemaEntry {
	return {
		description: DESCRIPTIONS[event],
		payload: schemas[event],
		response: schemas[event],
	};
}

export const etsyWebhookSchemas = Object.fromEntries(
	EVENTS.map((event) => [ETSY_WEBHOOK_EVENTS[event], schemaEntry(event)]),
) as Record<EtsyWebhookName, WebhookSchemaEntry>;

type Hooks = InternalEtsyPlugin['webhookHooks'];

/**
 * Core runs a webhook's `before` hook ahead of its handler, so an unsigned
 * request, or a signed one for another account's shop, would reach a
 * caller's hook before the handler refuses it. Each `before` runs only for a
 * delivery that passes the handler's signature and shop checks.
 */
export function protectEtsyWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([name, hook]) => {
			const before = hook?.before;
			if (!before) return [name, hook];
			return [
				name,
				{
					...hook,
					async before(ctx: EtsyContext, request: WebhookRequest<never>) {
						const signed =
							request.hubVerified === true ||
							verifyEtsySignature(request, ctx.key);
						const trusted =
							signed &&
							!(await etsyForeignShop(
								ctx,
								bodyObject(request.rawBody ?? request.payload),
							));
						return trusted
							? before(ctx, request)
							: { ctx, args: request, continue: true };
					},
				},
			];
		}),
	) as Hooks;
}
