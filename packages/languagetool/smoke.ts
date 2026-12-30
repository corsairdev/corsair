import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { languagetool } from './index';
export async function smoke(api_key: string, username: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'languagetool');
		const { languagetool: account } = createCorsair({
			plugins: [languagetool()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(api_key);
		await account.keys.set_username(username);
		return await account.api.dictionary.list({ limit: 1 });
	} finally {
		cleanup();
	}
}
