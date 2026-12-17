import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { nylas } from './index';

it('never substitutes the configured personal token for missing OAuth credentials', async () => {
	const client = createCorsair({
		plugins: [nylas({ authType: 'oauth_2', key: 'personal' })],
	});
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		client.nylas.api.messages.list({ grant_id: 'grant_1', limit: 1 }),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(wire).not.toHaveBeenCalled();
});

it('refreshes the selected tenant after a 401 and retries the read with the new token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'nylas', 'north');
		const plugin = nylas({ authType: 'oauth_2', key: 'personal' });
		expect(plugin.oauthConfig).toMatchObject({
			providerName: 'Nylas',
			authUrl: 'https://api.us.nylas.com/v3/connect/auth',
			tokenUrl: 'https://api.us.nylas.com/v3/connect/token',
			scopes: [],
			tokenAuthMethod: 'body',
		});
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.nylas.issue_new_dek();
		await app.keys.nylas.set_client_id('test-client');
		await app.keys.nylas.set_client_secret('test-secret');
		const account = app.withTenant('north').nylas;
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
			.mockResolvedValueOnce(Response.json({ data: [] }));
		expect(
			await account.api.messages.list({ grant_id: 'grant_1', limit: 1 }),
		).toMatchObject({ data: [] });
		expect(wire).toHaveBeenCalledTimes(3);
		const [first, renew, last] = wire.mock.calls;
		expect(String(first?.[0])).toBe(String(last?.[0]));
		expect(String(renew?.[0])).toBe(
			'https://api.us.nylas.com/v3/connect/token',
		);
		expect(JSON.parse(String(renew?.[1]?.body))).toMatchObject({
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

it('routes a stored API key to the configured EU region and uses the same region for OAuth', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'nylas');
		const plugin = nylas({ region: 'eu', key: 'fallback' });
		expect(plugin.oauthConfig?.tokenUrl).toBe(
			'https://api.eu.nylas.com/v3/connect/token',
		);
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [plugin],
		}).nylas;
		await app.keys.issue_new_dek();
		await app.keys.set_api_key('stored');
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await app.api.messages.list({ grant_id: 'grant_1' });
		expect(String(wire.mock.calls[0]?.[0])).toBe(
			'https://api.eu.nylas.com/v3/grants/grant_1/messages',
		);
		expect(
			new Headers(wire.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer stored');
		await app.keys.set_region('us');
		wire.mockResolvedValueOnce(Response.json({ data: [] }));
		await app.api.messages.list({ grant_id: 'grant_1' });
		expect(String(wire.mock.calls[1]?.[0])).toBe(
			'https://api.us.nylas.com/v3/grants/grant_1/messages',
		);
	} finally {
		cleanup();
	}
});

it('does not route another tenant through the default API key region', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'nylas', 'north');
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			plugins: [nylas({ region: 'eu', key: 'fallback' })],
		}).withTenant('north').nylas;
		await app.keys.issue_new_dek();
		await app.keys.set_api_key('stored');
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await app.api.messages.list({ grant_id: 'grant_2' });
		expect(String(wire.mock.calls[0]?.[0])).toBe(
			'https://api.us.nylas.com/v3/grants/grant_2/messages',
		);
	} finally {
		cleanup();
	}
});
