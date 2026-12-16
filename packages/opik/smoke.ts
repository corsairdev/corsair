import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { opik } from './index';
export async function smoke(key: string, workspace: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'opik');
		const { opik: account } = createCorsair({
			plugins: [opik()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_workspace(workspace);
		return await account.api.projects.list({ page: 1, size: 10 });
	} finally {
		cleanup();
	}
}
