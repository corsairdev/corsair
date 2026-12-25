import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { podbean } from './index';

const config = podbean({ authType: 'oauth_2' });
const tokenUrl = 'https://api.podbean.com/v1/oauth/token';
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

it('retries a refused OAuth write once through the SDK and keeps the original publication date', async () => {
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
		await keys.set_expires_at(String(Date.now() + 3600000));
		const episode = {
			id: 'IWPNG2FB3F',
			title: 'Good day',
			publish_time: 1488276731,
			extra_field: 'retained',
		};
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ episode }))
			.mockResolvedValueOnce(
				Response.json({ error: 'invalid_token' }, { status: 401 }),
			)
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'second',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(Response.json({ episode }));
		const read = await api.episodes.get({ episodeId: episode.id });
		expect(read.episode).toEqual(episode);
		const published: string | number | null | undefined =
			read.episode.publish_time;
		await api.episodes.update({
			episodeId: episode.id,
			title: 'Edited',
			content: 'Text',
			status: 'publish',
			publish_timestamp: published ?? undefined,
		});
		expect(spy).toHaveBeenCalledTimes(4);
		expect(String(spy.mock.calls[2]?.[0])).toBe(tokenUrl);
		expect(await keys.get_refresh_token()).toBe('rotated');
		for (const [i, access_token] of [
			[1, 'first'],
			[3, 'second'],
		] as const) {
			const [url, init] = spy.mock.calls[i]!;
			expect(String(url)).toBe(
				'https://api.podbean.com/v1/episodes/IWPNG2FB3F',
			);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual({
				access_token,
				title: 'Edited',
				content: 'Text',
				status: 'publish',
				publish_timestamp: '1488276731',
			});
		}
	} finally {
		cleanup();
	}
});
