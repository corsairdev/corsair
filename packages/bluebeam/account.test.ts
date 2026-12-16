import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bluebeam } from './index';

test('an explicitly selected account never borrows the factory token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'bluebeam');
		const provider = bluebeam({ key: 'factory-token' });
		const build = jest.spyOn(provider, 'keyBuilder');
		const corsair = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
			plugins: [provider],
		});
		const selected = corsair.withTenant('default', {
			accounts: { bluebeam: 'bluebeam-account' },
			connectLinks: false,
		}).bluebeam;
		await selected.keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({}));
		await expect(
			selected.api.projects.list({ limit: 1 }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetcher).not.toHaveBeenCalled();
		const context = build.mock.calls[0]?.[0];
		if (!context) throw new Error('Missing account context');

		const unscoped = corsair.withTenant('default', {
			connectLinks: false,
		}).bluebeam;
		if (Object.hasOwn(context, 'hasExplicitAccount')) {
			await unscoped.api.projects.list({ limit: 1 });
			expect(
				new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
			).toBe('Bearer factory-token');
			fetcher.mockClear();
		} else {
			await expect(
				unscoped.api.projects.list({ limit: 1 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(fetcher).not.toHaveBeenCalled();
		}
		await selected.keys.set_access_token('stored-token');
		await selected.api.projects.list({ limit: 1 });
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer stored-token');
	} finally {
		cleanup();
	}
});

it('rejects selected accounts without storage and contexts without a selection flag', async () => {
	const provider = bluebeam({ authType: 'oauth_2', key: 'factory-token' });
	const build = jest.spyOn(provider, 'keyBuilder');
	const client = createCorsair({
		plugins: [provider],
		multiAccount: true,
		multiTenancy: true,
	});
	const selected = client.withTenant('default', {
		accounts: { bluebeam: 'secondary' },
		connectLinks: false,
	}).bluebeam;
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({}));
	await expect(selected.api.projects.list({ limit: 1 })).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(fetcher).not.toHaveBeenCalled();
	const context = build.mock.calls[0]?.[0];
	if (!context) throw new Error('Missing selection context');
	const { hasExplicitAccount, ...legacy } = context;
	expect(hasExplicitAccount).toBe(true);
	await expect(provider.keyBuilder!(legacy, 'endpoint')).rejects.toBeInstanceOf(
		AuthMissingError,
	);
});
