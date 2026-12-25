import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mendeley } from './index';

const config = mendeley({ authType: 'oauth_2' });
const tokenUrl = 'https://api.mendeley.com/oauth/token';
it('exchanges an authorization code on the configured server', async () => {
	const write = jest.fn();
	const https = require('node:https') as typeof import('node:https');
	// Only the overload and stream events used by the SDK are implemented by this HTTPS double.
	const request = jest.spyOn(https, 'request').mockImplementation(((
		opts: object,
		cb: (r: EventEmitter) => void,
	) => {
		const res = Object.assign(new EventEmitter(), { statusCode: 200 });
		cb(res);
		return Object.assign(new EventEmitter(), {
			write,
			end() {
				res.emit(
					'data',
					JSON.stringify({ access_token: 'first', refresh_token: 'previous' }),
				);
				res.emit('end');
			},
		});
	}) as unknown as typeof https.request);
	const redirect = 'https://example.org/oauth';
	expect(config.oauthConfig?.tokenUrl).toBe(tokenUrl);
	await expect(
		exchangeCodeForTokens(
			'auth-code',
			'client',
			'example',
			config.oauthConfig!,
			redirect,
		),
	).resolves.toMatchObject({ access_token: 'first' });
	expect(request.mock.calls[0]?.[0]).toMatchObject({
		hostname: new URL(tokenUrl).hostname,
		path: new URL(tokenUrl).pathname,
		method: 'POST',
	});
	expect(
		Object.fromEntries(new URLSearchParams(write.mock.calls[0]?.[0])),
	).toMatchObject({
		grant_type: 'authorization_code',
		code: 'auth-code',
		redirect_uri: redirect,
	});
});
it('renews once and stores the rotated token after a 401', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mendeley', 'default');
		const sdk = createCorsair({
			plugins: [config],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
		});
		await sdk.keys.mendeley.issue_new_dek();
		await sdk.keys.mendeley.set_client_id('client');
		await sdk.keys.mendeley.set_client_secret('sample');
		await sdk.keys.mendeley.set_redirect_url('https://example.org/oauth');
		const { keys, api } = sdk.mendeley;
		await keys.issue_new_dek();

		await keys.set_access_token('first');
		await keys.set_refresh_token('previous');
		await keys.set_expires_at(String(Date.now() + 315360000000));

		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'second',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(
				Response.json(require('./wire.json')['profiles.me'].reply),
			);
		await api.profiles.me({});
		expect(spy).toHaveBeenCalledTimes(3);
		expect(
			new URLSearchParams(String(spy.mock.calls[1]?.[1]?.body)).get(
				'redirect_uri',
			),
		).toBe('https://example.org/oauth');
		expect(String(spy.mock.calls[1]?.[0])).toBe(tokenUrl);
		const renew = spy.mock.calls[1]![1]!;
		const params = new URLSearchParams(String(renew.body));
		expect(params.get('grant_type')).toBe('refresh_token');
		expect(new Headers(renew.headers).get('authorization')).toBe(
			'Basic ' + Buffer.from('client:sample').toString('base64'),
		);

		expect(
			new URLSearchParams(String(spy.mock.calls[1]?.[1]?.body)).get(
				'refresh_token',
			),
		).toBe('previous');
		expect(
			new Headers(spy.mock.calls[2]?.[1]?.headers).get('authorization'),
		).toBe('Bearer second');
		expect(await keys.get_refresh_token()).toBe('rotated');
	} finally {
		cleanup();
	}
});
it('ignores options in managed mode', async () => {
	const plugin = mendeley({
		authType: 'managed',
		...{ key: 'unused' },
	});
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		authType: 'managed',
		keys: {
			get_access_token: async () => null,
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
		},
	};
	// Simulate a Hub account with no token and no fallback credentials.
	await expect(plugin.keyBuilder!(ctx as never, 'endpoint')).rejects.toThrow();
});

it.each(['oauth_2', 'managed'] as const)(
	'uses a saved %s token when Hub holds the client credentials',
	async (authType) => {
		const plugin = mendeley({ authType, ...{ key: 'unused' } });
		const ctx = {
			authType,
			tenantId: 'default',
			hasExplicitAccount: false,
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'example',
				signingSecret: 'example',
			},
			keys: {
				get_access_token: async () => 'saved-access',
				get_refresh_token: async () => null,
				get_expires_at: async () => String(Date.now() + 3600000),
				get_integration_credentials: async () => ({}),
			},
		};
		const spy = jest.spyOn(globalThis, 'fetch');
		// The Hub double exposes only the lookup methods available after sign-in.
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		expect(key).toContain('saved-access');
		expect(key).not.toContain('unused');
		expect(spy).not.toHaveBeenCalled();
	},
);

it('renews a refused write only once even with a long-lived access token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mendeley', 'default');
		const sdk = createCorsair({
			plugins: [config],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
		});
		await sdk.keys.mendeley.issue_new_dek();
		await sdk.keys.mendeley.set_client_id('client');
		await sdk.keys.mendeley.set_client_secret('sample');
		await sdk.keys.mendeley.set_redirect_url('https://example.org/oauth');

		const { keys, api } = sdk.mendeley;
		await keys.issue_new_dek();
		await keys.set_access_token('first');
		await keys.set_refresh_token('previous');
		await keys.set_expires_at(String(Date.now() + 315360000000));
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'second',
					expires_in: 3600,
					refresh_token: 'rotated',
				}),
			)
			.mockResolvedValueOnce(Response.json({}, { status: 401 }));
		await expect(api.folders.create({ name: 'Lab' })).rejects.toThrow();
		expect(spy).toHaveBeenCalledTimes(3);
		expect(
			new URLSearchParams(String(spy.mock.calls[1]?.[1]?.body)).get(
				'redirect_uri',
			),
		).toBe('https://example.org/oauth');
		expect(String(spy.mock.calls[1]?.[0])).toBe(tokenUrl);
		expect(
			new Headers(spy.mock.calls[2]?.[1]?.headers).get('authorization'),
		).toBe('Bearer second');
		expect(await keys.get_refresh_token()).toBe('rotated');
	} finally {
		cleanup();
	}
});
