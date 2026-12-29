import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { predicthq } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'predicthq');
		const { predicthq: account } = createCorsair({
			plugins: [predicthq()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.places.search({
			q: 'London',
			country: 'GB',
			limit: 5,
		});
	} finally {
		cleanup();
	}
}
