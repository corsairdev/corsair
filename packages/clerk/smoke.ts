import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { clerk } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'clerk');
		const { clerk: account } = createCorsair({
			plugins: [clerk()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.organizations.list({
			limit: 10,
			offset: 0,
			include_members_count: true,
		});
	} finally {
		cleanup();
	}
}
