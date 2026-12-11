import { createHmac } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import type { EtsyContext } from '../index';
import { etsy } from '../index';
import type { EtsyWebhookEvent } from './index';
import {
	ETSY_FOREIGN_SHOP_ERROR,
	ETSY_WEBHOOK_EVENTS,
	etsySigningSecrets,
	etsyWebhookEvent,
	etsyWebhookSchemas,
	etsyWebhooks,
	matchEtsyTenantWebhook,
	matchEtsyWebhook,
	protectEtsyWebhookHooks,
	verifyEtsySignature,
} from './index';

// Two Webhook Portal endpoints of one shop, each with its own secret
// (base64 after `whsec_`, as the portal shows them).
const firstSecret = `whsec_${Buffer.from('northwind-endpoint-one-key-2026').toString('base64')}`;
const secondSecret = `whsec_${Buffer.from('northwind-endpoint-two-key-2026').toString('base64')}`;
const now = 1765209600;

const API = 'https://api.etsy.com/v3/application';
const shop = '12345678';

// One delivery per event, in the shape each domain documents
// (developers.etsy.com/documentation/essentials/webhooks "Payload Structure"):
// orders carry the common fields with `resource_url` on getShopReceipt,
// listings add `listing_id` with `resource_url` on getListing
// (`?includes=Images,Personalization`), inventory adds `listing_id` and
// `product_id` with `resource_url` on getListingProduct.
const deliveries: Record<EtsyWebhookEvent, Record<string, unknown>> = {
	'order.paid': {
		event_type: 'order.paid',
		resource_url: `${API}/shops/${shop}/receipts/2879404151`,
		shop_id: shop,
	},
	'order.canceled': {
		event_type: 'order.canceled',
		resource_url: `${API}/shops/${shop}/receipts/2879404152`,
		shop_id: shop,
	},
	'order.shipped': {
		event_type: 'order.shipped',
		resource_url: `${API}/shops/${shop}/receipts/2879404153`,
		shop_id: shop,
	},
	'order.delivered': {
		event_type: 'order.delivered',
		resource_url: `${API}/shops/${shop}/receipts/2879404154`,
		shop_id: shop,
	},
	'listing.created': {
		event_type: 'listing.created',
		resource_url: `${API}/shops/${shop}/listings/192837465?includes=Images,Personalization`,
		shop_id: shop,
		listing_id: '192837465',
	},
	'listing.updated': {
		event_type: 'listing.updated',
		resource_url: `${API}/shops/${shop}/listings/192837466?includes=Images,Personalization`,
		shop_id: shop,
		listing_id: '192837466',
	},
	'listing.deleted': {
		event_type: 'listing.deleted',
		resource_url: `${API}/shops/${shop}/listings/192837467?includes=Images,Personalization`,
		shop_id: shop,
		listing_id: '192837467',
	},
	'inventory.created': {
		event_type: 'inventory.created',
		resource_url: `${API}/shops/${shop}/listings/192837465/products/9876543210`,
		shop_id: shop,
		listing_id: '192837465',
		product_id: '9876543210',
	},
	'inventory.updated': {
		event_type: 'inventory.updated',
		resource_url: `${API}/shops/${shop}/listings/192837465/products/9876543211`,
		shop_id: shop,
		listing_id: '192837465',
		product_id: '9876543211',
	},
	'inventory.deleted': {
		event_type: 'inventory.deleted',
		resource_url: `${API}/shops/${shop}/listings/192837465/products/9876543212`,
		shop_id: shop,
		listing_id: '192837465',
		product_id: '9876543212',
	},
	'inventory.out_of_stock': {
		event_type: 'inventory.out_of_stock',
		resource_url: `${API}/shops/${shop}/listings/192837465/products/9876543213`,
		shop_id: shop,
		listing_id: '192837465',
		product_id: '9876543213',
	},
};
const events = Object.keys(deliveries) as EtsyWebhookEvent[];

function sign(
	rawBody: string,
	secret = firstSecret,
	t = now,
	id = 'msg_2zNZ8aRk',
) {
	const key = Buffer.from(secret.slice('whsec_'.length), 'base64');
	const signature = createHmac('sha256', key)
		.update(`${id}.${t}.${rawBody}`)
		.digest('base64');
	return {
		'content-type': 'application/json',
		'webhook-id': id,
		'webhook-timestamp': String(t),
		'webhook-signature': `v1,${signature}`,
	};
}

// Each event's webhook is typed to its own payload; the table tests feed
// them all the same way.
type AnyWebhook = {
	match: (request: RawWebhookRequest) => boolean;
	handler: (
		ctx: EtsyContext,
		request: WebhookRequest<unknown>,
	) => Promise<unknown>;
};
const webhookFor = (event: EtsyWebhookEvent) =>
	etsyWebhooks[ETSY_WEBHOOK_EVENTS[event]] as unknown as AnyWebhook;

// An oauth_2 account whose first call linked shop 12345678 for Etsy user
// 88001234 (the prefix of the token it holds): `shop_link` holds both.
// `key` is the app's two Webhook Portal secrets, separated by a space.
function accountCtx(
	stored: Partial<
		Record<'shop_id' | 'shop_link' | 'access_token', string | null>
	> = {},
	authType: 'oauth_2' | 'api_key' = 'oauth_2',
): EtsyContext {
	const value = (name: keyof typeof stored, fallback: string) => async () =>
		name in stored ? (stored[name] ?? null) : fallback;
	return {
		key: `${firstSecret} ${secondSecret}`,
		options: { authType },
		keys: {
			get_shop_id: value('shop_id', shop),
			get_shop_link: value('shop_link', `88001234:${shop}`),
			...(authType === 'oauth_2'
				? { get_access_token: value('access_token', '88001234.tokentail') }
				: {}),
		},
	} as unknown as EtsyContext;
}
const ctx = accountCtx();

beforeEach(() => {
	jest.useFakeTimers({ now: now * 1000 });
});
afterEach(() => {
	jest.useRealTimers();
});

describe('Etsy webhook signatures', () => {
	it("verifies Svix's published Standard Webhooks test vector", () => {
		const request = {
			headers: {
				'webhook-id': 'msg_p5jXN8AQM9LWM0D4loKWxJek',
				'webhook-timestamp': '1614265330',
				'webhook-signature': 'v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=',
			},
			rawBody: '{"test": 2432232314}',
		};
		const secret = 'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw';
		expect(verifyEtsySignature(request, secret, 1614265330)).toBe(true);
		expect(
			verifyEtsySignature(
				{ ...request, rawBody: '{"test": 2432232315}' },
				secret,
				1614265330,
			),
		).toBe(false);
		expect(
			verifyEtsySignature(
				request,
				'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSx',
				1614265330,
			),
		).toBe(false);
	});

	it('accepts a delivery signed with any of the stored secrets, and one entry of several', () => {
		const rawBody = JSON.stringify(deliveries['order.paid']);
		expect(etsySigningSecrets(`${firstSecret}, ${secondSecret}\n`)).toEqual([
			firstSecret,
			secondSecret,
		]);
		expect(
			verifyEtsySignature({ headers: sign(rawBody), rawBody }, ctx.key),
		).toBe(true);
		const second = sign(rawBody, secondSecret);
		expect(verifyEtsySignature({ headers: second, rawBody }, ctx.key)).toBe(
			true,
		);
		// A rotated secret: Standard Webhooks sends one entry per key.
		const rotated = {
			...second,
			'webhook-signature': `v1,${Buffer.from('old').toString('base64')} ${second['webhook-signature']}`,
		};
		expect(
			verifyEtsySignature({ headers: rotated, rawBody }, secondSecret),
		).toBe(true);
		expect(verifyEtsySignature({ headers: second, rawBody }, firstSecret)).toBe(
			false,
		);
	});

	it('refuses a timestamp more than five minutes off, and a malformed header or secret', () => {
		const rawBody = JSON.stringify(deliveries['order.paid']);
		const at = (t: number) => ({
			headers: sign(rawBody, firstSecret, t),
			rawBody,
		});
		expect(verifyEtsySignature(at(now - 300), firstSecret, now)).toBe(true);
		expect(verifyEtsySignature(at(now - 301), firstSecret, now)).toBe(false);
		expect(verifyEtsySignature(at(now + 301), firstSecret, now)).toBe(false);
		const good = sign(rawBody);
		const check = (headers: Record<string, string>, secret = firstSecret) =>
			verifyEtsySignature({ headers, rawBody }, secret, now);
		expect(check(good, '')).toBe(false);
		expect(check(good, 'whsec_not base64!')).toBe(false);
		expect(check({ ...good, 'webhook-timestamp': 'soon' })).toBe(false);
		expect(
			check({
				...good,
				'webhook-signature': good['webhook-signature'].replace('v1,', 'v2,'),
			}),
		).toBe(false);
		const { 'webhook-id': _, ...noId } = good;
		expect(check(noId)).toBe(false);
	});
});

describe('Etsy webhook events', () => {
	it.each(events)('accepts a signed %s delivery', async (event) => {
		const payload = deliveries[event];
		const rawBody = JSON.stringify(payload);
		const headers = sign(rawBody);
		const webhook = webhookFor(event);

		expect(matchEtsyWebhook({ headers, body: rawBody })).toBe(true);
		expect(webhook.match({ headers, body: payload })).toBe(true);
		const name = ETSY_WEBHOOK_EVENTS[event];
		expect(etsyWebhookSchemas[name].payload.safeParse(payload).success).toBe(
			true,
		);
		await expect(
			webhook.handler(ctx, { headers, payload, rawBody }),
		).resolves.toEqual({ success: true, data: payload });
	});

	it.each(events)(
		'refuses a %s delivery that is altered or unsigned',
		async (event) => {
			const payload = deliveries[event];
			const rawBody = JSON.stringify(payload);
			const webhook = webhookFor(event);
			const otherSecret = `whsec_${Buffer.from('someone-else').toString('base64')}`;

			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody, otherSecret),
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody),
					payload,
					rawBody: rawBody.replace(shop, '87654321'),
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: { 'content-type': 'application/json' },
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it('refuses a signed delivery missing a field its domain carries', async () => {
		const { product_id: _, ...payload } = deliveries['inventory.updated'];
		const rawBody = JSON.stringify(payload);
		await expect(
			webhookFor('inventory.updated').handler(ctx, {
				headers: sign(rawBody),
				payload,
				rawBody,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('matches only its own event, and nothing without a shop or resource', () => {
		const body = JSON.stringify(deliveries['order.paid']);
		expect(etsyWebhooks.orderPaid.match({ headers: {}, body })).toBe(true);
		expect(etsyWebhooks.orderShipped.match({ headers: {}, body })).toBe(false);
		expect(
			etsyWebhookEvent({
				...deliveries['order.paid'],
				event_type: 'order.refunded',
			}),
		).toBeUndefined();
		const { shop_id: _, ...noShop } = deliveries['order.paid'];
		expect(matchEtsyWebhook({ headers: {}, body: noShop })).toBe(false);
		const { resource_url: __, ...noResource } = deliveries['order.paid'];
		expect(matchEtsyWebhook({ headers: {}, body: noResource })).toBe(false);
	});

	it('routes each delivery to the shop it names, for two shops on one callback URL', () => {
		for (const event of events) {
			expect(
				matchEtsyTenantWebhook({
					headers: {},
					body: JSON.stringify(deliveries[event]),
				}),
			).toEqual({ linkType: 'shop_id', externalId: shop });
		}
		const otherShop = {
			...deliveries['order.paid'],
			resource_url: `${API}/shops/87654321/receipts/3001`,
			shop_id: 87654321,
		};
		expect(
			matchEtsyTenantWebhook({ headers: {}, body: JSON.stringify(otherShop) }),
		).toEqual({ linkType: 'shop_id', externalId: '87654321' });
	});
});

describe("Etsy webhook shop check (oauth_2 accounts share the app's secrets)", () => {
	const payload = deliveries['order.paid'];
	const rawBody = JSON.stringify(payload);
	const deliver = (account: EtsyContext, extra: Record<string, unknown> = {}) =>
		webhookFor('order.paid').handler(account, {
			headers: sign(rawBody),
			payload,
			rawBody,
			...extra,
		});
	const refused = {
		success: false,
		statusCode: 403,
		error: ETSY_FOREIGN_SHOP_ERROR,
	};

	it("refuses a signed delivery for a shop other than the account's (a callback URL naming another tenant)", async () => {
		const other = { shop_link: '88001234:87654321' };
		await expect(deliver(accountCtx(other))).resolves.toEqual(refused);
		// Hub verified the signature, but the shop still has to be this account's.
		await expect(
			deliver(accountCtx(other), { hubVerified: true }),
		).resolves.toEqual(refused);
		// The routing field alone doesn't make a delivery this account's: the
		// check reads the link, which holds the user and shop together.
		await expect(
			deliver(accountCtx({ shop_id: shop, shop_link: '88001234:87654321' })),
		).resolves.toEqual(refused);
	});

	it('refuses a delivery before the account has linked its shop (Etsy retries it for about 28 hours)', async () => {
		await expect(deliver(accountCtx({ shop_link: null }))).resolves.toEqual(
			refused,
		);
		await expect(
			deliver(accountCtx({ shop_link: 'garbled' })),
		).resolves.toEqual(refused);
	});

	it('refuses a delivery for the shop of an earlier Etsy user after a reconnect, until a call links the new one', async () => {
		await expect(
			deliver(accountCtx({ access_token: '99990000.othertoken' })),
		).resolves.toEqual(refused);
		// A link made for no user (or another one) while the token is this user's.
		await expect(
			deliver(accountCtx({ shop_link: `:${shop}` })),
		).resolves.toEqual(refused);
		await expect(
			deliver(accountCtx({ shop_link: `99990000:${shop}` })),
		).resolves.toEqual(refused);
		await expect(deliver(accountCtx())).resolves.toEqual({
			success: true,
			data: payload,
		});
	});

	it("doesn't check an api_key account, which signs with its own secrets", async () => {
		await expect(
			deliver(accountCtx({ shop_link: null }, 'api_key')),
		).resolves.toEqual({ success: true, data: payload });
	});
});

describe('Etsy webhook hooks', () => {
	it('runs a before hook only for a signed delivery', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectEtsyWebhookHooks({ orderPaid: { before } })?.orderPaid;
		// `never`: the hook's request type is the parsed event; this test hands
		// it the raw delivery, as core does before the handler runs.
		const payload = deliveries['order.paid'] as never;
		const rawBody = JSON.stringify(payload);
		const otherSecret = `whsec_${Buffer.from('someone-else').toString('base64')}`;

		await hook?.before?.(ctx, {
			headers: sign(rawBody, otherSecret),
			payload,
			rawBody,
		});
		expect(before).not.toHaveBeenCalled();
		await hook?.before?.(ctx, { headers: sign(rawBody), payload, rawBody });
		expect(before).toHaveBeenCalledTimes(1);
		await hook?.before?.(ctx, { headers: {}, payload, hubVerified: true });
		expect(before).toHaveBeenCalledTimes(2);
	});

	it("runs a before hook only for a delivery naming the account's own shop", async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectEtsyWebhookHooks({ orderPaid: { before } })?.orderPaid;
		const payload = deliveries['order.paid'] as never;
		const rawBody = JSON.stringify(payload);
		const other = accountCtx({ shop_link: '88001234:87654321' });

		await hook?.before?.(other, { headers: sign(rawBody), payload, rawBody });
		await hook?.before?.(other, { headers: {}, payload, hubVerified: true });
		expect(before).not.toHaveBeenCalled();
		await hook?.before?.(ctx, { headers: sign(rawBody), payload, rawBody });
		expect(before).toHaveBeenCalledTimes(1);
	});
});

describe('Etsy webhook secret', () => {
	type KeyBuilder = (ctx: unknown, source: 'webhook') => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof etsy>) =>
		plugin.keyBuilder as unknown as KeyBuilder;
	const keys = {
		get_webhook_signature: () =>
			Promise.resolve(`${firstSecret} ${secondSecret}`),
	};

	it('uses the webhookSecret option for the default tenant', async () => {
		const plugin = etsy({ webhookSecret: 'whsec_ZmFjdG9yeQ==' });
		await expect(
			keyBuilderOf(plugin)({ authType: 'oauth_2', keys }, 'webhook'),
		).resolves.toBe('whsec_ZmFjdG9yeQ==');
	});

	it('gives a named tenant its own stored secrets, not the option', async () => {
		const plugin = etsy({ webhookSecret: 'whsec_ZmFjdG9yeQ==' });
		await expect(
			keyBuilderOf(plugin)(
				{ authType: 'oauth_2', tenantId: 'northwind', keys },
				'webhook',
			),
		).resolves.toBe(`${firstSecret} ${secondSecret}`);
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'oauth_2',
					tenantId: 'northwind',
					keys: { get_webhook_signature: () => Promise.resolve(null) },
				},
				'webhook',
			),
		).resolves.toBe('');
	});

	it("reads the app's secrets from the integration for any oauth_2 account", async () => {
		const plugin = etsy({ webhookSecret: 'whsec_ZmFjdG9yeQ==' });
		const appKeys = {
			get_integration_credentials: () =>
				Promise.resolve({
					client_id: '1aa2bb33c44d55eeeeee6fff',
					client_secret: 'a1b2c3d4e5',
					redirect_url: null,
					webhook_secret: `${firstSecret} ${secondSecret}`,
				}),
			get_webhook_signature: () => Promise.resolve('whsec_YWNjb3VudA=='),
		};
		await expect(
			keyBuilderOf(plugin)(
				{ authType: 'oauth_2', tenantId: 'northwind', keys: appKeys },
				'webhook',
			),
		).resolves.toBe(`${firstSecret} ${secondSecret}`);
		await expect(
			keyBuilderOf(etsy())({ authType: 'oauth_2', keys: appKeys }, 'webhook'),
		).resolves.toBe(`${firstSecret} ${secondSecret}`);
	});

	it("uses an api_key account's own stored secrets (core gives it no integration fields)", async () => {
		await expect(
			keyBuilderOf(etsy())(
				{ authType: 'api_key', tenantId: 'northwind', keys },
				'webhook',
			),
		).resolves.toBe(`${firstSecret} ${secondSecret}`);
	});
});
