import { AuthMissingError } from 'corsair/core';
import { aweber } from './index';
import { aweberWebhookKeyOf } from './webhooks';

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
	const plugin = aweber();
	expect(plugin.options?.authType).toBe('oauth_2');
	expect(plugin.authConfig?.managed.account).toEqual(
		plugin.authConfig?.oauth_2.account,
	);
});

it('managed never substitutes an inline key for account storage', async () => {
	const authType = 'managed' as const;
	const plugin = aweber({ authType, key: 'leftover' });
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));
	for (const actual of [authType, undefined] as const) {
		const ctx = context(actual);
		await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).resolves.toBe(
			'stored',
		);
		await expect(
			plugin.keyBuilder?.({ ...ctx, keys: undefined } as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	}
	expect(fetchMock).not.toHaveBeenCalled();
});

it('own-app accounts still take a ready token from the key option', async () => {
	const plugin = aweber({ authType: 'oauth_2', key: 'direct' });
	for (const actual of ['oauth_2', undefined] as const) {
		const ctx = context(actual);
		for (const keys of [ctx.keys, undefined]) {
			await expect(
				plugin.keyBuilder?.({ ...ctx, keys } as never, 'endpoint'),
			).resolves.toBe('direct');
		}
	}
});

it('requires Hub even when a managed access token is cached', async () => {
	const plugin = aweber({ authType: 'managed' });
	const ctx = { ...context('managed'), hub: undefined };
	await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).rejects.toThrow(
		'[auth-missing:aweber:managed]',
	);
});

it.each(['managed', undefined] as const)(
	'refreshes through Hub with ctx.authType %s and saves the new pair',
	async (authType) => {
		const plugin = aweber({ authType: 'managed', key: 'leftover' });
		const ctx = context(authType);
		ctx.keys.get_expires_at = async () => '1';
		const post = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				access_token: 'renewed',
				refresh_token: 'rotated',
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
			plugin: 'aweber',
			tenantId: 'default',
			refresh_token: 'previous',
		});
		expect(ctx.keys.set_access_token).toHaveBeenCalledWith('renewed');
		expect(ctx.keys.set_refresh_token).toHaveBeenCalledWith('rotated');
	},
);

it('links the managed UUID and ignores the default app’s webhook credentials', async () => {
	const plugin = aweber({
		authType: 'managed',
		webhookSecret: 'other-secret',
		accountUuid: 'other-account',
	});
	const uuid = 'b619e767-9de6-43b7-a914-9a8d77a08ee5';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ entries: [{ uuid }] }));
	await expect(
		plugin.oauthWebhookTenantLinkResolver?.({
			access_token: 'stored',
		} as never),
	).resolves.toEqual({ linkType: 'account_uuid', externalId: uuid });
	const ctx = {
		tenantId: 'default',
		keys: {
			get_account_uuid: async () => uuid,
			get_webhook_signature: async () => 'managed-secret',
		},
	};
	const bound = await plugin.keyBuilder?.(ctx as never, 'webhook');
	expect(aweberWebhookKeyOf(bound ?? '')).toEqual({
		secret: 'managed-secret',
		accountUuid: uuid,
	});
});
