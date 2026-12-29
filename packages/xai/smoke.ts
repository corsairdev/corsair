import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { xai } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'xai');
		const { xai: account } = createCorsair({
			plugins: [xai()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.api.models.list({});
	} finally {
		cleanup();
	}
}
