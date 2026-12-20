import { AuthMissingError } from 'corsair/core';
import { buildOAuthAuthorizeUrl } from 'corsair/oauth';
import type {
	OuraContext,
	OuraKeyBuilderContext,
	OuraPluginOptions,
} from './index';
import { oura } from './index';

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

it('uses the registered scopes and PKCE without declaring managed auth', () => {
	expect(plugin.oauthConfig).toMatchObject({
		authUrl: 'https://cloud.ouraring.com/oauth/authorize',
		tokenUrl: 'https://api.ouraring.com/oauth/token',
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		pkce: true,
		scopes: ['email', 'personal', 'daily'],
	});
	expect(plugin.authConfig).not.toHaveProperty('managed');
});

it('builds a consent URL for the registered redirect and a subset of the app scopes', () => {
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
	expect(url.searchParams.get('scope')).toBe('email personal daily');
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
	const { keys, ctx } = oauthContext();
	keys.get_expires_at.mockResolvedValue(
		String(Math.floor(Date.now() / 1000) + 3600),
	);
	await expect(plugin.keyBuilder!(ctx, 'endpoint')).resolves.toBe('old-access');
	expect(keys.get_refresh_token).not.toHaveBeenCalled();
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

it('refuses hosted refresh and missing grants, and verifies deliveries with the app secret', async () => {
	const { keys, ctx } = oauthContext();
	keys.get_refresh_token.mockResolvedValue(null);
	await expect(
		plugin.keyBuilder!(
			{ ...ctx, hub: {} as NonNullable<typeof ctx.hub> },
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(keys.get_access_token).not.toHaveBeenCalled();
	await expect(plugin.keyBuilder!(ctx, 'endpoint')).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(plugin.keyBuilder!(ctx, 'webhook')).resolves.toBe('test-secret');
});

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
		const ctx = {
			options: plugin.options,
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
