import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bulkemailchecker } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'bulkemailchecker');
		const { bulkemailchecker: account } = createCorsair({
			// The opt-in smoke check can consume a credit and blacklist the test address.
			plugins: [bulkemailchecker({ permissions: { mode: 'open' } })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.emails.verify({
			email: 'test+signup@example.com',
			label: 'Signup & checkout',
		});
	} finally {
		cleanup();
	}
}
