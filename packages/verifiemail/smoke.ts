import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { verifiemail } from './index';

export async function smoke(key: string, email = 'reader@example.org') {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'verifiemail');
		const { verifiemail: account } = createCorsair({
			plugins: [verifiemail()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.email.verify({ email });
	} finally {
		cleanup();
	}
}
