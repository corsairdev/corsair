import { AuthMissingError } from 'corsair/core';
import {
	clearTwitchClientIdCache,
	makeTwitchRequest,
	TWITCH_VALIDATE_URL,
	TwitchTokenInvalidError,
	twitchClientIdForToken,
	validateRetryWaitMs,
} from './client';
import { twitch, twitchAuthConfig } from './index';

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

type Call = { url: string; headers: Record<string, string> };

function mockTwitch(validateStatus = 200): Call[] {
	const calls: Call[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		const url = String(input);
		calls.push({ url, headers });
		if (url === TWITCH_VALIDATE_URL) {
			return new Response(
				validateStatus === 200
					? JSON.stringify({
							client_id: 'corsair-client-id',
							login: 'streamer',
							user_id: '42',
							scopes: ['user:read:email'],
							expires_in: 3600,
						})
					: JSON.stringify({ status: 401, message: 'invalid access token' }),
				{
					status: validateStatus,
					headers: { 'content-type': 'application/json' },
				},
			);
		}
		return new Response(JSON.stringify({ data: [] }), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
	return calls;
}

describe('Twitch managed OAuth', () => {
	beforeEach(() => clearTwitchClientIdCache());
	afterEach(() => jest.restoreAllMocks());

	it('declares managed with the same account fields as oauth_2', () => {
		expect(twitchAuthConfig.managed).toEqual(twitchAuthConfig.oauth_2);
	});

	it('keeps API key as the default auth type', () => {
		expect(twitch().options?.authType).toBe('api_key');
	});

	it('returns the Hub-resolved token, never options.key', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = twitch({ authType: 'managed', key: 'leftover-key' });
		const ctx = managedKeyContext(plugin.options, {
			access: 'managed-access-token',
			refresh: 'managed-refresh-token',
			expiresAt: inAnHour(),
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'managed-access-token',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('renews an expired token through Hub under the twitch plugin id', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					access_token: 'fresh-access-token',
					refresh_token: 'fresh-refresh-token',
					expires_in: 3600,
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const plugin = twitch({ authType: 'managed' });
		const stored: Stored = {
			access: 'expired-access-token',
			refresh: 'managed-refresh-token',
			expiresAt: String(Math.floor(Date.now() / 1000) - 60),
		};
		await expect(
			plugin.keyBuilder?.(
				managedKeyContext(plugin.options, stored),
				'endpoint',
			),
		).resolves.toBe('fresh-access-token');
		const [url, init] = fetchSpy.mock.calls[0] ?? [];
		expect(url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init?.body))).toMatchObject({ plugin: 'twitch' });
	});

	it('asks for Hub config when a managed connection has none', async () => {
		const plugin = twitch({ authType: 'managed' });
		const ctx = managedKeyContext(
			plugin.options,
			{ access: 'managed-access-token', refresh: null, expiresAt: inAnHour() },
			false,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:twitch:managed]',
		);
	});

	it('sends the bearer token with the Client-Id Twitch reports for it', async () => {
		const calls = mockTwitch();
		await makeTwitchRequest(
			{
				key: 'managed-access-token',
				// A configured client ID is not the one that issued a managed token.
				options: { authType: 'managed', clientId: 'tenant-own-client' },
			},
			{ method: 'GET', path: '/helix/users' },
		);
		expect(calls).toHaveLength(2);
		expect(calls[0]?.url).toBe(TWITCH_VALIDATE_URL);
		expect(calls[0]?.headers.authorization).toBe('OAuth managed-access-token');
		expect(calls[1]?.url).toBe('https://api.twitch.tv/helix/users');
		expect(calls[1]?.headers.authorization).toBe('Bearer managed-access-token');
		expect(calls[1]?.headers['client-id']).toBe('corsair-client-id');
	});

	it('validates each token once', async () => {
		const calls = mockTwitch();
		await expect(twitchClientIdForToken('token-a')).resolves.toBe(
			'corsair-client-id',
		);
		await expect(twitchClientIdForToken('token-a')).resolves.toBe(
			'corsair-client-id',
		);
		await twitchClientIdForToken('token-b');
		expect(calls.map((call) => call.headers.authorization)).toEqual([
			'OAuth token-a',
			'OAuth token-b',
		]);
	});

	it('raises a 401 error when Twitch rejects the token, without the token in it', async () => {
		mockTwitch(401);
		const error = await twitchClientIdForToken('secret-token').catch(
			// unknown: a rejection can be any value until the assertions check it.
			(caught: unknown) => caught,
		);
		expect(error).toBeInstanceOf(TwitchTokenInvalidError);
		expect((error as TwitchTokenInvalidError).status).toBe(401);
		expect((error as Error).message).toMatch(/Reconnect the Twitch account/);
		expect((error as Error).message).not.toContain('secret-token');
	});

	it('tries validate again after a 503 or a 429 with Retry-After', async () => {
		const statuses = [503, 429, 200];
		const seen: number[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
			const status = statuses.shift() ?? 200;
			seen.push(status);
			return new Response(
				status === 200
					? JSON.stringify({ client_id: 'corsair-client-id' })
					: '{}',
				{
					status,
					headers: {
						'content-type': 'application/json',
						...(status === 429 ? { 'retry-after': '0' } : {}),
					},
				},
			);
		});
		await expect(twitchClientIdForToken('token-retry')).resolves.toBe(
			'corsair-client-id',
		);
		expect(seen).toEqual([503, 429, 200]);
	});

	it('runs the managed branch from the configured auth type when core leaves ctx.authType unset', async () => {
		const plugin = twitch({ authType: 'managed', key: 'leftover-key' });
		// unknown: the test double's fields are cleared one by one below, so it is read as a plain record.
		const ctx = managedKeyContext(plugin.options, {
			access: 'managed-access-token',
			refresh: 'managed-refresh-token',
			expiresAt: inAnHour(),
		}) as Record<string, unknown>;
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

	it('shares one token check between calls made at the same time', async () => {
		const calls = mockTwitch();
		await Promise.all([
			twitchClientIdForToken('token-burst'),
			twitchClientIdForToken('token-burst'),
			twitchClientIdForToken('token-burst'),
		]);
		expect(
			calls.filter((call) => call.url === TWITCH_VALIDATE_URL),
		).toHaveLength(1);
	});

	it('forgets a failed check, so the next call asks Twitch again', async () => {
		mockTwitch(401);
		await expect(twitchClientIdForToken('token-flaky')).rejects.toBeInstanceOf(
			TwitchTokenInvalidError,
		);
		jest.restoreAllMocks();
		mockTwitch();
		await expect(twitchClientIdForToken('token-flaky')).resolves.toBe(
			'corsair-client-id',
		);
	});

	it('reads Retry-After as seconds or an HTTP date, capped at 10 s', () => {
		const now = Date.parse('2026-12-15T12:00:00Z');
		expect(validateRetryWaitMs('3', 0, now)).toBe(3000);
		expect(validateRetryWaitMs('Tue, 15 Dec 2026 12:00:05 GMT', 0, now)).toBe(
			5000,
		);
		expect(validateRetryWaitMs('Tue, 15 Dec 2026 12:05:00 GMT', 0, now)).toBe(
			10_000,
		);
		expect(validateRetryWaitMs('Tue, 15 Dec 2026 11:59:00 GMT', 0, now)).toBe(
			0,
		);
		expect(validateRetryWaitMs(null, 1, now)).toBe(2000);
	});

	it('renews a rejected managed token before a write is sent', async () => {
		const calls: { url: string; headers: Record<string, string> }[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			const headers: Record<string, string> = {};
			new Headers(init?.headers).forEach((value, key) => {
				headers[key] = value;
			});
			const url = String(input);
			calls.push({ url, headers });
			if (url === TWITCH_VALIDATE_URL) {
				const fresh = headers.authorization === 'OAuth fresh-token';
				return new Response(
					JSON.stringify(fresh ? { client_id: 'corsair-client-id' } : {}),
					{
						status: fresh ? 200 : 401,
						headers: { 'content-type': 'application/json' },
					},
				);
			}
			return new Response(null, { status: 204 });
		});
		const refresh = jest.fn(async () => 'fresh-token');
		await makeTwitchRequest(
			{
				key: 'stale-token',
				options: { authType: 'managed' },
				_refreshAuth: refresh,
			},
			{ method: 'PATCH', path: '/helix/channels', body: { title: 'x' } },
		);
		expect(refresh).toHaveBeenCalledTimes(1);
		const helix = calls.filter((call) => call.url !== TWITCH_VALIDATE_URL);
		expect(helix).toHaveLength(1);
		expect(helix[0]?.headers.authorization).toBe('Bearer fresh-token');
		expect(helix[0]?.headers['client-id']).toBe('corsair-client-id');
	});

	it('still uses the configured client ID for oauth_2', async () => {
		const calls = mockTwitch();
		await makeTwitchRequest(
			{
				key: 'own-app-token',
				options: { authType: 'oauth_2', clientId: 'tenant-own-client' },
			},
			{ method: 'GET', path: '/helix/users' },
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.headers['client-id']).toBe('tenant-own-client');
	});
});
