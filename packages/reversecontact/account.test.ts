import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { reversecontact } from './index';

test('an explicitly selected account never borrows the factory token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'reversecontact');
		const provider = reversecontact({ key: 'factory-token' });
		const build = jest.spyOn(provider, 'keyBuilder');
		const corsair = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
			plugins: [provider],
		});
		const selected = corsair.withTenant('default', {
			accounts: { reversecontact: 'reversecontact-account' },
			connectLinks: false,
		}).reversecontact;
		await selected.keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ success: true, data: null, quotas: {} }),
			);
		await expect(selected.api.credits.getUsage({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetcher).not.toHaveBeenCalled();
		const context = build.mock.calls[0]?.[0];
		if (!context) throw new Error('Missing account context');

		const unscoped = corsair.withTenant('default', {
			connectLinks: false,
		}).reversecontact;
		if (Object.hasOwn(context, 'hasExplicitAccount')) {
			await unscoped.api.credits.getUsage({});
			expect(
				new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
			).toBe('Bearer factory-token');
			fetcher.mockClear();
		} else {
			await expect(unscoped.api.credits.getUsage({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(fetcher).not.toHaveBeenCalled();
		}
		await selected.keys.set_api_key('stored-token');
		await selected.api.credits.getUsage({});
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer stored-token');
	} finally {
		cleanup();
	}
});

test('selection without a database never sends the factory token', async () => {
	const provider = reversecontact({ key: 'factory-token' });
	const build = jest.spyOn(provider, 'keyBuilder');
	const client = createCorsair({
		plugins: [provider],
		multiTenancy: true,
		multiAccount: true,
	});
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ success: true, data: null, quotas: {} }),
		);
	const selected = client.withTenant('default', {
		accounts: { reversecontact: 'other-account' },
		connectLinks: false,
	}).reversecontact;
	await expect(selected.api.credits.getUsage({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(fetcher).not.toHaveBeenCalled();

	const standalone = createCorsair({ plugins: [provider] }).reversecontact;
	const context = build.mock.calls[0]?.[0];
	if (!context) throw new Error('Missing account context');
	if (Object.hasOwn(context, 'hasExplicitAccount')) {
		await standalone.api.credits.getUsage({});
		expect(fetcher).toHaveBeenCalledTimes(1);
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer factory-token');
	} else {
		await expect(standalone.api.credits.getUsage({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetcher).not.toHaveBeenCalled();
	}
});
