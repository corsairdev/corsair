import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { meilisearch } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'meilisearch');
		const { meilisearch: account } = createCorsair({
			plugins: [meilisearch()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.projects.list({
			offset: 0,
			limit: 10,
			teamId: 3,
			includeTerminated: false,
		});
	} finally {
		cleanup();
	}
}
