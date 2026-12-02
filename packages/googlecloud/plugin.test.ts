import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { clearGoogleCloudTokenCache } from './client';
import { googlecloud } from './index';

afterEach(() => {
	jest.restoreAllMocks();
	clearGoogleCloudTokenCache();
});

describe('googlecloud plugin', () => {
	it('declares OAuth and service-account auth and every operation', () => {
		const plugin = googlecloud();
		expect(plugin.id).toBe('googlecloud');
		expect(plugin.authConfig).toEqual({ oauth_2: {}, api_key: {} });
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.oauthConfig?.scopes).toEqual([
			'https://www.googleapis.com/auth/cloud-platform',
		]);
		expect(Object.keys(plugin.endpointMeta as object)).toHaveLength(1058);
		expect(plugin.webhooks).toEqual({});
	});

	it('calls through createCorsair with an access token from options', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ results: [] }), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			}),
		);
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'googlecloud', 'default');
		const corsair = createCorsair({
			plugins: [googlecloud({ key: 'ya29.opt' })],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.googlecloud.api.resourceManager.projects.search({
			pageSize: 5,
		});
		const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(
			'https://cloudresourcemanager.googleapis.com/v3/projects:search?pageSize=5',
		);
		expect(new Headers(init.headers).get('authorization')).toBe(
			'Bearer ya29.opt',
		);
		await testDb.cleanup?.();
	});

	it('asks to connect when no service-account key is stored', async () => {
		const ctx = {
			keys: { get_api_key: async () => null },
			authType: 'api_key',
			options: {},
		} as never;
		await expect(
			googlecloud({ authType: 'api_key' }).keyBuilder?.(ctx, 'endpoint'),
		).rejects.toMatchObject({
			name: 'AuthMissingError',
		});
		await expect(
			googlecloud({ authType: 'api_key' }).keyBuilder?.(
				{
					keys: { get_api_key: async () => '{"stored":1}' },
					authType: 'api_key',
				} as never,
				'endpoint',
			),
		).resolves.toBe('{"stored":1}');
	});

	it('uses the OAuth access token by default', async () => {
		const ctx = {
			authType: 'oauth_2',
			tenantId: 'default',
			keys: {
				get_integration_credentials: async () => ({
					client_id: 'id',
					client_secret: 'secret',
				}),
				get_access_token: async () => 'ya29.user-token',
				get_expires_at: async () => String(Date.now() + 3_600_000),
				get_refresh_token: async () => 'refresh',
			},
			options: {},
		} as never;
		await expect(googlecloud().keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'ya29.user-token',
		);
	});

	it('builds schemas only when they are read', () => {
		const plugin = googlecloud();
		const entry = Object.getOwnPropertyDescriptor(
			plugin.endpointSchemas?.['pubsub.topics.get'] ?? {},
			'input',
		);
		expect(typeof entry?.get).toBe('function');
	});
});
