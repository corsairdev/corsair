import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kustomer } from './index';

export async function smoke(values: { key: string; organization: string }) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'kustomer');
		const { kustomer: account } = createCorsair({
			plugins: [kustomer()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		await account.keys.set_organization(values.organization);
		const result = await account.api.customers.getCustomers({
			query: { page: 1, pageSize: 1 },
		});
		if (result === undefined) throw new Error('Missing Kustomer response');
	} finally {
		cleanup();
	}
}
