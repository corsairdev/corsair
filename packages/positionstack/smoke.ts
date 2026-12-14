import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { positionstack } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'positionstack');
		const { positionstack: account } = createCorsair({
			plugins: [positionstack()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.geocoding.forward({
			query: 'London',
			country: 'GB',
			limit: 1,
			timezone_module: 1,
		});
	} finally {
		cleanup();
	}
}
