import { EventEmitter } from 'node:events';
import * as https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';

import { drip } from './index';

jest.mock('node:https', () => ({
	...jest.requireActual('node:https'),
	request: jest.fn(),
}));
it('exchanges a code with a registered confidential client', async () => {
	const write = jest.fn();
	const mock = jest.mocked(https.request);
	mock.mockImplementationOnce(((
		_options: object,
		callback: (res: EventEmitter) => void,
	) => {
		const response = Object.assign(new EventEmitter(), { statusCode: 200 });
		callback(response);
		return {
			on: jest.fn(),
			write,
			end() {
				response.emit(
					'data',
					JSON.stringify({
						access_token: 'access',
						scope: 'public',
						refresh_token: 'rotation',
						expires_in: 3600,
					}),
				);
				response.emit('end');
			},
		};
		// The mock implements only the HTTP overload used in this exchange.
	}) as unknown as typeof https.request);
	const tokens = await exchangeCodeForTokens(
		'code',
		'client',
		'secret',
		drip().oauthConfig!,
		'https://example.org/cb',
		'verifier',
	);
	expect(tokens.refresh_token).toBe('rotation');
	expect(tokens.expires_in).toBe(3600);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'www.getdrip.com',
			path: '/oauth/token',
			method: 'POST',
		}),
		expect.any(Function),
	);
	expect(
		Object.fromEntries(new URLSearchParams(write.mock.calls[0][0])),
	).toEqual({
		code: 'code',
		code_verifier: 'verifier',
		client_id: 'client',
		client_secret: 'secret',
		grant_type: 'authorization_code',
		redirect_uri: 'https://example.org/cb',
	});
});

it.each(['oauth_2', 'managed'] as const)(
	'uses %s and requests reconnection after a 401 when the issuer provides no refresh token',
	async (authType) => {
		const app = drip({ key: 'ignored', authType });
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ accounts: [] }));
		const ctx = {
			tenantId: 'default',
			authType,
			_refreshAuth: undefined as undefined | (() => Promise<string>),
			keys: {
				get_access_token: async () => 'oauth-access',
				get_refresh_token: async () => null,
				get_expires_at: async () => null,
				get_integration_credentials: async () => ({
					client_id: 'client',
					client_secret: 'secret',
				}),
			},
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'mock',
				signingSecret: 'test',
			},
		};
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const key = await app.keyBuilder!(ctx as never, 'endpoint');
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		await app.endpoints!.accounts.list({ key } as never, {});
		expect(
			new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer oauth-access');
		await expect(ctx._refreshAuth!()).rejects.toThrow('auth-missing');
		expect(fetch).toHaveBeenCalledTimes(1);
		await expect(
			createCorsair({ plugins: [app] }).drip.api.accounts.list({}),
		).rejects.toThrow('auth-missing');
	},
);

it.each(['oauth_2', 'managed'] as const)(
	'uses a hub-stored %s grant without local app credentials',
	async (authType) => {
		const plugin = drip({
			authType,
			...{ key: 'ignored', webhookSecret: 'ignored' },
		});
		const ctx = {
			authType,
			tenantId: 'default',
			hasExplicitAccount: false,
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'test',
				signingSecret: 'test',
			},
			keys: {
				get_access_token: async () => 'hub-access',
				get_refresh_token: async () => null,
				get_expires_at: async () => String(Date.now() + 3600000),
				get_integration_credentials: async () => ({}),
			},
		};
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		expect(key).toBe('hub-access');
	},
);
