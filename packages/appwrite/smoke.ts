import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { appwrite } from './index';
export async function smoke(key: string, projectId: string, region: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'appwrite');
		const { appwrite: account } = createCorsair({
			plugins: [appwrite()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_project_id(projectId);
		await account.keys.set_region(region);
		return await account.api.databases.list({
			queries: ['{"method":"limit","values":[10]}'],
		});
	} finally {
		cleanup();
	}
}
