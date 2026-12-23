import {
	createCorsair,
	createCorsair as createCredentialTestClient,
} from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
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
						expires_in: '900',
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

it('falls back to option credentials with a database and prefers stored credentials when present', async () => {
	const db = createTestDatabase();
	const optionKey = 'mock-option-credential';
	const storedKey = 'mock-stored-credential';
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ ItemResponse: [] }));
	try {
		await createIntegrationAndAccount(db.db, 'walmart');
		const c = createCredentialTestClient({
			plugins: [
				walmart({
					accessToken: optionKey,
					sandbox: true,
					channelType: 'mock-option-channel',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.walmart;
		await keys.issue_new_dek();
		expect(await keys.get_access_token()).toBeNull();
		await c.walmart.api.items.list({ limit: '1' });
		await keys.set_access_token(storedKey);

		await c.walmart.api.items.list({ limit: '1' });
		expect(fetchMock).toHaveBeenCalledTimes(2);
		for (const [i, key] of [optionKey, storedKey].entries()) {
			const [url, init] = fetchMock.mock.calls[i] ?? [];
			const headers = new Headers(init?.headers);
			expect(headers.get('WM_SEC.ACCESS_TOKEN')).toBe(key);
			expect(headers.get('WM_CONSUMER.CHANNEL.TYPE')).toBe(
				'mock-option-channel',
			);
			expect(new URL(String(url)).hostname).toBe('sandbox.walmartapis.com');
		}
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});

it('uses the option client ID with a stored secret until the client ID is stored', async () => {
	const db = createTestDatabase();
	const credentials: string[] = [];
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, init) => {
			if (String(url).endsWith('/token')) {
				const basic = new Headers(init?.headers).get('Authorization') ?? '';
				credentials.push(
					Buffer.from(basic.replace('Basic ', ''), 'base64').toString(),
				);
				return Response.json({
					access_token: 'mock-exchanged-token',
					expires_in: 300,
				});
			}
			return Response.json({ ItemResponse: [] });
		});
	try {
		await createIntegrationAndAccount(db.db, 'walmart');
		const c = createCredentialTestClient({
			plugins: [
				walmart({
					clientId: 'mock-option-app',
					clientSecret: 'mock-option-secret',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.walmart;
		await keys.issue_new_dek();
		await c.walmart.api.items.list({ limit: '1' });
		await keys.set_api_key('mock-stored-secret');
		await c.walmart.api.items.list({ limit: '1' });
		await keys.set_client_id('mock-stored-app');
		await c.walmart.api.items.list({ limit: '1' });
		expect(credentials).toEqual([
			'mock-option-app:mock-option-secret',
			'mock-option-app:mock-stored-secret',
			'mock-stored-app:mock-stored-secret',
		]);
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});
