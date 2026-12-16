import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { docuware } from './index';

test('an explicitly selected account never borrows the factory token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'docuware');
		const provider = docuware({
			key: 'factory-token',
			origin: 'https://example.docuware.cloud',
			webhookSecret: 'default-secret',
		});
		const build = jest.spyOn(provider, 'keyBuilder');
		const corsair = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
			plugins: [provider],
		});
		const selected = corsair.withTenant('default', {
			accounts: { docuware: 'docuware-account' },
			connectLinks: false,
		}).docuware;
		await selected.keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ Organization: [] }));
		await expect(selected.api.organizations.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetcher).not.toHaveBeenCalled();
		const context = build.mock.calls[0]?.[0];
		if (!context) throw new Error('Missing account context');
		await expect(provider.keyBuilder!(context, 'webhook')).resolves.toBe('');
		const unscoped = corsair.withTenant('default', {
			connectLinks: false,
		}).docuware;
		if (Object.hasOwn(context, 'hasExplicitAccount')) {
			await unscoped.api.organizations.list({});
			expect(
				new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
			).toBe('Bearer factory-token');
			fetcher.mockClear();
		} else {
			await expect(unscoped.api.organizations.list({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(fetcher).not.toHaveBeenCalled();
		}
		await selected.keys.set_access_token('stored-token');
		await selected.api.organizations.list({});
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer stored-token');
	} finally {
		cleanup();
	}
});

test('a selection without storage cannot borrow the standalone token or signing secret', async () => {
	const provider = docuware({
		key: 'factory-token',
		origin: 'https://example.docuware.cloud',
		webhookSecret: 'default-secret',
	});
	const build = jest.spyOn(provider, 'keyBuilder');
	const client = createCorsair({
		plugins: [provider],
		multiAccount: true,
		multiTenancy: true,
	});
	const selected = client.withTenant('default', {
		accounts: { docuware: 'other' },
		connectLinks: false,
	}).docuware;
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ Organization: [] }));
	await expect(selected.api.organizations.list({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(fetcher).not.toHaveBeenCalled();
	const context = build.mock.calls[0]?.[0];
	if (!context) throw new Error('Missing account context');
	await expect(provider.keyBuilder!(context, 'webhook')).resolves.toBe('');
	const standalone = createCorsair({ plugins: [provider] }).docuware;
	if (Object.hasOwn(context, 'hasExplicitAccount')) {
		await standalone.api.organizations.list({});
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer factory-token');
	} else {
		await expect(standalone.api.organizations.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetcher).not.toHaveBeenCalled();
	}
});
