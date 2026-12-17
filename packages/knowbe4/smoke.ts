import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { knowbe4 } from './index';
export async function smoke(key: string, region: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'knowbe4');
		const { knowbe4: account } = createCorsair({
			plugins: [knowbe4()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_region(region);
		await account.api.account.get({});
	} finally {
		cleanup();
	}
}
