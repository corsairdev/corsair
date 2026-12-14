import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sequenzy } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'sequenzy');
		const { sequenzy: account } = createCorsair({
			plugins: [sequenzy()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.subscribers.list({ page: 1, limit: 1 });
	} finally {
		cleanup();
	}
}
