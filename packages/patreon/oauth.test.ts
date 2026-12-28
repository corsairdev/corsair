import { setupCorsair } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { patreon, patreonScopes } from './index';

it('never substitutes the configured personal token for missing OAuth credentials', async () => {
	const client = createCorsair({
		plugins: [patreon({ authType: 'oauth_2', key: 'personal' })],
	});
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(client.patreon.api.identity.get({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(wire).not.toHaveBeenCalled();
});

it('refreshes the selected tenant after a 401 and retries the read with the new token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'patreon', 'north');
		const plugin = patreon({ authType: 'oauth_2', key: 'personal' });
		expect(plugin.oauthConfig).toMatchObject({
			providerName: 'Patreon',
			authUrl: 'https://www.patreon.com/oauth2/authorize',
			tokenUrl: 'https://www.patreon.com/api/oauth2/token',
			scopes: expect.arrayContaining(['identity', 'w:campaigns.webhook']),
			tokenAuthMethod: 'body',
		});
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.patreon.issue_new_dek();
		await app.keys.patreon.set_client_id('test-client');
		await app.keys.patreon.set_client_secret('test-secret');
		const account = app.withTenant('north').patreon;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('first');
		await account.keys.set_refresh_token('previous');
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'second',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					data: { id: '7', type: 'user' },
				}),
			);
		expect(await account.api.identity.get({})).toMatchObject({
			data: { id: '7', type: 'user' },
		});
		expect(wire).toHaveBeenCalledTimes(3);
		const [first, renew, last] = wire.mock.calls;
		expect(String(first?.[0])).toBe(String(last?.[0]));
		expect(String(renew?.[0])).toBe('https://www.patreon.com/api/oauth2/token');
		expect(
			Object.fromEntries(new URLSearchParams(String(renew?.[1]?.body))),
		).toMatchObject({
			client_id: 'test-client',
			client_secret: 'test-secret',
			grant_type: 'refresh_token',
			refresh_token: 'previous',
		});
		expect(
			wire.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer first', null, 'Bearer second']);
		expect(await account.keys.get_refresh_token()).toBe('rotated');
	} finally {
		cleanup();
	}
});
it('can request early access without asking for it on ordinary OAuth connections', () => {
	expect(patreon().oauthConfig?.scopes).not.toContain('campaigns.lives');
	expect(
		patreon({ scopes: ['identity', 'campaigns.lives'] }).oauthConfig?.scopes,
	).toEqual(['identity', 'campaigns.lives']);
});
it('prefers stored credentials, and never falls back for another tenant or a selected account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'patreon', 'north');
		const app = createCorsair({
			plugins: [patreon({ key: 'fallback' })],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			multiTenancy: true,
		});
		const north = app.withTenant('north').patreon;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ data: { id: '1', type: 'user' } }),
			);
		await expect(north.api.identity.get({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(
			app
				.withTenant('default', { accounts: { patreon: 'missing' } })
				.patreon.api.identity.get({}),
		).rejects.toThrow();
		expect(wire).not.toHaveBeenCalled();
		await north.keys.issue_new_dek();
		await north.keys.set_api_key('stored');
		await north.api.identity.get({});
		expect(
			new Headers(wire.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer stored');
	} finally {
		cleanup();
	}
});

describe('sign-in through Hub', () => {
	const identity = 'https://www.patreon.com/api/oauth2/v2/identity';
	const user = { data: { id: '7', type: 'user' } };
	const hub = 'https://hub.test';
	const { db, cleanup } = createTestDatabase();
	const app = createCorsair({
		database: db,
		multiTenancy: true,
		kek: Buffer.alloc(32, 4).toString('base64'),
		hub: {
			apiUrl: hub,
			projectApiKey: 'ck_prod_test',
			signingSecret: 'mock-signing-secret',
		},
		plugins: [patreon({ authType: 'managed', key: 'personal' })],
	});
	const calls = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
	const paths = () =>
		calls.mock.calls.map(([url]) => String(url).split('?')[0]);
	const bearer = (n: number) =>
		new Headers(calls.mock.calls[n]?.[1]?.headers).get('authorization');

	beforeEach(() => {
		calls.mockReset().mockRejectedValue(new Error('Unexpected request'));
		// Status and link reports run in the background and can land in a later test.
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url, init) =>
				/hub\.test\/(connections\/report|.*tenant-link)/.test(String(url))
					? Response.json({ ok: true })
					: calls(url, init),
			);
	});
	beforeAll(async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({}));
		await setupCorsair(app, { tenantId: 'default', silent: true });
		for (const tenantId of ['default', 'ada', 'grace'])
			await processManagedOAuthDelivery(app, {
				plugin: 'patreon',
				tenantId,
				accessToken: `access-${tenantId}`,
				refreshToken: `refresh-${tenantId}`,
				expiresIn: 2678400,
			});
	});
	afterAll(() => cleanup());

	it.each(['default', 'ada'])(
		"sends %s's own token, never the key from the options",
		async (tenant) => {
			calls.mockResolvedValueOnce(Response.json(user));
			await app.withTenant(tenant).patreon.api.identity.get({});
			expect(paths()).toEqual([identity]);
			expect(bearer(0)).toBe(`Bearer access-${tenant}`);
		},
	);

	it('renews through Hub after a 401 and keeps the rotated refresh token', async () => {
		calls
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'new',
					refresh_token: 'rotated',
					expires_in: 2678400,
				}),
			)
			.mockResolvedValueOnce(Response.json(user));
		const grace = app.withTenant('grace').patreon;
		await grace.api.identity.get({});
		expect(paths()).toEqual([identity, `${hub}/oauth/refresh`, identity]);
		expect(bearer(2)).toBe('Bearer new');
		expect(await grace.keys.get_refresh_token()).toBe('rotated');
	});

	it('says why Live needs your own client, before calling Patreon', async () => {
		await expect(
			app.withTenant('ada').patreon.api.lives.get({ liveId: '1' }),
		).rejects.toThrow("Corsair's Patreon client has no early access to Live");
		expect(calls).not.toHaveBeenCalled();
	});

	it('asks for a connection without a database, whatever the key', async () => {
		const bare = createCorsair({
			plugins: [patreon({ authType: 'managed', key: 'personal' })],
		});
		await expect(bare.patreon.api.identity.get({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(calls).not.toHaveBeenCalled();
	});

	it("ignores the scopes option, which is for your own client's consent page", () => {
		expect(
			patreon({ authType: 'managed', scopes: ['campaigns.lives'] }).oauthConfig
				?.scopes,
		).toEqual(patreonScopes);
	});
});
