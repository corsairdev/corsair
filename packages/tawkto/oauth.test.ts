import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { Unchecked } from './client';
import { tawkto } from './index';

afterEach(() => {
	jest.restoreAllMocks();
});

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'fixture',
	signingSecret: 'fixture',
};

it('exchanges a code at the documented address', async () => {
	const config = tawkto({ authType: 'oauth_2' }).oauthConfig!;
	expect(config.tokenUrl).toBe('https://oauth.tawk.to/oauth2/token');
	const write = jest.fn();
	const request = jest.spyOn(
		require('node:https') as typeof import('node:https'),
		'request',
	);
	// Stands in for the socket the exchange opens, with only the members it uses.
	request.mockImplementation(((
		_options: object,
		callback: (response: EventEmitter) => void,
	) => {
		const response = Object.assign(new EventEmitter(), { statusCode: 200 });
		callback(response);
		return Object.assign(new EventEmitter(), {
			write,
			end() {
				response.emit('data', JSON.stringify({ access_token: 'issued' }));
				response.emit('end');
			},
		});
	}) as Unchecked as typeof import('node:https').request);
	expect(
		await exchangeCodeForTokens(
			'code',
			'client',
			'private',
			config,
			'https://example.org/callback',
		),
	).toMatchObject({ access_token: 'issued' });
	expect(write.mock.calls[0]![0]).toContain('grant_type=authorization_code');
});

it('never uses a key from the options for a managed sign-in', async () => {
	const plugin = tawkto({ authType: 'managed', key: 'ignored' });
	const ctx = {
		authType: 'managed',
		tenantId: 'default',
		hasExplicitAccount: false,
		hub,
		keys: {
			get_access_token: async () => 'managed',
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
		},
	};
	// Only the fields the key builder reads are given.
	const value = await plugin.keyBuilder!(ctx as never, 'endpoint');
	expect(JSON.parse(value)).toEqual({ token: 'managed' });
	await expect(
		plugin.keyBuilder!({ ...ctx, keys: undefined } as never, 'endpoint'),
	).rejects.toThrow();
});

it('renews a refused token once and saves the new refresh token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tawkto', 'default');
		const app = createCorsair({
			plugins: [tawkto({ authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.tawkto.issue_new_dek();
		await app.keys.tawkto.set_client_id('client');
		await app.keys.tawkto.set_client_secret('private');
		await app.tawkto.keys.issue_new_dek();
		await app.tawkto.keys.set_access_token('old');
		await app.tawkto.keys.set_refresh_token('first');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'next',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(
				Response.json({ ok: true, data: { id: '1', name: 'Sam' } }),
			);
		await app.tawkto.api.agents.me({});
		expect(mock).toHaveBeenCalledTimes(3);
		expect(String(mock.mock.calls[1]![0])).toBe(
			'https://oauth.tawk.to/oauth2/token',
		);
		const sent = String(mock.mock.calls[1]![1]?.body);
		expect(sent).toContain('refresh_token');
		expect(
			new Headers(mock.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer next');
		expect(await app.tawkto.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});

it('works with a Hub sign-in that has no local client ID or secret', async () => {
	const plugin = tawkto({ authType: 'oauth_2', key: 'ignored' });
	const value = await plugin.keyBuilder!(
		{
			authType: 'oauth_2',
			tenantId: 'default',
			hasExplicitAccount: true,
			hub,
			keys: {
				get_integration_credentials: async () => ({
					client_id: null,
					client_secret: null,
				}),
				get_access_token: async () => 'account-token',
				get_refresh_token: async () => null,
				get_expires_at: async () => null,
			},
		} as never,
		'endpoint',
	);
	expect(JSON.parse(value)).toEqual({ token: 'account-token' });
});
