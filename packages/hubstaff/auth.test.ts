import { AuthMissingError } from 'corsair/core';
import { runCredentialCheck } from 'corsair/hub';
import { hubstaff } from './index';

// jest-yaml-transform turns the yaml into a plain object.
const { check } = (
	require('./plugin-docs.yaml') as {
		connect: { check: { op: string } | { none: string } };
	}
).connect;

function account(authType?: 'api_key' | 'managed' | 'oauth_2') {
	const stored = {
		access: 'access',
		refresh: 'previous',
		expiresAt: String(Math.floor(Date.now() / 1000) + 3600),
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
			get_webhook_signature: async () => null,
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
// A Hubstaff key is the token beside the stored webhook secrets.
const tokenOf = (key: string) => (JSON.parse(key) as [string, unknown])[0];

afterEach(() => jest.restoreAllMocks());

describe.each(['managed', 'oauth_2'] as const)('%s', (authType) => {
	const plugin = hubstaff({ authType, key: 'manual' });

	it('uses the signed-in token and never the inline key', async () => {
		const ctx = account(authType);
		expect(tokenOf(await plugin.keyBuilder!(ctx as never, 'endpoint'))).toBe(
			'access',
		);
		const empty = account(authType);
		empty.stored.access = '';
		empty.stored.refresh = '';
		await expect(
			plugin.keyBuilder!(empty as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('renews an expired token and keeps the replacement pair', async () => {
		const ctx = account(authType);
		ctx.stored.expiresAt = '1';
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				access_token: 'next',
				refresh_token: 'rotated',
				token_type: 'Bearer',
				expires_in: 3600,
			}),
		);
		expect(tokenOf(await plugin.keyBuilder!(ctx as never, 'endpoint'))).toBe(
			'next',
		);
		expect(ctx.stored).toMatchObject({ access: 'next', refresh: 'rotated' });
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		expect(String(fetchSpy.mock.calls[0]![0])).toBe(
			authType === 'managed'
				? 'https://hub.test/oauth/refresh'
				: 'https://account.hubstaff.com/access_tokens',
		);
	});

	it('packs the token fetched after a 401 like the first one', async () => {
		const ctx = account(authType);
		await plugin.keyBuilder!(ctx as never, 'endpoint');
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ access_token: 'next', expires_in: 3600 }),
			);
		expect(JSON.parse(await ctx._refreshAuth!())).toEqual(['next', null]);
	});
});

it('asks managed for a connection when nothing is stored', async () => {
	await expect(
		hubstaff({ authType: 'managed' }).keyBuilder!({} as never, 'endpoint'),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it('sends what Hubstaff requires on the sign-in link', () => {
	expect(hubstaff().oauthConfig).toMatchObject({
		pkce: true,
		nonce: true,
		scopes: ['openid', 'profile', 'email', 'hubstaff:read', 'hubstaff:write'],
	});
});

it('leaves the refresh token unspent until it is saved', async () => {
	// Hubstaff takes each refresh token once and gives the next one back.
	let valid = 'previous';
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		if (String(url) !== 'https://account.hubstaff.com/access_tokens')
			return Response.json({ user: { id: 1, name: 'Ada' } });
		if (new URLSearchParams(String(init?.body)).get('refresh_token') !== valid)
			return Response.json({ error: 'invalid_grant' }, { status: 400 });
		valid += '+';
		return Response.json({
			access_token: 'next',
			refresh_token: valid,
			expires_in: 86_400,
		});
	});
	const ctx = account('api_key');
	// A form tries the pasted values on a copy, and saves them as they were pasted.
	if ('op' in check)
		await runCredentialCheck(hubstaff(), {
			credentials: { refresh_token: ctx.stored.refresh },
			op: check.op,
		});
	expect(tokenOf(await hubstaff().keyBuilder!(ctx as never, 'endpoint'))).toBe(
		'next',
	);
	expect(ctx.stored.refresh).toBe('previous+');
});
