import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { snipeit } from './index';
export async function smoke(key: string, subdomain: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'snipeit');
		const { snipeit: account } = createCorsair({
			plugins: [snipeit()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_subdomain(subdomain);
		return await account.api.assets.list({ offset: 0, limit: 10 });
	} finally {
		cleanup();
	}
}
