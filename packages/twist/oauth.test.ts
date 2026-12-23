import { EventEmitter } from 'node:events';
import * as https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { buildOAuthAuthorizeUrl } from 'corsair/oauth';

import { twist } from './index';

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
		twist().oauthConfig!,
		'https://example.org/cb',
	);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'twist.com',
			path: '/oauth/access_token',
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
	});
});

it.each(['oauth_2', 'managed'] as const)(
	'uses %s and requests reconnection after a 401 when the issuer provides no refresh token',
	async (authType) => {
		const app = twist({ key: 'ignored', authType });
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ id: 10073 }));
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
		await app.endpoints!.users.current({ key } as never, {});
		expect(
			new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer oauth-access');
		await expect(ctx._refreshAuth!()).rejects.toThrow('auth-missing');
		expect(fetch).toHaveBeenCalledTimes(1);
		await expect(
			createCorsair({ plugins: [app] }).twist.api.users.current({}),
		).rejects.toThrow('auth-missing');
	},
);

it('uses the registered redirect and comma-delimited scopes', () => {
	const url = new URL(
		buildOAuthAuthorizeUrl({
			oauthConfig: twist().oauthConfig!,
			clientId: 'integration',
			redirectUri: 'https://example.org/cb',
			state: 'csrf',
		}),
	);
	expect(url.origin + url.pathname).toBe('https://twist.com/oauth/authorize');
	expect(url.searchParams.get('scope')).toBe(
		'user:write,workspaces:write,channels:remove,threads:remove,comments:remove,groups:remove,messages:remove,reactions:remove,attachments:write,notifications:write,search:read',
	);
	expect(url.searchParams.get('redirect_uri')).toBe('https://example.org/cb');
	expect(url.searchParams.get('state')).toBe('csrf');
});

it.each(['oauth_2', 'managed'] as const)(
	'uses a hub-stored %s grant without local app credentials',
	async (authType) => {
		const plugin = twist({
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
