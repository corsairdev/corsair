import { supabase } from './index';

// Lives outside api.test.ts, which CI skips (it holds the live API tests).
describe('Supabase keyBuilder', () => {
	it('sends the Hub-managed token when connected through Corsair', async () => {
		const plugin = supabase({ authType: 'managed' });
		const keys = {
			get_access_token: async () => 'managed-token',
			get_expires_at: async () => String(Math.floor(Date.now() / 1000) + 3600),
			get_refresh_token: async () => 'managed-refresh',
		};
		type Ctx = Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
		const ctx = {
			authType: 'managed',
			options: plugin.options,
			tenantId: 'tenant-1',
			keys,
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
});
