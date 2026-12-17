import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sproutsocial } from './index';

it('never substitutes the configured personal token for missing OAuth credentials', async () => {
	const client = createCorsair({
		plugins: [sproutsocial({ authType: 'oauth_2', key: 'personal' })],
	});
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		client.sproutsocial.api.metadata.customers({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(wire).not.toHaveBeenCalled();
});

it('refreshes the selected tenant after a 401 and retries the read with the new token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'sproutsocial', 'north');
		const plugin = sproutsocial({ authType: 'oauth_2', key: 'personal' });
		expect(plugin.oauthConfig?.pkce).toBe(true);
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.sproutsocial.issue_new_dek();
		await app.keys.sproutsocial.set_client_id('test-client');
		await app.keys.sproutsocial.set_client_secret('test-secret');
		const account = app.withTenant('north').sproutsocial;
		await account.keys.issue_new_dek();
		await account.keys.set_customer_id('123');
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
		await expect(account.api.metadata.customers({})).resolves.toEqual({
			data: [],
		});
		expect(wire).toHaveBeenCalledTimes(3);
		const [first, renew, last] = wire.mock.calls;
		expect(String(first?.[0])).toBe(String(last?.[0]));
		expect(String(renew?.[0])).toBe(
			'https://identity.sproutsocial.com/oauth2/84e39c75-d770-45d9-90a9-7b79e3037d2c/v1/token',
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

it.each([undefined, '456'])(
	'discovers customers with OAuth and uses a default customer of %s only for scoped paths',
	async (customerId) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'sproutsocial');
			const app = createCorsair({
				plugins: [sproutsocial({ authType: 'oauth_2', customerId })],
				database: db,
				kek: Buffer.alloc(32, 4).toString('base64'),
			});
			await app.keys.sproutsocial.issue_new_dek();
			await app.keys.sproutsocial.set_client_id('test-client');
			await app.keys.sproutsocial.set_client_secret('test-secret');
			const account = app.sproutsocial;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('stored');
			const spy = jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async () => Response.json({ data: [] }));
			await account.api.metadata.customers({});
			expect(spy.mock.calls[0]?.[0]).toBe(
				'https://api.sproutsocial.com/v1/metadata/client',
			);
			if (customerId) {
				await account.keys.set_refresh_token('previous');
				spy
					.mockResolvedValueOnce(Response.json({}, { status: 401 }))
					.mockResolvedValueOnce(
						Response.json({ access_token: 'renewed', expires_in: 3600 }),
					);
				await account.api.metadata.profiles({});
				expect(spy.mock.calls[3]?.[0]).toBe(
					'https://api.sproutsocial.com/v1/456/metadata/customer',
				);
			} else {
				await expect(account.api.metadata.profiles({})).rejects.toBeInstanceOf(
					AuthMissingError,
				);
				expect(spy).toHaveBeenCalledTimes(1);
			}
			await account.keys.set_customer_id('789');
			await account.api.metadata.profiles({});
			expect(spy.mock.calls.at(-1)?.[0]).toBe(
				'https://api.sproutsocial.com/v1/789/metadata/customer',
			);
		} finally {
			cleanup();
		}
	},
);
