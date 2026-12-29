import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { emaillistverify } from './index';

export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'emaillistverify');
		const { emaillistverify: account } = createCorsair({
			plugins: [emaillistverify()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.account.getCredits({});
	} finally {
		cleanup();
	}
}
