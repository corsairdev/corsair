import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeEtsyRequest } from './client';
import { createEtsyOperation } from './endpoints/operations';
import { errorHandlers } from './error-handlers';
import { ETSY_DEFAULT_SCOPES, etsy } from './index';
import { resetEtsyShopLookups } from './shop-link';

// Literal requests and responses from Etsy's docs
// (developers.etsy.com/documentation/essentials/authentication,
// tutorials/listings, essentials/rate-limits), independent of the generated
// route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
	resetEtsyShopLookups();
});

// The docs' example app (keystring and shared secret) and access token.
const keystring = '1aa2bb33c44d55eeeeee6fff';
const sharedSecret = 'a1b2c3d4e5';
const appKey = `${keystring}:${sharedSecret}`;
const token =
	'12345678.jKBPLnOiYt7vpWlsny_lDKqINn4Ny_jwH89hA4IZgggyzqmV_bmQHGJ3HOHH2DmZxOJn5V1qQFnVP9bCn9jnrggCRz';

const appCredentials = {
	get_integration_credentials: async () => ({
		client_id: keystring,
		client_secret: sharedSecret,
	}),
};
const oauthCtx = {
	key: token,
	options: { authType: 'oauth_2' },
	keys: appCredentials,
};

type Call = { url: string; method?: string; headers: Headers; body?: string };
function record(response: (call: Call) => Response) {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input, init) => {
		const call = {
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: init?.body === undefined ? undefined : String(init.body),
		};
		calls.push(call);
		return response(call);
	});
	return calls;
}

describe('Etsy authentication', () => {
	it('sends the app key alone for a public route', async () => {
		const calls = record(() => Response.json({ count: 0, results: [] }));
		await createCorsair({
			plugins: [etsy({ authType: 'api_key', key: appKey })],
		}).etsy.api.listings.listActive({ keywords: 'yo-yo', limit: 25 });
		expect(calls).toHaveLength(1);
		const url = new URL(calls[0]?.url ?? '');
		expect(`${url.origin}${url.pathname}`).toBe(
			'https://api.etsy.com/v3/application/listings/active',
		);
		expect(url.searchParams.get('keywords')).toBe('yo-yo');
		expect(url.searchParams.get('limit')).toBe('25');
		expect(calls[0]?.headers.get('x-api-key')).toBe(appKey);
		expect(calls[0]?.headers.get('authorization')).toBeNull();
	});

	it('refuses a bare keystring before sending it (Etsy wants keystring:shared_secret)', async () => {
		const calls = record(() => Response.json({}));
		await expect(
			createCorsair({
				plugins: [etsy({ authType: 'api_key', key: keystring })],
			}).etsy.api.listings.listActive({}),
		).rejects.toThrow('keystring:shared_secret');
		expect(calls).toHaveLength(0);
	});

	it("sends the connected app's key and the Bearer token with OAuth", async () => {
		const me = { user_id: 12345678, shop_id: 12345678 };
		const calls = record(() => Response.json(me));
		await expect(
			makeEtsyRequest(oauthCtx, { method: 'GET', path: '/users/me' }),
		).resolves.toEqual(me);
		expect(calls[0]?.url).toBe('https://api.etsy.com/v3/application/users/me');
		expect(calls[0]?.headers.get('x-api-key')).toBe(appKey);
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${token}`);
	});

	it("needs the app's shared secret for an OAuth call", async () => {
		const calls = record(() => Response.json({}));
		await expect(
			makeEtsyRequest(
				{
					...oauthCtx,
					keys: {
						get_integration_credentials: async () => ({
							client_id: keystring,
							client_secret: null,
						}),
					},
				},
				{ method: 'GET', path: '/users/me' },
			),
		).rejects.toThrow('client_secret');
		expect(calls).toHaveLength(0);
	});
});

describe('Etsy request shapes', () => {
	// The listings tutorial's createDraftListing request, field for field. Its
	// third image id is written `030076`; as a number it goes out as `30076`.
	const draft = {
		shop_id: 12345678,
		quantity: 5,
		title: 'Vintage Duncan Toys Butterfly Yo-Yo, Red',
		description:
			'Vintage Duncan Yo-Yo from 1976 with string, steel axle, and plastic body.',
		price: 1000,
		who_made: 'someone_else' as const,
		when_made: '1970s' as const,
		taxonomy_id: 1,
		image_ids: [378848, 238298, 30076],
		shipping_profile_id: 6722757781,
		readiness_state_id: 18201076875,
	};
	const createDraft = createEtsyOperation(
		'listings.createDraft',
	) as unknown as (ctx: unknown, input: unknown) => Promise<unknown>;

	it('creates a draft listing with a URL-encoded form and a comma-joined list', async () => {
		const listing = {
			listing_id: 192837465,
			state: 'draft',
			shop_id: 12345678,
		};
		const calls = record(() => Response.json(listing, { status: 201 }));
		await createDraft(oauthCtx, draft);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe(
			'https://api.etsy.com/v3/application/shops/12345678/listings',
		);
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		const form = Object.fromEntries(new URLSearchParams(calls[0]?.body));
		expect(form).toEqual({
			quantity: '5',
			title: 'Vintage Duncan Toys Butterfly Yo-Yo, Red',
			description:
				'Vintage Duncan Yo-Yo from 1976 with string, steel axle, and plastic body.',
			price: '1000',
			who_made: 'someone_else',
			when_made: '1970s',
			taxonomy_id: '1',
			image_ids: '378848,238298,30076',
			shipping_profile_id: '6722757781',
			readiness_state_id: '18201076875',
		});
	});

	it('refuses a tag with a comma in it, which Etsy would read as two tags', async () => {
		const calls = record(() => Response.json({}));
		await expect(
			createDraft(oauthCtx, { ...draft, tags: ['yo-yo', 'red, vintage'] }),
		).rejects.toThrow("an item can't contain a comma");
		expect(calls).toHaveLength(0);
	});

	it('sends listing ids as one comma-separated query value', async () => {
		const calls = record(() => Response.json({ count: 0, results: [] }));
		await createCorsair({
			plugins: [etsy({ authType: 'api_key', key: appKey })],
		}).etsy.api.listings.getMany({ listing_ids: [192837465, 192837466] });
		const url = new URL(calls[0]?.url ?? '');
		expect(url.pathname).toBe('/v3/application/listings/batch');
		expect(url.searchParams.getAll('listing_ids')).toEqual([
			'192837465,192837466',
		]);
	});
});

describe('Etsy rate limits and errors', () => {
	const ping = () =>
		makeEtsyRequest(oauthCtx, { method: 'GET', path: '/openapi-ping' });

	it('retries a per-second 429 after retry-after', async () => {
		let attempt = 0;
		const calls = record(() =>
			attempt++ === 0
				? Response.json(
						{ error: 'Rate limit exceeded' },
						{ status: 429, headers: { 'retry-after': '1' } },
					)
				: Response.json({ application_id: 123456789 }),
		);
		await expect(ping()).resolves.toEqual({ application_id: 123456789 });
		expect(calls).toHaveLength(2);
	});

	it('raises a spent daily quota at once', async () => {
		const calls = record(() =>
			Response.json(
				{ error: 'Rate limit exceeded' },
				{
					status: 429,
					headers: {
						'retry-after': '3600',
						'x-limit-per-day': '10000',
						'x-remaining-today': '0',
					},
				},
			),
		);
		const error = await ping().catch((e: unknown) => e);
		expect(calls).toHaveLength(1);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error as ApiError)).toBe(true);
	});

	it("keeps Etsy's error text and never repeats the shared secret", async () => {
		record(() =>
			Response.json(
				{ error: `Shared secret ${sharedSecret} does not match the API key.` },
				{ status: 403 },
			),
		);
		const error = await ping().catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const text = `${(error as Error).message} ${JSON.stringify((error as ApiError).body)}`;
		expect(text).toContain('does not match the API key');
		expect(text).not.toContain(sharedSecret);
		expect(text).not.toContain(token);
	});
});

describe('Etsy sign-in', () => {
	type KeyBuilder = (ctx: unknown, source: 'endpoint') => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof etsy>) =>
		plugin.keyBuilder as unknown as KeyBuilder;

	function accountKeys(overrides: Record<string, string | null> = {}) {
		const stored = new Map<string, string | null>([
			['access_token', token],
			['expires_at', String(Math.floor(Date.now() / 1000) + 3600)],
			['refresh_token', null],
			['shop_id', null],
			...Object.entries(overrides),
		]);
		const get = (name: string) => async () => stored.get(name) ?? null;
		const set = (name: string) => async (value: string) =>
			void stored.set(name, value);
		return {
			stored,
			keys: {
				...appCredentials,
				get_access_token: get('access_token'),
				get_expires_at: get('expires_at'),
				get_refresh_token: get('refresh_token'),
				get_shop_id: get('shop_id'),
				set_access_token: set('access_token'),
				set_expires_at: set('expires_at'),
				set_refresh_token: set('refresh_token'),
				set_scope: set('scope'),
				set_shop_id: jest.fn(set('shop_id')),
			},
		};
	}

	it('asks for PKCE and scopes that cover every operation', () => {
		const config = etsy().oauthConfig;
		expect(config).toMatchObject({
			authUrl: 'https://www.etsy.com/oauth/connect',
			tokenUrl: 'https://api.etsy.com/v3/public/oauth/token',
			tokenAuthMethod: 'body',
			pkce: true,
			scopes: [...ETSY_DEFAULT_SCOPES],
		});
		expect(etsy({ scopes: ['listings_r'] }).oauthConfig?.scopes).toEqual([
			'listings_r',
		]);
	});

	it("stores the account's shop from users/me once, for webhook routing", async () => {
		const { keys, stored } = accountKeys();
		const calls = record(() =>
			Response.json({ user_id: 12345678, shop_id: 12345678 }),
		);
		const keyBuilder = keyBuilderOf(etsy());
		const ctx = { authType: 'oauth_2', tenantId: 'northwind', keys };
		await expect(keyBuilder(ctx, 'endpoint')).resolves.toBe(token);
		await expect(keyBuilder(ctx, 'endpoint')).resolves.toBe(token);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe('https://api.etsy.com/v3/application/users/me');
		expect(calls[0]?.headers.get('x-api-key')).toBe(appKey);
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(keys.set_shop_id).toHaveBeenCalledWith('12345678');
		expect(stored.get('shop_id')).toBe('12345678');
	});

	it('stores nothing for a user without a shop, and a failed lookup never fails the call', async () => {
		const keyBuilder = keyBuilderOf(etsy());
		const noShop = accountKeys();
		record(() => Response.json({ user_id: 12345678 }));
		await expect(
			keyBuilder({ authType: 'oauth_2', keys: noShop.keys }, 'endpoint'),
		).resolves.toBe(token);
		expect(noShop.keys.set_shop_id).not.toHaveBeenCalled();

		resetEtsyShopLookups();
		const down = accountKeys();
		record(() => Response.json({ error: 'Server error' }, { status: 503 }));
		await expect(
			keyBuilder({ authType: 'oauth_2', keys: down.keys }, 'endpoint'),
		).resolves.toBe(token);
		expect(down.keys.set_shop_id).not.toHaveBeenCalled();

		resetEtsyShopLookups();
		const linked = accountKeys({ shop_id: '87654321' });
		const calls = record(() => Response.json({}));
		await keyBuilder({ authType: 'oauth_2', keys: linked.keys }, 'endpoint');
		expect(calls).toHaveLength(0);
	});

	it("refreshes a sign-in with the app's keystring as client_id", async () => {
		const fresh =
			'12345678.O1zLuwveeKjpIqCQFfmR-PaMMpBmagH6DljRAkK9qt05OtRKiANJOyZlMx3WQ_o2FdComQGuoiAWy3dxyGI4Ke_76PR';
		const refresh =
			'12345678.JNGIJtvLmwfDMhlYoOJl8aLR1BWottyHC6yhNcET-eC7RogSR5e1GTIXGrgrelWZalvh3YvvyLfKYYqvymd-u37Sjtx';
		const { keys, stored } = accountKeys({
			expires_at: '1',
			refresh_token: refresh,
			shop_id: '12345678',
		});
		const calls = record(() =>
			Response.json({
				access_token: fresh,
				token_type: 'Bearer',
				expires_in: 3600,
				refresh_token: refresh,
				scope: 'transactions_r transactions_w',
			}),
		);
		await expect(
			keyBuilderOf(etsy())(
				{ authType: 'oauth_2', tenantId: 'default', keys },
				'endpoint',
			),
		).resolves.toBe(fresh);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe('https://api.etsy.com/v3/public/oauth/token');
		expect(calls[0]?.method).toBe('POST');
		const form = new URLSearchParams(calls[0]?.body);
		expect(form.get('grant_type')).toBe('refresh_token');
		expect(form.get('client_id')).toBe(keystring);
		expect(form.get('refresh_token')).toBe(refresh);
		expect(stored.get('access_token')).toBe(fresh);
	});
});

describe('Etsy risk levels', () => {
	it.each([
		// Associating a file converts a physical listing to digital: "removes all
		// shipping costs and any product and inventory variations".
		'listingFiles.upload',
		// Replaces every product and offering; prices change on a live listing.
		'listingInventory.update',
		'listings.update',
		'receipts.createShipment',
	])('%s is destructive', (path) => {
		const meta = etsy().endpointMeta as unknown as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta[path]?.riskLevel).toBe('destructive');
	});
});
