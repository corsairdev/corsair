import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { jfrog } from './index';
export async function smoke(key: string, second: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'jfrog');
		const { jfrog: account } = createCorsair({
			plugins: [jfrog()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_base_url(second);
		await account.api.repositories.getRepositoriesByTypeAndProject({
			offset: 1,
			limit: 1,
		});
	} finally {
		cleanup();
	}
}
