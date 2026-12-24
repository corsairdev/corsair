import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { buzzsprout } from './index';

const config = buzzsprout({ authType: 'oauth_2' });
const tokenUrl = 'https://www.buzzsprout.com/oauth/token';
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
		await createIntegrationAndAccount(db, 'buzzsprout', 'default');
		const sdk = createCorsair({
			plugins: [config],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
		});
		await sdk.keys.buzzsprout.issue_new_dek();
		await sdk.keys.buzzsprout.set_client_id('client');
		await sdk.keys.buzzsprout.set_client_secret('sample');
		const { keys, api } = sdk.buzzsprout;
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
				Response.json([
					{
						id: 10,
						title: 'Life Empowerment',
						author: 'Motivational Mike',
						description: 'Practical ways to live your best life.',
						website_address: 'https://example.com',
						website_url: 'https://example.com',
						contact_email: 'mike@example.com',
						keywords: 'motivation, life',
						explicit: false,
						main_category: 'Arts',
						sub_category: 'Books',
						main_category2: null,
						sub_category2: null,
						main_category3: null,
						sub_category3: null,
						language: 'en-us',
						timezone: 'Eastern Time (US & Canada)',
						artwork_url: 'https://example.com/artwork.jpg',
						background_url: null,
						rss_url: 'https://feeds.buzzsprout.com/10.rss',
					},
				]),
			);
		await api.podcasts.list({});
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
	} finally {
		cleanup();
	}
});
it('ignores options in managed mode', async () => {
	const plugin = buzzsprout({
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
		const plugin = buzzsprout({ authType, key: 'unused' });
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
