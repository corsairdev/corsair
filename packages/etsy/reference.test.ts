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

	it('keeps a token that core refuses as a header value out of the error', async () => {
		const calls = record(() => Response.json({}));
		const broken = `${token}\nline-break-tail`;
		const error = await makeEtsyRequest(
			{ ...oauthCtx, key: broken },
			{ method: 'GET', path: '/users/me' },
		).then(
			() => undefined,
			(reason: Error) => reason,
		);
		expect(calls).toHaveLength(0);
		expect(error).toBeInstanceOf(Error);
		expect(error?.message).toContain('[REDACTED]');
		expect(error?.message).not.toContain('line-break-tail');
		expect(error?.message).not.toContain(token);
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

	const run = (id: Parameters<typeof createEtsyOperation>[0]) =>
		createEtsyOperation(id) as unknown as (
			ctx: unknown,
			input: unknown,
		) => Promise<unknown>;

	it('clears a field sent as null with a JSON body, which a form body cannot carry', async () => {
		const calls = record(() =>
			Response.json({ listing_id: 192837465, shop_id: 12345678 }),
		);
		// The GPSR tutorial's request: clear the serial number, manufacturer back to the seller.
		await run('listings.update')(oauthCtx, {
			shop_id: 12345678,
			listing_id: 192837465,
			who_made: 'i_did',
			gpsr_manufacturer_type: 'seller',
			gpsr_serial_number: null,
		});
		expect(calls[0]?.method).toBe('PATCH');
		expect(calls[0]?.headers.get('content-type')).toContain('application/json');
		expect(JSON.parse(calls[0]?.body ?? '')).toEqual({
			who_made: 'i_did',
			gpsr_manufacturer_type: 'seller',
			gpsr_serial_number: null,
		});

		await run('economicOperators.update')(oauthCtx, {
			shop_id: 12345678,
			economic_operator_id: 7841209387,
			second_line: null,
		});
		expect(JSON.parse(calls[1]?.body ?? '')).toEqual({ second_line: null });

		// Without a null the update stays a form.
		await run('economicOperators.update')(oauthCtx, {
			shop_id: 12345678,
			economic_operator_id: 7841209387,
			email: 'product-safety@muster-gmbh.example',
		});
		expect(calls[2]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(calls[2]?.body).toBe('email=product-safety%40muster-gmbh.example');
	});

	it('refuses a text_input personalization question without max_allowed_characters', async () => {
		const calls = record(() =>
			Response.json({ personalization_questions: [] }),
		);
		const question = {
			question_text: 'Which initials should we engrave?',
			question_type: 'text_input',
			required: true,
		};
		const update = run('listingPersonalization.update');
		const input = (q: Record<string, unknown>) => ({
			shop_id: 12345678,
			listing_id: 192837465,
			personalization_questions: [q],
		});
		await expect(update(oauthCtx, input(question))).rejects.toThrow(
			'max_allowed_characters',
		);
		expect(calls).toHaveLength(0);
		await update(oauthCtx, input({ ...question, max_allowed_characters: 3 }));
		await update(
			oauthCtx,
			input({
				question_text: 'Pick a color',
				question_type: 'dropdown',
				required: true,
				options: [{ label: 'Red' }],
			}),
		);
		expect(calls).toHaveLength(2);
	});

	it('refuses more than 100 listing ids in one batch', async () => {
		const calls = record(() => Response.json({ count: 0, results: [] }));
		const ids = (n: number) =>
			Array.from({ length: n }, (_, i) => 192837465 + i);
		for (const id of [
			'listings.getMany',
			'listings.getManyInventory',
			'listings.getManyShipping',
		] as const) {
			const op = run(id);
			await expect(op(oauthCtx, { listing_ids: ids(101) })).rejects.toThrow();
		}
		expect(calls).toHaveLength(0);
		await run('listings.getMany')(oauthCtx, { listing_ids: ids(100) });
		expect(calls).toHaveLength(1);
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

	it('raises a 429 at once when the daily quota is spent, even with a short retry-after', async () => {
		const calls = record(() =>
			Response.json(
				{ error: 'Rate limit exceeded' },
				{
					status: 429,
					headers: { 'retry-after': '30', 'x-remaining-today': '0' },
				},
			),
		);
		const error = await ping().catch((e: unknown) => e);
		expect(calls).toHaveLength(1);
		expect((error as ApiError).status).toBe(429);
	});

	it('scrubs a single form value the error quotes back (the token sent to app.getTokenScopes)', async () => {
		const other = '87654321.otherTokenSentInTheFormBodyOnly_abcdefghijklmnop';
		const calls = record(() =>
			Response.json({ error: `Token ${other} is not valid.` }, { status: 400 }),
		);
		const error = await createCorsair({
			plugins: [etsy({ authType: 'api_key', key: appKey })],
		})
			.etsy.api.app.getTokenScopes({ token: other })
			.catch((e: unknown) => e);
		expect(calls[0]?.body).toBe(`token=${encodeURIComponent(other)}`);
		expect(error).toBeInstanceOf(ApiError);
		const text = `${(error as Error).message} ${JSON.stringify((error as ApiError).body)}`;
		expect(text).toContain('is not valid');
		expect(text).not.toContain(other);
	});

	it('keeps the ApiError when a validation location has a segment that is not text', async () => {
		record(() =>
			Response.json(
				{ detail: [{ loc: ['body', { toString: 1 }], msg: 'Field required' }] },
				{ status: 503 },
			),
		);
		const error = await ping().catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(503);
		expect((error as Error).message).toContain('Field required');
	});

	it('masks email keys in an error body with numbered names', async () => {
		record(() =>
			Response.json(
				{ errors: { 'a@example.com': 'taken', 'b@example.com': 'taken' } },
				{ status: 400 },
			),
		);
		const error = await ping().catch((e: unknown) => e);
		const body = (error as ApiError).body as { errors: Record<string, string> };
		expect(Object.keys(body.errors)).toEqual(['[email]#0', '[email]#1']);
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
			['shop_link', null],
			...Object.entries(overrides),
		]);
		const get = (name: string) => async () => stored.get(name) ?? null;
		const set = (name: string) => async (value: string | null) =>
			void stored.set(name, value);
		return {
			stored,
			keys: {
				...appCredentials,
				get_access_token: get('access_token'),
				get_expires_at: get('expires_at'),
				get_refresh_token: get('refresh_token'),
				get_shop_id: get('shop_id'),
				get_shop_link: get('shop_link'),
				set_access_token: set('access_token'),
				set_expires_at: set('expires_at'),
				set_refresh_token: set('refresh_token'),
				set_scope: set('scope'),
				set_shop_id: jest.fn(set('shop_id')),
				set_shop_link: jest.fn(set('shop_link')),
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
		// The token's user (`12345678.`) with the shop in one value, so a
		// reconnect as another user is seen and the two change together.
		expect(stored.get('shop_link')).toBe('12345678:12345678');
	});

	it('looks the shop up again after a reconnect as another Etsy user', async () => {
		const keyBuilder = keyBuilderOf(etsy());
		// Linked for user 99990000; the account now holds user 12345678's token.
		const moved = accountKeys({
			shop_id: '87654321',
			shop_link: '99990000:87654321',
		});
		const calls = record(() =>
			Response.json({ user_id: 12345678, shop_id: 12345678 }),
		);
		await keyBuilder({ authType: 'oauth_2', keys: moved.keys }, 'endpoint');
		expect(calls).toHaveLength(1);
		expect(moved.stored.get('shop_id')).toBe('12345678');
		expect(moved.stored.get('shop_link')).toBe('12345678:12345678');

		// The new user has no shop: the old user's link is dropped, so that
		// shop's deliveries stop routing to this account.
		resetEtsyShopLookups();
		const noShop = accountKeys({
			shop_id: '87654321',
			shop_link: '99990000:87654321',
		});
		record(() => Response.json({ user_id: 12345678 }));
		await keyBuilder({ authType: 'oauth_2', keys: noShop.keys }, 'endpoint');
		expect(noShop.stored.get('shop_id')).toBeNull();
		expect(noShop.stored.get('shop_link')).toBeNull();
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
		const linked = accountKeys({
			shop_id: '87654321',
			shop_link: '12345678:87654321',
		});
		const calls = record(() => Response.json({}));
		await keyBuilder({ authType: 'oauth_2', keys: linked.keys }, 'endpoint');
		expect(calls).toHaveLength(0);
	});

	it('looks up for each account, even when two connect as the same Etsy user', async () => {
		const keyBuilder = keyBuilderOf(etsy());
		const first = accountKeys();
		const second = accountKeys();
		const calls = record(() =>
			Response.json({ user_id: 12345678, shop_id: 12345678 }),
		);
		await keyBuilder(
			{ authType: 'oauth_2', tenantId: 'northwind', keys: first.keys },
			'endpoint',
		);
		await keyBuilder(
			{ authType: 'oauth_2', tenantId: 'contoso', keys: second.keys },
			'endpoint',
		);
		expect(calls).toHaveLength(2);
		expect(first.stored.get('shop_link')).toBe('12345678:12345678');
		expect(second.stored.get('shop_link')).toBe('12345678:12345678');
	});

	it("repairs shop_id from the account's link when its write failed", async () => {
		const keyBuilder = keyBuilderOf(etsy());
		// The link was stored for this user, the shop_id write after it failed.
		const account = accountKeys({
			shop_id: '87654321',
			shop_link: '12345678:12345678',
		});
		const calls = record(() => Response.json({}));
		await expect(
			keyBuilder({ authType: 'oauth_2', keys: account.keys }, 'endpoint'),
		).resolves.toBe(token);
		expect(calls).toHaveLength(0);
		expect(account.keys.set_shop_link).not.toHaveBeenCalled();
		expect(account.keys.set_shop_id).toHaveBeenCalledWith('12345678');
		expect(account.stored.get('shop_id')).toBe('12345678');
		// In step: nothing is written again.
		await keyBuilder({ authType: 'oauth_2', keys: account.keys }, 'endpoint');
		expect(account.keys.set_shop_id).toHaveBeenCalledTimes(1);
	});

	it('stores nothing from a lookup whose user the account no longer holds a token for', async () => {
		const keyBuilder = keyBuilderOf(etsy());
		const account = accountKeys({
			shop_id: '87654321',
			shop_link: '99990000:87654321',
		});
		record(() => {
			// The account reconnects as user 99990000 while users/me runs.
			account.stored.set('access_token', '99990000.newtokentail');
			return Response.json({ user_id: 12345678, shop_id: 12345678 });
		});
		await expect(
			keyBuilder({ authType: 'oauth_2', keys: account.keys }, 'endpoint'),
		).resolves.toBe(token);
		expect(account.keys.set_shop_link).not.toHaveBeenCalled();
		expect(account.keys.set_shop_id).not.toHaveBeenCalled();
		expect(account.stored.get('shop_link')).toBe('99990000:87654321');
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
			shop_link: '12345678:12345678',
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
		// Replaces every personalization question; one left out is deleted.
		'listingPersonalization.update',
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
