import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import type { CalKeyBuilderContext, CalPluginOptions } from './index';
import { cal } from './index';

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

type Stored = {
	accessToken: string | null;
	expiresAt: string | null;
	refreshToken: string | null;
};

// No get_integration_credentials: a managed connection has no client id or
// secret of its own, so reading them would throw.
function managedKeys(stored: Stored) {
	return {
		get_access_token: jest.fn(async () => stored.accessToken),
		get_expires_at: jest.fn(async () => stored.expiresAt),
		get_refresh_token: jest.fn(async () => stored.refreshToken),
		get_webhook_signature: jest.fn(async () => 'stored-secret'),
		set_access_token: jest.fn(async (value: string) => {
			stored.accessToken = value;
		}),
		set_expires_at: jest.fn(async (value: string) => {
			stored.expiresAt = value;
		}),
		set_refresh_token: jest.fn(async (value: string) => {
			stored.refreshToken = value;
		}),
		set_scope: jest.fn(async () => {}),
	};
}

function managedContext(
	keys: ReturnType<typeof managedKeys>,
	extra: Record<string, unknown> = { hub },
) {
	return {
		authType: 'managed',
		options: { authType: 'managed' },
		tenantId: 'tenant-1',
		keys,
		...extra,
	} as unknown as CalKeyBuilderContext & {
		_refreshAuth?: () => Promise<string>;
	};
}

async function buildKey(
	ctx: CalKeyBuilderContext,
	options: CalPluginOptions = { authType: 'managed' },
	source: 'endpoint' | 'webhook' = 'endpoint',
): Promise<string> {
	const plugin = cal(options);
	if (!plugin.keyBuilder) throw new Error('Cal key builder missing');
	return plugin.keyBuilder(ctx, source);
}

function hubTokens(body: Record<string, unknown>, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

let fetchSpy: jest.SpyInstance;

beforeEach(() => {
	resolveManaged.mockClear();
	fetchSpy = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	fetchSpy.mockRestore();
});

describe('Cal sign-in through Corsair: plugin shape', () => {
	it('keeps api_key as the default and offers managed with the same account fields', () => {
		expect(cal().options?.authType).toBe('api_key');
		expect(cal().authConfig).toEqual({
			api_key: { account: ['organization_id', 'user_id'] },
			oauth_2: { account: ['organization_id', 'user_id'] },
			managed: { account: ['organization_id', 'user_id'] },
		});
		expect(cal({ authType: 'managed' }).options?.authType).toBe('managed');
	});
});

describe('Cal keyBuilder: managed', () => {
	it('returns the stored token while it is fresh, without calling Hub', async () => {
		const keys = managedKeys({
			accessToken: 'cal-managed-access',
			expiresAt: inAnHour(),
			refreshToken: 'cal-managed-refresh',
		});
		const ctx = managedContext(keys);

		await expect(buildKey(ctx)).resolves.toBe('cal-managed-access');
		expect(resolveManaged).toHaveBeenCalledTimes(1);
		expect(resolveManaged).toHaveBeenCalledWith(ctx, 'cal');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('asks Hub for a new token once the stored one expires, and keeps the rotated refresh token', async () => {
		fetchSpy.mockResolvedValue(
			hubTokens({
				access_token: 'cal-minted-access',
				refresh_token: 'cal-rotated-refresh',
				expires_in: 1800,
				scope: 'PROFILE_READ BOOKING_READ',
			}),
		);
		const keys = managedKeys({
			accessToken: 'cal-old-access',
			expiresAt: aMinuteAgo(),
			refreshToken: 'cal-old-refresh',
		});
		const ctx = managedContext(keys);

		await expect(buildKey(ctx)).resolves.toBe('cal-minted-access');

		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
		expect(url).toBe('https://hub.test/oauth/refresh');
		expect(new Headers(init.headers).get('authorization')).toBe(
			'Bearer ck_prod_test',
		);
		expect(JSON.parse(String(init.body))).toEqual({
			plugin: 'cal',
			tenantId: 'tenant-1',
			refresh_token: 'cal-old-refresh',
		});
		expect(keys.set_access_token).toHaveBeenCalledWith('cal-minted-access');
		expect(keys.set_refresh_token).toHaveBeenCalledWith('cal-rotated-refresh');
		expect(keys.set_scope).toHaveBeenCalledWith('PROFILE_READ BOOKING_READ');
		// Cal access tokens last 30 minutes.
		const expiresAt = Number(keys.set_expires_at.mock.calls[0]?.[0]);
		expect(expiresAt).toBeGreaterThan(Date.now() / 1000 + 1700);
		expect(expiresAt).toBeLessThanOrEqual(Date.now() / 1000 + 1800);
	});

	it('forces a refresh through Hub after a 401, using the refresh token from the last refresh', async () => {
		fetchSpy
			.mockResolvedValueOnce(
				hubTokens({
					access_token: 'cal-first-access',
					refresh_token: 'cal-first-refresh',
					expires_in: 1800,
				}),
			)
			.mockResolvedValueOnce(
				hubTokens({
					access_token: 'cal-second-access',
					refresh_token: 'cal-second-refresh',
					expires_in: 1800,
				}),
			);
		const keys = managedKeys({
			accessToken: 'cal-old-access',
			expiresAt: aMinuteAgo(),
			refreshToken: 'cal-old-refresh',
		});
		const ctx = managedContext(keys);

		await expect(buildKey(ctx)).resolves.toBe('cal-first-access');
		await expect(ctx._refreshAuth?.()).resolves.toBe('cal-second-access');

		expect(fetchSpy).toHaveBeenCalledTimes(2);
		const second = fetchSpy.mock.calls[1] as [string, RequestInit];
		expect(JSON.parse(String(second[1].body)).refresh_token).toBe(
			'cal-first-refresh',
		);
		expect(keys.set_refresh_token).toHaveBeenLastCalledWith(
			'cal-second-refresh',
		);
	});

	it('shares one Hub refresh between concurrent calls', async () => {
		fetchSpy.mockResolvedValue(
			hubTokens({
				access_token: 'cal-minted-access',
				refresh_token: 'cal-rotated-refresh',
				expires_in: 1800,
			}),
		);
		const keys = managedKeys({
			accessToken: 'cal-old-access',
			expiresAt: aMinuteAgo(),
			refreshToken: 'cal-old-refresh',
		});
		const ctx = managedContext(keys);

		await expect(Promise.all([buildKey(ctx), buildKey(ctx)])).resolves.toEqual([
			'cal-minted-access',
			'cal-minted-access',
		]);
		expect(fetchSpy).toHaveBeenCalledTimes(1);
	});

	it('says the hub config is missing when createCorsair has no hub', async () => {
		const keys = managedKeys({
			accessToken: 'cal-managed-access',
			expiresAt: inAnHour(),
			refreshToken: 'cal-managed-refresh',
		});

		await expect(buildKey(managedContext(keys, {}))).rejects.toThrow(
			'[auth-missing:cal:managed]: Hub config is required for managed auth',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('asks to connect when the tenant has no managed tokens', async () => {
		const keys = managedKeys({
			accessToken: null,
			expiresAt: null,
			refreshToken: null,
		});

		const failure = buildKey(managedContext(keys));
		await expect(failure).rejects.toBeInstanceOf(AuthMissingError);
		await expect(failure).rejects.toThrow('cal');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('asks to reconnect when Hub no longer has the connection', async () => {
		fetchSpy.mockResolvedValue(
			hubTokens({ error: 'Managed OAuth connection not found' }, 404),
		);
		const keys = managedKeys({
			accessToken: 'cal-old-access',
			expiresAt: aMinuteAgo(),
			refreshToken: 'cal-old-refresh',
		});

		await expect(buildKey(managedContext(keys))).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(keys.set_access_token).not.toHaveBeenCalled();
	});

	it('still verifies webhooks with the stored signing secret', async () => {
		const keys = managedKeys({
			accessToken: 'cal-managed-access',
			expiresAt: inAnHour(),
			refreshToken: 'cal-managed-refresh',
		});

		await expect(
			buildKey(managedContext(keys), { authType: 'managed' }, 'webhook'),
		).resolves.toBe('stored-secret');
		expect(resolveManaged).not.toHaveBeenCalled();
	});
});
