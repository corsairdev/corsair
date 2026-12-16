import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bexio } from './index';

it('never substitutes the configured personal token for missing OAuth credentials', async () => {
	const client = createCorsair({
		plugins: [bexio({ authType: 'oauth_2', key: 'personal' })],
	});
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		client.bexio.api.contacts.list({
			limit: 10,
			offset: 0,
			order_by: 'name_1',
		}),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(wire).not.toHaveBeenCalled();
});

it('refreshes the selected tenant after a 401 and retries the read with the new token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'bexio', 'north');
		const plugin = bexio({ authType: 'oauth_2', key: 'personal' });
		expect(plugin.oauthConfig).toMatchObject({
			providerName: 'bexio',
			authUrl:
				'https://auth.bexio.com/realms/bexio/protocol/openid-connect/auth',
			tokenUrl:
				'https://auth.bexio.com/realms/bexio/protocol/openid-connect/token',
			scopes: ['openid', 'contact_edit', 'offline_access'],
			tokenAuthMethod: 'body',
		});
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.bexio.issue_new_dek();
		await app.keys.bexio.set_client_id('test-client');
		await app.keys.bexio.set_client_secret('test-secret');
		const account = app.withTenant('north').bexio;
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
				Response.json([
					{
						id: 41,
						contact_type_id: 1,
						name_1: 'Example',
						owner_id: 3,
						user_id: 3,
					},
				]),
			);
		expect(
			await account.api.contacts.list({
				limit: 10,
				offset: 0,
				order_by: 'name_1',
			}),
		).toMatchObject([
			{
				id: 41,
				contact_type_id: 1,
				name_1: 'Example',
				owner_id: 3,
				user_id: 3,
			},
		]);
		expect(wire).toHaveBeenCalledTimes(3);
		const [first, renew, last] = wire.mock.calls;
		expect(String(first?.[0])).toBe(String(last?.[0]));
		expect(String(renew?.[0])).toBe(
			'https://auth.bexio.com/realms/bexio/protocol/openid-connect/token',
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
