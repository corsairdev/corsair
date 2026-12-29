import { AuthMissingError } from 'corsair/core';
import { makeAutodeskRequest } from './client';
import { autodesk } from './index';

function account(authType?: 'api_key' | 'managed' | 'oauth_2') {
	const stored = {
		access: 'access',
		refresh: 'previous',
		expiresAt: String(Math.floor(Date.now() / 1000) + 3600),
	};
	return {
		stored,
		authType,
		tenantId: 'default',
		_refreshAuth: undefined as (() => Promise<string>) | undefined,
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'test-project',
			signingSecret: 'test-secret',
		},
		keys: {
			get_api_key: async () => 'static',
			get_access_token: async () => stored.access,
			get_refresh_token: async () => stored.refresh,
			get_expires_at: async () => stored.expiresAt,
			set_access_token: async (value: string) => {
				stored.access = value;
			},
			set_refresh_token: async (value: string) => {
				stored.refresh = value;
			},
			set_expires_at: async (value: string) => {
				stored.expiresAt = value;
			},
			get_integration_credentials: async () => ({
				client_id: 'example',
				client_secret: 'test-secret',
			}),
		},
	};
}
afterEach(() => jest.restoreAllMocks());

it.each(['api_key', 'oauth_2', 'managed'] as const)(
	'sends the %s bearer token to the production API',
	async (authType) => {
		const plugin = autodesk({
			authType,
			key: authType === 'oauth_2' ? undefined : 'static',
		});
		const ctx = account(authType);
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({}));
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		await makeAutodeskRequest(key, {
			method: 'GET',
			path: '/project/v1/hubs',
			query: {},
			pathParameters: {},
		});
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(String(url)).toBe(
			'https://developer.api.autodesk.com/project/v1/hubs',
		);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			authType === 'api_key' ? 'Bearer static' : 'Bearer access',
		);
		expect(fetchSpy).toHaveBeenCalledTimes(1);
	},
);

describe.each(['managed', 'oauth_2'] as const)('%s', (authType) => {
	const plugin = autodesk({
		authType,
		key: authType === 'oauth_2' ? undefined : 'static',
	});
	it('uses the configured mode when core omits authType and rejects missing credentials', async () => {
		const ctx = account();
		expect(await plugin.keyBuilder!(ctx as never, 'endpoint')).toBe('access');
		await expect(
			plugin.keyBuilder!({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		ctx.stored.access = '';
		ctx.stored.refresh = '';
		await expect(
			plugin.keyBuilder!(ctx as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
	it('refreshes expired credentials and persists the replacement pair', async () => {
		const ctx = account(authType);
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				access_token: 'next',
				refresh_token: 'rotated',
				token_type: 'Bearer',
				expires_in: 3600,
			}),
		);
		ctx.stored.expiresAt = '1';
		expect(await plugin.keyBuilder!(ctx as never, 'endpoint')).toBe('next');
		expect(ctx.stored.refresh).toBe('rotated');
		expect(ctx.stored.access).toBe('next');
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(String(url)).toBe(
			authType === 'managed'
				? 'https://hub.test/oauth/refresh'
				: 'https://developer.api.autodesk.com/authentication/v2/token',
		);
		if (authType === 'managed') {
			expect(JSON.parse(String(init?.body))).toMatchObject({
				plugin: 'autodesk',
				refresh_token: 'previous',
			});
		} else {
			const headers = new Headers(init?.headers);
			expect(headers.get('content-type')).toContain(
				'application/x-www-form-urlencoded',
			);
			const form = new URLSearchParams(String(init?.body));
			expect(form.get('grant_type')).toBe('refresh_token');
			expect(form.get('refresh_token')).toBe('previous');
			expect(headers.get('authorization')).toBe(
				`Basic ${Buffer.from('example:test-secret').toString('base64')}`,
			);
			expect(form.has('client_secret')).toBe(false);
		}
	});
});

it('retains the inline key and existing precedence for own-app connections', async () => {
	const plugin = autodesk({ authType: 'oauth_2', key: 'manual' });
	expect(await plugin.keyBuilder!({} as never, 'endpoint')).toBe('manual');
	expect(
		await plugin.keyBuilder!(account('oauth_2') as never, 'endpoint'),
	).toBe('access');
});
