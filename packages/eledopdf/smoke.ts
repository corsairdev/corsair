import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { eledopdf } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'eledopdf');
		const { eledopdf: account } = createCorsair({
			plugins: [eledopdf()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.templates.list({
			scope: 'Mine',
			page: 1,
			limit: 10,
		});
	} finally {
		cleanup();
	}
}
