import { resolveZohoBugTrackerRegion } from './client';

describe('Zoho data-center routing', () => {
	it('uses the account API domain over the default tenant region', async () => {
		await expect(
			resolveZohoBugTrackerRegion({
				options: { region: 'in' },
				tenantId: 'default',
				keys: { get_api_domain: async () => 'https://api.zoho.eu' },
			}),
		).resolves.toBe('eu');
	});

	it('uses the account region for another tenant', async () => {
		await expect(
			resolveZohoBugTrackerRegion({
				options: { region: 'in' },
				tenantId: 'zylker-eu',
				keys: { get_api_domain: async () => 'https://www.zohoapis.eu' },
			}),
		).resolves.toBe('eu');
	});

	it('ignores an unrecognized account domain and the default tenant region option', async () => {
		await expect(
			resolveZohoBugTrackerRegion({
				options: { region: 'in' },
				tenantId: 'zylker-us',
				keys: { get_api_domain: async () => 'https://api.zoho.eu.zylker.com' },
			}),
		).resolves.toBeUndefined();
	});
});
