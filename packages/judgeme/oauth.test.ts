import { createHmac } from 'node:crypto';
import { processWebhook, setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createTestDatabase } from 'corsair/tests';
import { judgeme } from './index';

const HUB = 'https://hub.test';
const SHOP = 'https://api.judge.me/api/v1/shops/info';
const STORE = 'fixture.myshopify.com';

const calls = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
beforeEach(() => {
	calls.mockReset().mockRejectedValue(new Error('Unexpected request'));
	// Status and link reports run in the background and can land in a later test.
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, init) =>
			/hub\.test\/(connections\/report|.*tenant-link)/.test(String(url))
				? Response.json({ ok: true })
				: calls(url, init),
		);
});

const reply = (body: object, status = 200) =>
	calls.mockResolvedValueOnce(Response.json(body, { status }));
const urls = () => calls.mock.calls.map(([url]) => String(url));
const headersOf = (n: number) => new Headers(calls.mock.calls[n]?.[1]?.headers);

const database = createTestDatabase();
const config = {
	database: database.db,
	multiTenancy: true as const,
	kek: '0123456789abcdef0123456789abcdef',
	hub: {
		apiUrl: HUB,
		projectApiKey: 'ck_prod_test',
		signingSecret: 'mock-signing-secret',
	},
};
const managed = createCorsair({
	...config,
	plugins: [
		judgeme({ authType: 'managed', key: 'private-token', shopDomain: STORE }),
	],
});

beforeAll(async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ shop: { domain: STORE } }));
	await setupCorsair(managed, { tenantId: 'default', silent: true });
	// Judge.me returns no expiry and no refresh token.
	for (const tenantId of ['default', 'shop-a'])
		await processManagedOAuthDelivery(managed, {
			plugin: 'judgeme',
			tenantId,
			accessToken: `access-${tenantId}`,
		});
});
afterAll(() => database.cleanup());

describe('sign-in through Hub', () => {
	it.each(['default', 'shop-a'])(
		"sends %s's token as a bearer token, with no store and no X-Api-Token",
		async (tenant) => {
			reply({ shop: { domain: STORE } });
			await managed.withTenant(tenant).judgeme.api.shops.get({});
			expect(urls()).toEqual([SHOP]);
			expect(headersOf(0).get('authorization')).toBe(`Bearer access-${tenant}`);
			expect(headersOf(0).has('x-api-token')).toBe(false);
		},
	);

	it('hides the access token when Judge.me quotes it back in an error', async () => {
		reply({ error: 'bad token access-shop-a' }, 422);
		const error = await managed
			.withTenant('shop-a')
			.judgeme.api.shops.get({})
			.then(
				() => undefined,
				(e: Error) => e,
			);
		expect(error?.message).toContain('Judge.me 422');
		expect(JSON.stringify([error, error?.message])).not.toContain(
			'access-shop-a',
		);
	});

	it('says why a manual review request needs the private token', async () => {
		await expect(
			managed.withTenant('shop-a').judgeme.api.reviewRequests.send({
				reviewer_name: 'Ada',
				reviewer_email: 'ada@example.com',
				shopify_product_id: '1',
				product_handle: 'mug',
				fulfilled_at: '01/12/2026',
				quantity: 1,
			}),
		).rejects.toThrow("need the store's private API token");
		expect(calls).not.toHaveBeenCalled();
	});

	it.each(['managed', 'oauth_2'] as const)(
		'never falls back to a private token without a database for %s',
		async (authType) => {
			const bare = createCorsair({
				plugins: [
					judgeme({ authType, key: 'private-token', shopDomain: STORE }),
				],
			});
			await expect(bare.judgeme.api.shops.get({})).rejects.toThrow(
				`auth-missing:judgeme:${authType}`,
			);
			expect(calls).not.toHaveBeenCalled();
		},
	);
});

describe('your own app', () => {
	const SECRET = 'mock-app-secret';
	const STORES = { a: 'shop-a.myshopify.com', b: 'shop-b.myshopify.com' };
	const ownDatabase = createTestDatabase();
	const before = jest.fn((ctx, args) => ({ ctx, args }));
	const own = createCorsair({
		...config,
		database: ownDatabase.db,
		plugins: [
			judgeme({
				authType: 'oauth_2',
				key: 'private-token',
				webhookHooks: { events: { receive: { before } } },
			}),
		],
	});
	const signIn = (tenantId: string) =>
		processManagedOAuthDelivery(own, {
			plugin: 'judgeme',
			tenantId,
			authType: 'oauth_2',
			accessToken: `own-${tenantId}`,
		});
	beforeAll(async () => {
		await setupCorsair(own, { tenantId: 'default', silent: true });
		await own.keys.judgeme.set_client_secret(SECRET);
		for (const [tenant, domain] of Object.entries(STORES)) {
			jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async () => Response.json({ shop: { domain } }));
			await signIn(tenant);
		}
	});
	beforeEach(() => before.mockClear());
	afterAll(() => ownDatabase.cleanup());

	const event = (shop_domain?: string) =>
		JSON.stringify({ shop_domain, review: { id: 1 } });
	const send = (
		raw: string,
		query: Record<string, string>,
		secret = SECRET,
	) => {
		const headers = {
			'content-type': 'application/json',
			'JUDGEME-HMAC-SHA256': createHmac('sha256', secret)
				.update(raw)
				.digest('hex'),
		};
		return processWebhook(own, headers, raw, query);
	};

	it('sends the token as a bearer token, with no store and no X-Api-Token', async () => {
		reply({ shop: { domain: STORES.a } });
		await own.withTenant('a').judgeme.api.shops.get({});
		expect(urls()).toEqual([SHOP]);
		expect(headersOf(0).get('authorization')).toBe('Bearer own-a');
		expect(headersOf(0).has('x-api-token')).toBe(false);
	});

	it('saves the store at sign-in and routes its events by it', async () => {
		await expect(
			own.withTenant('b').judgeme.keys.get_shop_domain(),
		).resolves.toBe(STORES.b);
		// No tenant in the URL: the store in the event finds the account.
		const { response } = await send(event(STORES.b), {});
		expect(response).toMatchObject({ success: true });
		expect(before).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[0]).toMatchObject({ tenantId: 'b' });
	});

	it('takes the store from the callback URL when the event names none', async () => {
		const { response } = await send(event(), { shop_domain: STORES.a });
		expect(response).toMatchObject({ success: true });
	});

	it("refuses another store's event before any hook runs", async () => {
		// Every store's events carry the same signature, so only the store tells.
		const { response } = await send(event('shop-c.myshopify.com'), {
			tenantId: 'b',
		});
		expect(response).toMatchObject({ success: false, statusCode: 403 });
		expect(before).not.toHaveBeenCalled();
	});

	it('refuses an event not signed with the app secret', async () => {
		const { response } = await send(event(STORES.a), {}, 'private-token');
		expect(response).toMatchObject({ success: false, statusCode: 401 });
		expect(before).not.toHaveBeenCalled();
	});
});

it('refuses a managed webhook that Hub did not check', async () => {
	const raw = JSON.stringify({ shop_domain: STORE, review: { id: 1 } });
	const { response } = await processWebhook(
		managed,
		{
			'content-type': 'application/json',
			'JUDGEME-HMAC-SHA256': createHmac('sha256', 'guess')
				.update(raw)
				.digest('hex'),
		},
		raw,
		{ tenantId: 'shop-a' },
	);
	expect(response).toMatchObject({ success: false, statusCode: 401 });
});

it('asks for every scope its operations need, unless your own app picks fewer', () => {
	const scopes = ['read_reviews'];
	expect(judgeme({ authType: 'oauth_2', scopes }).oauthConfig?.scopes).toEqual(
		scopes,
	);
	const { oauthConfig } = judgeme({ authType: 'managed', scopes });
	expect(oauthConfig).toMatchObject({
		authUrl: 'https://app.judge.me/oauth/authorize',
		tokenUrl: 'https://judge.me/oauth/token',
		tokenAuthMethod: 'body',
	});
	expect(oauthConfig?.scopes).toHaveLength(10);
});
