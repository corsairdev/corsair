import { whoop, whoopAuthConfig } from './index';

const now = () => Math.floor(Date.now() / 1000);

type Plugin = ReturnType<typeof whoop>;
type Ctx = Parameters<NonNullable<Plugin['keyBuilder']>>[0];

// unknown: each test builds only the context fields its auth type reads, so the
// partial context is cast to the keyBuilder's parameter type below.
function resolveKey(plugin: Plugin, ctx: Record<string, unknown>) {
	if (!plugin.keyBuilder) throw new Error('whoop must define keyBuilder');
	return plugin.keyBuilder(ctx as unknown as Ctx, 'endpoint');
}

function managedKeys() {
	return {
		get_access_token: jest.fn().mockResolvedValue('managed-access'),
		get_expires_at: jest.fn().mockResolvedValue(String(now() + 3600)),
		get_refresh_token: jest.fn().mockResolvedValue('managed-refresh'),
		set_access_token: jest.fn().mockResolvedValue(undefined),
		set_refresh_token: jest.fn().mockResolvedValue(undefined),
		set_expires_at: jest.fn().mockResolvedValue(undefined),
	};
}

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

let fetchSpy: jest.SpyInstance;
beforeEach(() => {
	fetchSpy = jest.spyOn(global, 'fetch');
});
afterEach(() => fetchSpy.mockRestore());

describe('whoop managed sign-in', () => {
	it('offers oauth_2 and managed with the same account fields', () => {
		expect(Object.keys(whoopAuthConfig)).toEqual(['oauth_2', 'managed']);
		expect(whoopAuthConfig.managed.account).toEqual(
			whoopAuthConfig.oauth_2.account,
		);
	});

	it('returns the Hub-managed token', async () => {
		const plugin = whoop({ authType: 'managed' });
		await expect(
			resolveKey(plugin, {
				authType: 'managed',
				options: plugin.options,
				tenantId: 'default',
				keys: managedKeys(),
				hub,
			}),
		).resolves.toBe('managed-access');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('does not let a key in options stand in for the managed token', async () => {
		const plugin = whoop({ authType: 'managed', key: 'stale-token' });
		await expect(
			resolveKey(plugin, {
				authType: 'managed',
				options: plugin.options,
				tenantId: 'default',
				keys: managedKeys(),
				hub,
			}),
		).resolves.toBe('managed-access');
	});

	it('requires Hub config for managed auth', async () => {
		const plugin = whoop({ authType: 'managed' });
		await expect(
			resolveKey(plugin, {
				authType: 'managed',
				options: plugin.options,
				tenantId: 'default',
				keys: managedKeys(),
			}),
		).rejects.toThrow('[auth-missing:whoop:managed]');
	});

	it('names managed when the context has no auth type and no credential', async () => {
		const plugin = whoop({ authType: 'managed', key: 'stale-token' });
		await expect(
			resolveKey(plugin, { options: plugin.options, tenantId: 'default' }),
		).rejects.toMatchObject({ name: 'AuthMissingError', authType: 'managed' });
	});

	it('still uses a key in options for the default oauth_2 tenant', async () => {
		const plugin = whoop({ key: 'supplied-token' });
		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'default',
			}),
		).resolves.toBe('supplied-token');
	});
});

describe('disconnecting a WHOOP account', () => {
	const revoke = (key: string | undefined) => {
		const { revokeAccount } = whoop({ authType: 'managed' });
		if (!revokeAccount) throw new Error('whoop must define revokeAccount');
		return revokeAccount(
			{ key, tenantId: 'acme' },
			{ signal: AbortSignal.timeout(1000) },
		);
	};

	it("ends the member's grant at WHOOP with the account's own token", async () => {
		fetchSpy.mockResolvedValue(new Response(null, { status: 204 }));
		await expect(revoke('member-token')).resolves.toBe('revoked');
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0];
		expect(url).toBe('https://api.prod.whoop.com/developer/v2/user/access');
		expect(init.method).toBe('DELETE');
		expect(init.headers.Authorization).toBe('Bearer member-token');
	});

	it('reports a refusal as failed and a missing token as nothing to end', async () => {
		fetchSpy.mockResolvedValue(
			new Response('Authorization was not valid', { status: 401 }),
		);
		await expect(revoke('expired')).resolves.toBe('failed');
		fetchSpy.mockClear();
		await expect(revoke(undefined)).resolves.toBe('noToken');
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});

describe('a supplied token next to stored accounts', () => {
	it('never stands in for an account that was named, as a disconnect does', async () => {
		const plugin = whoop({ key: 'member-a-token' });
		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'default',
				hasExplicitAccount: true,
				keys: {
					...managedKeys(),
					get_access_token: async () => 'member-b-token',
					get_integration_credentials: async () => ({
						client_id: 'id',
						client_secret: 'secret',
					}),
				},
			}),
		).resolves.toBe('member-b-token');
	});
});

describe('managed webhooks', () => {
	it('ignores a webhookSecret option, since only Hub can check a managed event', async () => {
		const plugin = whoop({ authType: 'managed', webhookSecret: 'local' });
		const ctx = { options: plugin.options, tenantId: 'default' };
		// The key builder reads only these fields for a webhook.
		await expect(plugin.keyBuilder!(ctx as never, 'webhook')).resolves.toBe('');
	});

	const body = {
		user_id: 10129,
		id: 'ecfc6a15-4661-442f-a9a4-f160dd7afae8',
		type: 'sleep.updated',
		trace_id: 't-1',
	};
	// The handler reads only the member id, the options and the key; the rest of
	// the plugin context isn't built, so the partial one is cast below.
	const deliver = (request: Record<string, unknown>, stored = '10129') =>
		whoop({ authType: 'managed' }).webhooks!.sleep.updated.handler(
			{
				tenantId: 'acme',
				key: '',
				options: { authType: 'managed' },
				keys: { get_whoop_user_id: async () => stored },
			} as never,
			{
				headers: {},
				payload: body,
				rawBody: JSON.stringify(body),
				...request,
			} as never,
		);

	it('takes an event Hub verified, for the tenant that stored the member only', async () => {
		await expect(deliver({ hubVerified: true })).resolves.toMatchObject({
			success: true,
			data: { user_id: 10129, type: 'sleep.updated' },
		});
		await expect(deliver({ hubVerified: true }, '777')).resolves.toMatchObject({
			success: false,
			statusCode: 200,
		});
	});

	it('refuses an unsigned event Hub did not verify, since a managed tenant has no secret', async () => {
		await expect(deliver({})).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
	});
});
