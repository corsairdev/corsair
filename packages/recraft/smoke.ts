import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { recraft } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'recraft');
		const { recraft: account } = createCorsair({
			plugins: [recraft()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.api.account.balance({});
	} finally {
		cleanup();
	}
}
