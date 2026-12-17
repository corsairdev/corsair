import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { gitbook } from './index';

export async function smoke(values: { key: string }) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'gitbook');
		const { gitbook: account } = createCorsair({
			plugins: [gitbook()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		const result = await account.api.users.getAuthenticatedUser({});
		if (result === undefined) throw new Error('Missing GitBook response');
	} finally {
		cleanup();
	}
}
