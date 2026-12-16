import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fooddatacentral } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'fooddatacentral');
		const { fooddatacentral: account } = createCorsair({
			plugins: [fooddatacentral()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.foods.search({
			query: 'cheddar cheese',
			pageSize: 5,
		});
	} finally {
		cleanup();
	}
}
