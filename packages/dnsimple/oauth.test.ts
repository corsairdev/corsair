import { EventEmitter } from 'node:events';
import * as https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';

import { dnsimple, exchangeDNSimpleCode } from './index';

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
						account_id: 101,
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
		dnsimple().oauthConfig!,
		'https://example.org/cb',
		'verifier',
	);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'api.dnsimple.com',
			path: '/v2/oauth/access_token',
			method: 'POST',
		}),
		expect.any(Function),
	);
	expect(
		Object.fromEntries(new URLSearchParams(write.mock.calls[0][0])),
	).toEqual({
		code: 'code',
		client_id: 'client',
		client_secret: 'secret',
		grant_type: 'authorization_code',
		redirect_uri: 'https://example.org/cb',
		code_verifier: 'verifier',
	});
});

it.each(['oauth_2', 'managed'] as const)(
	'uses %s and requests reconnection after a 401 when the issuer provides no refresh token',
	async (authType) => {
		const app = dnsimple({ key: 'ignored', authType });
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ data: { account: { id: 101 }, user: null } }),
			);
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
		const key = await app.keyBuilder!(ctx as never, 'endpoint');
		await app.endpoints!.identity.current({ key } as never, {});
		expect(
			new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer oauth-access');
		await expect(ctx._refreshAuth!()).rejects.toThrow('auth-missing');
		expect(fetch).toHaveBeenCalledTimes(1);
		await expect(
			createCorsair({ plugins: [app] }).dnsimple.api.identity.current({}),
		).rejects.toThrow('auth-missing');
	},
);
it('binds the exchange to the saved state and verifier', async () => {
	const args = {
		clientId: 'client',
		clientSecret: 'secret',
		code: 'code',
		redirectUri: 'https://example.org/cb',
		state: 'state',
		expectedState: 'state',
		codeVerifier: 'verifier',
	};
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			access_token: 'access',
			scope: null,
			token_type: 'Bearer',
			account_id: 1,
		}),
	);
	await expect(
		exchangeDNSimpleCode({ ...args, state: 'changed' }),
	).rejects.toThrow('session');
	expect(spy).not.toHaveBeenCalled();
	expect((await exchangeDNSimpleCode(args)).account_id).toBe(1);
	expect(spy.mock.calls[0]?.[0]).toBe(
		'https://api.dnsimple.com/v2/oauth/access_token',
	);
	expect(JSON.parse(String(spy.mock.calls[0]?.[1]?.body))).toEqual({
		client_id: 'client',
		client_secret: 'secret',
		grant_type: 'authorization_code',
		code: 'code',
		redirect_uri: args.redirectUri,
		code_verifier: 'verifier',
		state: 'state',
	});
});

it.each(['oauth_2', 'managed'] as const)(
	'uses a hub-stored %s grant without local app credentials',
	async (authType) => {
		const plugin = dnsimple({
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
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		expect(key).toBe('hub-access');
	},
);
