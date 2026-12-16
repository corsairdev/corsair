import { AuthMissingError } from 'corsair/core';
import { makeBitlyRequest } from './client';
import { bitly, bitlyAuthConfig } from './index';

type Stored = {
	access: string | null;
	refresh: string | null;
	expiresAt: string | null;
};

// `never`: the context is a test double cast to the keyBuilder's parameter,
// whose type depends on the auth type the plugin was built with.
function managedKeyContext(
	// unknown: each test passes its plugin's own options object; the helper only forwards it.
	options: unknown,
	stored: Stored,
	hub: boolean = true,
): never {
	return {
		authType: 'managed',
		tenantId: 'default',
		options,
		...(hub && {
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'ck_test',
				signingSecret: 'mock-signing-secret',
			},
		}),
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
		},
	} as never;
}

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);

/** Records each request's URL and headers and answers with `body`. */
function recordFetch(
	// `unknown` because each test answers its own JSON body.
	body: unknown = {},
): { url: string; headers: Record<string, string> }[] {
	const calls: { url: string; headers: Record<string, string> }[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({ url: String(input), headers });
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
	return calls;
}

describe('Bitly managed OAuth', () => {
	afterEach(() => jest.restoreAllMocks());

	it('declares managed with the same account fields as oauth_2', () => {
		expect(bitlyAuthConfig.managed).toEqual(bitlyAuthConfig.oauth_2);
	});

	it('keeps api_key as the default auth type', () => {
		expect(bitly().options?.authType).toBe('api_key');
	});

	it('never sends options.key when core leaves ctx.authType unset', async () => {
		const plugin = bitly({ authType: 'managed', key: 'leftover-key' });
		// unknown: the test double's fields are cleared one by one below, so it is read as a plain record.
		const ctx = managedKeyContext(plugin.options, {
			access: 'managed-access-token',
			refresh: null,
			expiresAt: null,
		}) as unknown as Record<string, unknown>;
		ctx.authType = undefined;
		await expect(
			Promise.resolve(plugin.keyBuilder?.(ctx as never, 'endpoint')),
		).resolves.toBe('managed-access-token');
		// Without account storage too: a typed missing-auth error, never options.key.
		ctx.keys = undefined;
		await expect(
			Promise.resolve(plugin.keyBuilder?.(ctx as never, 'endpoint')),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('uses the stored managed token, never options.key', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = bitly({ authType: 'managed', key: 'leftover-key' });
		const ctx = managedKeyContext(plugin.options, {
			access: 'managed-access-token',
			refresh: null,
			expiresAt: null,
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'managed-access-token',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('keeps using a token with no expiry and no refresh token', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = bitly({ authType: 'managed' });
		const ctx = managedKeyContext(plugin.options, {
			access: 'never-expiring-token',
			refresh: null,
			expiresAt: null,
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'never-expiring-token',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('asks for Hub config when a managed connection has none', async () => {
		const plugin = bitly({ authType: 'managed' });
		const ctx = managedKeyContext(
			plugin.options,
			{ access: 'managed-access-token', refresh: null, expiresAt: inAnHour() },
			false,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:bitly:managed]',
		);
	});

	it('sends a managed token as a bearer token', async () => {
		const calls = recordFetch({});
		await makeBitlyRequest(
			{ key: 'managed-access-token', options: {} },
			{ method: 'GET', path: '/v4/user' },
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.headers.authorization).toBe('Bearer managed-access-token');
	});
});
