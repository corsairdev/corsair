import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { openproject } from './index';

const options = { baseUrl: 'https://projects.example.org' };
afterEach(() => {
	jest.restoreAllMocks();
});
it('exchanges an authorization code at the configured endpoint', async () => {
	const config = openproject({ ...options, authType: 'oauth_2' }).oauthConfig!;
	expect(config.tokenUrl).toBe('https://projects.example.org/oauth/token');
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
		await createIntegrationAndAccount(db.db, 'openproject', 'default');
		const app = createCorsair({
			plugins: [openproject({ ...options, authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.openproject.issue_new_dek();
		await app.keys.openproject.set_client_id('client');
		await app.keys.openproject.set_client_secret('private');
		await app.openproject.keys.issue_new_dek();
		// An ordinary OAuth callback only stores the grant.
		await app.openproject.keys.set_access_token('old');
		await app.openproject.keys.set_refresh_token('first');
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
			.mockResolvedValueOnce(Response.json({ id: 7, _type: 'User' }));
		await app.openproject.api.users.get({ id: 'me' });
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(String(fetchSpy.mock.calls[1]![0])).toBe(
			'https://projects.example.org/oauth/token',
		);
		expect(
			new Headers(fetchSpy.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer next');
		expect(await app.openproject.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});

it('uses a Hub-backed customer grant without local client credentials', async () => {
	const plugin = openproject({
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
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_base_url: async () => null,
		},
	};
	for (const scope of [
		{ tenantId: 'another', hasExplicitAccount: false },
		{ tenantId: 'default', hasExplicitAccount: true },
	]) {
		const value = await plugin.keyBuilder!(
			{ ...ctx, ...scope } as never,
			'endpoint',
		);
		expect(JSON.parse(value)).toMatchObject({
			baseUrl: options.baseUrl,
			key: 'account-token',
		});
	}
	for (const server of [
		'https://other.example.org',
		'https://projects.example.org/another',
	]) {
		await expect(
			plugin.keyBuilder!(
				{
					...ctx,
					keys: { ...ctx.keys, get_base_url: async () => server },
				} as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
	const value = await plugin.keyBuilder!(ctx as never, 'endpoint');
	expect(JSON.parse(value)).toMatchObject({
		key: 'account-token',
		oauth: true,
	});
});
