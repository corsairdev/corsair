import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { weaviate } from './index';
export async function smoke(key: string, second: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'weaviate');
		const { weaviate: account } = createCorsair({
			plugins: [weaviate()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_base_url(second);
		await account.api.meta.get({});
	} finally {
		cleanup();
	}
}
