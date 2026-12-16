import {
	resolveZohoAnalyticsRegion,
	zohoanalyticsApiBase,
	zohoanalyticsOAuthTokenUrl,
} from './auth';

describe('Zoho data-center routing', () => {
	it('uses the account API domain over the default tenant region', async () => {
		await expect(
			resolveZohoAnalyticsRegion({
				options: { region: 'in' },
				tenantId: 'default',
				keys: { get_api_domain: async () => 'https://api.zoho.eu' },
			}),
		).resolves.toBe('eu');
	});

	it('uses the account region for another tenant', async () => {
		await expect(
			resolveZohoAnalyticsRegion({
				options: { region: 'in' },
				tenantId: 'zylker-eu',
				keys: { get_api_domain: async () => 'https://www.zohoapis.eu' },
			}),
		).resolves.toBe('eu');
	});

	it('ignores an unrecognized account domain and the default tenant region option', async () => {
		await expect(
			resolveZohoAnalyticsRegion({
				options: { region: 'in' },
				tenantId: 'zylker-us',
				keys: { get_api_domain: async () => 'https://api.zoho.eu.zylker.com' },
			}),
		).resolves.toBeUndefined();
	});
});

// Every data center Hub's one-click sign-in accepts (its regionalTokenHost list).
describe('one-click accounts in each Zoho data center', () => {
	it.each([
		['us', 'com'],
		['eu', 'eu'],
		['in', 'in'],
		['au', 'com.au'],
		['jp', 'jp'],
		['ca', 'ca'],
		['sa', 'sa'],
		['uk', 'uk'],
		['ae', 'ae'],
		['sg', 'sg'],
	] as const)('sends a %s account to its own hosts', async (region, tld) => {
		const resolved = await resolveZohoAnalyticsRegion({
			tenantId: 'tenant-1',
			options: {},
			keys: { get_api_domain: async () => `https://www.zohoapis.${tld}` },
		});
		expect(resolved).toBe(region);
		expect(zohoanalyticsApiBase(resolved)).toBe(
			region === 'ca'
				? 'https://analyticsapi.zohocloud.ca'
				: `https://analyticsapi.zoho.${tld}`,
		);
		expect(zohoanalyticsOAuthTokenUrl(resolved)).toBe(
			region === 'ca'
				? 'https://accounts.zohocloud.ca/oauth/v2/token'
				: `https://accounts.zoho.${tld}/oauth/v2/token`,
		);
	});
});
