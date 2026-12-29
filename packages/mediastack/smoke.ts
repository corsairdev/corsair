import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mediastack } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mediastack');
		const { mediastack: account } = createCorsair({
			plugins: [mediastack()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.news.list({
			keywords: 'solar power',
			countries: 'us,-gb',
			limit: 5,
			offset: 10,
		});
	} finally {
		cleanup();
	}
}
