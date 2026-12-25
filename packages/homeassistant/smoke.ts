import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { homeassistant } from './index';
export async function smoke(api_key: string, base_url: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'homeassistant');
		const { homeassistant: account } = createCorsair({
			plugins: [homeassistant()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(api_key);
		await account.keys.set_base_url(base_url);
		return await account.api.system.status({});
	} finally {
		cleanup();
	}
}
