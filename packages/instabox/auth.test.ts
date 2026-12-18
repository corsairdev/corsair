import { AuthMissingError } from 'corsair/core';
import {
	INSTABOX_OAUTH_TOKEN_URL,
	instabox,
	instaboxAuthConfig,
} from './index';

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
				client_id: 'ibapp_test',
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

describe('InstaBox auth types', () => {
	afterEach(() => jest.restoreAllMocks());

	it('declares api_key, oauth_2 and managed with no account fields', () => {
		expect(instaboxAuthConfig).toEqual({
			api_key: {},
			oauth_2: {},
			managed: {},
		});
	});

	it('keeps api_key as the default auth type', () => {
		expect(instabox().options?.authType).toBe('api_key');
	});

	it('describes InstaBox as an OAuth provider with PKCE and all six scopes', () => {
		expect(instabox().oauthConfig).toEqual({
			providerName: 'InstaBox',
			authUrl: 'https://api.instabox.sh/oauth/authorize',
			tokenUrl: 'https://api.instabox.sh/oauth/token',
			scopes: [
				'machines:read',
				'machines:write',
				'machines:delete',
				'images:read',
				'images:write',
				'images:delete',
			],
			pkce: true,
			requiresRegisteredRedirect: true,
		});
	});

	it('still sends options.key for api_key', async () => {
		const plugin = instabox({ key: 'ibk_direct' });
		const ctx = keyContext(undefined, plugin.options, {
			access: null,
			refresh: null,
			expiresAt: null,
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'ibk_direct',
		);
	});
});

describe('InstaBox managed OAuth', () => {
	afterEach(() => jest.restoreAllMocks());

	it('uses the stored managed token, never options.key', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = instabox({ authType: 'managed', key: 'ibk_leftover' });
		const ctx = keyContext('managed', plugin.options, {
			access: 'iboa_managed',
			refresh: 'ibor_managed',
			expiresAt: inAnHour(),
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'iboa_managed',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('never sends options.key when core leaves ctx.authType unset', async () => {
		const plugin = instabox({ authType: 'managed', key: 'ibk_leftover' });
		// unknown: the test double's fields are cleared below, so it is read as a plain record.
		const ctx = keyContext(undefined, plugin.options, {
			access: 'iboa_managed',
			refresh: 'ibor_managed',
			expiresAt: inAnHour(),
		}) as unknown as Record<string, unknown>;
		await expect(
			Promise.resolve(plugin.keyBuilder?.(ctx as never, 'endpoint')),
		).resolves.toBe('iboa_managed');
		// Without account storage too: a typed missing-auth error, never options.key.
		ctx.keys = undefined;
		await expect(
			Promise.resolve(plugin.keyBuilder?.(ctx as never, 'endpoint')),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('renews an expired token through Hub and keeps the rotated refresh token', async () => {
		const calls = recordFetch({
			access_token: 'iboa_new',
			refresh_token: 'ibor_new',
			token_type: 'Bearer',
			expires_in: 3600,
		});
		const stored: Stored = {
			access: 'iboa_old',
			refresh: 'ibor_old',
			expiresAt: anHourAgo(),
		};
		const plugin = instabox({ authType: 'managed' });
		const ctx = keyContext('managed', plugin.options, stored);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'iboa_new',
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(calls[0]?.body ?? '{}')).toMatchObject({
			plugin: 'instabox',
			tenantId: 'tenant-1',
			refresh_token: 'ibor_old',
		});
		// InstaBox refresh tokens work once: the new one must replace it.
		expect(stored.refresh).toBe('ibor_new');
		expect(stored.access).toBe('iboa_new');
	});

	it('asks for Hub config when a managed connection has none', async () => {
		const plugin = instabox({ authType: 'managed' });
		const ctx = keyContext(
			'managed',
			plugin.options,
			{ access: 'iboa_managed', refresh: null, expiresAt: inAnHour() },
			{ hub: false },
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:instabox:managed]',
		);
	});
});

describe('InstaBox OAuth 2.0 (own app)', () => {
	afterEach(() => jest.restoreAllMocks());

	it('uses a fresh stored access token without a request', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = instabox({ authType: 'oauth_2', key: 'ibk_leftover' });
		const ctx = keyContext(
			'oauth_2',
			plugin.options,
			{ access: 'iboa_fresh', refresh: 'ibor_1', expiresAt: inAnHour() },
			{ clientSecret: 'ibsec_test' },
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'iboa_fresh',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('refreshes at the InstaBox token endpoint with a form body and saves the rotation', async () => {
		const calls = recordFetch({
			access_token: 'iboa_2',
			refresh_token: 'ibor_2',
			token_type: 'Bearer',
			expires_in: 3600,
			scope: 'machines:read machines:write',
		});
		const stored: Stored = {
			access: 'iboa_1',
			refresh: 'ibor_1',
			expiresAt: anHourAgo(),
		};
		const plugin = instabox({ authType: 'oauth_2' });
		const ctx = keyContext('oauth_2', plugin.options, stored, {
			clientSecret: 'ibsec_test',
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe('iboa_2');
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe(INSTABOX_OAUTH_TOKEN_URL);
		expect(calls[0]?.headers['content-type']).toBe(
			'application/x-www-form-urlencoded',
		);
		// Secret in the body, never also as Basic: InstaBox refuses both at once.
		expect(calls[0]?.headers.authorization).toBeUndefined();
		const form = new URLSearchParams(calls[0]?.body);
		expect(form.get('grant_type')).toBe('refresh_token');
		expect(form.get('refresh_token')).toBe('ibor_1');
		expect(form.get('client_id')).toBe('ibapp_test');
		expect(form.get('client_secret')).toBe('ibsec_test');
		expect(stored.refresh).toBe('ibor_2');
		expect(stored.scope).toBe('machines:read machines:write');
	});

	it('asks to reconnect when InstaBox refuses the refresh token', async () => {
		recordFetch(
			{ error: 'invalid_grant', error_description: 'unknown refresh token' },
			400,
		);
		const plugin = instabox({ authType: 'oauth_2' });
		const ctx = keyContext(
			'oauth_2',
			plugin.options,
			{ access: 'iboa_1', refresh: 'ibor_reused', expiresAt: anHourAgo() },
			{ clientSecret: 'ibsec_test' },
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});
});
