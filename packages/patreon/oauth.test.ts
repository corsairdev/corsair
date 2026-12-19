import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { patreon } from './index';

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
