import { AuthMissingError } from 'corsair/core';
import { FABRIC_SCOPES, microsoftfabric } from './index';

const HUB = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'test-project',
	signingSecret: 'test-secret',
};

/** A one-click account as core hands it to the key builder. */
function account(expiresInSeconds: number) {
	const stored = {
		access: 'signed-in-token',
		refresh: 'first-refresh',
		expiresAt: String(Math.floor(Date.now() / 1000) + expiresInSeconds),
	};
	return {
		stored,
		authType: 'managed' as const,
		tenantId: 'default',
		hub: HUB,
		_refreshAuth: undefined as (() => Promise<string>) | undefined,
		keys: {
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
		},
	};
}

// Safe: the key builder reads only the fields `account` sets, so the rest of
// core's context type is left out.
const keyFor = (plugin: ReturnType<typeof microsoftfabric>, ctx: object) =>
	plugin.keyBuilder!(ctx as never, 'endpoint');

afterEach(() => jest.restoreAllMocks());

describe('microsoftfabric one-click sign-in', () => {
	const plugin = microsoftfabric({
		authType: 'managed',
		key: 'someone-elses-token',
	});

	it('declares managed sign-in', () => {
		expect(plugin.authConfig).toHaveProperty('managed', {});
	});

	it("uses the account's own token, never the static key", async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		await expect(keyFor(plugin, account(3600))).resolves.toBe(
			'signed-in-token',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('renews an expired token through Hub and keeps the new refresh token', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				access_token: 'renewed-token',
				refresh_token: 'second-refresh',
				expires_in: 3600,
			}),
		);
		const ctx = account(-60);
		await expect(keyFor(plugin, ctx)).resolves.toBe('renewed-token');
		expect(ctx.stored.refresh).toBe('second-refresh');
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(String(url)).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init?.body))).toEqual({
			plugin: 'microsoftfabric',
			tenantId: 'default',
			refresh_token: 'first-refresh',
		});
	});

	it('renews once more when a call is refused', async () => {
		const ctx = account(3600);
		await keyFor(plugin, ctx);
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ access_token: 'renewed-token', expires_in: 3600 }),
			);
		await expect(ctx._refreshAuth?.()).resolves.toBe('renewed-token');
	});

	it('asks for a sign-in when core has no account storage, even with a static key set', async () => {
		await expect(
			keyFor(plugin, { tenantId: 'default', hub: HUB }),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('stays one-click when core leaves the auth type out', async () => {
		const ctx = { ...account(3600), authType: undefined };
		await expect(keyFor(plugin, ctx)).resolves.toBe('signed-in-token');
	});

	it('asks for a sign-in when the account has none, even with a static key set', async () => {
		const ctx = account(3600);
		ctx.stored.access = '';
		ctx.stored.refresh = '';
		await expect(keyFor(plugin, ctx)).rejects.toBeInstanceOf(AuthMissingError);
	});
});

// Entra answers AADSTS650053 to a scope it doesn't have, and refuses the whole sign-in.
it('asks for no scope Entra does not have', () => {
	const asked = microsoftfabric().oauthConfig?.scopes ?? [];
	expect(asked).toEqual(['offline_access', ...FABRIC_SCOPES]);
	for (const missing of ['Domain.Read.All', 'Tag.Read.All']) {
		expect(asked).not.toContain(`https://api.fabric.microsoft.com/${missing}`);
	}
});
