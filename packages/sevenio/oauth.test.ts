import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sevenio } from './index';

it('never substitutes the configured personal token for missing OAuth credentials', async () => {
	const client = createCorsair({
		plugins: [sevenio({ authType: 'oauth_2', key: 'personal' })],
	});
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(client.sevenio.api.account.balance({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(wire).not.toHaveBeenCalled();
});

it('refreshes the selected tenant after a 401 and retries the read with the new token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'sevenio', 'north');
		const plugin = sevenio({ authType: 'oauth_2', key: 'personal' });
		expect(plugin.oauthConfig).toMatchObject({
			providerName: 'seven.io',
			authUrl: 'https://oauth.seven.io/authorize',
			tokenUrl: 'https://oauth.seven.io/token',
			scopes: [],
			tokenAuthMethod: 'basic',
		});
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.sevenio.issue_new_dek();
		await app.keys.sevenio.set_client_id('test-client');
		await app.keys.sevenio.set_client_secret('test-secret');
		const account = app.withTenant('north').sevenio;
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
			.mockResolvedValueOnce(Response.json({ amount: 12 }));
		expect(await account.api.account.balance({})).toMatchObject({ amount: 12 });
		expect(wire).toHaveBeenCalledTimes(3);
		const [first, renew, last] = wire.mock.calls;
		expect(String(first?.[0])).toBe(String(last?.[0]));
		expect(String(renew?.[0])).toBe('https://oauth.seven.io/token');
		expect(
			Object.fromEntries(new URLSearchParams(String(renew?.[1]?.body))),
		).toMatchObject({
			grant_type: 'refresh_token',
			refresh_token: 'previous',
		});
		expect(
			wire.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual([
			'Bearer first',
			'Basic ' + Buffer.from('test-client:test-secret').toString('base64'),
			'Bearer second',
		]);
		expect(await account.keys.get_refresh_token()).toBe('rotated');
	} finally {
		cleanup();
	}
});
