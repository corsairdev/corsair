import { airtable } from './index';

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);

describe('airtable keyBuilder', () => {
	it('returns the Hub-managed token for a connection through Corsair', async () => {
		const plugin = airtable({ authType: 'managed' });
		type Ctx = Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
		const ctx = {
			authType: 'managed',
			options: plugin.options,
			tenantId: 'tenant-1',
			keys: {
				get_access_token: async () => 'managed-token',
				get_expires_at: async () => inAnHour(),
				get_refresh_token: async () => 'managed-refresh',
			},
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'ck_prod_test',
				signingSecret: 'sec',
			},
		} as unknown as Ctx;

		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'managed-token',
		);
	});

	it('returns a stored OAuth token that is still valid', async () => {
		const plugin = airtable({ authType: 'oauth_2' });
		type Ctx = Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
		const ctx = {
			authType: 'oauth_2',
			options: plugin.options,
			tenantId: 'tenant-1',
			keys: {
				get_integration_credentials: async () => ({
					client_id: 'client',
					client_secret: 'secret',
					redirect_url: null,
				}),
				get_access_token: async () => 'oauth-token',
				get_expires_at: async () => inAnHour(),
				get_refresh_token: async () => 'oauth-refresh',
			},
		} as unknown as Ctx;

		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'oauth-token',
		);
	});
});
