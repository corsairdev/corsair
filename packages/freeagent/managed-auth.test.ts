import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { makeFreeAgentPaginatedRequest, makeFreeAgentRequest } from './client';
import { freeagent } from './index';

function context(authType?: 'oauth_2' | 'managed') {
	return {
		authType,
		tenantId: 'default',
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'test',
			signingSecret: 'mock-secret',
		},
		keys: {
			get_access_token: async () => 'stored',
			get_refresh_token: async () => 'previous',
			get_expires_at: async (): Promise<string | null> =>
				String(Math.floor(Date.now() / 1000) + 3600),
			get_integration_credentials: async () => ({
				client_id: 'test',
				client_secret: 'test',
			}),
			set_access_token: jest.fn(),
			set_refresh_token: jest.fn(),
			set_expires_at: jest.fn(),
			set_scope: jest.fn(),
		},
	};
}

afterEach(() => jest.restoreAllMocks());

it('keeps OAuth as the default and gives managed accounts the same fields', () => {
	const plugin = freeagent();
	expect(plugin.options?.authType).toBe('oauth_2');
	expect(plugin.authConfig?.managed?.account).toEqual(
		plugin.authConfig?.oauth_2?.account,
	);
});

it.each(['managed', 'oauth_2'] as const)(
	'%s never substitutes an inline key for account storage',
	async (authType) => {
		const plugin = freeagent({ authType, key: 'leftover' });
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('unexpected request'));
		for (const actual of [authType, undefined]) {
			const ctx = context(actual);
			await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).resolves.toBe(
				'stored',
			);
			await expect(
				plugin.keyBuilder?.({ ...ctx, keys: undefined } as never, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		}
		expect(fetchMock).not.toHaveBeenCalled();
	},
);

it('requires Hub even when a managed access token is cached', async () => {
	const plugin = freeagent({ authType: 'managed' });
	const ctx = { ...context('managed'), hub: undefined };
	await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).rejects.toThrow(
		'[auth-missing:freeagent:managed]',
	);
});

it.each(['managed', undefined] as const)(
	'refreshes through Hub with ctx.authType %s and keeps the existing refresh token',
	async (authType) => {
		const plugin = freeagent({ authType: 'managed', key: 'leftover' });
		const ctx = context(authType);
		ctx.keys.get_expires_at = async () => '1';
		const post = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				access_token: 'renewed',
				token_type: 'Bearer',
				expires_in: 3600,
			}),
		);
		await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).resolves.toBe(
			'renewed',
		);
		expect(post).toHaveBeenCalledTimes(1);
		const [url, init] = post.mock.calls[0]!;
		expect(String(url)).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init?.body))).toMatchObject({
			plugin: 'freeagent',
			tenantId: 'default',
			refresh_token: 'previous',
		});
		expect(ctx.keys.set_access_token).toHaveBeenCalledWith('renewed');
		expect(ctx.keys.set_refresh_token).not.toHaveBeenCalled();
	},
);

it('keeps managed authorization and both request paths on production', async () => {
	const plugin = freeagent({ authType: 'managed', sandbox: true });
	expect(plugin.oauthConfig?.authUrl).toBe(
		'https://api.freeagent.com/v2/approve_app',
	);
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://api.freeagent.com/v2/token_endpoint',
	);
	const auth = {
		key: 'stored',
		options: { authType: 'managed', sandbox: true },
	};
	const get = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	await makeFreeAgentRequest('/v2/company', auth, { sandbox: true });
	await makeFreeAgentPaginatedRequest('/v2/users', auth, {}, z.object({}));
	expect(get.mock.calls.map(([url]) => String(url))).toEqual([
		'https://api.freeagent.com/v2/company',
		'https://api.freeagent.com/v2/users',
	]);
});
