import { createCorsair } from 'corsair/core';
import { walmart } from './index';

describe('Walmart Marketplace authentication', () => {
	afterEach(() => jest.restoreAllMocks());

	it('exchanges sandbox client credentials once for concurrent operations and generates distinct call IDs', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				if (String(url) === 'https://sandbox.walmartapis.com/v3/token') {
					return Response.json({
						access_token: 'mock-sandbox-access-token',
						expires_in: 900,
					});
				}
				return Response.json({});
			});
		const c = createCorsair({
			plugins: [
				walmart({
					clientId: 'mock-sandbox-client',
					clientSecret: 'mock-client-secret',
					sandbox: true,
					channelType: 'mock-channel',
				}),
			],
		});
		await Promise.all([
			c.walmart.api.items.list({ limit: '1' }),
			c.walmart.api.inventory.get({ sku: 'MUG-BLUE' }),
		]);
		expect(fetchMock).toHaveBeenCalledTimes(3);
		const [url, tokenRequest] = fetchMock.mock.calls[0] ?? [];
		const tokenHeaders = new Headers(tokenRequest?.headers);
		expect(String(url)).toBe('https://sandbox.walmartapis.com/v3/token');
		expect(tokenHeaders.get('Authorization')).toBe(
			'Basic ' +
				Buffer.from('mock-sandbox-client:mock-client-secret').toString(
					'base64',
				),
		);
		expect(String(tokenRequest?.body)).toBe('grant_type=client_credentials');
		const ids = new Set([tokenHeaders.get('WM_QOS.CORRELATION_ID')]);
		for (const [location, init] of fetchMock.mock.calls.slice(1)) {
			const headers = new Headers(init?.headers);
			expect(new URL(String(location)).host).toBe('sandbox.walmartapis.com');
			expect(headers.get('WM_SEC.ACCESS_TOKEN')).toBe(
				'mock-sandbox-access-token',
			);
			expect(headers.get('WM_SVC.NAME')).toBe('Walmart Marketplace');
			expect(headers.get('WM_SANDBOX')).toBe('v2');
			expect(headers.get('WM_CONSUMER.CHANNEL.TYPE')).toBe('mock-channel');
			expect(headers.has('Authorization')).toBe(false);
			ids.add(headers.get('WM_QOS.CORRELATION_ID'));
		}
		expect(ids.has(null)).toBe(false);
		expect(ids.size).toBe(3);
	});
});
