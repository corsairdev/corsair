import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { deckOf } from './fake-drive';
import { powerpoint } from './index';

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
const keyFor = (plugin: ReturnType<typeof powerpoint>, ctx: object) =>
	plugin.keyBuilder!(ctx as never, 'endpoint');

afterEach(() => jest.restoreAllMocks());

describe('Microsoft sign-in settings', () => {
	it('asks Microsoft for the signed-in user files only, with a refresh token', () => {
		expect(powerpoint().oauthConfig).toEqual({
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
			scopes: ['offline_access', 'User.Read', 'Files.ReadWrite'],
		});
		expect(powerpoint().authConfig).toEqual({ oauth_2: {}, managed: {} });
	});
});

describe('one-click sign-in through Hub', () => {
	const plugin = powerpoint({
		authType: 'managed',
		key: 'someone-elses-token',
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
			plugin: 'powerpoint',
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

describe("the customer's own Microsoft app", () => {
	it('keeps a static Graph token to the single-tenant setup', async () => {
		const plugin = powerpoint({ key: 'static-token' });
		await expect(
			keyFor(plugin, { tenantId: 'default', authType: 'oauth_2' }),
		).resolves.toBe('static-token');
		await expect(
			keyFor(plugin, { tenantId: 'north', authType: 'oauth_2' }),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('renews after a 401 at Microsoft, saves the rotated refresh token and retries the call', async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'powerpoint', 'north');
			const app = createCorsair({
				plugins: [powerpoint({ authType: 'oauth_2' })],
				database: db,
				kek: Buffer.alloc(32, 4).toString('base64'),
				multiTenancy: true,
			});
			await app.keys.powerpoint.issue_new_dek();
			await app.keys.powerpoint.set_client_id('test-client');
			await app.keys.powerpoint.set_client_secret('test-secret');
			const tenant = app.withTenant('north').powerpoint;
			await tenant.keys.issue_new_dek();
			await tenant.keys.set_access_token('first');
			await tenant.keys.set_refresh_token('previous');
			const pptx = deckOf([{ title: 'hello' }]);
			const item = {
				id: 'item1',
				name: 'Deck.pptx',
				eTag: '"{item1},1"',
				size: pptx.byteLength,
				parentReference: { driveId: 'drive1' },
			};
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json(
						{ error: { code: 'InvalidAuthenticationToken' } },
						{ status: 401 },
					),
				)
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'second',
						refresh_token: 'rotated',
						expires_in: 3600,
					}),
				)
				.mockResolvedValueOnce(Response.json(item))
				.mockResolvedValueOnce(
					new Response(pptx, {
						headers: { 'content-type': 'application/octet-stream' },
					}),
				)
				// The version check after the download.
				.mockResolvedValueOnce(Response.json({ eTag: item.eTag }));

			const result = await tenant.api.presentations.read({ itemId: 'item1' });
			expect(result.slides[0]?.title).toBe('hello');

			const [first, renew, retried] = wire.mock.calls;
			expect(String(first?.[0])).toBe(String(retried?.[0]));
			expect(String(renew?.[0])).toBe(
				'https://login.microsoftonline.com/common/oauth2/v2.0/token',
			);
			const sent = new URLSearchParams(String(renew?.[1]?.body));
			expect(sent.get('grant_type')).toBe('refresh_token');
			expect(sent.get('refresh_token')).toBe('previous');
			expect(
				wire.mock.calls
					.slice(0, 3)
					.map(([, init]) => new Headers(init?.headers).get('authorization')),
			).toEqual([
				'Bearer first',
				expect.not.stringContaining('first'),
				'Bearer second',
			]);
			expect(await tenant.keys.get_refresh_token()).toBe('rotated');
			expect(await tenant.keys.get_access_token()).toBe('second');
		} finally {
			cleanup();
		}
	});

	it('asks for a sign-in when the tenant has no tokens', async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'powerpoint', 'north');
			const app = createCorsair({
				plugins: [powerpoint({ authType: 'oauth_2' })],
				database: db,
				kek: Buffer.alloc(32, 4).toString('base64'),
				multiTenancy: true,
			});
			await app.keys.powerpoint.issue_new_dek();
			const wire = jest.spyOn(globalThis, 'fetch');
			await expect(
				app.withTenant('north').powerpoint.api.presentations.list({}),
			).rejects.toThrow();
			expect(wire).not.toHaveBeenCalledWith(
				expect.stringContaining('graph.microsoft.com'),
				expect.anything(),
			);
		} finally {
			cleanup();
		}
	});
});
