import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { resolveTimelyAccountId } from './endpoints/shared';
import * as timeEntries from './endpoints/time-entries';
import { timely } from './index';

// Observe the context Timely passes to the real resolver, including its
// no-expiry wrapper. The endpoint receives a copy of the callback later.
jest.mock('corsair/hub', () => {
	const hub = jest.requireActual<typeof import('corsair/hub')>('corsair/hub');
	return {
		...hub,
		resolveManagedAccessToken: jest.fn(hub.resolveManagedAccessToken),
	};
});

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
	const plugin = timely();
	expect(plugin.options?.authType).toBe('oauth_2');
	expect(plugin.authConfig?.managed?.account).toEqual(
		plugin.authConfig?.oauth_2?.account,
	);
});

it('managed never substitutes an inline key for account storage', async () => {
	const authType = 'managed' as const;
	const plugin = timely({ authType, key: 'leftover' });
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
	const plugin = timely({ authType: 'oauth_2', key: 'direct' });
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
	const plugin = timely({ authType: 'managed' });
	const ctx = { ...context('managed'), hub: undefined };
	await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).rejects.toThrow(
		'[auth-missing:timely:managed]',
	);
});

it.each(['managed', undefined] as const)(
	'refreshes through Hub with ctx.authType %s and saves the new pair',
	async (authType) => {
		const plugin = timely({ authType: 'managed', key: 'leftover' });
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
			plugin: 'timely',
			tenantId: 'default',
			refresh_token: 'previous',
		});
		expect(ctx.keys.set_access_token).toHaveBeenCalledWith('renewed');
		expect(ctx.keys.set_refresh_token).toHaveBeenCalledWith('rotated');
	},
);

it('keeps a non-expiring token until a 401 requests a refresh', async () => {
	const plugin = timely({ authType: 'managed' });
	const ctx = {
		...context('managed'),
		_refreshAuth: undefined as (() => Promise<string>) | undefined,
	};
	ctx.keys.get_expires_at = async () => null;
	const post = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			access_token: 'renewed',
			refresh_token: 'rotated',
			token_type: 'Bearer',
		}),
	);
	await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).resolves.toBe(
		'stored',
	);
	expect(post).not.toHaveBeenCalled();
	await expect(ctx._refreshAuth?.()).resolves.toBe('renewed');
	expect(ctx.keys.set_refresh_token).toHaveBeenCalledWith('rotated');
	// No made-up expiry: later calls keep the renewed token until a 401.
	expect(ctx.keys.set_expires_at).not.toHaveBeenCalled();
});

it('binds the managed retry only after reading the non-expiring account token', async () => {
	const plugin = timely({ authType: 'managed' });
	const ctx = {
		...context('managed'),
		_refreshAuth: undefined as (() => Promise<string>) | undefined,
	};
	ctx.keys.get_expires_at = async () => null;
	const resolver = jest.mocked(resolveManagedAccessToken).mockClear();
	ctx.keys.get_access_token = async () => {
		expect(resolver).toHaveBeenCalledTimes(1);
		expect(resolver.mock.calls[0]![0]._refreshAuth).toBeUndefined();
		return 'selected';
	};
	await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).resolves.toBe(
		'selected',
	);
	expect(ctx._refreshAuth).toBeDefined();
	expect(ctx._refreshAuth).toBe(resolver.mock.calls[0]![0]._refreshAuth);
});

it('keeps a token fetched for an account with only a refresh token', async () => {
	const plugin = timely({ authType: 'managed' });
	const base = context('managed');
	const ctx = {
		...base,
		_refreshAuth: undefined as (() => Promise<string>) | undefined,
		keys: {
			...base.keys,
			get_access_token: async () => null,
			get_expires_at: async () => null,
		},
	};
	const post = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			access_token: 'renewed',
			refresh_token: 'rotated',
			token_type: 'Bearer',
		}),
	);
	await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).resolves.toBe(
		'renewed',
	);
	expect(post).toHaveBeenCalledTimes(1);
	expect(ctx.keys.set_access_token).toHaveBeenCalledWith('renewed');
	expect(ctx.keys.set_refresh_token).toHaveBeenCalledWith('rotated');
	expect(ctx.keys.set_expires_at).not.toHaveBeenCalled();
	expect(ctx._refreshAuth).toBeDefined();
});

it.each(['stored secret', 'secret in Hub'])(
	'own app, %s: a refreshed token without an expiry keeps having none',
	async (where) => {
		const plugin = timely();
		const base = context('oauth_2');
		const local = where === 'stored secret';
		const ctx = {
			...base,
			hub: local ? undefined : base.hub,
			_refreshAuth: undefined as (() => Promise<string>) | undefined,
			keys: {
				...base.keys,
				get_expires_at: async () => null,
				get_integration_credentials: async () => ({
					client_id: 'test',
					client_secret: local ? 'test' : null,
				}),
			},
		};
		const post = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				access_token: 'renewed',
				refresh_token: 'rotated',
				token_type: 'Bearer',
			}),
		);
		await expect(plugin.keyBuilder?.(ctx as never, 'endpoint')).resolves.toBe(
			'stored',
		);
		expect(post).not.toHaveBeenCalled();
		await expect(ctx._refreshAuth?.()).resolves.toBe('renewed');
		expect(ctx.keys.set_refresh_token).toHaveBeenCalledWith('rotated');
		expect(ctx.keys.set_expires_at).not.toHaveBeenCalled();
	},
);

describe('a write refused with 401', () => {
	const bearer = (call: Parameters<typeof fetch>) =>
		new Headers(call[1]?.headers).get('authorization');
	const refused = () => Response.json({}, { status: 401 });

	it('renews the token and sends that request again, once', async () => {
		const refresh = jest.fn(async () => 'renewed');
		const ctx = {
			$getAccountId: async () => 'account',
			key: 'old',
			options: { authType: 'managed', accountId: 12 },
			_refreshAuth: refresh,
		};
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(refused())
			.mockResolvedValueOnce(refused());
		await expect(
			timeEntries.remove(ctx as never, { id: 7 }),
		).rejects.toMatchObject({ status: 401 });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(spy.mock.calls.map(bearer)).toEqual([
			'Bearer old',
			'Bearer renewed',
		]);
		expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual([
			'DELETE',
			'DELETE',
		]);
	});

	it('renews during the workspace lookup and writes with the new token', async () => {
		const refresh = jest.fn(async () => 'renewed-for-write');
		const save = jest.fn();
		const ctx = {
			$getAccountId: async () => 'account',
			key: 'old-for-write',
			options: { authType: 'managed' },
			keys: { set_account_id: save },
			_refreshAuth: refresh,
		};
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(refused())
			.mockResolvedValueOnce(Response.json([{ id: 12 }]))
			.mockResolvedValueOnce(Response.json({}));
		await timeEntries.remove(ctx as never, { id: 7 });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(save).not.toHaveBeenCalled();
		expect(spy.mock.calls.map(bearer)).toEqual([
			'Bearer old-for-write',
			'Bearer renewed-for-write',
			'Bearer renewed-for-write',
		]);
	});

	it('leaves other errors alone', async () => {
		const refresh = jest.fn(async () => 'renewed');
		const ctx = {
			$getAccountId: async () => 'account',
			key: 'old',
			options: { authType: 'managed', accountId: 12 },
			_refreshAuth: refresh,
		};
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}, { status: 422 }));
		await expect(
			timeEntries.remove(ctx as never, { id: 7 }),
		).rejects.toMatchObject({ status: 422 });
		expect(refresh).not.toHaveBeenCalled();
		expect(spy).toHaveBeenCalledTimes(1);
	});
});

it('finds the only workspace without storing it and never guesses between workspaces', async () => {
	const save = jest.fn();
	const ctx = {
		options: { authType: 'managed' },
		keys: { set_account_id: save },
		key: 'multiple',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([{ id: 12 }, { id: 34 }]))
		.mockResolvedValueOnce(Response.json([{ id: 12 }]));
	await expect(resolveTimelyAccountId(ctx as never)).rejects.toThrow(
		'2 workspaces',
	);
	await expect(
		resolveTimelyAccountId({ ...ctx, key: 'only' } as never),
	).resolves.toBe('12');
	// Stored, it would outlive a reconnect with another Timely login.
	expect(save).not.toHaveBeenCalled();
});

it('uses the managed account’s webhook signature even with a default secret configured', async () => {
	const plugin = timely({ authType: 'managed', webhookSecret: 'other' });
	const ctx = { keys: { get_webhook_signature: async () => 'account-secret' } };
	await expect(plugin.keyBuilder?.(ctx as never, 'webhook')).resolves.toBe(
		'account-secret',
	);
});
