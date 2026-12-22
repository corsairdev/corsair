import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { nylas } from './index';
export async function smoke(key: string, grantId: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'nylas');
		const { nylas: account } = createCorsair({
			plugins: [nylas()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.messages.list({ grant_id: grantId, limit: 1 });
	} finally {
		cleanup();
	}
}
