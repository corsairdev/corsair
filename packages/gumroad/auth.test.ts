import { AuthMissingError } from 'corsair/core';
import { makeGumroadRequest } from './client';
import { update } from './endpoints/products';
import { gumroad } from './index';
import { product } from './test-fixtures';

function account(authType?: 'api_key' | 'managed' | 'oauth_2') {
	const stored = {
		access: 'access',
		refresh: 'previous',
		expiresAt: null as string | null,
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
		const plugin = gumroad({
			authType,
			key: authType === 'oauth_2' ? undefined : 'static',
		});
		const ctx = account(authType);
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({}));
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		await makeGumroadRequest('/user', key);
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(String(url)).toBe('https://api.gumroad.com/v2/user');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			authType === 'api_key' ? 'Bearer static' : 'Bearer access',
		);
		expect(fetchSpy).toHaveBeenCalledTimes(1);
	},
);

describe.each(['managed', 'oauth_2'] as const)('%s', (authType) => {
	const plugin = gumroad({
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
	it('rotates only after a 401 and never schedules an expiry', async () => {
		const ctx = account(authType);
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				access_token: 'next',
				refresh_token: 'rotated',
				token_type: 'Bearer',
			}),
		);
		expect(await plugin.keyBuilder!(ctx as never, 'endpoint')).toBe('access');
		expect(fetchSpy).not.toHaveBeenCalled();
		expect(await ctx._refreshAuth!()).toBe('next');
		expect(ctx.stored.expiresAt).toBeNull();
		expect(await plugin.keyBuilder!(ctx as never, 'endpoint')).toBe('next');
		expect(ctx.stored.refresh).toBe('rotated');
		expect(ctx.stored.access).toBe('next');
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(String(url)).toBe(
			authType === 'managed'
				? 'https://hub.test/oauth/refresh'
				: 'https://gumroad.com/oauth/token',
		);
		if (authType === 'managed') {
			expect(JSON.parse(String(init?.body))).toMatchObject({
				plugin: 'gumroad',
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
			expect(form.get('client_id')).toBe('example');
			expect(form.get('client_secret')).toBe('test-secret');
		}
	});
	it.each(['public.product', 'public.profile', 'licenses.verify'])(
		'keeps %s token-free',
		async (meteredOperationId) => {
			expect(
				await plugin.keyBuilder!({ meteredOperationId } as never, 'endpoint'),
			).toBe('');
		},
	);
});

it('renews once for a write refused with 401', async () => {
	const refresh = jest.fn().mockResolvedValue('replacement');
	const ctx = {
		$getAccountId: async () => 'account',
		key: 'expired',
		_refreshAuth: refresh,
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}, { status: 401 }))
		.mockResolvedValueOnce(Response.json({ success: true, product }));
	await update(ctx as never, { id: 'prod', name: 'Example' });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(
		new Headers(spy.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Bearer replacement');
});

it('never uses the inline key for an own-app sign-in', async () => {
	const plugin = gumroad({ authType: 'oauth_2', key: 'manual' });
	expect(
		await plugin.keyBuilder!(account('oauth_2') as never, 'endpoint'),
	).toBe('access');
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
