import { AuthMissingError } from 'corsair/core';
import { makeBoatRequest } from './client';
import { BOAT_OAUTH_TOKEN_URL, boat, boatAuthConfig } from './index';

type Stored = {
	access: string | null;
	refresh: string | null;
	expiresAt: string | null;
	scope?: string | null;
};

const HUB = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_test',
	signingSecret: 'mock-signing-secret',
};

// `never`: the context is a test double cast to the keyBuilder's parameter,
// whose type depends on the auth type the plugin was built with.
function keyContext(
	authType: 'managed' | 'oauth_2' | undefined,
	// unknown: each test passes its plugin's own options object; the helper only forwards it.
	options: unknown,
	stored: Stored,
	extra: { hub?: boolean; clientSecret?: string | null } = {},
): never {
	const { hub = true, clientSecret = null } = extra;
	return {
		authType,
		tenantId: 'tenant-1',
		options,
		...(hub && { hub: HUB }),
		keys: {
			get_access_token: async () => stored.access,
			set_access_token: async (value: string) => {
				stored.access = value;
			},
			get_expires_at: async () => stored.expiresAt,
			set_expires_at: async (value: string) => {
				stored.expiresAt = value;
			},
			get_refresh_token: async () => stored.refresh,
			set_refresh_token: async (value: string) => {
				stored.refresh = value;
			},
			set_scope: async (value: string) => {
				stored.scope = value;
			},
			get_integration_credentials: async () => ({
				client_id: 'boatapp_test',
				client_secret: clientSecret,
				redirect_url: null,
			}),
		},
	} as never;
}

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);
const anHourAgo = () => String(Math.floor(Date.now() / 1000) - 3600);

type Recorded = {
	url: string;
	headers: Record<string, string>;
	body: string;
};

/** Records each request and answers with `body`. */
function recordFetch(
	// `unknown` because each test answers its own JSON body.
	body: unknown,
	status = 200,
): Recorded[] {
	const calls: Recorded[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: String(input),
			headers,
			body:
				typeof init?.body === 'string' || init?.body instanceof URLSearchParams
					? String(init.body)
					: '',
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
	return calls;
}

describe('Boat auth types', () => {
	afterEach(() => jest.restoreAllMocks());

	it('declares api_key, oauth_2 and managed with no account fields', () => {
		expect(boatAuthConfig).toEqual({
			api_key: {},
			oauth_2: {},
			managed: {},
		});
	});

	it('keeps api_key as the default auth type', () => {
		expect(boat().options?.authType).toBe('api_key');
	});

	it('describes Sign in with boat with PKCE, revocation and no billing scope', () => {
		const oauth = boat().oauthConfig;
		expect(oauth).toMatchObject({
			providerName: 'Boat',
			authUrl: 'https://boat.dev/api/boat/oauth2/authorize',
			tokenUrl: 'https://boat.dev/api/boat/oauth2/token',
			revokeUrl: 'https://boat.dev/api/boat/oauth2/revoke',
			pkce: true,
			requiresRegisteredRedirect: true,
		});
		expect(oauth?.scopes).toContain('account.read');
		expect(oauth?.scopes).toContain('exec');
		expect(oauth?.scopes).not.toContain('billing.write');
		// Boat refuses offline_access and the legacy box.* names for OAuth apps.
		expect(
			oauth?.scopes.some((s) => s === 'offline_access' || s.startsWith('box.')),
		).toBe(false);
	});

	it('still sends options.key for api_key', async () => {
		const plugin = boat({ key: 'boat_key_direct' });
		const ctx = keyContext(undefined, plugin.options, {
			access: null,
			refresh: null,
			expiresAt: null,
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'boat_key_direct',
		);
	});
});

describe('Boat managed OAuth', () => {
	afterEach(() => jest.restoreAllMocks());

	it('uses the stored managed token, never options.key', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = boat({ authType: 'managed', key: 'boat_key_leftover' });
		const ctx = keyContext('managed', plugin.options, {
			access: 'boat_managed',
			refresh: 'boatrt_managed',
			expiresAt: inAnHour(),
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'boat_managed',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('never sends options.key when core leaves ctx.authType unset', async () => {
		const plugin = boat({ authType: 'managed', key: 'boat_key_leftover' });
		// unknown: the test double's fields are cleared below, so it is read as a plain record.
		const ctx = keyContext(undefined, plugin.options, {
			access: 'boat_managed',
			refresh: 'boatrt_managed',
			expiresAt: inAnHour(),
		}) as unknown as Record<string, unknown>;
		await expect(
			Promise.resolve(plugin.keyBuilder?.(ctx as never, 'endpoint')),
		).resolves.toBe('boat_managed');
		// Without account storage too: a typed missing-auth error, never options.key.
		ctx.keys = undefined;
		await expect(
			Promise.resolve(plugin.keyBuilder?.(ctx as never, 'endpoint')),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('renews an expired token through Hub and keeps the rotated refresh token', async () => {
		const calls = recordFetch({
			access_token: 'boat_new',
			refresh_token: 'boatrt_new',
			token_type: 'Bearer',
			expires_in: 3600,
		});
		const stored: Stored = {
			access: 'boat_old',
			refresh: 'boatrt_old',
			expiresAt: anHourAgo(),
		};
		const plugin = boat({ authType: 'managed' });
		const ctx = keyContext('managed', plugin.options, stored);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'boat_new',
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(calls[0]?.body ?? '{}')).toMatchObject({
			plugin: 'boat',
			tenantId: 'tenant-1',
			refresh_token: 'boatrt_old',
		});
		// Boat refresh tokens work once: the new one must replace it.
		expect(stored.refresh).toBe('boatrt_new');
		expect(stored.access).toBe('boat_new');
	});

	it('asks for Hub config when a managed connection has none', async () => {
		const plugin = boat({ authType: 'managed' });
		const ctx = keyContext(
			'managed',
			plugin.options,
			{ access: 'boat_managed', refresh: null, expiresAt: inAnHour() },
			{ hub: false },
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:boat:managed]',
		);
	});
});

describe('Boat OAuth 2.0 (own app)', () => {
	afterEach(() => jest.restoreAllMocks());

	it('uses a fresh stored access token without a request', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = boat({ authType: 'oauth_2', key: 'boat_key_leftover' });
		const ctx = keyContext(
			'oauth_2',
			plugin.options,
			{ access: 'boat_fresh', refresh: 'boatrt_1', expiresAt: inAnHour() },
			{ clientSecret: 'boatsecret_test' },
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'boat_fresh',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('refreshes at the Boat token endpoint with a form body and saves the rotation', async () => {
		const calls = recordFetch({
			access_token: 'boat_2',
			refresh_token: 'boatrt_2',
			token_type: 'Bearer',
			expires_in: 3600,
			scope: 'sandbox.read exec account.read',
		});
		const stored: Stored = {
			access: 'boat_1',
			refresh: 'boatrt_1',
			expiresAt: anHourAgo(),
		};
		const plugin = boat({ authType: 'oauth_2' });
		const ctx = keyContext('oauth_2', plugin.options, stored, {
			clientSecret: 'boatsecret_test',
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe('boat_2');
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe(BOAT_OAUTH_TOKEN_URL);
		expect(calls[0]?.headers['content-type']).toBe(
			'application/x-www-form-urlencoded',
		);
		// Secret in the body, never also as Basic: Boat refuses both at once.
		expect(calls[0]?.headers.authorization).toBeUndefined();
		const form = new URLSearchParams(calls[0]?.body);
		expect(form.get('grant_type')).toBe('refresh_token');
		expect(form.get('refresh_token')).toBe('boatrt_1');
		expect(form.get('client_id')).toBe('boatapp_test');
		expect(form.get('client_secret')).toBe('boatsecret_test');
		expect(stored.refresh).toBe('boatrt_2');
		expect(stored.scope).toBe('sandbox.read exec account.read');
	});

	it('asks to reconnect when Boat refuses the refresh token', async () => {
		recordFetch(
			{
				error: 'invalid_grant',
				error_description:
					'The refresh token is wrong, or the access was revoked.',
			},
			400,
		);
		const plugin = boat({ authType: 'oauth_2' });
		const ctx = keyContext(
			'oauth_2',
			plugin.options,
			{ access: 'boat_1', refresh: 'boatrt_reused', expiresAt: anHourAgo() },
			{ clientSecret: 'boatsecret_test' },
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});
});

describe('Boat requests with a refused OAuth token', () => {
	afterEach(() => jest.restoreAllMocks());

	/** Answers each request with the next status in `statuses`. */
	function answer(statuses: number[]): { authorization?: string }[] {
		const seen: { authorization?: string }[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
			const headers = new Headers(init?.headers);
			seen.push({ authorization: headers.get('authorization') ?? undefined });
			const status = statuses[seen.length - 1] ?? 200;
			return new Response(
				JSON.stringify(
					status === 200 ? { ok: true } : { ok: false, code: 'unauthorized' },
				),
				{ status, headers: { 'content-type': 'application/json' } },
			);
		});
		return seen;
	}

	it('renews the token once after a 401 and sends that one request again', async () => {
		const seen = answer([401, 200]);
		const refresh = jest.fn(async () => 'boat_renewed');
		await expect(
			makeBoatRequest(
				{ key: 'boat_replaced', options: {}, _refreshAuth: refresh },
				{ method: 'POST', path: '/sandboxes', body: { name: 'x' } },
			),
		).resolves.toEqual({ ok: true });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(seen.map((s) => s.authorization)).toEqual([
			'Bearer boat_replaced',
			'Bearer boat_renewed',
		]);
	});

	it('gives up after the second 401', async () => {
		const seen = answer([401, 401]);
		const refresh = jest.fn(async () => 'boat_renewed');
		await expect(
			makeBoatRequest(
				{ key: 'boat_replaced', options: {}, _refreshAuth: refresh },
				{ method: 'POST', path: '/sandboxes', body: { name: 'x' } },
			),
		).rejects.toMatchObject({ status: 401 });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(seen).toHaveLength(2);
	});

	it('does not retry an API key, nor a 403', async () => {
		const seen = answer([401, 403]);
		await expect(
			makeBoatRequest(
				{ key: 'boat_key', options: {} },
				{ method: 'POST', path: '/sandboxes', body: { name: 'x' } },
			),
		).rejects.toMatchObject({ status: 401 });
		const refresh = jest.fn(async () => 'boat_renewed');
		await expect(
			makeBoatRequest(
				{ key: 'boat_token', options: {}, _refreshAuth: refresh },
				{ method: 'POST', path: '/sandboxes', body: { name: 'x' } },
			),
		).rejects.toMatchObject({ status: 403 });
		expect(refresh).not.toHaveBeenCalled();
		expect(seen).toHaveLength(2);
	});
});
