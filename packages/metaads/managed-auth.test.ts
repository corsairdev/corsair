import { metaAdsAuthConfig, metaads } from './index';

type Stored = {
	access: string | null;
	refresh: string | null;
	expiresAt: string | null;
};

// `never`: the context is a test double cast to the keyBuilder's parameter,
// whose type depends on the auth type the plugin was built with.
function keyContext(
	authType: 'oauth_2' | 'managed',
	// `unknown`: the plugin's options type depends on the auth type it was built
	// with, and this helper only passes the value through.
	options: unknown,
	stored: Stored,
	withHub = true,
): never {
	return {
		authType,
		tenantId: 'tenant-1',
		options,
		...(withHub && {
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

const inSeconds = (seconds: number) =>
	String(Math.floor(Date.now() / 1000) + seconds);

describe('Meta Ads sign-in', () => {
	afterEach(() => jest.restoreAllMocks());

	it('keeps oauth_2 the default and its Facebook Login config', () => {
		const plugin = metaads();
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.oauthConfig).toEqual({
			providerName: 'Meta Ads',
			authUrl: 'https://www.facebook.com/v27.0/dialog/oauth',
			tokenUrl: 'https://graph.facebook.com/v27.0/oauth/access_token',
			scopes: ['ads_read', 'ads_management'],
		});
	});

	it('declares managed with the same account fields as oauth_2', () => {
		expect(Object.keys(metaAdsAuthConfig)).toEqual(['oauth_2', 'managed']);
		expect(metaAdsAuthConfig.managed).toEqual(metaAdsAuthConfig.oauth_2);
	});

	it('still returns the stored oauth_2 token and a key passed in options', async () => {
		const plugin = metaads();
		const stored = { access: 'EAAB-user', refresh: null, expiresAt: null };
		await expect(
			plugin.keyBuilder?.(
				keyContext('oauth_2', plugin.options, stored),
				'endpoint',
			),
		).resolves.toBe('EAAB-user');

		const withKey = metaads({ key: 'EAAB-supplied' });
		await expect(
			withKey.keyBuilder?.(
				keyContext('oauth_2', withKey.options, stored),
				'endpoint',
			),
		).resolves.toBe('EAAB-supplied');
	});

	it('uses the Hub-managed token while it is valid, without calling anyone', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = metaads({ authType: 'managed' });
		const ctx = keyContext('managed', plugin.options, {
			access: 'EAAB-longlived',
			refresh: null,
			expiresAt: inSeconds(59 * 24 * 3600),
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'EAAB-longlived',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('asks for a reconnect once the 60-day token runs out (Meta issues no refresh token)', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = metaads({ authType: 'managed' });
		const ctx = keyContext('managed', plugin.options, {
			access: 'EAAB-expired',
			refresh: null,
			expiresAt: inSeconds(-60),
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType: 'managed',
		});
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('does not let a key in options stand in for the managed token', async () => {
		const plugin = metaads({ authType: 'managed', key: 'stale-key' });
		await expect(
			plugin.keyBuilder?.(
				keyContext('managed', plugin.options, {
					access: 'EAAB-longlived',
					refresh: null,
					expiresAt: inSeconds(3600),
				}),
				'endpoint',
			),
		).resolves.toBe('EAAB-longlived');

		// Core leaves authType off the context when no database is configured.
		const ctx = { options: plugin.options, tenantId: 'default' } as never;
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType: 'managed',
		});
	});

	it('asks for Hub config when a managed connection has none', async () => {
		const plugin = metaads({ authType: 'managed' });
		const ctx = keyContext(
			'managed',
			plugin.options,
			{ access: 'EAAB-longlived', refresh: null, expiresAt: inSeconds(3600) },
			false,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:metaads:managed]',
		);
	});
});
