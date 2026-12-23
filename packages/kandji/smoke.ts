import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kandji } from './index';
export async function smoke(key: string, baseUrl: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'kandji');
		const { kandji: account } = createCorsair({
			plugins: [kandji()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_base_url(baseUrl);
		await account.api.devices.list({ limit: 5 });
	} finally {
		cleanup();
	}
}
