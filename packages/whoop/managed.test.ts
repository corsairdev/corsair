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
