import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { unleash } from './index';
export async function smoke(key: string, instance: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'unleash');
		const { unleash: account } = createCorsair({
			plugins: [unleash()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_instance(instance);
		return await account.api.projects.list({ archived: false });
	} finally {
		cleanup();
	}
}
