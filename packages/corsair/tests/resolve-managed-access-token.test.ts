import { singleFlight } from '../core/auth/single-flight';
import type { ManagedAccessTokenResult } from '../hub/managed-auth';
import {
	getManagedAccessToken,
	resolveManagedAccessToken,
} from '../hub/managed-auth';
import type { HubConfig } from '../hub/types';

const hub: HubConfig = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

type Stored = {
	access_token: string | null;
	expires_at: string | null;
	refresh_token: string | null;
};

// Only the fields getManagedAccessToken and cacheRefreshedTokens touch.
function stubKeys(stored: Stored) {
	return {
		get_access_token: async () => stored.access_token,
		get_expires_at: async () => stored.expires_at,
		get_refresh_token: async () => stored.refresh_token,
		set_access_token: async (v: string) => {
			stored.access_token = v;
		},
		set_expires_at: async (v: string) => {
			stored.expires_at = v;
		},
		set_refresh_token: async (v: string) => {
			stored.refresh_token = v;
		},
		set_scope: async () => undefined,
	} as unknown as Parameters<typeof resolveManagedAccessToken>[0]['keys'];
}

function jsonResponse(body: unknown) {
	return {
		ok: true,
		status: 200,
		headers: { get: () => 'application/json' },
		text: async () => JSON.stringify(body),
	} as unknown as Response;
}

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);

describe('resolveManagedAccessToken', () => {
	const realFetch = global.fetch;
	afterEach(() => {
		global.fetch = realFetch;
	});

	it('names the plugin when the Hub config is missing', async () => {
		const keys = stubKeys({
			access_token: 'a',
			expires_at: inAnHour(),
			refresh_token: 'r',
		});
		await expect(
			resolveManagedAccessToken({ keys, tenantId: 't' }, 'supabase'),
		).rejects.toThrow('[auth-missing:supabase:managed]');
	});

	it('returns a stored token that is still valid without calling the Hub', async () => {
		let calls = 0;
		global.fetch = (async () => {
			calls += 1;
			return jsonResponse({});
		}) as unknown as typeof fetch;

		const keys = stubKeys({
			access_token: 'still-good',
			expires_at: inAnHour(),
			refresh_token: 'r',
		});
		await expect(
			resolveManagedAccessToken({ keys, hub, tenantId: 't' }, 'supabase'),
		).resolves.toBe('still-good');
		expect(calls).toBe(0);
	});

	it('requires an atomic save before refreshing an account-aware custom store', async () => {
		const keys = stubKeys({
			access_token: 'cached',
			refresh_token: 'original',
			expires_at: inAnHour(),
		});
		keys.getManagedAccountId = async () => 'account';
		const ctx = { keys, hub, tenantId: 't', plugin: 'supabase' };
		global.fetch = jest.fn();
		await expect(getManagedAccessToken(ctx)).resolves.toMatchObject({
			accessToken: 'cached',
		});
		await expect(
			getManagedAccessToken(ctx, { forceRefresh: true }),
		).rejects.toThrow(/saveManagedTokens/);
		expect(global.fetch).not.toHaveBeenCalled();
	});

	it('shares a retained refresh token across an access-only change on a custom store', async () => {
		const stored = {
			access_token: 'old',
			refresh_token: 'original',
			expires_at: inAnHour(),
		};
		const keys = stubKeys(stored);
		const refresh = () =>
			getManagedAccessToken(
				{ keys, hub, tenantId: 't', plugin: 'supabase' },
				{ forceRefresh: true },
			);
		let second:
			| Promise<PromiseSettledResult<ManagedAccessTokenResult>[]>
			| undefined;
		const mint = jest.fn(async () =>
			Response.json({ access_token: 'duplicate' }),
		);
		mint.mockImplementationOnce(async () => {
			stored.access_token = 'reconnected';
			second = Promise.allSettled([refresh()]);
			await new Promise((resolve) => setImmediate(resolve));
			return Response.json({ access_token: 'late', refresh_token: 'next' });
		});
		global.fetch = mint;
		await expect(refresh()).rejects.toThrow(/credentials changed/);
		expect(await second).toMatchObject([{ status: 'rejected' }]);
		expect(mint).toHaveBeenCalledTimes(1);
		expect(stored).toMatchObject({
			access_token: 'reconnected',
			refresh_token: 'next',
		});
	});

	it.each([true, false])(
		'keeps each custom caller bound to its login when a stale retry starts first (%s)',
		async (staleFirst) => {
			const stored = {
				access_token: 'old',
				refresh_token: 'original',
				expires_at: inAnHour(),
			};
			const keys = stubKeys(stored);
			const retry = async () => {
				const target: Parameters<typeof resolveManagedAccessToken>[0] = {
					keys,
					hub,
					tenantId: 't',
				};
				await resolveManagedAccessToken(target, 'supabase');
				return target._refreshAuth as () => Promise<string>;
			};
			const stale = await retry();
			stored.access_token = 'current';
			const current = await retry();
			global.fetch = jest.fn(async () =>
				Response.json({ access_token: 'renewed', refresh_token: 'next' }),
			);
			const results = await Promise.allSettled(
				staleFirst ? [stale(), current()] : [current(), stale()],
			);
			if (!staleFirst) results.reverse();
			expect(results[0]).toMatchObject({ status: 'rejected' });
			expect(results[1]).toEqual({ status: 'fulfilled', value: 'renewed' });
			expect(global.fetch).toHaveBeenCalledTimes(1);
		},
	);

	it('leaves a completed reconnect alone on a setter-only store', async () => {
		const stored = {
			access_token: 'old',
			expires_at: inAnHour(),
			refresh_token: 'original',
		};
		const reconnected = {
			access_token: 'new',
			expires_at: inAnHour(),
			refresh_token: 'new-rt',
		};
		const ctx: Parameters<typeof resolveManagedAccessToken>[0] = {
			keys: stubKeys(stored),
			hub,
			tenantId: 't',
		};
		await resolveManagedAccessToken(ctx, 'supabase');
		global.fetch = async () => {
			Object.assign(stored, reconnected);
			return Response.json({
				access_token: 'late',
				refresh_token: 'late-rt',
				expires_in: 10,
			});
		};
		const retry = ctx._refreshAuth as () => Promise<string>;
		await expect(retry()).rejects.toThrow('Managed credentials changed');
		expect(stored).toEqual(reconnected);
	});

	it.each([
		['new-access', 'replacement'],
		[null, 'replacement'],
	] as const)(
		'handles a retained refresh token with current access %s on a setter-only store',
		async (access, expected) => {
			const stored: Stored = {
				access_token: 'old',
				expires_at: inAnHour(),
				refresh_token: 'original',
			};
			const ctx: Parameters<typeof resolveManagedAccessToken>[0] = {
				keys: stubKeys(stored),
				hub,
				tenantId: 't',
			};
			await resolveManagedAccessToken(ctx, 'supabase');
			const expires = inAnHour();
			global.fetch = async () => {
				stored.access_token = access;
				stored.expires_at = expires;
				return Response.json({
					access_token: 'late',
					refresh_token: 'replacement',
					expires_in: 10,
				});
			};
			const retry = ctx._refreshAuth as () => Promise<string>;
			await expect(retry()).rejects.toThrow('Managed credentials changed');
			expect(stored).toEqual({
				access_token: access,
				refresh_token: expected,
				expires_at: expires,
			});
		},
	);

	it.each([false, true])(
		'rejects a different account after a cache hit with custom single_flight %s',
		async (ownFlight) => {
			const keys = stubKeys({
				access_token: 'cached',
				refresh_token: 'original',
				expires_at: inAnHour(),
			});
			let account = 'first';
			keys.getManagedAccountId = async () => account;
			// The original snapshot completes as the default changes. Both
			// callers already joined it before the next lookup can run.
			keys.get_access_token = async () => {
				const token = account;
				await Promise.resolve();
				account = 'second';
				return token;
			};
			keys.get_refresh_token = async () => account + '-rt';
			if (ownFlight)
				keys.single_flight = (name, run) => singleFlight(keys, name, run);
			const ctx = { keys, hub, tenantId: 't', plugin: 'supabase' };
			const mint = jest.fn(async () => Response.json({ access_token: 'late' }));
			global.fetch = mint;
			const routine = getManagedAccessToken(ctx);
			const retry = getManagedAccessToken(ctx, { forceRefresh: true });
			const result = await routine;
			expect(result.refreshed).toBe(false);
			expect(result.accessToken).toBe('first');
			await expect(retry).rejects.toThrow('Managed account changed');
			expect(mint).not.toHaveBeenCalled();
		},
	);

	it('attaches a 401 retry that forces a Hub refresh for this plugin', async () => {
		let sentBody: Record<string, unknown> | null = null;
		global.fetch = (async (_url: string, init: RequestInit) => {
			sentBody = JSON.parse(String(init.body));
			return jsonResponse({ access_token: 'rotated', expires_in: 3600 });
		}) as unknown as typeof fetch;

		const stored: Stored = {
			access_token: 'still-good',
			expires_at: inAnHour(),
			refresh_token: 'managed-rt',
		};
		const ctx: Parameters<typeof resolveManagedAccessToken>[0] = {
			keys: stubKeys(stored),
			hub,
			tenantId: 'tenant-1',
		};

		await resolveManagedAccessToken(ctx, 'supabase');
		const retry = ctx._refreshAuth as () => Promise<string>;
		expect(typeof retry).toBe('function');

		await expect(retry()).resolves.toBe('rotated');
		expect(sentBody).toEqual({
			plugin: 'supabase',
			tenantId: 'tenant-1',
			refresh_token: 'managed-rt',
		});
		expect(stored.access_token).toBe('rotated');
	});
});
