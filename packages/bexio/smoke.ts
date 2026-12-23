import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bexio } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'bexio');
		const { bexio: account } = createCorsair({
			plugins: [bexio()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.contacts.list({
			limit: 10,
			offset: 0,
			order_by: 'name_1',
		});
	} finally {
		cleanup();
	}
}
