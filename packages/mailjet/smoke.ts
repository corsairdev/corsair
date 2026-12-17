import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mailjet } from './index';
export async function smoke(key: string, secret: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mailjet');
		const { mailjet: account } = createCorsair({
			plugins: [mailjet()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_api_secret(secret);
		return await account.api.contacts.list({ Limit: 1, Offset: 1 });
	} finally {
		cleanup();
	}
}
