import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { okendo } from './index';
export async function smoke(key: string, userId: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'okendo');
		const { okendo: account } = createCorsair({
			plugins: [okendo()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_user_id(userId);
		await account.api.reviews.list({ limit: 1 });
	} finally {
		cleanup();
	}
}
