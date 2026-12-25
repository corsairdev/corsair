import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mautic } from './index';

const server = 'https://example.org/mautic';
const config = mautic({ server, authType: 'oauth_2' });
const tokenUrl = server + '/oauth/v2/token';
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
		await createIntegrationAndAccount(db, 'mautic', 'default');
		const sdk = createCorsair({
			plugins: [config],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
		});
		await sdk.keys.mautic.issue_new_dek();
		await sdk.keys.mautic.set_client_id('client');
		await sdk.keys.mautic.set_client_secret('sample');
		const { keys, api } = sdk.mautic;
		await keys.issue_new_dek();
		await keys.set_server(server);

		await keys.set_access_token('first');
		await keys.set_refresh_token('previous');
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
			.mockResolvedValueOnce(Response.json({ total: 0, tags: [] }));
		await api.tags.list({ limit: 1 });
		expect(spy).toHaveBeenCalledTimes(3);
		expect(String(spy.mock.calls[1]?.[0])).toBe(tokenUrl);
		expect(
			new URLSearchParams(String(spy.mock.calls[1]?.[1]?.body)).get(
				'refresh_token',
			),
		).toBe('previous');
		expect(
			new Headers(spy.mock.calls[2]?.[1]?.headers).get('authorization'),
		).toBe('Bearer second');
		expect(await keys.get_refresh_token()).toBe('rotated');

		// A change renews the same way, and is sent again only after a 401.
		spy
			.mockReset()
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'third',
					refresh_token: 'rotated-again',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(Response.json({ category: { id: 7 } }));
		await api.categories.create({ title: 'Autumn', bundle: 'email' });
		expect(spy).toHaveBeenCalledTimes(3);
		expect(
			new Headers(spy.mock.calls[2]?.[1]?.headers).get('authorization'),
		).toBe('Bearer third');
		expect(spy.mock.calls[2]?.[1]?.body).toBe(spy.mock.calls[0]?.[1]?.body);
		expect(await keys.get_refresh_token()).toBe('rotated-again');

		// Refused twice, or failed in any other way: no third try.
		spy
			.mockReset()
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({ access_token: 'fourth', expires_in: 3600 }),
			)
			.mockResolvedValueOnce(Response.json({}, { status: 401 }));
		await expect(
			api.categories.create({ title: 'Autumn', bundle: 'email' }),
		).rejects.toMatchObject({ status: 401 });
		expect(spy).toHaveBeenCalledTimes(3);
		spy.mockReset().mockResolvedValueOnce(Response.json({}, { status: 403 }));
		await expect(
			api.categories.create({ title: 'Autumn', bundle: 'email' }),
		).rejects.toMatchObject({ status: 403 });
		expect(spy).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

it.each(['oauth_2'] as const)(
	'uses a saved %s token when Hub holds the client credentials',
	async (authType) => {
		const plugin = mautic({
			authType,
			server: 'https://mautic.example.org',
			key: 'unused',
		});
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
				get_server: async () => 'https://mautic.example.org',
				get_access_token: async () => 'saved-access',
				get_refresh_token: async () => null,
				get_expires_at: async () => String(Date.now() + 3600000),
				get_integration_credentials: async () => ({}),
			},
		};
		const spy = jest.spyOn(globalThis, 'fetch').mockClear();
		// Only the account lookup methods supplied by Hub are present in this test double.
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		expect(key).toContain('saved-access');
		expect(key).not.toContain('unused');
		expect(spy).not.toHaveBeenCalled();
	},
);
