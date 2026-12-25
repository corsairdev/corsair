import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bitrix24 } from './index';

const options = { portal: 'https://office.bitrix24.com/stream/?x=1#news' };
afterEach(() => {
	jest.restoreAllMocks();
});
it('exchanges an authorization code at the configured endpoint', async () => {
	const config = bitrix24({ ...options, authType: 'oauth_2' }).oauthConfig!;
	expect(config.tokenUrl).toBe('https://oauth.bitrix.info/oauth/token/');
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
		await createIntegrationAndAccount(db.db, 'bitrix24', 'default');
		const app = createCorsair({
			plugins: [bitrix24({ ...options, authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.bitrix24.issue_new_dek();
		await app.keys.bitrix24.set_client_id('client');
		await app.keys.bitrix24.set_client_secret('private');
		await app.bitrix24.keys.issue_new_dek();

		await app.bitrix24.keys.set_access_token('old');
		await app.bitrix24.keys.set_refresh_token('first');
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
			.mockResolvedValueOnce(Response.json({ result: { ID: '34' } }));
		await app.bitrix24.api.users.profile({});
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(String(fetchSpy.mock.calls[1]![0])).toBe(
			'https://oauth.bitrix.info/oauth/token/',
		);
		expect(JSON.parse(String(fetchSpy.mock.calls[2]![1]?.body)).auth).toBe(
			'next',
		);
		expect(await app.bitrix24.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});

it('uses a Hub-backed customer grant without local client credentials', async () => {
	const plugin = bitrix24({
		...options,
		authType: 'oauth_2',
		key: 'ignored',
	});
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
			get_portal: async () => 'office.bitrix24.com',
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
		},
	};
	const value = await plugin.keyBuilder!(ctx as never, 'endpoint');
	expect(JSON.parse(value)).toMatchObject({
		token: 'account-token',
		origin: 'https://office.bitrix24.com',
	});
});
