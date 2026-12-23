import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { rapid7 } from './index';
export async function smoke(key: string, region: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'rapid7');
		const { rapid7: account } = createCorsair({
			plugins: [rapid7()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_region(region);
		await account.api.investigations.list({ index: 0, size: 5 });
	} finally {
		cleanup();
	}
}
