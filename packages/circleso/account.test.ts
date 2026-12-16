import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { circleso } from './index';

test('an explicitly selected account never borrows the factory token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'circleso');
		const provider = circleso({ key: 'factory-token' });
		const build = jest.spyOn(provider, 'keyBuilder');
		const corsair = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
			plugins: [provider],
		});
		const selected = corsair.withTenant('default', {
			accounts: { circleso: 'circleso-account' },
			connectLinks: false,
		}).circleso;
		await selected.keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ records: [] }));
		await expect(
			selected.api.spaces.list({ per_page: 1 }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetcher).not.toHaveBeenCalled();
		const context = build.mock.calls[0]?.[0];
		if (!context) throw new Error('Missing account context');

		const unscoped = corsair.withTenant('default', {
			connectLinks: false,
		}).circleso;
		if (Object.hasOwn(context, 'hasExplicitAccount')) {
			await unscoped.api.spaces.list({ per_page: 1 });
			expect(
				new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
			).toBe('Bearer factory-token');
			fetcher.mockClear();
		} else {
			await expect(
				unscoped.api.spaces.list({ per_page: 1 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(fetcher).not.toHaveBeenCalled();
		}
		await selected.keys.set_api_key('stored-token');
		await selected.api.spaces.list({ per_page: 1 });
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer stored-token');
	} finally {
		cleanup();
	}
});

test('selection without a database never sends the factory token', async () => {
	const provider = circleso({ key: 'factory-token' });
	const build = jest.spyOn(provider, 'keyBuilder');
	const client = createCorsair({
		plugins: [provider],
		multiTenancy: true,
		multiAccount: true,
	});
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ records: [] }));
	const selected = client.withTenant('default', {
		accounts: { circleso: 'other-account' },
		connectLinks: false,
	}).circleso;
	await expect(
		selected.api.spaces.list({ per_page: 1 }),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(fetcher).not.toHaveBeenCalled();

	const standalone = createCorsair({ plugins: [provider] }).circleso;
	const context = build.mock.calls[0]?.[0];
	if (!context) throw new Error('Missing account context');
	if (Object.hasOwn(context, 'hasExplicitAccount')) {
		await standalone.api.spaces.list({ per_page: 1 });
		expect(fetcher).toHaveBeenCalledTimes(1);
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer factory-token');
	} else {
		await expect(
			standalone.api.spaces.list({ per_page: 1 }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetcher).not.toHaveBeenCalled();
	}
});
