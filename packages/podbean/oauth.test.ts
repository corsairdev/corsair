// The HTTPS mock only implements the request methods used during code exchange.
import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { podbean } from './index';

const config = podbean({ authType: 'oauth_2' });
const tokenUrl = 'https://api.podbean.com/v1/oauth/token';
it('exchanges an authorization code on the configured server', async () => {
	const write = jest.fn();
	const https = require('node:https') as typeof import('node:https');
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
		await createIntegrationAndAccount(db, 'podbean', 'default');
		const sdk = createCorsair({
			plugins: [config],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
		});
		await sdk.keys.podbean.issue_new_dek();
		await sdk.keys.podbean.set_client_id('client');
		await sdk.keys.podbean.set_client_secret('sample');
		const { keys, api } = sdk.podbean;
		await keys.issue_new_dek();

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
			.mockResolvedValueOnce(
				Response.json({
					podcast: {
						title: 'Your Podcast title',
						desc: 'Podcast desc',
						logo: 'https://imglink',
						website: 'https://website',
						category_name: 'Technology:Podcasting',
						allow_episode_type: ['public', 'premium'],
						object: 'Podcast',
					},
				}),
			);
		await api.podcast.get({});
		expect(spy).toHaveBeenCalledTimes(3);
		expect(String(spy.mock.calls[1]?.[0])).toBe(tokenUrl);
		expect(
			new URLSearchParams(String(spy.mock.calls[1]?.[1]?.body)).get(
				'refresh_token',
			),
		).toBe('previous');
		expect(
			new URL(String(spy.mock.calls[2]?.[0])).searchParams.get('access_token'),
		).toBe('second');
		expect(await keys.get_refresh_token()).toBe('rotated');
	} finally {
		cleanup();
	}
});
it('ignores options in managed mode', async () => {
	const plugin = podbean({
		authType: 'managed',
		key: 'unused',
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
	await expect(plugin.keyBuilder!(ctx as never, 'endpoint')).rejects.toThrow();
});

it.each(['oauth_2', 'managed'] as const)(
	'uses a saved %s token when Hub holds the client credentials',
	async (authType) => {
		const plugin = podbean({ authType, key: 'unused' });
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
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		expect(key).toContain('saved-access');
		expect(key).not.toContain('unused');
		expect(spy).not.toHaveBeenCalled();
	},
);
