import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { datalegion } from './index';

test('an explicitly selected account never borrows the factory token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'datalegion');
		const provider = datalegion({ key: 'factory-token' });
		const build = jest.spyOn(provider, 'keyBuilder');
		const corsair = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
			plugins: [provider],
		});
		const selected = corsair.withTenant('default', {
			accounts: { datalegion: 'datalegion-account' },
			connectLinks: false,
		}).datalegion;
		await selected.keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ contracts: [] }));
		await expect(selected.api.credits.getBalance({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetcher).not.toHaveBeenCalled();
		const context = build.mock.calls[0]?.[0];
		if (!context) throw new Error('Missing account context');

		const unscoped = corsair.withTenant('default', {
			connectLinks: false,
		}).datalegion;
		if (Object.hasOwn(context, 'hasExplicitAccount')) {
			await unscoped.api.credits.getBalance({});
			expect(
				new Headers(fetcher.mock.lastCall?.[1]?.headers).get('API-Key'),
			).toBe('factory-token');
			fetcher.mockClear();
		} else {
			await expect(unscoped.api.credits.getBalance({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(fetcher).not.toHaveBeenCalled();
		}
		await selected.keys.set_api_key('stored-token');
		await selected.api.credits.getBalance({});
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('API-Key'),
		).toBe('stored-token');
	} finally {
		cleanup();
	}
});

test('selection without a database never sends the factory token', async () => {
	const provider = datalegion({ key: 'factory-token' });
	const build = jest.spyOn(provider, 'keyBuilder');
	const client = createCorsair({
		plugins: [provider],
		multiTenancy: true,
		multiAccount: true,
	});
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ contracts: [] }));
	const selected = client.withTenant('default', {
		accounts: { datalegion: 'other-account' },
		connectLinks: false,
	}).datalegion;
	await expect(selected.api.credits.getBalance({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(fetcher).not.toHaveBeenCalled();

	const standalone = createCorsair({ plugins: [provider] }).datalegion;
	const context = build.mock.calls[0]?.[0];
	if (!context) throw new Error('Missing account context');
	if (Object.hasOwn(context, 'hasExplicitAccount')) {
		await standalone.api.credits.getBalance({});
		expect(fetcher).toHaveBeenCalledTimes(1);
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('API-Key'),
		).toBe('factory-token');
	} else {
		await expect(standalone.api.credits.getBalance({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetcher).not.toHaveBeenCalled();
	}
});
