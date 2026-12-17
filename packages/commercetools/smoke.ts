import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { commercetools } from './index';
export async function smoke(
	key: string,
	clientId: string,
	region: string,
	projectKey: string,
) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'commercetools');
		const { commercetools: account } = createCorsair({
			plugins: [commercetools()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_client_id(clientId);
		await account.keys.set_region(region);
		await account.keys.set_project_key(projectKey);
		await account.api.project.get({});
	} finally {
		cleanup();
	}
}
