import { AuthMissingError } from 'corsair/core';
import { makeSplitwiseRequest } from './client';
import { splitwise } from './index';

type AuthType = 'api_key' | 'managed' | 'oauth_2';

/** An account as a Splitwise sign-in leaves it: no refresh token, no expiry. */
function account(authType: AuthType, accessToken: string | null = 'access') {
	return {
		authType,
		tenantId: 'default',
		_refreshAuth: undefined as (() => Promise<string>) | undefined,
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'test-project',
			signingSecret: 'test-secret',
		},
		keys: {
			get_api_key: async () => 'stored-key',
			get_access_token: async () => accessToken,
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_integration_credentials: async () => ({
				client_id: 'example',
				client_secret: 'test-secret',
			}),
		},
	};
}

function buildKey(plugin: ReturnType<typeof splitwise>, ctx: object) {
	// The fake context only has the fields the key builder and core read.
	return plugin.keyBuilder!(ctx as never, 'endpoint');
}

afterEach(() => jest.restoreAllMocks());

it('describes the Splitwise sign-in, which has no scopes', () => {
	expect(splitwise({ authType: 'managed' }).oauthConfig).toEqual({
		providerName: 'Splitwise',
		authUrl: 'https://secure.splitwise.com/oauth/authorize',
		tokenUrl: 'https://secure.splitwise.com/oauth/token',
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		scopes: [],
	});
});

describe.each(['managed', 'oauth_2'] as const)('%s', (authType) => {
	it('sends the stored token as a bearer and never asks for a new one', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ user: { id: 1 } }));
		const key = await buildKey(splitwise({ authType }), account(authType));
		await makeSplitwiseRequest(key, {
			method: 'GET',
			path: '/get_current_user',
		});
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(String(url)).toBe(
			'https://secure.splitwise.com/api/v3.0/get_current_user',
		);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer access',
		);
	});

	it('asks for a new sign-in when Splitwise refuses the token', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const ctx = account(authType);
		await buildKey(splitwise({ authType }), ctx);
		await expect(ctx._refreshAuth!()).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('never falls back to a personal key', async () => {
		const plugin = splitwise({ authType, key: 'inline-key' });
		await expect(buildKey(plugin, account(authType))).resolves.toBe('access');
		for (const ctx of [{}, account(authType, null)]) {
			await expect(buildKey(plugin, ctx)).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
	});
});
