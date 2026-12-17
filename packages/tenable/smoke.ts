import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tenable } from './index';
export async function smoke(key: string, accessKey: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'tenable');
		const { tenable: account } = createCorsair({
			plugins: [tenable()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_access_key(accessKey);
		await account.api.folders.list({});
	} finally {
		cleanup();
	}
}
