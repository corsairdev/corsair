import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pcloud } from './index';

const hostname = 'eapi.pcloud.com';
const config = pcloud({ hostname, authType: 'oauth_2' });
const tokenUrl = 'https://eapi.pcloud.com/oauth2_token';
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
					JSON.stringify({ access_token: 'first', token_type: 'bearer' }),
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
it('ignores options in managed mode', async () => {
	const plugin = pcloud({
		authType: 'managed',
		key: 'unused',
		hostname,
	});
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		authType: 'managed',
		keys: {
			get_hostname: async () => hostname,
			get_username: async () => 'alice',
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
		const plugin = pcloud({ authType, key: 'unused' });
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
				get_hostname: async () => 'eapi.pcloud.com',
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
