import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import type { StripeKeyBuilderContext, StripePluginOptions } from './index';
import { stripe } from './index';

// Lives outside api.test.ts, which CI skips (it holds the live API tests).

// The real helper, wrapped so the tests can see that managed asks it.
jest.mock('corsair/hub', () => {
	const actual =
		jest.requireActual<typeof import('corsair/hub')>('corsair/hub');
	return {
		...actual,
		resolveManagedAccessToken: jest.fn(actual.resolveManagedAccessToken),
	};
});

const resolveManaged = jest.mocked(resolveManagedAccessToken);

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);
const aMinuteAgo = () => String(Math.floor(Date.now() / 1000) - 60);

type AuthType = NonNullable<StripePluginOptions['authType']>;

function contextFor(
	authType: AuthType,
	keys: Record<string, unknown>,
	extra: Record<string, unknown> = {},
): StripeKeyBuilderContext {
	return {
		authType,
		options: { authType },
		tenantId: 'tenant-1',
		keys,
		...extra,
	} as unknown as StripeKeyBuilderContext;
}

function managedKeys(stored: {
	accessToken: string | null;
	expiresAt: string | null;
	refreshToken: string | null;
	webhookSignature?: string | null;
}) {
	return {
		get_access_token: jest.fn(async () => stored.accessToken),
		get_expires_at: jest.fn(async () => stored.expiresAt),
		get_refresh_token: jest.fn(async () => stored.refreshToken),
		get_webhook_signature: jest.fn(async () => stored.webhookSignature ?? null),
		set_access_token: jest.fn(async () => {}),
		set_expires_at: jest.fn(async () => {}),
		set_refresh_token: jest.fn(async () => {}),
		set_scope: jest.fn(async () => {}),
	};
}

async function buildKey(
	ctx: StripeKeyBuilderContext,
	source: 'endpoint' | 'webhook' = 'endpoint',
	options: StripePluginOptions = { authType: ctx.authType as AuthType },
): Promise<string> {
	const plugin = stripe(options);
	if (!plugin.keyBuilder) throw new Error('stripe has no keyBuilder');
	return plugin.keyBuilder(ctx, source);
}

let fetchSpy: jest.SpyInstance;

beforeEach(() => {
	resolveManaged.mockClear();
	fetchSpy = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	fetchSpy.mockRestore();
});

describe('Stripe keyBuilder: managed', () => {
	it('asks Hub for a new token when the stored one has expired, and sends it', async () => {
		fetchSpy.mockResolvedValue(
			new Response(
				JSON.stringify({
					access_token: 'hub-minted-token',
					refresh_token: 'rotated-refresh',
					expires_in: 3600,
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const keys = managedKeys({
			accessToken: 'old-token',
			expiresAt: aMinuteAgo(),
			refreshToken: 'old-refresh',
		});
		const ctx = contextFor('managed', keys, { hub });

		await expect(buildKey(ctx)).resolves.toBe('hub-minted-token');

		expect(resolveManaged).toHaveBeenCalledTimes(1);
		expect(resolveManaged).toHaveBeenCalledWith(ctx, 'stripe');

		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
		expect(url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init.body))).toEqual({
			plugin: 'stripe',
			tenantId: 'tenant-1',
			refresh_token: 'old-refresh',
		});

		// Stripe rotates refresh tokens: the new one must replace the old.
		expect(keys.set_access_token).toHaveBeenCalledWith('hub-minted-token');
		expect(keys.set_refresh_token).toHaveBeenCalledWith('rotated-refresh');

		// A 401 can force a refresh and retry.
		expect(typeof (ctx as Record<string, unknown>)._refreshAuth).toBe(
			'function',
		);
	});

	it('sends the stored token while it is still fresh, without calling Hub', async () => {
		const keys = managedKeys({
			accessToken: 'managed-token',
			expiresAt: inAnHour(),
			refreshToken: 'managed-refresh',
		});
		const ctx = contextFor('managed', keys, { hub });

		await expect(buildKey(ctx)).resolves.toBe('managed-token');
		expect(resolveManaged).toHaveBeenCalledWith(ctx, 'stripe');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('fails with a clear message when createCorsair has no hub config', async () => {
		const keys = managedKeys({
			accessToken: 'managed-token',
			expiresAt: inAnHour(),
			refreshToken: 'managed-refresh',
		});
		const ctx = contextFor('managed', keys);

		await expect(buildKey(ctx)).rejects.toThrow(
			'[auth-missing:stripe:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('asks for a reconnect when nothing is stored for the account', async () => {
		const keys = managedKeys({
			accessToken: null,
			expiresAt: null,
			refreshToken: null,
		});
		const ctx = contextFor('managed', keys, { hub });

		const error = await buildKey(ctx).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error).toMatchObject({ pluginId: 'stripe', authType: 'managed' });
		expect(resolveManaged).toHaveBeenCalledWith(ctx, 'stripe');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('uses a stored webhook signing secret for an endpoint the user set up', async () => {
		const keys = managedKeys({
			accessToken: 'managed-token',
			expiresAt: inAnHour(),
			refreshToken: 'managed-refresh',
			webhookSignature: 'whsec_own_endpoint',
		});
		const ctx = contextFor('managed', keys, { hub });

		await expect(buildKey(ctx, 'webhook')).resolves.toBe('whsec_own_endpoint');
		expect(resolveManaged).not.toHaveBeenCalled();
	});

	it('says managed events come through Hub when no webhook secret is stored', async () => {
		const keys = managedKeys({
			accessToken: 'managed-token',
			expiresAt: inAnHour(),
			refreshToken: 'managed-refresh',
		});
		const ctx = contextFor('managed', keys, { hub });

		await expect(buildKey(ctx, 'webhook')).rejects.toThrow(
			'Managed Stripe events arrive through Corsair Hub',
		);
	});
});

describe('Stripe keyBuilder: api_key and oauth_2 are unchanged', () => {
	it('api_key sends the stored secret key', async () => {
		const ctx = contextFor('api_key', {
			get_api_key: async () => 'sk_test_stored',
		});

		await expect(buildKey(ctx)).resolves.toBe('sk_test_stored');
		expect(resolveManaged).not.toHaveBeenCalled();
	});

	it('api_key without a stored key throws AuthMissingError', async () => {
		const ctx = contextFor('api_key', { get_api_key: async () => null });

		const error = await buildKey(ctx).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error).toMatchObject({ pluginId: 'stripe', authType: 'api_key' });
		expect(resolveManaged).not.toHaveBeenCalled();
	});

	it('oauth_2 sends the stored access token and never asks the managed helper', async () => {
		const ctx = contextFor(
			'oauth_2',
			{
				get_integration_credentials: async () => ({
					client_id: 'ca_test',
					client_secret: 'sk_test_app_secret',
					redirect_url: null,
				}),
				get_access_token: async () => 'oauth-access-token',
				get_expires_at: async () => inAnHour(),
				get_refresh_token: async () => 'oauth-refresh',
			},
			{ hub },
		);

		await expect(buildKey(ctx)).resolves.toBe('oauth-access-token');
		expect(resolveManaged).not.toHaveBeenCalled();
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('webhookSecret on the plugin still wins for webhooks', async () => {
		const ctx = contextFor('oauth_2', {
			get_webhook_signature: async () => 'whsec_stored',
		});

		await expect(
			buildKey(ctx, 'webhook', {
				authType: 'oauth_2',
				webhookSecret: 'whsec_option',
			}),
		).resolves.toBe('whsec_option');
	});
});
