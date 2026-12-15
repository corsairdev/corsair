import { xero, xeroAuthConfig } from './index';

type Stored = {
	access: string | null;
	refresh: string | null;
	expiresAt: string | null;
};

// `never`: the context is a test double cast to the keyBuilder's parameter,
// whose type depends on the auth type the plugin was built with.
function managedKeyContext(
	options: unknown,
	stored: Stored,
	hub: boolean = true,
): never {
	return {
		authType: 'managed',
		tenantId: 'tenant-1',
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

describe('Xero managed OAuth', () => {
	afterEach(() => jest.restoreAllMocks());

	it('declares managed with the same account fields as oauth_2', () => {
		expect(xeroAuthConfig.managed).toEqual(xeroAuthConfig.oauth_2);
	});
	it('uses the stored managed token while it is valid', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = xero({ authType: 'managed' });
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

	it('does not let a key in options stand in for the managed token', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = xero({ authType: 'managed', key: 'stale-api-key' });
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

	it('renews an expired token through Hub under the xero plugin id', async () => {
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
		const plugin = xero({ authType: 'managed' });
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
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0] ?? [];
		expect(url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init?.body))).toEqual({
			plugin: 'xero',
			tenantId: 'tenant-1',
			refresh_token: 'managed-refresh-token',
		});
		expect(stored.access).toBe('fresh-access-token');
		expect(stored.refresh).toBe('fresh-refresh-token');
	});

	it('asks for Hub config when a managed connection has none', async () => {
		const plugin = xero({ authType: 'managed' });
		const ctx = managedKeyContext(
			plugin.options,
			{ access: 'managed-access-token', refresh: null, expiresAt: inAnHour() },
			false,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:xero:managed]',
		);
	});
});

describe('xero options.key without an auth type in the context', () => {
	it('falls back to the configured auth type, so a stale key is not sent', async () => {
		const plugin = xero({ authType: 'managed', key: 'stale-api-key' });
		// Core leaves authType off the context when no database is configured.
		// never: a partial context cast to the keyBuilder's parameter type.
		const ctx = { options: plugin.options, tenantId: 'default' } as never;
		const result = await Promise.resolve(
			plugin.keyBuilder?.(ctx, 'endpoint'),
			// unknown: a rejected promise's reason has no static type.
		).catch((e: unknown) => e);
		expect(result).not.toBe('stale-api-key');
	});
});

describe('xero options.key under oauth_2', () => {
	it('uses a key supplied in options as the token (oauth_2 is the default)', async () => {
		const plugin = xero({ key: 'supplied-token' });
		// never: the keyBuilder returns before reading anything else on the context.
		const ctx = {
			authType: 'oauth_2',
			options: plugin.options,
			tenantId: 't',
		} as never;
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'supplied-token',
		);
	});
});
