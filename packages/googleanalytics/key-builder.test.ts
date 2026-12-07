import { googleanalytics } from './index';

// Lives outside api.test.ts, which CI skips (it holds the live API tests).
describe('Google Analytics keyBuilder', () => {
	const keys = {
		get_access_token: async () => 'managed-token',
		get_expires_at: async () => String(Math.floor(Date.now() / 1000) + 3600),
		get_refresh_token: async () => 'managed-refresh',
	};

	// never: the keyBuilder context is a union over auth types, and this builds
	// only the managed member.
	function managedContext(options: unknown, withHub: boolean): never {
		return {
			authType: 'managed',
			options,
			tenantId: 'tenant-1',
			keys,
			hub: withHub
				? {
						apiUrl: 'https://hub.test',
						projectApiKey: 'ck_prod_test',
						signingSecret: 'sec',
					}
				: undefined,
		} as never;
	}

	it('keeps oauth_2 as the default and adds managed', () => {
		const plugin = googleanalytics();
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(Object.keys(plugin.authConfig ?? {})).toEqual([
			'oauth_2',
			'managed',
		]);
	});

	it('sends the Hub-managed token when connected through Corsair', async () => {
		const plugin = googleanalytics({ authType: 'managed' });

		await expect(
			plugin.keyBuilder?.(managedContext(plugin.options, true), 'endpoint'),
		).resolves.toBe('managed-token');
	});

	it('names the plugin when managed auth has no Hub config', async () => {
		const plugin = googleanalytics({ authType: 'managed' });

		await expect(
			plugin.keyBuilder?.(managedContext(plugin.options, false), 'endpoint'),
		).rejects.toThrow('[auth-missing:googleanalytics:managed]');
	});

	it('requests the minimum Google scopes', () => {
		expect(googleanalytics().oauthConfig?.scopes).toEqual([
			'https://www.googleapis.com/auth/analytics.readonly',
			'https://www.googleapis.com/auth/analytics.edit',
		]);
	});
});
