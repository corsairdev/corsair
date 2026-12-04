import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { unpackPostHogCredentials } from './client';
import type { PostHogKeyBuilderContext, PostHogPluginOptions } from './index';
import { POSTHOG_OAUTH_SCOPES, posthog } from './index';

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

type AuthType = NonNullable<PostHogPluginOptions['authType']>;

function contextFor(
	authType: AuthType,
	keys: Record<string, unknown>,
	extra: Record<string, unknown> = {},
): PostHogKeyBuilderContext {
	return {
		authType,
		options: { authType },
		tenantId: 'tenant-1',
		keys,
		...extra,
	} as unknown as PostHogKeyBuilderContext;
}

function managedKeys(stored: {
	accessToken: string | null;
	expiresAt: string | null;
	refreshToken: string | null;
	projectId?: string | null;
}) {
	return {
		get_access_token: jest.fn(async () => stored.accessToken),
		get_expires_at: jest.fn(async () => stored.expiresAt),
		get_refresh_token: jest.fn(async () => stored.refreshToken),
		get_project_id: jest.fn(async () => stored.projectId ?? null),
		get_webhook_signature: jest.fn(async () => null),
		set_access_token: jest.fn(async () => {}),
		set_expires_at: jest.fn(async () => {}),
		set_refresh_token: jest.fn(async () => {}),
		set_scope: jest.fn(async () => {}),
	};
}

async function buildKey(
	ctx: PostHogKeyBuilderContext,
	options: PostHogPluginOptions = { authType: ctx.authType as AuthType },
	source: 'endpoint' | 'webhook' = 'endpoint',
): Promise<string> {
	const plugin = posthog(options);
	if (!plugin.keyBuilder) throw new Error('posthog has no keyBuilder');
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

describe('PostHog sign-in through Corsair: plugin shape', () => {
	it('offers api_key and managed, both with a project id', () => {
		const plugin = posthog();
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['project_id'] },
			managed: { account: ['project_id'] },
		});
	});

	it('describes PostHog OAuth: one server for both regions, PKCE, the scope list', () => {
		const plugin = posthog({ authType: 'managed' });
		expect(plugin.oauthConfig).toEqual({
			providerName: 'PostHog',
			authUrl: 'https://oauth.posthog.com/oauth/authorize/',
			tokenUrl: 'https://oauth.posthog.com/oauth/token/',
			pkce: true,
			scopes: POSTHOG_OAUTH_SCOPES,
		});
		expect(POSTHOG_OAUTH_SCOPES).toHaveLength(34);
		expect(new Set(POSTHOG_OAUTH_SCOPES).size).toBe(34);
		// The current-project lookup and capture's project-token lookup.
		expect(POSTHOG_OAUTH_SCOPES).toEqual(
			expect.arrayContaining(['user:read', 'project:read', 'query:read']),
		);
	});
});

describe('PostHog keyBuilder: managed', () => {
	it('sends the stored token with the connection project id, without calling Hub while it is fresh', async () => {
		const keys = managedKeys({
			accessToken: 'pha_managed',
			expiresAt: inAnHour(),
			refreshToken: 'phr_managed',
			projectId: '4242',
		});
		const ctx = contextFor('managed', keys, { hub });

		const packed = await buildKey(ctx);

		expect(unpackPostHogCredentials(packed)).toEqual({
			key: 'pha_managed',
			projectId: '4242',
		});
		expect(resolveManaged).toHaveBeenCalledTimes(1);
		expect(resolveManaged).toHaveBeenCalledWith(ctx, 'posthog');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('asks Hub for a new token when the stored one has expired, and packs it', async () => {
		fetchSpy.mockResolvedValue(
			new Response(
				JSON.stringify({
					access_token: 'pha_minted',
					refresh_token: 'phr_rotated',
					expires_in: 3600,
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const keys = managedKeys({
			accessToken: 'pha_old',
			expiresAt: aMinuteAgo(),
			refreshToken: 'phr_old',
			projectId: '4242',
		});
		const ctx = contextFor('managed', keys, { hub });

		const packed = await buildKey(ctx);

		expect(unpackPostHogCredentials(packed)).toEqual({
			key: 'pha_minted',
			projectId: '4242',
		});
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
		expect(url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init.body))).toEqual({
			plugin: 'posthog',
			tenantId: 'tenant-1',
			refresh_token: 'phr_old',
		});
		expect(keys.set_access_token).toHaveBeenCalledWith('pha_minted');
		expect(keys.set_refresh_token).toHaveBeenCalledWith('phr_rotated');
	});

	it('leaves the project id out when Hub stored none: reads use the current project, writes need project_id', async () => {
		const keys = managedKeys({
			accessToken: 'pha_managed',
			expiresAt: inAnHour(),
			refreshToken: 'phr_managed',
		});
		const ctx = contextFor('managed', keys, { hub });

		const packed = await buildKey(ctx);

		expect(unpackPostHogCredentials(packed)).toEqual({ key: 'pha_managed' });
		expect(keys.get_project_id).toHaveBeenCalled();
	});

	it('takes projectId and host from the plugin options', async () => {
		const keys = managedKeys({
			accessToken: 'pha_managed',
			expiresAt: inAnHour(),
			refreshToken: 'phr_managed',
			projectId: '4242',
		});
		const ctx = contextFor('managed', keys, { hub });

		const packed = await buildKey(ctx, {
			authType: 'managed',
			projectId: '7',
			host: 'https://eu.posthog.com',
		});

		expect(unpackPostHogCredentials(packed)).toEqual({
			key: 'pha_managed',
			projectId: '7',
			host: 'https://eu.posthog.com',
		});
	});

	it('keeps the project and host in the token a 401 retry gets', async () => {
		fetchSpy.mockResolvedValue(
			new Response(
				JSON.stringify({
					access_token: 'pha_after_401',
					refresh_token: 'phr_rotated',
					expires_in: 3600,
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const keys = managedKeys({
			accessToken: 'pha_revoked_but_fresh',
			expiresAt: inAnHour(),
			refreshToken: 'phr_managed',
			projectId: '4242',
		});
		const ctx = contextFor('managed', keys, { hub });

		await buildKey(ctx, {
			authType: 'managed',
			host: 'https://eu.posthog.com',
		});

		const refresh = (ctx as unknown as Record<string, unknown>)._refreshAuth;
		expect(typeof refresh).toBe('function');
		const retried = await (refresh as () => Promise<string>)();
		expect(unpackPostHogCredentials(retried)).toEqual({
			key: 'pha_after_401',
			projectId: '4242',
			host: 'https://eu.posthog.com',
		});
	});

	it('fails with a clear message when createCorsair has no hub config', async () => {
		const keys = managedKeys({
			accessToken: 'pha_managed',
			expiresAt: inAnHour(),
			refreshToken: 'phr_managed',
		});
		const ctx = contextFor('managed', keys);

		await expect(buildKey(ctx)).rejects.toThrow(
			'[auth-missing:posthog:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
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
		expect(error).toMatchObject({ pluginId: 'posthog', authType: 'managed' });
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});

describe('PostHog keyBuilder: api_key is unchanged', () => {
	it('packs the stored key with the stored project id', async () => {
		const ctx = contextFor('api_key', {
			get_api_key: async () => 'phx_stored',
			get_project_id: async () => '12',
		});

		const packed = await buildKey(ctx);

		expect(unpackPostHogCredentials(packed)).toEqual({
			key: 'phx_stored',
			projectId: '12',
		});
		expect(resolveManaged).not.toHaveBeenCalled();
		expect((ctx as unknown as Record<string, unknown>)._refreshAuth).toBe(
			undefined,
		);
	});

	it('personalApiKey on the plugin wins over the stored key', async () => {
		const ctx = contextFor('api_key', {
			get_api_key: async () => 'phx_stored',
			get_project_id: async () => '12',
		});

		const packed = await buildKey(ctx, {
			authType: 'api_key',
			personalApiKey: 'phx_option',
			projectId: '99',
		});

		expect(unpackPostHogCredentials(packed)).toEqual({
			key: 'phx_option',
			projectId: '99',
		});
	});

	it('throws AuthMissingError when no key is stored', async () => {
		const ctx = contextFor('api_key', {
			get_api_key: async () => null,
			get_project_id: async () => null,
		});

		const error = await buildKey(ctx).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error).toMatchObject({ pluginId: 'posthog', authType: 'api_key' });
		expect(resolveManaged).not.toHaveBeenCalled();
	});

	it('still uses the stored webhook signature for webhooks', async () => {
		const ctx = contextFor('managed', {
			get_webhook_signature: async () => 'whsec_stored',
		});

		await expect(
			buildKey(ctx, { authType: 'managed' }, 'webhook'),
		).resolves.toBe('whsec_stored');
		expect(resolveManaged).not.toHaveBeenCalled();
	});
});
