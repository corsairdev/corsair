import { AuthMissingError } from 'corsair/core';
import { requestWhop } from './client';
import type { WhopContext } from './index';
import { whop } from './index';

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
			get_whop_environment: async () => null,
		},
	};
}
afterEach(() => jest.restoreAllMocks());

it.each(['api_key', 'oauth_2', 'managed'] as const)(
	'sends the %s bearer token to the production API',
	async (authType) => {
		const plugin = whop({
			authType,
			key: authType === 'oauth_2' ? undefined : 'static',
		});
		const ctx = account(authType);
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({}));
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		await requestWhop({ key } as WhopContext, {
			method: 'GET',
			path: '/api/v1/products',
			query: new URLSearchParams(),
			headers: new Headers(),
			body: undefined,
			values: {},
		});
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(String(url)).toBe('https://api.whop.com/api/v1/products');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			authType === 'api_key' ? 'Bearer static' : 'Bearer access',
		);
		expect(fetchSpy).toHaveBeenCalledTimes(1);
	},
);

describe.each(['managed', 'oauth_2'] as const)('%s', (authType) => {
	const plugin = whop({
		authType,
		key: authType === 'oauth_2' ? undefined : 'static',
		environment: 'sandbox',
	});
	it('uses the configured mode when core omits authType and rejects missing credentials', async () => {
		const ctx = account();
		expect(await plugin.keyBuilder!(ctx as never, 'endpoint')).toBe(
			JSON.stringify(['access', 'production']),
		);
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
		expect(await plugin.keyBuilder!(ctx as never, 'endpoint')).toBe(
			JSON.stringify(['next', 'production']),
		);
		expect(ctx.stored.refresh).toBe('rotated');
		expect(ctx.stored.access).toBe('next');
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(String(url)).toBe(
			authType === 'managed'
				? 'https://hub.test/oauth/refresh'
				: 'https://api.whop.com/oauth/token',
		);
		if (authType === 'managed') {
			expect(JSON.parse(String(init?.body))).toMatchObject({
				plugin: 'whop',
				refresh_token: 'previous',
			});
		} else {
			const headers = new Headers(init?.headers);
			expect(headers.get('content-type')).toContain('application/json');
			expect(JSON.parse(String(init?.body))).toEqual({
				grant_type: 'refresh_token',
				refresh_token: 'previous',
				client_id: 'example',
				client_secret: 'test-secret',
			});
		}
	});
	it.each([
		'memberships.invite',
		'subscriptions.get',
		'subscriptions.list',
		'subscriptions.create',
		'subscriptions.update',
		'subscriptions.delete',
	])('refuses %s before using credentials', async (meteredOperationId) => {
		await expect(
			plugin.keyBuilder!({ meteredOperationId } as never, 'endpoint'),
		).rejects.toThrow(/API key/);
	});
	it('asks for a company ID on an unscoped list and uses the saved ID', async () => {
		const ctx = account(authType);
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({}));
		const list = (accountId: string | null) =>
			requestWhop(
				{
					key,
					keys: { ...ctx.keys, get_whop_account_id: async () => accountId },
				} as never,
				{
					method: 'GET',
					path: '/api/v1/plans',
					query: new URLSearchParams(),
					headers: new Headers(),
					body: undefined,
					values: {},
				},
			);
		await expect(list(null)).rejects.toThrow(/account_id/);
		expect(fetchSpy).not.toHaveBeenCalled();
		await list('biz_test');
		expect(String(fetchSpy.mock.calls[0]?.[0])).toBe(
			'https://api.whop.com/api/v1/plans?account_id=biz_test',
		);
	});
	it('pins the credential to production on a 401 retry', async () => {
		const ctx = account(authType);
		await plugin.keyBuilder!(ctx as never, 'endpoint');
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				access_token: 'renewed',
				refresh_token: 'rotated',
				expires_in: 3600,
			}),
		);
		expect(await ctx._refreshAuth!()).toBe(
			JSON.stringify(['renewed', 'production']),
		);
	});
});

it('never uses the inline key for an own-app sign-in', async () => {
	const plugin = whop({ authType: 'oauth_2', key: 'manual' });
	expect(
		await plugin.keyBuilder!(account('oauth_2') as never, 'endpoint'),
	).toBe(JSON.stringify(['access', 'production']));
	const empty = account('oauth_2');
	empty.stored.access = '';
	empty.stored.refresh = '';
	for (const ctx of [
		{},
		empty,
		{ ...empty, tenantId: 'default', hasExplicitAccount: true },
	])
		await expect(
			plugin.keyBuilder!(ctx as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
});

it('does not ask for openid, which Whop refuses without a nonce', () => {
	const { scopes } = whop({ authType: 'oauth_2' }).oauthConfig!;
	expect(scopes).toContain('profile');
	expect(scopes).not.toContain('openid');
});
