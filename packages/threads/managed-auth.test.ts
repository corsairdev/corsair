import { createCorsair } from 'corsair/core';
import { threads, threadsAuthConfig } from './index';

type Stored = {
	access: string | null;
	refresh: string | null;
	expiresAt: string | null;
};

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_test',
	signingSecret: 'mock-signing-secret',
};

function managedKeys(stored: Stored) {
	return {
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
		set_scope: async () => undefined,
		get_webhook_signature: async () => null,
	};
}

// `never`: the context is a test double cast to the keyBuilder's parameter,
// whose type depends on the auth type the plugin was built with.
function managedKeyContext(
	// `unknown`: the plugin's options type depends on the auth type it was built
	// with, and this helper only passes the value through.
	options: unknown,
	stored: Stored,
	withHub = true,
): never {
	return {
		authType: 'managed',
		tenantId: 'tenant-1',
		options,
		...(withHub && { hub }),
		keys: managedKeys(stored),
	} as never;
}

const inSeconds = (seconds: number) =>
	String(Math.floor(Date.now() / 1000) + seconds);

// `unknown`: any JSON-serialisable reply body.
function json(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

const isThreadsHost = (input: Parameters<typeof fetch>[0]) =>
	new URL(String(input)).host === 'graph.threads.com';

describe('Threads managed OAuth', () => {
	afterEach(() => jest.restoreAllMocks());

	it('declares managed with no extra account fields and keeps oauth_2 the default', () => {
		expect(threadsAuthConfig.managed).toEqual({});
		expect(threads().options?.authType).toBe('oauth_2');
		expect(threads({ authType: 'managed' }).options?.authType).toBe('managed');
	});

	it('uses the stored token while it is valid, without calling Threads or Hub', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = threads({ authType: 'managed' });
		const ctx = managedKeyContext(plugin.options, {
			access: 'THQVJlonglived',
			refresh: 'THQVJlonglived',
			expiresAt: inSeconds(2 * 24 * 3600),
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'THQVJlonglived',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('renews a due token through Hub, never with its own exchange or refresh', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			json({
				access_token: 'THQVJrenewed',
				refresh_token: 'THQVJrenewed',
				expires_in: 2 * 24 * 3600,
			}),
		);
		const plugin = threads({ authType: 'managed' });
		const stored: Stored = {
			access: 'THQVJlonglived',
			refresh: 'THQVJlonglived',
			expiresAt: inSeconds(60),
		};
		await expect(
			plugin.keyBuilder?.(
				managedKeyContext(plugin.options, stored),
				'endpoint',
			),
		).resolves.toBe('THQVJrenewed');

		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0] ?? [];
		expect(url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init?.body))).toEqual({
			plugin: 'threads',
			tenantId: 'tenant-1',
			refresh_token: 'THQVJlonglived',
		});
		expect(stored.access).toBe('THQVJrenewed');
		expect(stored.refresh).toBe('THQVJrenewed');
		expect(fetchSpy.mock.calls.some(([input]) => isThreadsHost(input))).toBe(
			false,
		);
	});

	// Hub reports a two-day lifetime (oauth.json renewAfterSeconds) for a token
	// Threads keeps for 60 days. A caller that reads once a day finds the stored
	// expiry already past and renews through Hub, which extends the still-valid
	// 60-day token with th_refresh_token.
	it('renews through Hub when a read comes long after the reported lifetime', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			json({
				access_token: 'THQVJextended',
				refresh_token: 'THQVJextended',
				expires_in: 2 * 24 * 3600,
			}),
		);
		const plugin = threads({ authType: 'managed' });
		const stored: Stored = {
			access: 'THQVJlonglived',
			refresh: 'THQVJlonglived',
			expiresAt: inSeconds(-23 * 3600),
		};
		await expect(
			plugin.keyBuilder?.(
				managedKeyContext(plugin.options, stored),
				'endpoint',
			),
		).resolves.toBe('THQVJextended');
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		expect(String(fetchSpy.mock.calls[0]?.[0])).toBe(
			'https://hub.test/oauth/refresh',
		);
		expect(stored.access).toBe('THQVJextended');
	});

	it('asks for a reconnect when the token ran out and Hub handed no refresh token', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = threads({ authType: 'managed' });
		await expect(
			plugin.keyBuilder?.(
				managedKeyContext(plugin.options, {
					access: 'THQVJexpired',
					refresh: null,
					expiresAt: inSeconds(-60),
				}),
				'endpoint',
			),
		).rejects.toMatchObject({ name: 'AuthMissingError', authType: 'managed' });
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('does not let a key in options stand in for the managed token', async () => {
		const plugin = threads({ authType: 'managed', key: 'stale-key' });
		await expect(
			plugin.keyBuilder?.(
				managedKeyContext(plugin.options, {
					access: 'THQVJlonglived',
					refresh: 'THQVJlonglived',
					expiresAt: inSeconds(2 * 24 * 3600),
				}),
				'endpoint',
			),
		).resolves.toBe('THQVJlonglived');

		// Core leaves authType off the context when no database is configured.
		const ctx = { options: plugin.options, tenantId: 'default' } as never;
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType: 'managed',
		});
	});

	it('asks for Hub config when a managed connection has none', async () => {
		const plugin = threads({ authType: 'managed' });
		const ctx = managedKeyContext(
			plugin.options,
			{
				access: 'THQVJlonglived',
				refresh: 'THQVJlonglived',
				expiresAt: inSeconds(3600),
			},
			false,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:threads:managed]',
		);
	});

	it('renews through Hub and reads again when Threads rejects the token', async () => {
		const stored: Stored = {
			access: 'THQVJlonglived',
			refresh: 'THQVJlonglived',
			expiresAt: inSeconds(2 * 24 * 3600),
		};
		const plugin = threads({ authType: 'managed' });
		const api = createCorsair({
			plugins: [
				{
					...plugin,
					// The real managed key path, on an in-memory account.
					// `unknown` values: core builds this context; the wrapper only adds
					// the managed fields and hands it on.
					keyBuilder: async (ctx: Record<string, unknown>, source) => {
						Object.assign(ctx, {
							authType: 'managed',
							tenantId: 'tenant-1',
							hub,
							keys: managedKeys(stored),
						});
						return plugin.keyBuilder?.(ctx as never, source) ?? '';
					},
				} as typeof plugin,
			],
		}).threads.api;

		const sent: string[] = [];
		// `unknown`: parsed JSON request bodies, compared with toEqual.
		const hubBodies: unknown[] = [];
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(
				async (input: Parameters<typeof fetch>[0], init?: RequestInit) => {
					const url = new URL(String(input));
					if (url.host === 'hub.test') {
						hubBodies.push(JSON.parse(String(init?.body)));
						return json({
							access_token: 'THQVJrenewed',
							refresh_token: 'THQVJrenewed',
							expires_in: 2 * 24 * 3600,
						});
					}
					if (url.pathname.endsWith('access_token')) {
						throw new Error(`the plugin called ${url.pathname} itself`);
					}
					sent.push(new Headers(init?.headers).get('authorization') ?? '');
					if (sent.length === 1) {
						return json(
							{
								error: {
									message:
										'Error validating access token: Session has expired.',
									type: 'OAuthException',
									code: 190,
								},
							},
							400,
						);
					}
					return json({ data: [], paging: { cursors: {} } });
				},
			);

		await expect(
			api.users.listThreads({ threads_user_id: 'me', limit: 1 }),
		).resolves.toMatchObject({ data: [] });
		expect(sent).toEqual(['Bearer THQVJlonglived', 'Bearer THQVJrenewed']);
		expect(hubBodies).toEqual([
			{
				plugin: 'threads',
				tenantId: 'tenant-1',
				refresh_token: 'THQVJlonglived',
			},
		]);
		expect(stored.access).toBe('THQVJrenewed');
	});
});

describe('Threads with your own app connected through Hub', () => {
	afterEach(() => jest.restoreAllMocks());

	// Hub keeps the app secret: the runtime's integration credentials have none.
	function ownAppContext(stored: Stored, clientSecret: string | null): never {
		return {
			authType: 'oauth_2',
			tenantId: 'tenant-1',
			hub,
			keys: {
				...managedKeys(stored),
				get_token_fingerprint: async () => null,
				set_token_fingerprint: async () => undefined,
				get_integration_credentials: async () => ({
					client_id: '1179520327795934',
					client_secret: clientSecret,
					redirect_url: null,
				}),
			},
		} as never;
	}

	it('uses the stored token while it is valid', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = threads();
		await expect(
			plugin.keyBuilder?.(
				ownAppContext(
					{
						access: 'THQVJlong',
						refresh: 'THQVJlong',
						expiresAt: inSeconds(2 * 24 * 3600),
					},
					null,
				),
				'endpoint',
			),
		).resolves.toBe('THQVJlong');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('extends a due token through Hub, not with its own th_refresh_token', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			json({
				access_token: 'THQVJrenewed',
				refresh_token: 'THQVJrenewed',
				expires_in: 2 * 24 * 3600,
			}),
		);
		const plugin = threads();
		const stored: Stored = {
			access: 'THQVJlong',
			refresh: 'THQVJlong',
			expiresAt: inSeconds(60),
		};
		await expect(
			plugin.keyBuilder?.(ownAppContext(stored, null), 'endpoint'),
		).resolves.toBe('THQVJrenewed');

		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0] ?? [];
		expect(url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init?.body))).toMatchObject({
			plugin: 'threads',
			tenantId: 'tenant-1',
			refresh_token: 'THQVJlong',
		});
		expect(stored.access).toBe('THQVJrenewed');
		expect(stored.refresh).toBe('THQVJrenewed');
	});

	it('still swaps the token itself when it holds the app secret', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				json({ access_token: 'THQVJlong', expires_in: 5183944 }),
			);
		const plugin = threads();
		await expect(
			plugin.keyBuilder?.(
				ownAppContext(
					{ access: 'THQVJshort', refresh: null, expiresAt: null },
					'threads-secret',
				),
				'endpoint',
			),
		).resolves.toBe('THQVJlong');
		const [url] = fetchSpy.mock.calls[0] ?? [];
		const sent = new URL(String(url));
		expect(sent.host).toBe('graph.threads.com');
		expect(sent.searchParams.get('grant_type')).toBe('th_exchange_token');
	});
});
