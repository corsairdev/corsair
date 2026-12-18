import type { FitbitPluginOptions } from './index';
import { fitbit } from './index';

// Lives outside api.test.ts, which CI skips (it holds the live API tests).
describe('Fitbit keyBuilder', () => {
	const keys = {
		get_access_token: async () => 'managed-token',
		get_expires_at: async () => String(Math.floor(Date.now() / 1000) + 3600),
		get_refresh_token: async () => 'managed-refresh',
	};

	// never: the keyBuilder context is a union over auth types, and this builds
	// only the managed member.
	function managedContext(
		options: FitbitPluginOptions | undefined,
		withHub: boolean,
	): never {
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
		const plugin = fitbit();
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(Object.keys(plugin.authConfig ?? {})).toEqual([
			'oauth_2',
			'managed',
		]);
	});

	it('sends the Hub-managed token when connected through Corsair', async () => {
		const plugin = fitbit({ authType: 'managed' });

		await expect(
			plugin.keyBuilder?.(managedContext(plugin.options, true), 'endpoint'),
		).resolves.toBe('managed-token');
	});

	it('names the plugin when managed auth has no Hub config', async () => {
		const plugin = fitbit({ authType: 'managed' });

		await expect(
			plugin.keyBuilder?.(managedContext(plugin.options, false), 'endpoint'),
		).rejects.toThrow('[auth-missing:fitbit:managed]');
	});

	it.each(['managed', 'oauth_2'] as const)(
		"reads the named account's token, not the default key (%s)",
		async (authType) => {
			const plugin = fitbit({ authType, key: 'default-key' });
			// never: the keyBuilder context is a union over auth types, and this
			// builds one member at a time.
			const context = (hasExplicitAccount: boolean) =>
				({
					authType,
					options: plugin.options,
					tenantId: 'default',
					hasExplicitAccount,
					keys: {
						...keys,
						get_integration_credentials: async () => ({
							client_id: 'client',
							client_secret: 'secret',
						}),
					},
					hub: {
						apiUrl: 'https://hub.test',
						projectApiKey: 'ck_prod_test',
						signingSecret: 'sec',
					},
				}) as never;

			await expect(
				plugin.keyBuilder?.(context(false), 'endpoint'),
			).resolves.toBe('default-key');
			await expect(
				plugin.keyBuilder?.(context(true), 'endpoint'),
			).resolves.toBe('managed-token');
		},
	);
});
