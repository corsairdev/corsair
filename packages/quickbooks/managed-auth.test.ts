import { quickbooks } from './index';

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

describe('QuickBooks managed OAuth', () => {
	afterEach(() => jest.restoreAllMocks());

	it('declares managed with the same account fields as oauth_2', () => {
		const plugin = quickbooks();
		expect(plugin.authConfig?.managed).toEqual(plugin.authConfig?.oauth_2);
		expect(plugin.authConfig?.managed).toEqual({ account: [] });
	});
	it('uses the stored managed token while it is valid', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = quickbooks({ authType: 'managed' });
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

	it('renews an expired token through Hub under the quickbooks plugin id', async () => {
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
		const plugin = quickbooks({ authType: 'managed' });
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
			plugin: 'quickbooks',
			tenantId: 'tenant-1',
			refresh_token: 'managed-refresh-token',
		});
		expect(stored.access).toBe('fresh-access-token');
		expect(stored.refresh).toBe('fresh-refresh-token');
	});

	it('asks for Hub config when a managed connection has none', async () => {
		const plugin = quickbooks({ authType: 'managed' });
		const ctx = managedKeyContext(
			plugin.options,
			{ access: 'managed-access-token', refresh: null, expiresAt: inAnHour() },
			false,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:quickbooks:managed]',
		);
	});
});
