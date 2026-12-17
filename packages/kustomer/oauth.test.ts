import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kustomer } from './index';

it('never substitutes the configured personal token for missing OAuth credentials', async () => {
	const client = createCorsair({
		plugins: [
			kustomer({ authType: 'oauth_2', key: 'personal', organization: 'acme' }),
		],
	});
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		client.kustomer.api.customers.getCustomers({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(wire).not.toHaveBeenCalled();
});

it('refreshes the selected tenant after a 401 and retries the read with the new token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'kustomer', 'north');
		const plugin = kustomer({
			authType: 'oauth_2',
			key: 'personal',
			organization: 'acme',
		});
		expect(plugin.oauthConfig?.pkce).toBe(true);
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.kustomer.issue_new_dek();
		await app.keys.kustomer.set_client_id('test-client');
		await app.keys.kustomer.set_client_secret('test-secret');
		const account = app.withTenant('north').kustomer;
		await account.keys.issue_new_dek();
		await account.keys.set_organization('acme');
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
		await expect(account.api.customers.getCustomers({})).resolves.toEqual({
			data: [],
		});
		expect(wire).toHaveBeenCalledTimes(3);
		const [first, renew, last] = wire.mock.calls;
		expect(String(first?.[0])).toBe(String(last?.[0]));
		expect(String(renew?.[0])).toBe(
			'https://acme.api.kustomerapp.com/oauth/token',
		);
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

it('uses the configured organization only when the default OAuth account has none', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'kustomer');
		const app = createCorsair({
			plugins: [kustomer({ authType: 'oauth_2', organization: 'acme' })],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
		});
		await app.keys.kustomer.issue_new_dek();
		await app.keys.kustomer.set_client_id('test-client');
		await app.keys.kustomer.set_client_secret('test-secret');
		const account = app.kustomer;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('stored');
		await account.keys.set_refresh_token('previous');
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({ access_token: 'renewed', expires_in: 3600 }),
			)
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await account.api.customers.getCustomers({});
		expect(wire).toHaveBeenCalledWith(
			'https://acme.api.kustomerapp.com/v1/customers',
			expect.objectContaining({
				headers: expect.objectContaining({ Authorization: 'Bearer stored' }),
			}),
		);
		await account.keys.set_organization('other');
		await expect(account.api.customers.getCustomers({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(wire).toHaveBeenCalledTimes(3);
		expect(wire.mock.calls[2]?.[0]).toBe(wire.mock.calls[0]?.[0]);
	} finally {
		cleanup();
	}
});
