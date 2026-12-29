import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { stytch } from './index';
export async function smoke(key: string, second: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'stytch');
		const { stytch: account } = createCorsair({
			plugins: [stytch()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_project_id(second);
		await account.api.debug.whoami({});
	} finally {
		cleanup();
	}
}
