import { AuthMissingError } from 'corsair/core';
import { buildOAuthAuthorizeUrl } from 'corsair/oauth';
import type {
	OuraContext,
	OuraKeyBuilderContext,
	OuraPluginOptions,
} from './index';
import { OURA_SCOPES, oura } from './index';

const plugin = oura<OuraPluginOptions>({
	authType: 'oauth_2',
	key: 'unused-static-key',
});

function oauthContext() {
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'test-id',
			client_secret: 'test-secret',
		}),
		get_access_token: jest.fn().mockResolvedValue('old-access'),
		get_refresh_token: jest.fn().mockResolvedValue('old-refresh'),
		get_expires_at: jest.fn().mockResolvedValue('1'),
		set_access_token: jest.fn(),
		set_refresh_token: jest.fn(),
		set_expires_at: jest.fn(),
		set_scope: jest.fn(),
	};
	// Only the key-manager methods used by local OAuth are needed here.
	const ctx = {
		authType: 'oauth_2',
		tenantId: 'test',
		keys,
	} as unknown as OuraKeyBuilderContext;
	return { keys, ctx };
}

afterEach(() => {
	jest.restoreAllMocks();
});

it('declares managed auth and defaults to all eleven scopes with PKCE', () => {
	expect(plugin.oauthConfig).toMatchObject({
		authUrl: 'https://cloud.ouraring.com/oauth/authorize',
		tokenUrl: 'https://api.ouraring.com/oauth/token',
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		pkce: true,
		scopes: [...OURA_SCOPES],
	});
	expect(plugin.authConfig).toHaveProperty('managed');
});

it('builds a consent URL for the registered redirect and all portal scopes', () => {
	const redirectUri = 'https://app.example/oauth/callback';
	const url = new URL(
		buildOAuthAuthorizeUrl({
			oauthConfig: plugin.oauthConfig!,
			clientId: 'example-client',
			redirectUri,
			state: 'example-state',
			codeVerifier: 'a'.repeat(64),
		}),
	);
	expect(url.searchParams.get('redirect_uri')).toBe(redirectUri);
	expect(url.searchParams.get('state')).toBe('example-state');
	expect(url.searchParams.get('response_type')).toBe('code');
	expect(url.searchParams.get('scope')).toBe(OURA_SCOPES.join(' '));
	expect(url.searchParams.get('code_challenge_method')).toBe('S256');
	expect(url.searchParams.get('code_challenge')).toHaveLength(43);
	expect(url.searchParams.has('client_secret')).toBe(false);
});

it('preserves existing direct access for the default account', async () => {
	const legacy = oura<OuraPluginOptions>({ key: 'existing-key' });
	expect(legacy.options?.authType).toBe('api_key');
	const ctx = { tenantId: 'default' } as OuraKeyBuilderContext;
	await expect(legacy.keyBuilder!(ctx, 'endpoint')).resolves.toBe(
		'existing-key',
	);
});

it('uses a fresh account token without falling back to a static key', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected refresh'));
	const { keys, ctx } = oauthContext();
	keys.get_expires_at.mockResolvedValue(
		String(Math.floor(Date.now() / 1000) + 3600),
	);
	await expect(plugin.keyBuilder!(ctx, 'endpoint')).resolves.toBe('old-access');
	expect(send).not.toHaveBeenCalled();
});

it('refreshes once for concurrent reads and persists the replacement refresh token', async () => {
	const { keys, ctx } = oauthContext();
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			access_token: 'new-access',
			refresh_token: 'new-refresh',
			expires_in: 86400,
		}),
	);
	const read = () => plugin.keyBuilder!(ctx, 'endpoint');
	await expect(Promise.all([read(), read()])).resolves.toEqual([
		'new-access',
		'new-access',
	]);
	expect(send).toHaveBeenCalledTimes(1);
	const [url, init] = send.mock.calls[0]!;
	expect(url).toBe('https://api.ouraring.com/oauth/token');
	expect(init?.method).toBe('POST');
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		grant_type: 'refresh_token',
		refresh_token: 'old-refresh',
		client_id: 'test-id',
		client_secret: 'test-secret',
	});
	expect(keys.set_access_token).toHaveBeenCalledWith('new-access');
	expect(keys.set_refresh_token).toHaveBeenCalledWith('new-refresh');
	expect(keys.set_expires_at).toHaveBeenCalledTimes(1);
});

const hub = {
	apiUrl: 'https://hub.example',
	projectApiKey: 'test-project',
	signingSecret: 'test-signing',
};

it('allows a narrower request without changing the defaults', () => {
	const subset = oura({
		authType: 'oauth_2',
		scopes: ['daily', 'workout', 'daily'],
	});
	expect(subset.oauthConfig?.scopes).toEqual(['daily', 'workout']);
	expect(oura().oauthConfig?.scopes).toEqual([...OURA_SCOPES]);
});

it('uses local OAuth credentials alongside Hub and rejects missing grants', async () => {
	const { keys, ctx } = oauthContext();
	keys.get_expires_at.mockResolvedValue(
		String(Math.floor(Date.now() / 1000) + 3600),
	);
	await expect(plugin.keyBuilder!({ ...ctx, hub }, 'endpoint')).resolves.toBe(
		'old-access',
	);
	await expect(plugin.keyBuilder!({ ...ctx, hub }, 'webhook')).resolves.toBe(
		'test-secret',
	);
	keys.get_expires_at.mockResolvedValue('1');
	keys.get_refresh_token.mockResolvedValue(null);
	await expect(plugin.keyBuilder!(ctx, 'endpoint')).rejects.toBeInstanceOf(
		AuthMissingError,
	);
});

const managed = oura<OuraPluginOptions>({
	authType: 'managed',
	key: 'unused-static-key',
	allowSubscriptionManagement: true,
});

function managedContext() {
	const { keys } = oauthContext();
	// Only the token methods used by the managed resolver are present on this fixture.
	return {
		authType: 'managed',
		tenantId: 'default',
		options: managed.options,
		hub,
		keys,
	} as unknown as OuraKeyBuilderContext;
}

it('rotates a managed token through Hub once and never sends a client secret', async () => {
	const ctx = managedContext();
	if (ctx.authType !== 'managed') throw new Error('Expected a managed fixture');
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			access_token: 'new-access',
			refresh_token: 'new-refresh',
			expires_in: 3600,
		}),
	);
	const read = () => managed.keyBuilder!(ctx, 'endpoint');
	await expect(Promise.all([read(), read()])).resolves.toEqual([
		'new-access',
		'new-access',
	]);
	expect(send).toHaveBeenCalledTimes(1);
	const [url, init] = send.mock.calls[0]!;
	expect(String(url)).toBe('https://hub.example/oauth/refresh');
	expect(JSON.parse(String(init?.body))).toEqual({
		plugin: 'oura',
		tenantId: 'default',
		refresh_token: 'old-refresh',
	});
	expect(ctx.keys.set_refresh_token).toHaveBeenCalledWith('new-refresh');
});

it('keeps managed reads separate from static keys and app-wide permissions', async () => {
	const ctx = managedContext();
	await expect(
		managed.keyBuilder!({ ...ctx, hub: undefined }, 'endpoint'),
	).rejects.toThrow('Hub config');
	await expect(
		managed.keyBuilder!(
			{ ...ctx, meteredOperationId: 'subscriptions.create' },
			'endpoint',
		),
	).rejects.toThrow('local app');
	await expect(managed.keyBuilder!(ctx, 'webhook')).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(
		managed.keyBuilder!({} as OuraKeyBuilderContext, 'endpoint'),
	).rejects.toBeInstanceOf(AuthMissingError);
});

describe.each([plugin, managed])(
	'OAuth reads with $options.authType',
	(instance) => {
		it.each([
			['personal_info', plugin.endpoints!.profile.get],
			['daily_activity', plugin.endpoints!.summary.getActivity],
			['daily_readiness', plugin.endpoints!.summary.getReadiness],
			['daily_sleep', plugin.endpoints!.summary.getSleep],
		] as const)(
			'reads %s with a bearer token without touching the entity database',
			async (resource, read) => {
				const value =
					resource === 'personal_info'
						? { id: 'example' }
						: { data: [{ id: 'example' }] };
				const send = jest
					.spyOn(globalThis, 'fetch')
					.mockResolvedValue(Response.json(value));
				// The read needs only a bearer token and options. Any database access fails this test.
				const ctx = {
					options: instance.options,
					key: 'example-token',
					get db() {
						throw new Error('Unexpected record storage');
					},
				} as unknown as OuraContext;
				await expect(read(ctx, {})).resolves.toEqual(value);
				expect(send).toHaveBeenCalledTimes(1);
				const [url, init] = send.mock.calls[0]!;
				expect(String(url)).toBe(
					'https://api.ouraring.com/v2/usercollection/' + resource,
				);
				expect(new Headers(init?.headers).get('authorization')).toBe(
					'Bearer example-token',
				);
			},
		);
	},
);

it.each([
	{ tenantId: 'west', hasExplicitAccount: false },
	{ tenantId: 'default', hasExplicitAccount: true },
])(
	'uses scoped legacy credentials for $tenantId instead of the global defaults',
	async (scope) => {
		const legacy = oura<OuraPluginOptions>({
			key: 'global-key',
			webhookSecret: 'global-secret',
		});
		// Scoped bearer reads only need the two account-level credential getters.
		const ctx = {
			...scope,
			authType: 'api_key',
			keys: {
				get_api_key: async () => 'local-key',
				get_webhook_signature: async () => 'local-secret',
			},
		} as unknown as OuraKeyBuilderContext;
		await expect(legacy.keyBuilder!(ctx, 'endpoint')).resolves.toBe(
			'local-key',
		);
		await expect(legacy.keyBuilder!(ctx, 'webhook')).resolves.toBe(
			'local-secret',
		);
	},
);
