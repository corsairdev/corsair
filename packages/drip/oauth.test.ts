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
					}),
				);
				response.emit('end');
			},
		};
	}) as unknown as typeof https.request);
	const tokens = await exchangeCodeForTokens(
		'code',
		'client',
		'secret',
		drip().oauthConfig!,
		'https://example.org/cb',
	);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'www.getdrip.com',
			path: '/oauth/token?response_type=token',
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

it('uses the saved private token and isolates option credentials', async () => {
	const app = drip({ key: 'token' });
	const resolve = (v: object) => app.keyBuilder!(v as never, 'endpoint');
	const ctx = {
		authType: 'api_key',
		tenantId: 'default',
		hasExplicitAccount: false,
	};
	expect(await resolve(ctx)).toBe(
		'Basic ' + Buffer.from('token:').toString('base64'),
	);
	expect(
		await resolve({ ...ctx, keys: { get_api_key: async () => 'saved' } }),
	).toBe('Basic ' + Buffer.from('saved:').toString('base64'));
	for (const c of [
		{ ...ctx, tenantId: 'other' },
		{ ...ctx, hasExplicitAccount: true },
		{ tenantId: 'default' },
	])
		await expect(resolve(c)).rejects.toThrow('auth-missing');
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
		const key = await app.keyBuilder!(ctx as never, 'endpoint');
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
