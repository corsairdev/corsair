import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { testrail } from './index';
export async function smoke(key: string, second: string, email: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'testrail');
		const { testrail: account } = createCorsair({
			plugins: [testrail()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_base_url(second);
		await account.keys.set_api_email(email);
		await account.api.projects.getProjects({ limit: 1, offset: 1 });
	} finally {
		cleanup();
	}
}
