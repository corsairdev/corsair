import { AuthMissingError } from 'corsair/core';
import { cloudflareEndpointsNested } from './endpoints/catalog';
import type { CloudflareContext } from './index';
import {
	CLOUDFLARE_OAUTH_SCOPES,
	cloudflare,
	cloudflareAuthConfig,
	cloudflareOAuthConfig,
} from './index';

// The OAuth paths: the key builder for oauth_2 and managed, token refresh
// against Cloudflare's token endpoint, and finding the account an OAuth
// token acts on. Only fetch is fake.

const ACCOUNT = '023e105f4ecef8ad9ca31a8372d0c353';
type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: unknown;
};
let calls: Captured[] = [];

// `unknown` because each answer is the route's own JSON.
function replyWith(answer: (url: string) => { status: number; body: unknown }) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		const url = String(input);
		calls.push({
			url,
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		});
		const { status, body } = answer(url);
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

// `unknown` because the result is any JSON value.
const ok = (result: unknown) => ({
	success: true,
	errors: [],
	messages: [],
	result,
});

type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;
const keyBuilderOf = (plugin: ReturnType<typeof cloudflare>) =>
	// `unknown` because the real key builder context is wider than these cases build.
	plugin.keyBuilder as unknown as KeyBuilder;

function oauthKeys(overrides: Record<string, unknown> = {}) {
	const now = Math.floor(Date.now() / 1000);
	return {
		get_integration_credentials: () =>
			Promise.resolve({ client_id: 'cf-client', client_secret: 'cf-secret' }),
		get_access_token: () => Promise.resolve('access-1'),
		get_expires_at: () => Promise.resolve(String(now + 3600)),
		get_refresh_token: () => Promise.resolve('refresh-1'),
		set_access_token: jest.fn().mockResolvedValue(undefined),
		set_expires_at: jest.fn().mockResolvedValue(undefined),
		set_refresh_token: jest.fn().mockResolvedValue(undefined),
		set_scope: jest.fn().mockResolvedValue(undefined),
		...overrides,
	};
}

function endpoint(id: string) {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = cloudflareEndpointsNested;
	for (const part of id.split('.'))
		node = (node as Record<string, unknown>)[part];
	return node as (ctx: CloudflareContext, input: unknown) => Promise<unknown>;
}

function ctx(
	storedAccount: string | null,
	setAccount = jest.fn().mockResolvedValue(undefined),
) {
	return {
		key: 'oauth-access-token',
		options: {},
		keys: {
			get_account_id: () => Promise.resolve(storedAccount),
			set_account_id: setAccount,
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CloudflareContext;
}

beforeEach(() => {
	calls = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

describe('oauth config', () => {
	it('offers api_key (default), oauth_2 and managed, each storing account_id', () => {
		const plugin = cloudflare();
		expect(plugin.options?.authType).toBe('api_key');
		expect(cloudflareAuthConfig).toEqual({
			api_key: { account: ['account_id'] },
			oauth_2: { account: ['account_id'] },
			managed: { account: ['account_id'] },
		});
		expect(plugin.oauthConfig).toEqual(cloudflareOAuthConfig);
	});

	it("uses Cloudflare's endpoints and asks for every scope plus a refresh token", () => {
		expect(cloudflareOAuthConfig.authUrl).toBe(
			'https://dash.cloudflare.com/oauth2/auth',
		);
		expect(cloudflareOAuthConfig.tokenUrl).toBe(
			'https://dash.cloudflare.com/oauth2/token',
		);
		expect(cloudflareOAuthConfig.tokenAuthMethod).toBe('body');
		expect(cloudflareOAuthConfig.scopes).toContain('offline_access');
		expect(cloudflareOAuthConfig.scopes).toContain('dns.write');
		expect(cloudflareOAuthConfig.scopes).toContain('account-settings.read');
		expect(new Set(CLOUDFLARE_OAUTH_SCOPES).size).toBe(
			CLOUDFLARE_OAUTH_SCOPES.length,
		);
	});
});

describe('oauth_2 key builder', () => {
	it('returns the stored access token while it is fresh', async () => {
		replyWith(() => ({ status: 500, body: {} }));
		const key = await keyBuilderOf(cloudflare({ authType: 'oauth_2' }))(
			{ authType: 'oauth_2', keys: oauthKeys(), tenantId: 't1' },
			'endpoint',
		);
		expect(key).toBe('access-1');
		expect(calls).toHaveLength(0);
	});

	it('refreshes an expired token at Cloudflare with the client id and secret in the body', async () => {
		replyWith(() => ({
			status: 200,
			body: {
				access_token: 'access-2',
				refresh_token: 'refresh-2',
				expires_in: 3600,
				token_type: 'bearer',
			},
		}));
		const keys = oauthKeys({ get_expires_at: () => Promise.resolve('1') });
		const key = await keyBuilderOf(cloudflare({ authType: 'oauth_2' }))(
			{ authType: 'oauth_2', keys, tenantId: 't2' },
			'endpoint',
		);
		expect(key).toBe('access-2');
		expect(calls[0]?.url).toBe('https://dash.cloudflare.com/oauth2/token');
		const sent = new URLSearchParams(String(calls[0]?.body));
		expect(sent.get('grant_type')).toBe('refresh_token');
		expect(sent.get('refresh_token')).toBe('refresh-1');
		expect(sent.get('client_id')).toBe('cf-client');
		expect(sent.get('client_secret')).toBe('cf-secret');
		expect(keys.set_access_token).toHaveBeenCalledWith('access-2');
		expect(keys.set_refresh_token).toHaveBeenCalledWith('refresh-2');
	});

	it('asks for a new connection when Cloudflare refuses the refresh token', async () => {
		replyWith(() => ({ status: 400, body: { error: 'invalid_grant' } }));
		await expect(
			keyBuilderOf(cloudflare({ authType: 'oauth_2' }))(
				{
					authType: 'oauth_2',
					keys: oauthKeys({ get_expires_at: () => Promise.resolve('1') }),
					tenantId: 't3',
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('sets a 401 re-mint for core', async () => {
		replyWith(() => ({
			status: 200,
			body: { access_token: 'access-3', expires_in: 3600 },
		}));
		const builderCtx: Record<string, unknown> = {
			authType: 'oauth_2',
			keys: oauthKeys(),
			tenantId: 't4',
		};
		await keyBuilderOf(cloudflare({ authType: 'oauth_2' }))(
			builderCtx,
			'endpoint',
		);
		expect(typeof builderCtx._refreshAuth).toBe('function');
		await expect(
			(builderCtx._refreshAuth as () => Promise<string>)(),
		).resolves.toBe('access-3');
	});
});

describe('managed key builder', () => {
	it('returns the managed access token and sets a 401 re-mint through Hub', async () => {
		const builderCtx: Record<string, unknown> = {
			authType: 'managed',
			keys: oauthKeys(),
			hub: { projectApiKey: 'p', signingSecret: 's' },
			tenantId: 't5',
		};
		await expect(
			keyBuilderOf(cloudflare({ authType: 'managed' }))(builderCtx, 'endpoint'),
		).resolves.toBe('access-1');
		expect(typeof builderCtx._refreshAuth).toBe('function');
	});

	it('needs Hub config', async () => {
		await expect(
			keyBuilderOf(cloudflare({ authType: 'managed' }))(
				{ authType: 'managed', keys: oauthKeys(), tenantId: 't6' },
				'endpoint',
			),
		).rejects.toThrow(/Hub config is required/);
	});

	it('lets the key option win over every auth type', async () => {
		await expect(
			keyBuilderOf(cloudflare({ authType: 'managed', key: 'from-options' }))(
				{ authType: 'managed', keys: oauthKeys(), tenantId: 't7' },
				'endpoint',
			),
		).resolves.toBe('from-options');
	});
});

describe('account for an OAuth token', () => {
	it('uses and stores the only account the token reaches', async () => {
		replyWith((url) =>
			url.includes('/accounts?')
				? { status: 200, body: ok([{ id: ACCOUNT, name: 'Corsair' }]) }
				: { status: 200, body: ok([]) },
		);
		const setAccount = jest.fn().mockResolvedValue(undefined);
		await endpoint('workers.scripts.list')(ctx(null, setAccount), {});
		expect(calls.map((c) => new URL(c.url).pathname)).toEqual([
			'/client/v4/accounts',
			`/client/v4/accounts/${ACCOUNT}/workers/scripts`,
		]);
		expect(calls[0]?.headers.authorization).toBe('Bearer oauth-access-token');
		expect(setAccount).toHaveBeenCalledWith(ACCOUNT);
	});

	it('refuses to guess between several accounts', async () => {
		replyWith(() => ({
			status: 200,
			body: ok([{ id: ACCOUNT }, { id: 'aaaabbbbccccddddeeeeffff00001111' }]),
		}));
		await expect(
			endpoint('workers.scripts.list')(ctx(null), {}),
		).rejects.toThrow(/more than one account/);
		expect(calls).toHaveLength(1);
	});

	it('lets an explicit account_id win without a lookup', async () => {
		replyWith(() => ({ status: 200, body: ok([]) }));
		await endpoint('workers.scripts.list')(ctx(null), {
			account_id: 'aaaabbbbccccddddeeeeffff00001111',
		});
		expect(calls.map((c) => new URL(c.url).pathname)).toEqual([
			'/client/v4/accounts/aaaabbbbccccddddeeeeffff00001111/workers/scripts',
		]);
	});

	it('uses the stored account without a lookup', async () => {
		replyWith(() => ({ status: 200, body: ok([]) }));
		await endpoint('workers.scripts.list')(ctx(ACCOUNT), {});
		expect(calls).toHaveLength(1);
		expect(new URL(String(calls[0]?.url)).pathname).toBe(
			`/client/v4/accounts/${ACCOUNT}/workers/scripts`,
		);
	});
});
