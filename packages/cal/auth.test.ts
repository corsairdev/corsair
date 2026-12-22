import { createHash } from 'node:crypto';
import type { CalKeyBuilderContext, InternalCalPlugin } from './index';
import {
	cal,
	createCalAuthorization,
	exchangeCalAuthorizationCode,
} from './index';

afterEach(() => jest.restoreAllMocks());

function oauthContext(secret: string | null) {
	let access = 'expired-token';
	let expiry = '1';
	let refresh = 'previous-refresh';
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'fixture-client',
			client_secret: secret,
		}),
		get_access_token: async () => access,
		get_expires_at: async () => expiry,
		get_refresh_token: async () => refresh,
		set_access_token: jest.fn(async (value: string) => {
			access = value;
		}),
		set_expires_at: jest.fn(async (value: string) => {
			expiry = value;
		}),
		set_refresh_token: jest.fn(async (value: string) => {
			refresh = value;
		}),
		set_scope: jest.fn(),
	};
	const ctx = {
		tenantId: 'fixture-tenant',
		authType: 'oauth_2',
		keys,
	} as unknown as CalKeyBuilderContext & {
		_refreshAuth?: () => Promise<string>;
	};
	return { ctx, keys };
}

it('keeps the default API key and separate webhook credential', async () => {
	const ctx = {
		authType: 'api_key',
		keys: {
			get_api_key: async () => 'stored-key',
			get_webhook_signature: async () => 'stored-secret',
		},
	} as unknown as CalKeyBuilderContext;
	const defaultPlugin = cal();
	expect(defaultPlugin.authConfig?.api_key.account).toEqual([
		'organization_id',
		'user_id',
	]);
	await expect(defaultPlugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
		'stored-key',
	);
	await expect(defaultPlugin.keyBuilder?.(ctx, 'webhook')).resolves.toBe(
		'stored-secret',
	);
	const inline: InternalCalPlugin = cal({
		key: 'inline-key',
		webhookSecret: 'inline-secret',
	});
	await expect(inline.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
		'inline-key',
	);
	await expect(inline.keyBuilder?.(ctx, 'webhook')).resolves.toBe(
		'inline-secret',
	);
});

it('uses documented OAuth URLs, user read scopes and explicitly configured team scopes', () => {
	const config = cal({ authType: 'oauth_2' }).oauthConfig;
	expect(config?.authUrl).toBe('https://app.cal.com/auth/oauth2/authorize');
	expect(config?.tokenUrl).toBe('https://api.cal.com/v2/auth/oauth2/token');
	expect(config?.scopes).toEqual([
		'PROFILE_READ',
		'BOOKING_READ',
		'EVENT_TYPE_READ',
		'SCHEDULE_READ',
	]);
	expect(
		cal({ authType: 'oauth_2', oauthScopes: ['TEAM_BOOKING_READ'] }).oauthConfig
			?.scopes,
	).toEqual(['TEAM_BOOKING_READ']);
	expect(() => cal({ oauthScopes: [] })).toThrow('nonempty list');
});

it('generates an S256 verifier for public authorization and exchanges it as JSON', async () => {
	const created = createCalAuthorization({
		clientId: 'fixture-client',
		redirectUri: 'https://example.test/cal',
		state: 'session-state',
		scopes: ['PROFILE_READ', 'BOOKING_READ'],
		publicClient: true,
	});
	const url = new URL(created.url);
	expect(url.searchParams.get('scope')).toBe('PROFILE_READ BOOKING_READ');
	expect(url.searchParams.get('state')).toBe('session-state');
	expect(url.searchParams.get('code_challenge_method')).toBe('S256');
	if (!created.verifier) throw new Error('Missing fixture verifier');
	expect(url.searchParams.get('code_challenge')).toBe(
		createHash('sha256').update(created.verifier).digest('base64url'),
	);

	const fetcher = jest.spyOn(global, 'fetch').mockResolvedValue(
		Response.json({
			access_token: 'new-token',
			refresh_token: 'new-refresh',
		}),
	);
	await expect(
		exchangeCalAuthorizationCode({
			clientId: 'fixture-client',
			code: 'auth-code',
			redirectUri: 'https://example.test/cal',
			verifier: created.verifier,
		}),
	).resolves.toMatchObject({ expires_in: 1800 });
	const [target, init] = fetcher.mock.calls[0] ?? [];
	expect(String(target)).toBe('https://api.cal.com/v2/auth/oauth2/token');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		client_id: 'fixture-client',
		code: 'auth-code',
		redirect_uri: 'https://example.test/cal',
		grant_type: 'authorization_code',
		code_verifier: created.verifier,
	});
});

it.each([null, 'fixture-client-secret'])(
	'refreshes OAuth through the stored key manager (secret %s)',
	async (secret) => {
		const fetcher = jest.spyOn(global, 'fetch').mockImplementation(async () =>
			Response.json({
				access_token: 'next-access',
				refresh_token: 'next-refresh',
				expires_in: 1800,
			}),
		);
		const { ctx, keys } = oauthContext(secret);
		const plugin: InternalCalPlugin = cal({
			authType: 'oauth_2',
			oauthPublicClient: secret === null,
		});
		const keyBuilder = plugin.keyBuilder;
		if (!keyBuilder) throw new Error('Cal key builder missing');
		await expect(keyBuilder(ctx, 'endpoint')).resolves.toBe('next-access');
		await expect(keyBuilder(ctx, 'endpoint')).resolves.toBe('next-access');
		expect(fetcher).toHaveBeenCalledTimes(1);
		expect(keys.set_refresh_token).toHaveBeenCalledWith('next-refresh');
		expect(Number(keys.set_expires_at.mock.calls[0]?.[0])).toBeGreaterThan(
			Date.now() / 1000 + 1700,
		);
		expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
			client_id: 'fixture-client',
			grant_type: 'refresh_token',
			refresh_token: 'previous-refresh',
			...(secret ? { client_secret: secret } : {}),
		});
		await expect(ctx._refreshAuth?.()).resolves.toBe('next-access');
		expect(
			JSON.parse(String(fetcher.mock.calls[1]?.[1]?.body)).refresh_token,
		).toBe('next-refresh');
	},
);

it('deduplicates concurrent public client refreshes', async () => {
	const fetcher = jest.spyOn(global, 'fetch').mockImplementation(async () =>
		Response.json({
			access_token: 'next-access',
			refresh_token: 'next-refresh',
			expires_in: 1800,
		}),
	);
	const { ctx } = oauthContext(null);
	const plugin: InternalCalPlugin = cal({
		authType: 'oauth_2',
		oauthPublicClient: true,
	});
	const keys = await Promise.all([
		plugin.keyBuilder?.(ctx, 'endpoint'),
		plugin.keyBuilder?.(ctx, 'endpoint'),
	]);
	expect(keys).toEqual(['next-access', 'next-access']);
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('gives the token request a deadline that covers the response body', async () => {
	const signal = AbortSignal.abort(new Error('Token request timed out'));
	const timeout = jest.spyOn(AbortSignal, 'timeout').mockReturnValue(signal);
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response('{"access_token":', { status: 200 }));
	await expect(
		exchangeCalAuthorizationCode({
			clientId: 'client',
			redirectUri: 'https://example.test/callback',
			code: 'code',
			clientSecret: 'secret',
		}),
	).rejects.toThrow('Token request timed out');
	expect(fetcher.mock.calls[0]?.[1]?.signal).toBe(signal);
	timeout.mockRestore();
});
