import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { youtrack } from './index';

const options = {
	baseUrl: 'https://example.youtrack.cloud',
	serviceId: 'test-service',
};
afterEach(() => {
	jest.restoreAllMocks();
});
it('exchanges an authorization code at the configured endpoint', async () => {
	const config = youtrack({ ...options, authType: 'oauth_2' }).oauthConfig!;
	expect(config.tokenUrl).toBe(
		'https://example.youtrack.cloud/hub/api/rest/oauth2/token',
	);
	const write = jest.fn();
	const request = jest.spyOn(
		require('node:https') as typeof import('node:https'),
		'request',
	);
	request.mockImplementation(((
		opts: object,
		callback: (res: EventEmitter) => void,
	) => {
		const res = Object.assign(new EventEmitter(), { statusCode: 200 });
		callback(res);
		return Object.assign(new EventEmitter(), {
			write,
			end() {
				res.emit('data', JSON.stringify({ access_token: 'issued' }));
				res.emit('end');
			},
		});
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
	}) as unknown as typeof import('node:https').request);
	expect(
		await exchangeCodeForTokens(
			'example',
			'client',
			'private',
			config,
			'https://example.org/callback',
			'verifier',
		),
	).toMatchObject({ access_token: 'issued' });
	expect(write.mock.calls[0]![0]).toContain('grant_type=authorization_code');
});
it('retries one refused request, saving the rotated refresh token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'youtrack', 'default');
		const app = createCorsair({
			plugins: [youtrack({ ...options, authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.youtrack.issue_new_dek();
		await app.keys.youtrack.set_client_id('client');
		await app.keys.youtrack.set_client_secret('private');
		await app.youtrack.keys.issue_new_dek();
		await app.youtrack.keys.set_base_url('https://example.youtrack.cloud');
		await app.youtrack.keys.set_access_token('old');
		await app.youtrack.keys.set_refresh_token('first');
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'next',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(Response.json({ id: 'user' }));
		await app.youtrack.api.users.me({});
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(String(fetchSpy.mock.calls[1]![0])).toBe(
			'https://example.youtrack.cloud/hub/api/rest/oauth2/token',
		);
		expect(
			new Headers(fetchSpy.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer next');
		expect(await app.youtrack.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});

it('uses a Hub-backed customer grant without local client credentials', async () => {
	const plugin = youtrack({ ...options, authType: 'oauth_2', key: 'ignored' });
	const ctx = {
		authType: 'oauth_2',
		tenantId: 'default',
		hasExplicitAccount: true,
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'fixture',
			signingSecret: 'fixture',
		},
		keys: {
			get_integration_credentials: async () => ({
				client_id: null,
				client_secret: null,
			}),
			get_access_token: async () => 'account-token',
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_base_url: async () => 'https://example.youtrack.cloud',
		},
	};
	const value = await plugin.keyBuilder!(ctx as never, 'endpoint');
	expect(JSON.parse(value)).toMatchObject({
		key: 'account-token',
		oauth: true,
	});
});

it.each([200, 401, 503])(
	'renews once after a refused OAuth write and propagates the second status %i',
	async (status) => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'youtrack', 'default');
			const app = createCorsair({
				plugins: [
					youtrack({
						...options,
						authType: 'oauth_2',
						permissions: { mode: 'open' },
					}),
				],
				database: db.db,
				kek: '0123456789abcdef0123456789abcdef',
			});
			await app.keys.youtrack.issue_new_dek();
			await app.keys.youtrack.set_client_id('client');
			await app.keys.youtrack.set_client_secret('private');
			await app.youtrack.keys.issue_new_dek();
			await app.youtrack.keys.set_base_url(options.baseUrl);
			await app.youtrack.keys.set_access_token('old');
			await app.youtrack.keys.set_refresh_token('first');
			const transport = jest
				.spyOn(globalThis, 'fetch')
				.mockRejectedValue(new Error('unexpected'))
				.mockResolvedValueOnce(new Response(null, { status: 401 }))
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'next',
						refresh_token: 'rotated',
						expires_in: 3600,
					}),
				)
				.mockResolvedValueOnce(Response.json({ id: '2-1' }, { status }));
			const request = app.youtrack.api.issues.update({
				id: 'YT-1',
				body: { summary: 'Edit' },
			});
			if (status === 200)
				await expect(request).resolves.toMatchObject({ id: '2-1' });
			else await expect(request).rejects.toThrow();
			expect(transport).toHaveBeenCalledTimes(3);
			const [first, renewed, retry] = transport.mock.calls;
			expect(String(renewed![0])).toBe(
				'https://example.youtrack.cloud/hub/api/rest/oauth2/token',
			);
			expect(String(retry![0])).toBe(String(first![0]));
			expect(retry![1]?.body).toBe(first![1]?.body);
			expect(new Headers(retry![1]?.headers).get('Authorization')).toBe(
				'Bearer next',
			);
		} finally {
			db.cleanup();
		}
	},
);
