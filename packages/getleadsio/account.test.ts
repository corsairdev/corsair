import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { getleadsio } from './index';

test('an explicitly selected account never borrows the factory token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'getleadsio');
		const provider = getleadsio({ key: 'factory-token' });

		const corsair = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
			plugins: [provider],
		});
		const selected = corsair.withTenant('default', {
			accounts: { getleadsio: 'getleadsio-account' },
			connectLinks: false,
		}).getleadsio;
		await selected.keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ ok: true, applies: false }),
			);
		await expect(selected.api.usage.getFairUse({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetcher).not.toHaveBeenCalled();
		const unscoped = corsair.withTenant('default', {
			connectLinks: false,
		}).getleadsio;

		await unscoped.api.usage.getFairUse({});
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer factory-token');
		fetcher.mockClear();
		await selected.keys.set_api_key('stored-token');
		await selected.api.usage.getFairUse({});
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer stored-token');
	} finally {
		cleanup();
	}
});

test('selection without a database never sends the factory token', async () => {
	const provider = getleadsio({ key: 'factory-token' });

	const client = createCorsair({
		plugins: [provider],
		multiTenancy: true,
		multiAccount: true,
	});
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ ok: true, applies: false }),
		);
	const selected = client.withTenant('default', {
		accounts: { getleadsio: 'other-account' },
		connectLinks: false,
	}).getleadsio;
	await expect(selected.api.usage.getFairUse({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(fetcher).not.toHaveBeenCalled();

	const standalone = createCorsair({ plugins: [provider] }).getleadsio;
	await standalone.api.usage.getFairUse({});
	expect(fetcher).toHaveBeenCalledTimes(1);
	expect(
		new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
	).toBe('Bearer factory-token');
});
