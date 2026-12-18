import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { huntress } from './index';
export async function smoke(key: string, apiSecret: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'huntress');
		const { huntress: account } = createCorsair({
			plugins: [huntress()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_api_secret(apiSecret);
		await account.api.account.get({});
	} finally {
		cleanup();
	}
}
